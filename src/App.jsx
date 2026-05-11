/**
 * App.jsx
 * Componente raíz. Orquesta el catálogo de juegos:
 * filtros, ordenamiento, CRUD y modal de detalle.
 */

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import { useState, useMemo } from 'react';
import { useGames }   from './hooks/useGames';
import FilterMenu     from './components/game/FilterMenu';
import GameGrid       from './components/game/GameGrid';
import GameForm       from './components/game/GameForm';

function App() {
  const {
    juegoApi,
    cargando,
    error,
    juegoEditando,
    mostrarFormulario,
    setMostrarFormulario,
    agregarJuego,
    editarJuego,
    eliminarJuego,
    iniciarEdicion,
    cancelarEdicion,
  } = useGames();

  // ── Estados de filtrado ──
  const [busqueda,  setBusqueda]  = useState('');
  const [orden,     setOrden]     = useState('relevancia');
  const [anio,      setAnio]      = useState('');
  const [categoria, setCategoria] = useState('');

  // ── Años disponibles para el selector ──
  const aniosDisponibles = useMemo(() => {
    const set = new Set();
    juegoApi.forEach((j) => {
      const year = j.release_date?.split('-')[0];
      if (year && !isNaN(year)) set.add(year);
    });
    return Array.from(set).sort((a, b) => b - a);
  }, [juegoApi]);

  // ── Lista filtrada y ordenada ──
  const juegosFiltrados = useMemo(() => {
    let lista = [...juegoApi];

    if (busqueda.trim()) {
      const q = busqueda.toLowerCase().trim();
      lista = lista.filter((j) => (j.title || j.titulo || '').toLowerCase().includes(q));
    }

    if (categoria) {
      lista = lista.filter((j) => j.genre?.toLowerCase() === categoria.toLowerCase());
    }

    if (anio) {
      lista = lista.filter((j) => j.release_date?.startsWith(anio));
    }

    switch (orden) {
      case 'mas-jugados': lista.sort((a, b) => a.id - b.id);                                              break;
      case 'recientes':   lista.sort((a, b) => new Date(b.release_date || 0) - new Date(a.release_date || 0)); break;
      case 'antiguos':    lista.sort((a, b) => new Date(a.release_date || 0) - new Date(b.release_date || 0)); break;
      case 'az':          lista.sort((a, b) => (a.title || '').localeCompare(b.title || ''));             break;
      default: break;
    }

    return lista;
  }, [juegoApi, busqueda, categoria, anio, orden]);

  const handleGuardar = (datos) => juegoEditando ? editarJuego(datos) : agregarJuego(datos);

  const toggleFormulario = () => mostrarFormulario ? cancelarEdicion() : setMostrarFormulario(true);

  return (
    <div className="app-wrapper">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-logo" aria-hidden="true">🎮</div>
          <div>
            <h1 className="header-title">FreeToGame Catálogo</h1>
            <p className="header-subtitle">Explora juegos gratuitos de todo el mundo</p>
          </div>
        </div>

        <div className="header-stats">
          <div className="stat-chip">
            <span className="stat-number">{juegoApi.length}</span>
            <span className="stat-label">Total Juegos</span>
          </div>
          <button
            className="btn-toggle-form"
            onClick={toggleFormulario}
            aria-expanded={mostrarFormulario}
            aria-controls="game-form-section"
            style={{ marginLeft: '1rem' }}
          >
            {mostrarFormulario ? '✖ Cerrar formulario' : '➕ Agregar juego'}
          </button>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="app-main container-fluid">
        {mostrarFormulario && (
          <div id="game-form-section">
            <GameForm
              onGuardar={handleGuardar}
              onCancelar={cancelarEdicion}
              juegoEditando={juegoEditando}
            />
          </div>
        )}

        <section className="section-api">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-title__icon">🌐</span>
              Juegos gratuitos
            </h2>
            {!cargando && !error && (
              <span className="results-count">{juegosFiltrados.length} juegos encontrados</span>
            )}
          </div>

          {!cargando && !error && (
            <FilterMenu
              busqueda={busqueda}    setBusqueda={setBusqueda}
              orden={orden}          setOrden={setOrden}
              anio={anio}            setAnio={setAnio}
              aniosDisponibles={aniosDisponibles}
              totalResultados={juegosFiltrados.length}
              categoria={categoria}  setCategoria={setCategoria}
            />
          )}

          <GameGrid
            juegos={juegosFiltrados}
            cargando={cargando}
            error={error}
            onEditar={iniciarEdicion}
            onEliminar={eliminarJuego}
          />
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <p>
          Datos de{' '}
          <a href="https://www.freetogame.com" target="_blank" rel="noopener noreferrer" className="footer-link">
            FreeToGame.com
          </a>
          {' '}· Construido con React + Vite
        </p>
      </footer>
    </div>
  );
}

export default App;
