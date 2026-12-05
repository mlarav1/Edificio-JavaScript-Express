'use strict';

class GetEdificioByIdQuery {
  constructor({ id }) {
    this.id = id;
    Object.freeze(this);
  }
}

class ListEdificiosQuery {
  constructor({ ciudad = null } = {}) {
    this.ciudad = ciudad;
    Object.freeze(this);
  }
}

class GetUserByIdQuery {
  constructor({ id }) {
    this.id = id;
    Object.freeze(this);
  }
}

class ListUsersQuery {
  constructor({ role = null } = {}) {
    this.role = role;
    Object.freeze(this);
  }
}

module.exports = {
  GetEdificioByIdQuery,
  ListEdificiosQuery,
  GetUserByIdQuery,
  ListUsersQuery,
};
