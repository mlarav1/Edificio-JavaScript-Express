'use strict';

const crypto = require('node:crypto');
const jwt = require('jsonwebtoken');
const { TokenProviderPort } = require('../../../domain/ports/out/security/SecurityPorts');
const { getEnvString, getEnvInt } = require('../../../common/helpers/env.helper');

const FALLBACK_DEV_SECRET = 'development-only-jwt-secret-must-be-replaced-in-production-32b';

function resolveSigningSecret(rawSecret) {
  const candidate = rawSecret && rawSecret.trim().length > 0 ? rawSecret.trim() : FALLBACK_DEV_SECRET;
  if (candidate.length >= 32) {
    return candidate;
  }
  return crypto.createHash('sha256').update(candidate, 'utf8').digest('hex');
}

class JwtTokenAdapter extends TokenProviderPort {
  constructor({ secret, expirationSeconds } = {}) {
    super();
    this.secret = resolveSigningSecret(secret ?? getEnvString('JWT_SECRET', FALLBACK_DEV_SECRET));
    const resolvedExp = expirationSeconds ?? getEnvInt('JWT_EXPIRATION_SECONDS', 3600);
    this.expiresInSeconds = resolvedExp > 0 ? resolvedExp : 3600;
  }

  generate(userModel) {
    return jwt.sign(
      {
        role: userModel.role,
        email: userModel.email.value,
        name: userModel.name.value,
      },
      this.secret,
      {
        subject: userModel.id.value,
        expiresIn: this.expiresInSeconds,
        algorithm: 'HS256',
      }
    );
  }

  verify(token) {
    const decoded = jwt.verify(token, this.secret, { algorithms: ['HS256'] });
    return {
      userId: decoded.sub,
      role: decoded.role,
      email: decoded.email,
      name: decoded.name,
    };
  }

  expirationSeconds() {
    return this.expiresInSeconds;
  }
}

module.exports = { JwtTokenAdapter };
