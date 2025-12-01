const mongoose = require('mongoose');

const LiveEventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date
  },
  status: {
    type: String,
    enum: ['scheduled', 'live', 'ended'],
    default: 'scheduled'
  },
  participants: [{
    sellerId: {
      type: Number,
      required: true
    },
    storeName: {
      type: String,
      required: true
    },
    sellerName: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  }],
  products: [{
    productId: {
      type: Number,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    salePrice: {
      type: Number
    },
    thumbnail: {
      type: String
    },
    featuredTime: {
      type: Date,
      default: null
    },
    salesCount: {
      type: Number,
      default: 0
    },
    salesAmount: {
      type: Number,
      default: 0
    }
  }],
  featuredProduct: {
    productId: {
      type: Number,
      default: null
    },
    featuredAt: {
      type: Date,
      default: null
    }
  },
  viewerCount: {
    type: Number,
    default: 0
  },
  totalSales: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for better query performance
LiveEventSchema.index({ status: 1, startTime: -1 });
LiveEventSchema.index({ 'participants.sellerId': 1 });
LiveEventSchema.index({ 'products.productId': 1 });

module.exports = mongoose.model('LiveEvent', LiveEventSchema);
