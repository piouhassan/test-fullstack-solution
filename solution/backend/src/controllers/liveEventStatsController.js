const liveEventStatsService = require('../services/liveEventStatsService');

class LiveEventStatsController {
  /**
   * GET /api/live-events/:eventId/stats
   * Get comprehensive statistics for a live event
   */
  async getStats(req, res, next) {
    try {
      const { eventId } = req.params;

      const result = await liveEventStatsService.getLiveEventStats(eventId);

      res.status(200).json(result);
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }

      next(error);
    }
  }

  /**
   * GET /api/live-events/:eventId/stats/products
   * Get product statistics for a live event
   */
  async getProductStats(req, res, next) {
    try {
      const { eventId } = req.params;

      const result = await liveEventStatsService.getProductStats(eventId);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/live-events/:eventId/stats/invalidate
   * Invalidate stats cache for an event
   */
  async invalidateCache(req, res, next) {
    try {
      const { eventId } = req.params;

      const result = await liveEventStatsService.invalidateCache(eventId);

      res.status(200).json({
        success: true,
        message: 'Cache invalidated successfully'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LiveEventStatsController();
