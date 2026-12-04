'use strict';

class DomainEvent {
  constructor(eventName, aggregateId, payload = {}) {
    this.eventName = eventName;
    this.aggregateId = aggregateId;
    this.occurredOn = new Date().toISOString();
    this.payload = Object.freeze({ ...payload });
    Object.freeze(this);
  }
}

class EdificioCreatedEvent extends DomainEvent {
  constructor(edificio) {
    super('edificio.created', edificio.id.value, {
      nombre: edificio.nombre.value,
      ciudad: edificio.ubicacion.ciudad,
    });
  }
}

class EdificioUpdatedEvent extends DomainEvent {
  constructor(edificio) {
    super('edificio.updated', edificio.id.value, {
      nombre: edificio.nombre.value,
      ciudad: edificio.ubicacion.ciudad,
    });
  }
}

class EdificioDeletedEvent extends DomainEvent {
  constructor(edificioId) {
    super('edificio.deleted', edificioId.value);
  }
}

class UserCreatedEvent extends DomainEvent {
  constructor(user) {
    super('user.created', user.id.value, {
      email: user.email.value,
      role: user.role,
    });
  }
}

class UserUpdatedEvent extends DomainEvent {
  constructor(user) {
    super('user.updated', user.id.value, {
      email: user.email.value,
      role: user.role,
      status: user.status,
    });
  }
}

class UserDeletedEvent extends DomainEvent {
  constructor(userId) {
    super('user.deleted', userId.value);
  }
}

module.exports = {
  DomainEvent,
  EdificioCreatedEvent,
  EdificioUpdatedEvent,
  EdificioDeletedEvent,
  UserCreatedEvent,
  UserUpdatedEvent,
  UserDeletedEvent,
};
