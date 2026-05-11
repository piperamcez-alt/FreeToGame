/**
 * FilterMenu.jsx
 * Barra de filtros: buscador, categorías y selectores de año/orden.
 */

import PropTypes from 'prop-types';
import SearchBar   from '../ui/SearchBar';
import CategoryBar from '../ui/CategoryBar';

function FilterMenu({
  busqueda, setBusqueda,
  orden,    setOrden,
  anio,     setAnio,
  aniosDisponibles,
  totalResultados,
  categoria, setCategoria,
}) {
  return (
    <div className="filter-menu">
      {/* Fila superior: buscador + selectores */}
      <div className="filter-menu__top-row">
        <div className="filter-menu__search">
          <SearchBar
            valor={busqueda}
            onChange={setBusqueda}
            totalResultados={totalResultados}
          />
        </div>

        <div className="filter-menu__controls">
          <div className="filter-control">
            <label htmlFor="filtro-anio" className="filter-label">📅 Año</label>
            <select
              id="filtro-anio"
              className="filter-select"
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
            >
              <option value="">Todos los años</option>
              {aniosDisponibles.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <div className="filter-control">
            <label htmlFor="orden-juegos" className="filter-label">⭐ Ordenar por</label>
            <select
              id="orden-juegos"
              className="filter-select"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="relevancia">Relevancia</option>
              <option value="mas-jugados">Más jugados</option>
              <option value="recientes">Más recientes</option>
              <option value="antiguos">Más antiguos</option>
              <option value="az">Alfabético (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Barra de categorías a ancho completo */}
      <div className="filter-menu__categories">
        <CategoryBar categoriaActiva={categoria} onCategoria={setCategoria} />
      </div>
    </div>
  );
}

FilterMenu.propTypes = {
  busqueda:         PropTypes.string.isRequired,
  setBusqueda:      PropTypes.func.isRequired,
  orden:            PropTypes.string.isRequired,
  setOrden:         PropTypes.func.isRequired,
  anio:             PropTypes.string.isRequired,
  setAnio:          PropTypes.func.isRequired,
  aniosDisponibles: PropTypes.arrayOf(PropTypes.string).isRequired,
  totalResultados:  PropTypes.number.isRequired,
  categoria:        PropTypes.string.isRequired,
  setCategoria:     PropTypes.func.isRequired,
};

export default FilterMenu;
