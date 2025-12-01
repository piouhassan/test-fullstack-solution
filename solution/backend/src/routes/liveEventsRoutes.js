const express = require('express');
const router = express.Router();
const liveEventController = require('../controllers/liveEventController');
const { validateObjectId } = require('../middleware/validation');

/**
 * @route   GET /api/live-events
 * @desc    Get all live events with filters
 * @access  Public
 */
router.get('/', liveEventController.getLiveEvents);

/**
 * @route   POST /api/live-events
 * @desc    Create a new live event
 * @access  Public (should be protected in production)
 */
router.post('/', liveEventController.createLiveEvent);

/**
 * @route   GET /api/live-events/:eventId
 * @desc    Get live event by ID
 * @access  Public
 */
router.get('/:eventId', validateObjectId('eventId'), liveEventController.getLiveEventById);

module.exports = router;