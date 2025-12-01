const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { validateObjectId, validateParams, productFeatureSchemas } = require('../middleware/validation');

/**
 * @route   GET /api/products
 * @desc    Get all products across all events (paginated)
 * @access  Public
 */
router.get(
    '/products/all',
    productController.getProducts
);

/**
 * @route   GET /api/live-events/:eventId/products
 * @desc    Get paginated list of products for a specific event
 * @access  Public
 */
router.get(
    '/:eventId/products',
    validateObjectId('eventId'),
    productController.getProducts
);

/**
 * @route   POST /api/live-events/:eventId/products/:productId/feature
 * @desc    Feature a product
 * @access  Public (should be auth protected)
 */
router.post(
    '/:eventId/products/:productId/feature',
    validateObjectId('eventId'),
    validateParams(productFeatureSchemas.featureProduct),
    productController.featureProduct
);

/**
 * @route   DELETE /api/live-events/:eventId/products/:productId/feature
 * @desc    Unfeature a product
 * @access  Public (should be auth protected)
 */
router.delete(
    '/:eventId/products/:productId/feature',
    validateObjectId('eventId'),
    validateParams(productFeatureSchemas.unfeatureProduct),
    productController.unfeatureProduct
);

module.exports = router;