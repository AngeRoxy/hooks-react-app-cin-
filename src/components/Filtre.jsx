import "./Filtre.css";

function Filtre({ searchTitle, onSearchTitle, filterNote, onFilterNote, onReset, count, total }) {
  const hasFilter = searchTitle !== "" || filterNote !== "";

  return (
    <div className="filtre">
      <div className="filtre__inputs">
        <input
          type="text"
          className="filtre__input"
          placeholder="Rechercher par titre…"
          value={searchTitle}
          onChange={(e) => onSearchTitle(e.target.value)}
        />

        <select
          className="filtre__select"
          value={filterNote}
          onChange={(e) => onFilterNote(e.target.value)}
        >
          <option value="">Toutes les notes</option>
          <option value="5">★★★★★ — 5 étoiles</option>
          <option value="4">★★★★☆ — 4 étoiles</option>
          <option value="3">★★★☆☆ — 3 étoiles</option>
          <option value="2">★★☆☆☆ — 2 étoiles</option>
          <option value="1">★☆☆☆☆ — 1 étoile </option>
        </select>

        {hasFilter && (
          <button className="filtre__reset" onClick={onReset} title="Effacer les filtres">
            ✕ Réinitialiser
          </button>
        )}
      </div>

      <p className="filtre__count">
        {count} film{count !== 1 ? "s" : ""} affiché{count !== 1 ? "s" : ""} sur {total}
      </p>
    </div>
  );
}

export default Filtre;