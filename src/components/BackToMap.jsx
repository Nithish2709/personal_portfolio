/**
 * BackToMap - persistent button to return to the city map from any page.
 */
export default function BackToMap({ onBack }) {
  return (
    <button
      className="back-to-map"
      onClick={onBack}
      aria-label="Back to City Map"
    >
      ← Back to City Map
    </button>
  );
}
