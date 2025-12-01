require('dotenv').config();
const mongoose = require('mongoose');
const LiveEvent = require('../models/LiveEvent');
const Order = require('../models/Order');


const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await LiveEvent.deleteMany({});
    await Order.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create a live event
    const liveEvent = await LiveEvent.create({
      title: 'Vente Flash - Mode Été 2025',
      description: 'Découvrez notre collection été avec des réductions incroyables !',
      startTime: new Date(),
      status: 'live',
      participants: [
        {
          sellerId: 123,
          storeName: 'Fashion Store',
          sellerName: 'Marie Dupont',
          status: 'active'
        },
        {
          sellerId: 456,
          storeName: 'Style Boutique',
          sellerName: 'Jean Martin',
          status: 'active'
        }
      ],
      products: [
        {
          productId: 1001,
          name: 'Robe d\'été fleurie',
          price: 59.99,
          salePrice: 39.99,
          thumbnail: 'https://picsum.photos/seed/product1/400/400',
          salesCount: 0,
          salesAmount: 0
        },
        {
          productId: 1002,
          name: 'Short en jean délavé',
          price: 45.00,
          salePrice: 29.99,
          thumbnail: 'https://picsum.photos/seed/product2/400/400',
          salesCount: 0,
          salesAmount: 0
        },
        {
          productId: 1003,
          name: 'T-shirt basique blanc',
          price: 19.99,
          salePrice: 12.99,
          thumbnail: 'https://picsum.photos/seed/product3/400/400',
          salesCount: 0,
          salesAmount: 0
        },
        {
          productId: 1004,
          name: 'Sandales en cuir',
          price: 69.99,
          salePrice: 49.99,
          thumbnail: 'https://picsum.photos/seed/product4/400/400',
          salesCount: 0,
          salesAmount: 0
        },
        {
          productId: 1005,
          name: 'Lunettes de soleil vintage',
          price: 35.00,
          salePrice: 24.99,
          thumbnail: 'https://picsum.photos/seed/product5/400/400',
          salesCount: 0,
          salesAmount: 0
        }
      ],
      viewerCount: 150,
      totalSales: 0
    });

    console.log(`✅ Created live event: ${liveEvent._id}`);
    console.log(`   Title: ${liveEvent.title}`);
    console.log(`   Status: ${liveEvent.status}`);
    console.log(`   Products: ${liveEvent.products.length}`);

    // Create some sample orders
    const orders = await Order.insertMany([
      {
        orderId: 'ORD-001',
        liveEventId: liveEvent._id,
        sellerId: 123,
        userId: 789,
        items: [
          {
            productId: 1001,
            quantity: 1,
            price: 39.99
          }
        ],
        total: 39.99,
        status: 'completed'
      },
      {
        orderId: 'ORD-002',
        liveEventId: liveEvent._id,
        sellerId: 123,
        userId: 790,
        items: [
          {
            productId: 1002,
            quantity: 2,
            price: 29.99
          }
        ],
        total: 59.98,
        status: 'completed'
      },
      {
        orderId: 'ORD-003',
        liveEventId: liveEvent._id,
        sellerId: 456,
        userId: 791,
        items: [
          {
            productId: 1003,
            quantity: 3,
            price: 12.99
          }
        ],
        total: 38.97,
        status: 'completed'
      }
    ]);

    console.log(`✅ Created ${orders.length} sample orders`);

    // Create a scheduled event
    const scheduledEvent = await LiveEvent.create({
      title: 'Vente Électronique - À venir',
      description: 'Préparez-vous pour nos offres électroniques',
      startTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      status: 'scheduled',
      participants: [
        {
          sellerId: 999,
          storeName: 'Tech Store',
          sellerName: 'Sophie Bernard',
          status: 'active'
        }
      ],
      products: [
        {
          productId: 2001,
          name: 'Écouteurs Bluetooth',
          price: 89.99,
          salePrice: 69.99,
          thumbnail: 'https://picsum.photos/seed/product6/400/400'
        }
      ],
      viewerCount: 0,
      totalSales: 0
    });

    console.log(`✅ Created scheduled event: ${scheduledEvent._id}`);

    console.log('\n📋 Summary:');
    console.log(`   Live Event ID: ${liveEvent._id}`);
    console.log(`   Use this ID to test the API endpoints!`);
    console.log(`\n   Example curl commands:`);
    console.log(`   # Feature a product:`);
    console.log(`   curl -X POST http://localhost:4000/api/live-events/${liveEvent._id}/products/1001/feature`);
    console.log(`\n   # Get featured product:`);
    console.log(`   curl http://localhost:4000/api/live-events/${liveEvent._id}/products/featured`);
    console.log(`\n   # Unfeature a product:`);
    console.log(`   curl -X DELETE http://localhost:4000/api/live-events/${liveEvent._id}/products/1001/feature`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
