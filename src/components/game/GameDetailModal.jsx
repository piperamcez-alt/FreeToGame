/**
 * GameDetailModal.jsx
 * Modal de vista detallada de un juego.
 * Se abre al hacer clic en una GameCard.
 * Cierra con ✕, clic en el backdrop o tecla Escape.
 */

import { useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';

/** Formatea una fecha ISO al español */
function formatFecha(fecha) {
  if (!fecha) return null;
  return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

/** Fila de metadato: icono + etiqueta + valor */
function MetaRow({ icon, label, value }) {
  if (!value) return null;
  return (
    <div className="gdm-meta-row">
      <span className="gdm-meta-icon">{icon}</span>
      <span className="gdm-meta-label">{label}</span>
      <span className="gdm-meta-value">{value}</span>
    </div>
  );
}

MetaRow.propTypes = {
  icon:  PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
};

function GameDetailModal({ juego, onCerrar }) {
  const titulo      = juego.title      || juego.titulo     || 'Sin título';
  const genero      = juego.genre      || juego.genero     || 'Sin género';
  const plataforma  = juego.platform   || juego.plataforma || 'Sin plataforma';
  const descripcion = juego.short_description || juego.descripcion || null;
  const imagen      = juego.thumbnail  || null;
  const fecha       = juego.release_date || juego.fechaCreacion || null;
  const precio      = juego.esLocal    ? (juego.precio || 'Gratuito') : 'Gratis (F2P)';
  const url         = juego.game_url   || juego.freetogame_profile_url || null;

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onCerrar();
  }, [onCerrar]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  return (
    <div
      className="gdm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle del juego: ${titulo}`}
      onClick={onCerrar}
    >
      <div className="gdm-panel" onClick={(e) => e.stopPropagation()}>
        {/* Botón cerrar */}
        <button
          className="gdm-close"
          onClick={onCerrar}
          aria-label="Cerrar detalle del juego"
          title="Cerrar"
        >
          ✕
        </button>

        {/* Hero */}
        <div className="gdm-hero">
          {imagen ? (
            <img
              src={imagen}
              alt={`Imagen de ${titulo}`}
              className="gdm-hero__img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div
            className="gdm-hero__placeholder"
            style={{ display: imagen ? 'none' : 'flex' }}
            aria-hidden="true"
          >
            <span className="gdm-hero__placeholder-icon">🎮</span>
          </div>
          <div className="gdm-hero__overlay" aria-hidden="true" />
          <div className="gdm-hero__info">
            <h2 className="gdm-title">{titulo}</h2>
            <div className="gdm-hero__tags">
              <span className="tag tag--genre">🏷️ {genero}</span>
              <span className="tag tag--platform">💻 {plataforma}</span>
            </div>
          </div>
        </div>

        {/* Contenido */}
        <div className="gdm-body">
          {descripcion && (
            <div className="gdm-section">
              <h3 className="gdm-section-title">📖 Descripción</h3>
              <p className="gdm-description">{descripcion}</p>
            </div>
          )}

          <div className="gdm-section">
            <h3 className="gdm-section-title">ℹ️ Información</h3>
            <div className="gdm-meta-grid">
              <MetaRow icon="🏷️" label="Género"        value={genero} />
              <MetaRow icon="💻" label="Plataforma"    value={plataforma} />
              <MetaRow icon="💰" label="Precio"        value={precio} />
              <MetaRow icon="📅" label="Lanzamiento"   value={formatFecha(fecha)} />
              <MetaRow icon="🏢" label="Desarrollador" value={juego.developer} />
              <MetaRow icon="📦" label="Editor"        value={juego.publisher} />
            </div>
          </div>

          {url && (
            <div className="gdm-actions">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="gdm-btn-play"
              >
                🎮 Jugar gratis
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

GameDetailModal.propTypes = {
  juego: PropTypes.shape({
    id:                    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title:                 PropTypes.string,
    titulo:                PropTypes.string,
    genre:                 PropTypes.string,
    genero:                PropTypes.string,
    platform:              PropTypes.string,
    plataforma:            PropTypes.string,
    thumbnail:             PropTypes.string,
    short_description:     PropTypes.string,
    descripcion:           PropTypes.string,
    release_date:          PropTypes.string,
    fechaCreacion:         PropTypes.string,
    developer:             PropTypes.string,
    publisher:             PropTypes.string,
    game_url:              PropTypes.string,
    freetogame_profile_url: PropTypes.string,
    esLocal:               PropTypes.bool,
    precio:                PropTypes.string,
  }).isRequired,
  onCerrar: PropTypes.func.isRequired,
};

export default GameDetailModal;
