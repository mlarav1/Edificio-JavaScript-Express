'use strict';

const { GetAllEdificiosUseCase } = require('../../ports/in/edificio/EdificioUseCases');
const { EdificioApplicationMapper } = require('../../mappers/EdificioApplicationMapper');

class GetAllEdificiosService extends GetAllEdificiosUseCase {
  constructor({ getAllEdificiosPort }) {
    super();
    this.getAllEdificiosPort = getAllEdificiosPort;
  }

  async execute(query = {}) {
    const edificios = await this.getAllEdificiosPort.getAll();
    const filtered =
      query && typeof query.ciudad === 'string' && query.ciudad.trim().length > 0
        ? edificios.filter(
            (e) => e.ubicacion.ciudad.toLowerCase() === query.ciudad.trim().toLowerCase()
          )
        : edificios;
    return EdificioApplicationMapper.toResponseList(filtered);
  }
}

module.exports = { GetAllEdificiosService };
