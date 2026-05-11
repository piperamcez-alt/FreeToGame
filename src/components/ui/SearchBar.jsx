/**
 * SearchBar.jsx
 * Barra de búsqueda para filtrar juegos por título en tiempo real.
 */

import PropTypes from 'prop-types';

function SearchBar({ valor, onChange, totalResultados }) {
  return (
    <div className="searchbar-wrapper">
      <div className="searchbar-inner">
        <span className="searchbar-icon" aria-hidden="true">🔍</span>
        <input
          id="buscador-juegos"
          type="search"
          className="searchbar-input"
          placeholder="Buscar juego por nombre..."
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          aria-label="Buscar juegos por nombre"
        />
        {valor && (
          <button
            className="searchbar-clear"
            onClick={() => onChange('')}
            aria-label="Limpiar búsqueda"
          >
            ✕
          </button>
        )}
      </div>
      {valor && (
        <p className="searchbar-results" aria-live="polite">
          {totalResultados === 0
            ? 'No se encontraron resultados'
            : `${totalResultados} resultado${totalResultados !== 1 ? 's' : ''} para "${valor}"`}
        </p>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  valor:            PropTypes.string.isRequired,
  onChange:         PropTypes.func.isRequired,
  totalResultados:  PropTypes.number.isRequired,
};

export default SearchBar;
