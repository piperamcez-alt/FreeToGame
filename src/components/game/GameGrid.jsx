/**
 * GameGrid.jsx
 * Grid responsivo de tarjetas de juego.
 * Maneja estados de carga, error y lista vacía.
 */

import PropTypes from 'prop-types';
import GameCard from './GameCard';

function GameGrid({ juegos, cargando, error, onEditar, onEliminar }) {
  if (cargando) {
    return (
      <div className="loading-container" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p className="loading-text">Cargando juegos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container" role="alert">
        <div className="error-icon" aria-hidden="true">⚠️</div>
        <h3 className="error-title">Error al cargar los juegos</h3>
        <p className="error-message">{error}</p>
        <p className="error-hint">
          La API puede requerir VPN en algunas regiones. Verifica tu conexión e intenta de nuevo.
        </p>
        <button
          className="btn-retry"
          onClick={() => window.location.reload()}
          aria-label="Reintentar"
        >
          🔄 Reintentar
        </button>
      </div>
    );
  }

  if (juegos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">🎮</div>
        <p className="empty-state__title">Sin resultados</p>
        <p className="empty-state__text">No se encontraron juegos con los filtros actuales.</p>
      </div>
    );
  }

  return (
    <section aria-label="Catálogo de juegos">
      <div className="games-grid">
        {juegos.map((juego) => (
          <GameCard
            key={juego.id}
            juego={juego}
            esLocal={juego.esLocal || false}
            onEditar={onEditar}
            onEliminar={onEliminar}
          />
        ))}
      </div>
    </section>
  );
}

GameGrid.propTypes = {
  juegos: PropTypes.arrayOf(
    PropTypes.shape({
      id:       PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title:    PropTypes.string,
      titulo:   PropTypes.string,
      thumbnail: PropTypes.string,
      genre:    PropTypes.string,
      platform: PropTypes.string,
    })
  ).isRequired,
  cargando:   PropTypes.bool.isRequired,
  error:      PropTypes.string,
  onEditar:   PropTypes.func,
  onEliminar: PropTypes.func,
};

GameGrid.defaultProps = {
  error:      null,
  onEditar:   () => {},
  onEliminar: () => {},
};

export default GameGrid;
