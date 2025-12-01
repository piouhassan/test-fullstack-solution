const express = require('express');
const router = express.Router();
const liveEventStatsController = require('../controllers/liveEventStatsController');
const { validateObjectId } = require('../middleware/validation');
const advancedRateLimiter = require("../middleware/advancedRateLimiter");

/**
 * @route   GET /api/live-events/:eventId/stats
 * @desc    Get comprehensive statistics for a live event
 * @access  Public
 */
router.get(
  '/:eventId/stats',
  advancedRateLimiter('strict'),
  validateObjectId('eventId'),
  liveEventStatsController.getStats
);

/**
 * @route   GET /api/live-events/:eventId/stats/products
 * @desc    Get product statistics for a live event
 * @access  Public
 */
router.get(
  '/:eventId/stats/products',
    advancedRateLimiter('normal'),
  validateObjectId('eventId'),
  liveEventStatsController.getProductStats
);

/**
 * @route   POST /api/live-events/:eventId/stats/invalidate
 * @desc    Invalidate stats cache for an event
 * @access  Admin (should be protected with auth in production)
 */
router.post(
  '/:eventId/stats/invalidate',
    advancedRateLimiter('loose'),
  validateObjectId('eventId'),
  liveEventStatsController.invalidateCache
);

module.exports = router;
