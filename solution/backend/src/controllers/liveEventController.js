const liveEventService = require('../services/liveEventService');

class LiveEventController {
  /**
   * GET /api/live-events
   * Récupérer la liste des événements avec pagination et filtres
   */
  async getLiveEvents(req, res, next) {
    try {
      const filters = {
        status: req.query.status,
        sellerId: req.query.sellerId ? parseInt(req.query.sellerId) : undefined
      };

      const options = {
        page: req.query.page,
        limit: req.query.limit
      };

      const result = await liveEventService.getLiveEvents(filters, options);

      res.status(200).json({
        success: true,
        data: result.events,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/live-events/:eventId
   * Récupérer un événement par son ID
   */
  async getLiveEventById(req, res, next) {
    try {
      const { eventId } = req.params;
      const event = await liveEventService.getLiveEventById(eventId);

      res.status(200).json({
        success: true,
        data: event
      });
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
   * POST /api/live-events
   * Créer un nouvel événement
   */
  async createLiveEvent(req, res, next) {
    try {
      const event = await liveEventService.createLiveEvent(req.body);

      res.status(201).json({
        success: true,
        data: event
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LiveEventController();
