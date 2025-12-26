const { model } = require('mongoose');

const { PositionsSchema } = require('../schemas/PositionsSchemas.js');

const PositionsModel = new model("position", PositionsSchema);

module.exports = { PositionsModel };
