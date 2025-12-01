const express = require('express');
const router = express.Router();
const productFeatureController = require('../controllers/productFeatureController');
const { validateObjectId, validateParams, productFeatureSchemas } = require('../middleware/validation');

/**
 * @route   POST /api/live-events/:eventId/products/:productId/feature
 * @desc    Feature a product in a live event
 * @access  Public (should be protected with auth in production)
 */
router.post(
  '/:eventId/products/:productId/feature',
  validateObjectId('eventId'),
  validateParams(productFeatureSchemas.featureProduct),
  productFeatureController.featureProduct
);

/**
 * @route   DELETE /api/live-events/:eventId/products/:productId/feature
 * @desc    Unfeature a product in a live event
 * @access  Public (should be protected with auth in production)
 */
router.delete(
  '/:eventId/products/:productId/feature',
  validateObjectId('eventId'),
  validateParams(productFeatureSchemas.unfeatureProduct),
  productFeatureController.unfeatureProduct
);

/**
 * @route   GET /api/live-events/:eventId/products/featured
 * @desc    Get currently featured product
 * @access  Public
 */
router.get(
  '/:eventId/products/featured',
  validateObjectId('eventId'),
  validateParams(productFeatureSchemas.getFeaturedProduct),
  productFeatureController.getFeaturedProduct
);

module.exports = router;
