const productFeatureService = require('../services/productFeatureService');

class ProductFeatureController {
  /**
   * POST /api/live-events/:eventId/products/:productId/feature
   * Feature a product in a live event
   */
  async featureProduct(req, res, next) {
    try {
      const { eventId, productId } = req.params;
      const io = req.app.get('io');

      const result = await productFeatureService.featureProduct(
        eventId,
        parseInt(productId),
        io
      );

      res.status(200).json(result);
    } catch (error) {
      if (error.message.includes('not found') || error.message.includes('not currently live')) {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }

      if (error.message.includes('Product not found in this event')) {
        return res.status(400).json({
          success: false,
          message: error.message
        });
      }

      next(error);
    }
  }

  /**
   * DELETE /api/live-events/:eventId/products/:productId/feature
   * Unfeature a product in a live event
   */
  async unfeatureProduct(req, res, next) {
    try {
      const { eventId, productId } = req.params;
      const io = req.app.get('io');

      const result = await productFeatureService.unfeatureProduct(
        eventId,
        parseInt(productId),
        io
      );

      res.status(200).json(result);
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }

      if (error.message.includes('not currently featured')) {
        return res.status(400).json({
          success: false,
          message: error.message
        });
      }

      next(error);
    }
  }

  /**
   * GET /api/live-events/:eventId/products/featured
   * Get currently featured product
   */
  async getFeaturedProduct(req, res, next) {
    try {
      const { eventId } = req.params;

      const result = await productFeatureService.getFeaturedProduct(eventId);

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
}

module.exports = new ProductFeatureController();
