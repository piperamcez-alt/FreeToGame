/**
 * GameForm.jsx
 * Formulario reutilizable para agregar y editar juegos locales.
 */

import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { sanitizeInput } from '../../utils/sanitize';

function GameForm({ onGuardar, onCancelar, juegoEditando }) {
  const [campos,    setCampos]    = useState({ titulo: '', genero: '', plataforma: '' });
  const [errorForm, setErrorForm] = useState('');
  const [exito,     setExito]     = useState(false);

  const esEdicion = Boolean(juegoEditando);

  useEffect(() => {
    setCampos(
      juegoEditando
        ? { titulo: juegoEditando.titulo || '', genero: juegoEditando.genero || '', plataforma: juegoEditando.plataforma || '' }
        : { titulo: '', genero: '', plataforma: '' }
    );
    setErrorForm('');
    setExito(false);
  }, [juegoEditando]);

  const handleCambio = (e) => {
    const { name, value } = e.target;
    // Sanitizamos en tiempo real para dar feedback inmediato (límite de longitud)
    setCampos((prev) => ({ ...prev, [name]: sanitizeInput(value) }));
    setErrorForm('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorForm('');
    setExito(false);

    const error = onGuardar(campos);
    if (error) {
      setErrorForm(error);
    } else {
      setExito(true);
      if (!esEdicion) setCampos({ titulo: '', genero: '', plataforma: '' });
      setTimeout(() => setExito(false), 2000);
    }
  };

  return (
    <div className="game-form-wrapper">
      <div className="game-form-card">
        <div className="game-form-header">
          <div className="form-icon">{esEdicion ? '✏️' : '➕'}</div>
          <h2 className="game-form-title">
            {esEdicion ? `Editar: ${juegoEditando.titulo}` : 'Agregar nuevo juego'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {[
            { id: 'titulo',     label: '🎮 Título del juego', placeholder: 'Ej: Fortnite, Valorant...' },
            { id: 'genero',     label: '🏷️ Género',           placeholder: 'Ej: RPG, Shooter...' },
            { id: 'plataforma', label: '💻 Plataforma',        placeholder: 'Ej: PC, Web Browser...' },
          ].map(({ id, label, placeholder }) => (
            <div className="mb-3" key={id}>
              <label htmlFor={id} className="form-label form-label-custom">{label}</label>
              <input
                type="text"
                id={id}
                name={id}
                className="form-control form-control-custom"
                placeholder={placeholder}
                value={campos[id]}
                onChange={handleCambio}
                maxLength={200}
                autoComplete="off"
                aria-required="true"
              />
            </div>
          ))}

          {errorForm && (
            <div className="alert-error" role="alert" aria-live="assertive">
              ⚠️ {errorForm}
            </div>
          )}

          {exito && (
            <div className="alert-success" role="status" aria-live="polite">
              ✅ {esEdicion ? '¡Juego actualizado!' : '¡Juego agregado!'}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn-primary-custom">
              {esEdicion ? '💾 Guardar cambios' : '➕ Agregar juego'}
            </button>
            <button type="button" className="btn-secondary-custom" onClick={onCancelar}>
              ✖ Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

GameForm.propTypes = {
  onGuardar:     PropTypes.func.isRequired,
  onCancelar:    PropTypes.func.isRequired,
  juegoEditando: PropTypes.shape({
    id:        PropTypes.string.isRequired,
    titulo:    PropTypes.string.isRequired,
    genero:    PropTypes.string.isRequired,
    plataforma: PropTypes.string.isRequired,
  }),
};

GameForm.defaultProps = { juegoEditando: null };

export default GameForm;
