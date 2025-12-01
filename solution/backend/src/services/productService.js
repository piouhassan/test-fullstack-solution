const mongoose = require('mongoose');
const LiveEvent = require('../models/LiveEvent');

class ProductService {
    /**
     * Récupérer la liste des produits d'un événement avec pagination et filtres
     * @param {string} eventId - ID de l'événement (optionnel)
     * @param {Object} filters - Filtres (recherche par nom, etc.)
     * @param {Object} options - Pagination (page, limit)
     */
    async getProducts(eventId = null, filters = {}, options = {}) {
        try {
            const { page = 1, limit = 10 } = options;
            const skip = (page - 1) * limit;

            // Pipeline d'agrégation pour extraire et paginer les produits
            const pipeline = [];

            // 1. Si eventId est fourni, filtrer par événement spécifique
            if (eventId) {
                const eventIdObj = new mongoose.Types.ObjectId(eventId);
                pipeline.push({ $match: { _id: eventIdObj } });
            }

            // 2. Dérouler le tableau products pour avoir un document par produit
            pipeline.push({ $unwind: '$products' });

            // 3. Ajouter l'ID de l'événement pour référence
            pipeline.push({
                $addFields: {
                    'products.eventId': '$_id',
                    'products.eventTitle': '$title'
                }
            });

            // 4. Remplacer la racine par l'objet product pour simplifier
            pipeline.push({ $replaceRoot: { newRoot: '$products' } });

            // 5. Appliquer les filtres (recherche par nom)
            if (filters.search) {
                pipeline.push({
                    $match: {
                        name: { $regex: filters.search, $options: 'i' }
                    }
                });
            }

            // 6. Trier par date de création (ou autre critère)
            pipeline.push({ $sort: { productId: 1 } });

            // 7. Facet pour obtenir à la fois les données paginées et le total
            const facetStage = {
                $facet: {
                    data: [
                        { $skip: skip },
                        { $limit: parseInt(limit) }
                    ],
                    totalCount: [
                        { $count: 'count' }
                    ]
                }
            };
            pipeline.push(facetStage);

            const [result] = await LiveEvent.aggregate(pipeline);

            const products = result.data;
            const total = result.totalCount[0] ? result.totalCount[0].count : 0;

            return {
                products,
                pagination: {
                    total,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    pages: Math.ceil(total / limit)
                }
            };
        } catch (error) {
            throw error;
        }
    }

    /**
     * Récupérer tous les produits (méthode raccourcie)
     * @param {Object} filters - Filtres (recherche par nom, etc.)
     * @param {Object} options - Pagination (page, limit)
     */
    async getAllProducts(filters = {}, options = {}) {
        return this.getProducts(null, filters, options);
    }
}

module.exports = new ProductService();