const Joi = require('joi');

const createStoreSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  email: Joi.string().email().optional().allow('', null),
  address: Joi.string().max(400).optional().allow('', null),
  owner_user_id: Joi.number().integer().optional().allow(null)
});

module.exports = { createStoreSchema };
