import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  REF_HEIGHT,
  REF_WIDTH,
  WORLD_DEPTH,
  WORLD_WIDTH,
  getTerrainHeightAtRef,
  refToWorld,
  sampleIslandAtRef,
} from '../utils/islandTerrain';
import { getPaintedGrainTexture, getToonGradientTexture } from '../utils/paintedTextures';
import InkToonMesh from './InkToonMesh';

// Hand-painted map palette
const COLOR_SEABED = new THREE.Color('#2d6b7a');
const COLOR_INK = new THREE.Color('#3b2a1a');
const COLOR_SAND = new THREE.Color('#d8b878');
const COLOR_SAND_WARM = new THREE.Color('#c8a361');
const COLOR_GRASS = new THREE.Color('#4c743d');
const COLOR_FOREST = new THREE.Color('#2f5d3a');
const COLOR_ROCK = new THREE.Color('#806647');
const COLOR_PEAK = new THREE.Color('#5a4531');
const COLOR_POOL = new THREE.Color('#4d9096');

// Forest canopy & palm positions across the interior, Jungle Pass, and behind Skull Rock
const FOREST_CLUSTERS = [
  [255, 134, 1.15], [274, 126, 1.0], [292, 118, 1.1], [244, 154, 1.05],
  [264, 166, 1.15], [286, 156, 1.0], [302, 148, 0.95], [228, 178, 1.1],
  [248, 192, 1.05], [272, 194, 0.95], [296, 186, 1.0], [312, 198, 0.9],
  [358, 112, 1.05], [378, 102, 1.15], [392, 96, 1.05], [418, 108, 1.1],
  [428, 126, 1.15], [434, 144, 1.0], [382, 148, 1.15], [398, 158, 1.05],
  [364, 168, 1.0], [380, 182, 1.05], [402, 184, 1.1], [420, 176, 1.0],
  [436, 188, 0.95], [344, 210, 1.1], [368, 212, 1.05], [392, 208, 1.0],
  [416, 216, 1.1], [436, 218, 0.95], [250, 214, 0.95], [220, 212, 0.9],
  [298, 92, 0.95], [386, 76, 0.95],
];

const PALM_LOCATIONS = [
  { refX: 384, refY: 46, scale: 1.12, lean: [0.12, 0.25] },   // Ridge palm next to Parrot Point
  { refX: 416, refY: 96, scale: 1.05, lean: [0.15, -0.2] },   // Upper Jungle Pass palm
  { refX: 422, refY: 134, scale: 0.95, lean: [-0.1, 0.15] },  // Jungle Pass palm
  { refX: 518, refY: 168, scale: 0.95, lean: [0.16, 0.2] },   // Palm behind Skull Rock
  { refX: 526, refY: 184, scale: 0.85, lean: [0.22, -0.1] },  // Second palm behind Skull Rock
  { refX: 184, refY: 224, scale: 0.85, lean: [-0.14, 0.15] }, // Near Pirate's Lookout
  { refX: 432, refY: 256, scale: 0.92, lean: [-0.12, 0.1] },  // Above Treasure Cove
];

// Rocky outcrops & mountain crags with ink outlines
const ROCK_SPIRES = [
  { refX: 342, refY: 34, radius: 0.42, height: 0.95, rotY: 0.3 },
  { refX: 330, refY: 44, radius: 0.36, height: 0.82, rotY: 1.1 },
  { refX: 354, refY: 42, radius: 0.34, height: 0.78, rotY: 2.2 },
  { refX: 316, refY: 54, radius: 0.32, height: 0.68, rotY: 0.8 },
  { refX: 132, refY: 192, radius: 0.26, height: 0.36, rotY: 0.4 }, // West offshore rock
  { refX: 548, refY: 256, radius: 0.28, height: 0.38, rotY: 1.4 }, // East offshore rock
  { refX: 162, refY: 118, radius: 0.16, height: 0.22, rotY: 0.7 }, // Shipwreck cove rock
];

/**
 * Single-draw-call sculpted island terrain with toon shading, painted grain,
 * ink shoreline rim, instanced forest trees, palms, and ink-outlined rock crags.
 */
