/**
 * useGames.js
 * Hook personalizado que centraliza la lógica de estado de los juegos.
 * Gestiona: fetch de la API, CRUD local y persistencia en localStorage.
 */

import { useState, useEffect } from 'react';
import { sanitizeInput } from '../utils/sanitize';

const STORAGE_KEY = 'freetogame_local_games';
// El proxy de Vite redirige /api/* a freetogame.com evitando el bloqueo CORS.
const API_URL = '/api/games';

/** Lee y normaliza el estado persistido en localStorage */
function cargarDatosLocales() {
  try {
    const raw    = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;

    if (parsed && !Array.isArray(parsed)) {
      return {
        locales:  Array.isArray(parsed.locales)  ? parsed.locales  : [],
        editados: typeof parsed.editados === 'object' ? parsed.editados : {},
        borrados: Array.isArray(parsed.borrados) ? parsed.borrados : [],
      };
    }
    // Migración: si antes era un array plano
    if (Array.isArray(parsed)) return { locales: parsed, editados: {}, borrados: [] };
  } catch {
    console.warn('Error al leer localStorage, limpiando datos.');
  }
  return { locales: [], editados: {}, borrados: [] };
}

/**
 * useGames
 * @returns {Object} Estado y funciones para manejar el catálogo de juegos.
 */
export function useGames() {
  const [juegoApi,         setJuegosApi]         = useState([]);
  const [datosLocales,     setDatosLocales]       = useState(cargarDatosLocales);
  const [cargando,         setCargando]           = useState(true);
  const [error,            setError]              = useState(null);
  const [juegoEditando,    setJuegoEditando]      = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // ── Fetch de la API ──
  useEffect(() => {
    const controller = new AbortController();

    async function fetchJuegos() {
      try {
        setCargando(true);
        setError(null);

        const res  = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`Error HTTP ${res.status}: ${res.statusText}`);

        const datos = await res.json();
        if (!Array.isArray(datos)) throw new Error('Formato de datos inesperado de la API.');

        setJuegosApi(datos);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'No se pudo conectar con la API de juegos.');
          console.error('Error al obtener juegos:', err);
        }
      } finally {
        setCargando(false);
      }
    }

    fetchJuegos();
    return () => controller.abort();
  }, []);

  // ── Persistencia en localStorage ──
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(datosLocales));
    } catch (err) {
      console.error('Error al guardar en localStorage:', err);
    }
  }, [datosLocales]);

  // ── Validación ──
  function validarJuego({ titulo, genero, plataforma }, esEdicion = false) {
    if (!titulo || !genero || !plataforma) return 'Todos los campos son obligatorios.';
    if (titulo.length    < 2) return 'El título debe tener al menos 2 caracteres.';
    if (genero.length    < 2) return 'El género debe tener al menos 2 caracteres.';
    if (plataforma.length < 2) return 'La plataforma debe tener al menos 2 caracteres.';

    const tituloLow = titulo.toLowerCase();
    const duplicado = datosLocales.locales.some((j) => {
      const igual = j.title.toLowerCase() === tituloLow;
      return esEdicion ? igual && j.id !== juegoEditando?.id : igual;
    });

    if (duplicado) return `Ya existe un juego con el título "${titulo}".`;
    return null;
  }

  // ── CRUD ──
  function agregarJuego(datos) {
    const sanitizado = {
      titulo:    sanitizeInput(datos.titulo),
      genero:    sanitizeInput(datos.genero),
      plataforma: sanitizeInput(datos.plataforma),
    };

    const err = validarJuego(sanitizado);
    if (err) return err;

    const nuevo = {
      id:           `local_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      title:        sanitizado.titulo,
      genre:        sanitizado.genero,
      platform:     sanitizado.plataforma,
      esLocal:      true,
      fechaCreacion: new Date().toISOString(),
    };

    setDatosLocales((prev) => ({ ...prev, locales: [nuevo, ...prev.locales] }));
    return null;
  }

  function editarJuego(datos) {
    if (!juegoEditando) return 'No hay juego seleccionado para editar.';

    const sanitizado = {
      titulo:    sanitizeInput(datos.titulo),
      genero:    sanitizeInput(datos.genero),
      plataforma: sanitizeInput(datos.plataforma),
    };

    const err = validarJuego(sanitizado, true);
    if (err) return err;

    const id = juegoEditando.id;
    const cambios = {
      title:             sanitizado.titulo,
      genre:             sanitizado.genero,
      platform:          sanitizado.plataforma,
      fechaActualizacion: new Date().toISOString(),
    };

    setDatosLocales((prev) => {
      if (typeof id === 'string' && id.startsWith('local_')) {
        return {
          ...prev,
          locales: prev.locales.map((j) => j.id === id ? { ...j, ...cambios } : j),
        };
      }
      return {
        ...prev,
        editados: { ...prev.editados, [id]: { ...juegoEditando, ...cambios } },
      };
    });

    setJuegoEditando(null);
    setMostrarFormulario(false);
    return null;
  }

  function eliminarJuego(id) {
    setDatosLocales((prev) => {
      if (typeof id === 'string' && id.startsWith('local_')) {
        return { ...prev, locales: prev.locales.filter((j) => j.id !== id) };
      }
      return { ...prev, borrados: [...prev.borrados, id] };
    });
  }

  function iniciarEdicion(juego) {
    setJuegoEditando(juego);
    setMostrarFormulario(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelarEdicion() {
    setJuegoEditando(null);
    setMostrarFormulario(false);
  }

  // ── Lista combinada API + local ──
  function getJuegosCombinados() {
    const apiFiltrados  = juegoApi.filter((j) => !datosLocales.borrados.includes(j.id));
    const apiModificados = apiFiltrados.map((j) =>
      datosLocales.editados[j.id] ? { ...j, ...datosLocales.editados[j.id] } : j
    );
    return [...datosLocales.locales, ...apiModificados];
  }

  return {
    juegoApi: getJuegosCombinados(),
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
  };
}
