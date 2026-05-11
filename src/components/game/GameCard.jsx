/**
 * GameCard.jsx
 * Tarjeta de juego. Al hacer clic abre el modal de detalle.
 * Los botones Editar/Eliminar son exclusivos para juegos locales.
 */

import { useState } from 'react';
import PropTypes from 'prop-types';
import GameDetailModal from './GameDetailModal';

function GameCard({ juego, esLocal, onEditar, onEliminar }) {
  const [confirmando,  setConfirmando]  = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);

  const titulo     = juego.title    || juego.titulo    || 'Sin título';
  const genero     = juego.genre    || juego.genero    || 'Sin género';
  const plataforma = juego.platform || juego.plataforma || 'Sin plataforma';
  const imagenSrc  = juego.thumbnail || null;

  const abrirModal   = () => { if (!confirmando) setModalAbierto(true); };
  const cerrarModal  = () => setModalAbierto(false);

  const handleEditar  = (e) => { e.stopPropagation(); onEditar(juego); };
  const handleEliminar = (e) => { e.stopPropagation(); setConfirmando(true); };
  const confirmarEliminar = (e) => { e.stopPropagation(); setConfirmando(false); onEliminar(juego.id); };
  const cancelarEliminar  = (e) => { e.stopPropagation(); setConfirmando(false); };

  return (
    <>
      <div
        className={`game-card${esLocal ? ' game-card--local' : ''}`}
        onClick={abrirModal}
        role="button"
        tabIndex={0}
        aria-label={`Ver detalles de ${titulo}`}
        onKeyDown={(e) => e.key === 'Enter' && abrirModal()}
      >
        {/* Imagen */}
        <div className="game-card__image-wrapper">
          {imagenSrc && (
            <img
              src={imagenSrc}
              alt={`Captura de ${titulo}`}
              className="game-card__image"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          )}
          <div
            className="game-card__placeholder"
            style={{ display: imagenSrc ? 'none' : 'flex' }}
            aria-hidden="true"
          >
            <span className="placeholder-icon">🎮</span>
            <span className="placeholder-text">Sin imagen</span>
          </div>
        </div>

        {/* Contenido */}
        <div className="game-card__body">
          <h3 className="game-card__title" title={titulo}>{titulo}</h3>

          <div className="game-card__tags">
            <span className="tag tag--genre">🏷️ {genero}</span>
            <span className="tag tag--platform">💻 {plataforma}</span>
          </div>

          {juego.short_description && (
            <p className="game-card__description">{juego.short_description}</p>
          )}

          {esLocal && juego.fechaCreacion && (
            <p className="game-card__date">
              📅 {new Date(juego.fechaCreacion).toLocaleDateString('es-ES')}
            </p>
          )}

          <p className="game-card__hint">🔍 Clic para ver detalles</p>
        </div>

        {/* Acciones (solo juegos locales) */}
        {esLocal && (
          <div className="game-card__actions">
            {!confirmando ? (
              <>
                <button className="btn-edit" onClick={handleEditar} aria-label={`Editar ${titulo}`}>
                  ✏️ Editar
                </button>
                <button className="btn-delete" onClick={handleEliminar} aria-label={`Eliminar ${titulo}`}>
                  🗑️ Eliminar
                </button>
              </>
            ) : (
              <div className="confirm-delete" role="alertdialog">
                <p className="confirm-delete__text">¿Eliminar &quot;{titulo}&quot;?</p>
                <div className="confirm-delete__buttons">
                  <button className="btn-confirm-yes" onClick={confirmarEliminar}>✅ Sí</button>
                  <button className="btn-confirm-no"  onClick={cancelarEliminar}>✖ No</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {modalAbierto && <GameDetailModal juego={juego} onCerrar={cerrarModal} />}
    </>
  );
}

GameCard.propTypes = {
  juego: PropTypes.shape({
    id:                PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title:             PropTypes.string,
    titulo:            PropTypes.string,
    genre:             PropTypes.string,
    genero:            PropTypes.string,
    platform:          PropTypes.string,
    plataforma:        PropTypes.string,
    thumbnail:         PropTypes.string,
    short_description: PropTypes.string,
    fechaCreacion:     PropTypes.string,
    esLocal:           PropTypes.bool,
  }).isRequired,
  esLocal:    PropTypes.bool.isRequired,
  onEditar:   PropTypes.func,
  onEliminar: PropTypes.func,
};

GameCard.defaultProps = {
  onEditar:   () => {},
  onEliminar: () => {},
};

export default GameCard;