export default function Island() {
  const toonGradient = useMemo(() => getToonGradientTexture(), []);
  const paintedGrain = useMemo(() => getPaintedGrainTexture(), []);

  const canopyRef = useRef();
  const trunkRef = useRef();

  const geometry = useMemo(() => {
    const segX = 240;
    const segZ = 124;
    const geom = new THREE.PlaneGeometry(WORLD_WIDTH, WORLD_DEPTH, segX, segZ);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);

      const refX = (vx / WORLD_WIDTH + 0.5) * REF_WIDTH;
      const refY = (vz / WORLD_DEPTH + 0.5) * REF_HEIGHT;

      const sample = sampleIslandAtRef(refX, refY);
      pos.setY(i, sample.height);

      const h = sample.height;
      if (h <= 0.01) {
        tempColor.copy(COLOR_SEABED);
      } else if (sample.isInkRim) {
        // Ink-style contour right along the shoreline edge
        tempColor.lerpColors(COLOR_INK, COLOR_SAND, 0.45);
      } else if (sample.isWaterfallPool) {
        tempColor.copy(COLOR_POOL);
      } else if (sample.isSandZone && h < 0.42) {
        const t = THREE.MathUtils.clamp(h / 0.42, 0, 1);
        tempColor.lerpColors(COLOR_SAND, COLOR_SAND_WARM, t * 0.4);
      } else if (h < 0.5) {
        const t = THREE.MathUtils.clamp((h - 0.22) / 0.28, 0, 1);
        tempColor.lerpColors(COLOR_SAND, COLOR_GRASS, t);
      } else if (h < 1.18) {
        const t = THREE.MathUtils.clamp((h - 0.5) / 0.68, 0, 1);
        tempColor.lerpColors(COLOR_GRASS, COLOR_FOREST, t);
      } else if (h < 1.9) {
        const t = THREE.MathUtils.clamp((h - 1.18) / 0.72, 0, 1);
        tempColor.lerpColors(COLOR_FOREST, COLOR_ROCK, t);
      } else {
        const t = THREE.MathUtils.clamp((h - 1.9) / 0.95, 0, 1);
        tempColor.lerpColors(COLOR_ROCK, COLOR_PEAK, t);
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Populate instanced rounded forest canopy trees & trunks (2 draw calls total)
  useEffect(() => {
    if (!canopyRef.current || !trunkRef.current) return;
    const dummy = new THREE.Object3D();

    FOREST_CLUSTERS.forEach(([refX, refY, s], idx) => {
      const { x, z } = refToWorld(refX, refY);
      const y = getTerrainHeightAtRef(refX, refY);

      // Trunk
      dummy.position.set(x, y + 0.1 * s, z);
      dummy.rotation.set(0, idx * 0.9, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      trunkRef.current.setMatrixAt(idx, dummy.matrix);

      // Lush rounded canopy
      dummy.position.set(x, y + 0.26 * s, z);
      dummy.rotation.set((idx % 3) * 0.08, idx * 1.1, 0);
      dummy.scale.set(s * 1.05, s * 0.88, s * 1.05);
      dummy.updateMatrix();
      canopyRef.current.setMatrixAt(idx, dummy.matrix);
    });

    trunkRef.current.instanceMatrix.needsUpdate = true;
    canopyRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const palmPositions = useMemo(() => {
    return PALM_LOCATIONS.map((p) => {
      const { x, z } = refToWorld(p.refX, p.refY);
      const y = getTerrainHeightAtRef(p.refX, p.refY);
      return { ...p, position: [x, y, z] };
    });
  }, []);

  const rockPositions = useMemo(() => {
    return ROCK_SPIRES.map((r) => {
      const { x, z } = refToWorld(r.refX, r.refY);
      const y = getTerrainHeightAtRef(r.refX, r.refY);
      return { ...r, position: [x, y, z] };
    });
  }, []);

  return (
    <group name="treasure-island">
      {/* Main single-draw-call sculpted terrain with toon + painted paper grain */}
      <mesh geometry={geometry} receiveShadow castShadow>
        <meshToonMaterial
          vertexColors
          gradientMap={toonGradient}
          map={paintedGrain}
        />
      </mesh>

      {/* Instanced forest trunks and canopies */}
      <instancedMesh
        ref={trunkRef}
        args={[null, null, FOREST_CLUSTERS.length]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.04, 0.06, 0.22, 6]} />
        <meshToonMaterial color="#5b3e24" gradientMap={toonGradient} />
      </instancedMesh>

      <instancedMesh
        ref={canopyRef}
        args={[null, null, FOREST_CLUSTERS.length]}
        castShadow
        receiveShadow
      >
        <dodecahedronGeometry args={[0.2, 0]} />
        <meshToonMaterial
          color="#2f5d3a"
          gradientMap={toonGradient}
          map={paintedGrain}
        />
      </instancedMesh>

      {/* Hand-placed tropical palms including the ridge palm at Parrot Point */}
      {palmPositions.map((palm, idx) => (
        <group
          key={`palm-${idx}`}
          position={palm.position}
          scale={palm.scale}
          rotation={[palm.lean[0], idx * 0.8, palm.lean[1]]}
        >
          <InkToonMesh color="#6e4a2b" outlineScale={1.08} position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.032, 0.055, 0.48, 6]} />
          </InkToonMesh>
          {[0, 1, 2, 3, 4].map((leafIdx) => (
            <group
              key={leafIdx}
              position={[0, 0.47, 0]}
              rotation={[0.42, (leafIdx * Math.PI * 2) / 5, 0]}
            >
              <InkToonMesh
                color="#376e3f"
                outlineScale={1.08}
                position={[0, 0, 0.17]}
                scale={[0.32, 0.06, 0.55]}
              >
                <dodecahedronGeometry args={[0.32, 0]} />
              </InkToonMesh>
            </group>
          ))}
        </group>
      ))}

      {/* Ink-outlined mountain crag spires & offshore rocks */}
      {rockPositions.map((rock, idx) => (
        <InkToonMesh
          key={`rock-spire-${idx}`}
          color={idx < 4 ? '#6e573e' : '#7b6347'}
          outlineScale={1.06}
          position={[rock.position[0], rock.position[1] + rock.height * 0.28, rock.position[2]]}
          rotation={[0, rock.rotY, 0]}
        >
          <coneGeometry args={[rock.radius, rock.height, 6]} />
        </InkToonMesh>
      ))}
    </group>
  );
}
