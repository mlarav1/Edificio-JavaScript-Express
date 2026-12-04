'use strict';

const crypto = require('node:crypto');

/**
 * Resuelve un identificador existente (limpiando espacios) o genera un UUID v4 nuevo si se omite.
 * @param {string|undefined|null} rawId
 * @returns {string}
 */
function resolveIdOrGenerate(rawId) {
  if (typeof rawId === 'string' && rawId.trim().length > 0) {
    return rawId.trim();
  }
  return crypto.randomUUID();
}

module.exports = {
  resolveIdOrGenerate,
};
