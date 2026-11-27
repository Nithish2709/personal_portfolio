/**
 * Gate - end-of-page navigation to the next district.
 * Final page (Treasure Vault) has no "next" button.
 */
export default function Gate({ district, onNext, isFinal }) {
  return (
    <div className={`gate ${isFinal ? 'gate-final' : ''}`}>
      {isFinal ? (
        <>
          <h3>Treasure Vault Reached</h3>
          <p>This is the final district. You've explored the whole cyber city.</p>
          <p>Start again from the city map whenever you like.</p>
        </>
      ) : (
        <>
          <h3>Next: {district.name} →</h3>
          <p>District {district.number} of the cyber city awaits.</p>
          <button
            className="gate-button"
            onClick={onNext}
          >
            Enter {district.name}
          </button>
        </>
      )}
    </div>
  );
}
