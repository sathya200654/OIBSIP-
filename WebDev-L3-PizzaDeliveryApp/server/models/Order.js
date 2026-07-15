const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  base: {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    inventoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
  },
  sauce: {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    inventoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
  },
  cheese: {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    inventoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
  },
  vegetables: [{
    name: { type: String, required: true },
    price: { type: Number, required: true },
    inventoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
  }],
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  itemTotal: {
    type: Number,
    required: true,
  },
}, { _id: true });

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  items: {
    type: [orderItemSchema],
    required: true,
    validate: {
      validator: (v) => v.length > 0,
      message: 'Order must have at least one item',
    },
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    enum: ['Order Received', 'In Kitchen', 'Sent to Delivery', 'Delivered'],
    default: 'Order Received',
  },
  paymentId: {
    type: String,
    default: '',
  },
  razorpayOrderId: {
    type: String,
    default: '',
  },
  razorpaySignature: {
    type: String,
    default: '',
  },
  isPaid: {
    type: Boolean,
    default: false,
  },
  statusHistory: [{
    status: String,
    changedAt: { type: Date, default: Date.now },
  }],
}, {
  timestamps: true,
});

// Push initial status to history on creation
orderSchema.pre('save', function (next) {
  if (this.isNew) {
    this.statusHistory.push({ status: this.status, changedAt: new Date() });
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
