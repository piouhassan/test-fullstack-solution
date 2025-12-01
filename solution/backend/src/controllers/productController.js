const productService = require('../services/productService');
const productFeatureService = require('../services/productFeatureService');

class ProductController {
    /**
     * GET /api/live-events/:eventId/products
     * Récupérer la liste des produits d'un événement avec pagination
     * GET /api/products
     * Récupérer tous les produits (sans eventId)
     */
    async getProducts(req, res, next) {
        try {
            const { eventId } = req.params;
            const filters = {
                search: req.query.search
            };

            const options = {
                page: req.query.page || 1,
                limit: req.query.limit || 20
            };

            let result;

            // Si eventId est fourni, récupérer les produits de l'événement
            // Sinon, récupérer tous les produits
            if (eventId) {
                result = await productService.getProducts(eventId, filters, options);
            } else {
                result = await productService.getAllProducts(filters, options);
            }

            res.status(200).json({
                success: true,
                data: result.products,
                pagination: result.pagination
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
     * POST /api/live-events/:eventId/products/:productId/feature
     * Mettre un produit en avant (Feature)
     */
    async featureProduct(req, res, next) {
        try {
            const { eventId, productId } = req.params;
            const io = req.app.get('io');

            // Utilisation du service existant pour la logique métier complexe (Socket.io, Cache)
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
            next(error);
        }
    }

    /**
     * DELETE /api/live-events/:eventId/products/:productId/feature
     * Retirer la mise en avant d'un produit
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
            next(error);
        }
    }
}

module.exports = new ProductController();