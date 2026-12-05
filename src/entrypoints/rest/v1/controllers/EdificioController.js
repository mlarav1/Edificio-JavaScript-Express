'use strict';

const { EdificioRestMapper } = require('../mappers/RestMappers');

class EdificioController {
  constructor({
    createEdificioUseCase,
    updateEdificioUseCase,
    deleteEdificioUseCase,
    getEdificioByIdUseCase,
    getAllEdificiosUseCase,
  }) {
    this.createEdificioUseCase = createEdificioUseCase;
    this.updateEdificioUseCase = updateEdificioUseCase;
    this.deleteEdificioUseCase = deleteEdificioUseCase;
    this.getEdificioByIdUseCase = getEdificioByIdUseCase;
    this.getAllEdificiosUseCase = getAllEdificiosUseCase;
  }

  async create(req, res) {
    const command = EdificioRestMapper.toCreateCommand(req.body);
    const created = await this.createEdificioUseCase.execute(command);
    return res.status(201).json(EdificioRestMapper.toResponse(created));
  }

  async getAll(req, res) {
    const query = EdificioRestMapper.toListQuery(req.query);
    const edificios = await this.getAllEdificiosUseCase.execute(query);
    return res.status(200).json(EdificioRestMapper.toResponseList(edificios));
  }

  async getById(req, res) {
    const query = EdificioRestMapper.toGetByIdQuery(req.params.id);
    const edificio = await this.getEdificioByIdUseCase.execute(query);
    return res.status(200).json(EdificioRestMapper.toResponse(edificio));
  }

  async update(req, res) {
    const command = EdificioRestMapper.toUpdateCommand(req.params.id, req.body);
    const updated = await this.updateEdificioUseCase.execute(command);
    return res.status(200).json(EdificioRestMapper.toResponse(updated));
  }

  async delete(req, res) {
    const command = EdificioRestMapper.toDeleteCommand(req.params.id);
    await this.deleteEdificioUseCase.execute(command);
    return res.status(204).send();
  }
}

module.exports = { EdificioController };
