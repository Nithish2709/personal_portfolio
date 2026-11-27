/**
 * SkipToList - plain text menu of all sections for keyboard / screen reader users.
 * Provides a text equivalent for the illustrated city map.
 */
export default function SkipToList({ districts, onNavigate }) {
  return (
    <nav className="skip-list-menu" aria-label="Section menu">
      <h3>City Districts</h3>
      <ul>
        {districts.map((d) => (
          <li key={d.id}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(d.id);
              }}
            >
              District {d.number}: {d.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
