const Joi = require('joi');
const mongoose = require('mongoose');

/**
 * Validate MongoDB ObjectId
 */
const validateObjectId = (paramName) => {
  return (req, res, next) => {
    const id = req.params[paramName];

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName}: must be a valid MongoDB ObjectId`
      });
    }

    next();
  };
};

/**
 * Validate request body with Joi schema
 */
const validateBody = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    req.body = value;
    next();
  };
};

/**
 * Validate request params with Joi schema
 */
const validateParams = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.params, {
      abortEarly: false
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    req.params = value;
    next();
  };
};

/**
 * Validate request query with Joi schema
 */
const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    req.query = value;
    next();
  };
};

// Schemas for product feature routes
const productFeatureSchemas = {
  featureProduct: Joi.object({
    eventId: Joi.string().required(),
    productId: Joi.number().integer().positive().required()
  }),

  unfeatureProduct: Joi.object({
    eventId: Joi.string().required(),
    productId: Joi.number().integer().positive().required()
  }),

  getFeaturedProduct: Joi.object({
    eventId: Joi.string().required()
  })
};

module.exports = {
  validateObjectId,
  validateBody,
  validateParams,
  validateQuery,
  productFeatureSchemas
};
