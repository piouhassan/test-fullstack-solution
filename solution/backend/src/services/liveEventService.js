const LiveEvent = require('../models/LiveEvent');
const { getRedisClient } = require('../config/redis');

const CACHE_TTL = 300; // 5 minutes pour les détails d'un événement
const CACHE_KEY_PREFIX = 'live_event:';

class LiveEventService {
  /**
   * Créer un nouvel événement live
   * @param {Object} eventData - Les données de l'événement
   */
  async createLiveEvent(eventData) {
    try {
      const event = new LiveEvent(eventData);
      await event.save();
      return event;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Récupérer une liste d'événements avec filtres et pagination
   * @param {Object} filters - Filtres (status, date, etc.)
   * @param {Object} options - Pagination (page, limit)
   */
  async getLiveEvents(filters = {}, options = {}) {
    try {
      const { page = 1, limit = 10 } = options;
      const skip = (page - 1) * limit;
      const query = {};

      // Construction dynamique de la requête
      if (filters.status) {
        query.status = filters.status;
      }

      if (filters.sellerId) {
        query['participants.sellerId'] = filters.sellerId;
      }

      // Exécuter la requête
      const events = await LiveEvent.find(query)
        .sort({ startTime: filters.status === 'ended' ? -1 : 1 }) // Tri chronologique pour venir, anti-chronologique pour passés
        .skip(skip)
        .limit(limit)
        .select('-products.salesCount -products.salesAmount -totalSales'); // Exclure les données sensibles par défaut

      const total = await LiveEvent.countDocuments(query);

      return {
        events,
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
   * Récupérer un événement par son ID avec mise en cache
   * @param {string} eventId 
   */
  async getLiveEventById(eventId) {
    try {
      const redis = getRedisClient();
      const cacheKey = `${CACHE_KEY_PREFIX}${eventId}`;

      // 1. Essayer de récupérer depuis le cache
      const cachedEvent = await redis.get(cacheKey);
      if (cachedEvent) {
        return JSON.parse(cachedEvent);
      }

      // 2. Si pas en cache, récupérer depuis MongoDB
      const event = await LiveEvent.findById(eventId);
      
      if (!event) {
        throw new Error('Live event not found');
      }

      // 3. Sauvegarder dans le cache
      await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(event));

      return event;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Mettre à jour un événement
   * @param {string} eventId 
   * @param {Object} updateData 
   */
  async updateLiveEvent(eventId, updateData) {
    try {
      const event = await LiveEvent.findByIdAndUpdate(
        eventId,
        { $set: updateData },
        { new: true, runValidators: true }
      );

      if (!event) {
        throw new Error('Live event not found');
      }

      // Invalider le cache
      await this.invalidateCache(eventId);

      return event;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Changer le statut d'un événement (ex: passer en "live" ou "ended")
   * Gère les effets de bord comme la définition de l'heure de fin.
   */
  async updateEventStatus(eventId, status) {
    try {
      const updatePayload = { status };

      // Si l'événement se termine, on enregistre la date de fin
      if (status === 'ended') {
        updatePayload.endTime = new Date();
      }

      const event = await LiveEvent.findByIdAndUpdate(
        eventId,
        { $set: updatePayload },
        { new: true }
      );

      if (!event) {
        throw new Error('Live event not found');
      }

      // Invalider le cache
      await this.invalidateCache(eventId);

      return event;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Ajouter un produit à un événement
   */
  async addProductToEvent(eventId, productData) {
    try {
      const event = await LiveEvent.findById(eventId);
      if (!event) throw new Error('Live event not found');

      // Vérifier si le produit existe déjà
      const productExists = event.products.some(p => p.productId === productData.productId);
      if (productExists) {
        throw new Error('Product already exists in this event');
      }

      event.products.push(productData);
      await event.save();

      await this.invalidateCache(eventId);
      return event;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Supprimer un événement
   */
  async deleteLiveEvent(eventId) {
    try {
      const event = await LiveEvent.findByIdAndDelete(eventId);
      
      if (!event) {
        throw new Error('Live event not found');
      }

      await this.invalidateCache(eventId);
      return { message: 'Event deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Utilitaire pour invalider le cache d'un événement spécifique
   */
  async invalidateCache(eventId) {
    try {
      const redis = getRedisClient();
      // Supprime les données de l'événement
      await redis.del(`${CACHE_KEY_PREFIX}${eventId}`);
      // Supprime aussi le cache des produits mis en avant géré par productFeatureService
      await redis.del(`featured_product:${eventId}`);
      // Supprime les stats mises en cache
      await redis.del(`live_event_stats:${eventId}`);
    } catch (error) {
      console.error('Redis invalidation error:', error);
      // On ne bloque pas l'exécution si Redis échoue
    }
  }
}

module.exports = new LiveEventService();