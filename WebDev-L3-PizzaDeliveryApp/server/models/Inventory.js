const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['base', 'sauce', 'cheese', 'vegetable'],
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 100,
  },
  threshold: {
    type: Number,
    default: 20,
    min: 0,
  },
  unit: {
    type: String,
    default: 'units',
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  image: {
    type: String,
    default: '',
  },
  available: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Virtual to check if stock is low
inventorySchema.virtual('isLowStock').get(function () {
  return this.quantity <= this.threshold;
});

// Ensure virtuals are included in JSON output
inventorySchema.set('toJSON', { virtuals: true });
inventorySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Inventory', inventorySchema);
