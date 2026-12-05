'use strict';

const { HealthRestResponse } = require('../dto/response/RestResponses');

class HealthController {
  getHealth(_req, res) {
    return res.status(200).json(new HealthRestResponse());
  }
}

module.exports = { HealthController };
