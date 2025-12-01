const LiveEvent = require('../models/LiveEvent');
const { getRedisClient } = require('../config/redis');

const CACHE_TTL = 300; // 5 minutes in seconds
const CACHE_KEY_PREFIX = 'featured_product:';

class ProductFeatureService {
  /**
   * Feature a product in a live event
   */
  async featureProduct(eventId, productId, io) {
    try {
      // Find the live event
      const event = await LiveEvent.findById(eventId);

      if (!event) {
        throw new Error('Live event not found');
      }

      // Check if event is active
      if (event.status !== 'live') {
        throw new Error('Event is not currently live');
      }

      // Find the product in the event
      const product = event.products.find(p => p.productId === productId);

      if (!product) {
        throw new Error('Product not found in this event');
      }

      // Update featured product
      event.featuredProduct = {
        productId: productId,
        featuredAt: new Date()
      };

      // Update product's featuredTime
      product.featuredTime = new Date();

      await event.save();

      // Cache the featured product
      const redis = getRedisClient();
      const cacheKey = `${CACHE_KEY_PREFIX}${eventId}`;
      await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify({
        productId,
        product: {
          productId: product.productId,
          name: product.name,
          price: product.price,
          salePrice: product.salePrice,
          thumbnail: product.thumbnail
        },
        featuredAt: event.featuredProduct.featuredAt
      }));

      // Emit Socket.io event
      if (io) {
        io.to(`live-event:${eventId}`).emit('product:featured', {
          eventId,
          productId,
          product: {
            productId: product.productId,
            name: product.name,
            price: product.price,
            salePrice: product.salePrice,
            thumbnail: product.thumbnail
          },
          featuredAt: event.featuredProduct.featuredAt
        });
      }

      return {
        success: true,
        data: {
          eventId,
          featuredProduct: {
            productId,
            product,
            featuredAt: event.featuredProduct.featuredAt
          }
        }
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Unfeature a product in a live event
   */
  async unfeatureProduct(eventId, productId, io) {
    try {
      // Find the live event
      const event = await LiveEvent.findById(eventId);

      if (!event) {
        throw new Error('Live event not found');
      }

      // Check if this product is currently featured
      if (!event.featuredProduct.productId || event.featuredProduct.productId !== productId) {
        throw new Error('This product is not currently featured');
      }

      // Remove featured product
      event.featuredProduct = {
        productId: null,
        featuredAt: null
      };

      await event.save();

      // Remove from cache
      const redis = getRedisClient();
      const cacheKey = `${CACHE_KEY_PREFIX}${eventId}`;
      await redis.del(cacheKey);

      // Emit Socket.io event
      if (io) {
        io.to(`live-event:${eventId}`).emit('product:unfeatured', {
          eventId,
          productId
        });
      }

      return {
        success: true,
        message: 'Product unfeatured successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get currently featured product
   */
  async getFeaturedProduct(eventId) {
    try {
      const redis = getRedisClient();
      const cacheKey = `${CACHE_KEY_PREFIX}${eventId}`;

      // Try to get from cache first
      const cachedData = await redis.get(cacheKey);

      if (cachedData) {
        return {
          success: true,
          data: JSON.parse(cachedData),
          source: 'cache'
        };
      }

      // If not in cache, get from database
      const event = await LiveEvent.findById(eventId);

      if (!event) {
        throw new Error('Live event not found');
      }

      if (!event.featuredProduct.productId) {
        return {
          success: true,
          data: null,
          message: 'No product currently featured'
        };
      }

      // Find the product details
      const product = event.products.find(
        p => p.productId === event.featuredProduct.productId
      );

      const featuredData = {
        productId: event.featuredProduct.productId,
        product: product ? {
          productId: product.productId,
          name: product.name,
          price: product.price,
          salePrice: product.salePrice,
          thumbnail: product.thumbnail
        } : null,
        featuredAt: event.featuredProduct.featuredAt
      };

      // Cache the result
      await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(featuredData));

      return {
        success: true,
        data: featuredData,
        source: 'database'
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new ProductFeatureService();
