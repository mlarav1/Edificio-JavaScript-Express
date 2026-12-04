'use strict';

function getEnvString(key, defaultValue = '') {
  const raw = process.env[key];
  if (raw === undefined || raw === null) {
    return defaultValue;
  }
  const trimmed = String(raw).trim();
  return trimmed.length > 0 ? trimmed : defaultValue;
}

function getEnvInt(key, defaultValue) {
  const raw = getEnvString(key, '');
  if (!raw) {
    return defaultValue;
  }
  const parsed = Number.parseInt(raw, 10);
  return Number.isNaN(parsed) ? defaultValue : parsed;
}

function getEnvBoolean(key, defaultValue = false) {
  const raw = getEnvString(key, '').toLowerCase();
  if (!raw) {
    return defaultValue;
  }
  if (['true', '1', 'yes', 'si'].includes(raw)) {
    return true;
  }
  if (['false', '0', 'no'].includes(raw)) {
    return false;
  }
  return defaultValue;
}

module.exports = {
  getEnvString,
  getEnvInt,
  getEnvBoolean,
};
