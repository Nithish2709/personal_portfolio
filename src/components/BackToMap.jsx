/**
 * BackToMap - persistent button to return to the treasure map from any page.
 */
export default function BackToMap({ onBack }) {
  return (
    <button
      className="back-to-map"
      onClick={onBack}
      aria-label="Back to Treasure Map"
    >
      &larr; Back to the Map
    </button>
  );
}
