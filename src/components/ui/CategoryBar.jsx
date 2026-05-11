/**
 * CategoryBar.jsx
 * Barra horizontal de filtrado por categoría de juego.
 * Muestra pills/botones para cada género disponible.
 */

import PropTypes from 'prop-types';

/** Categorías con icono y valor de género (coincide con genre de FreeToGame API) */
const CATEGORIAS = [
  { label: 'Todas',         valor: '',              icon: '🎮' },
  { label: 'Acción',        valor: 'Shooter',       icon: '🔫' },
  { label: 'Aventura',      valor: 'Adventure',     icon: '🗺️' },
  { label: 'RPG',           valor: 'RPG',            icon: '⚔️' },
  { label: 'Estrategia',    valor: 'Strategy',      icon: '🧠' },
  { label: 'Deportes',      valor: 'Sports',        icon: '⚽' },
  { label: 'Carreras',      valor: 'Racing',        icon: '🏎️' },
  { label: 'MMORPG',        valor: 'MMORPG',        icon: '🌍' },
  { label: 'Battle Royale', valor: 'Battle Royale', icon: '🪖' },
  { label: 'Lucha',         valor: 'Fighting',      icon: '🥊' },
  { label: 'Terror',        valor: 'Horror',        icon: '👻' },
  { label: 'Casual',        valor: 'Casual',        icon: '🎲' },
  { label: 'Simulación',    valor: 'Simulation',    icon: '🛸' },
  { label: 'Cartas',        valor: 'Card Game',     icon: '🃏' },
];

function CategoryBar({ categoriaActiva, onCategoria }) {
  return (
    <nav className="category-bar" aria-label="Filtrar por categoría">
      <div className="category-bar__track">
        {CATEGORIAS.map(({ label, valor, icon }) => {
          const activa = categoriaActiva === valor;
          return (
            <button
              key={valor === '' ? '__todas__' : valor}
              className={`category-pill${activa ? ' category-pill--active' : ''}`}
              onClick={() => onCategoria(valor)}
              aria-pressed={activa}
              title={label}
            >
              <span className="category-pill__icon">{icon}</span>
              <span className="category-pill__label">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

CategoryBar.propTypes = {
  categoriaActiva: PropTypes.string.isRequired,
  onCategoria:     PropTypes.func.isRequired,
};

export default CategoryBar;
