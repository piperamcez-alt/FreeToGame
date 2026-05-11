/**
 * sanitize.js
 * Utilidades de sanitización para prevenir XSS.
 * Elimina etiquetas HTML y limita la longitud del input de usuario.
 */

/**
 * Elimina etiquetas HTML de una cadena.
 * @param {string} str
 * @returns {string}
 */
function stripTags(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/<[^>]*>/g, '');
}

/**
 * Sanitiza un campo de texto: elimina tags, recorta espacios y limita longitud.
 * @param {string} str
 * @param {number} [maxLength=200]
 * @returns {string}
 */
export function sanitizeInput(str, maxLength = 200) {
  if (typeof str !== 'string') return '';
  return stripTags(str).trim().slice(0, maxLength);
}
