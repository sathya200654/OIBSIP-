const Order = require('../models/Order');
const Inventory = require('../models/Inventory');

// POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, paymentId, razorpayOrderId, razorpaySignature } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must have at least one item.' });
    }

    // Decrement inventory for each item
    for (const item of items) {
      const qty = item.quantity || 1;

      // Decrement base
      if (item.base?.inventoryId) {
        await Inventory.findByIdAndUpdate(item.base.inventoryId, { $inc: { quantity: -qty } });
      }
      // Decrement sauce
      if (item.sauce?.inventoryId) {
        await Inventory.findByIdAndUpdate(item.sauce.inventoryId, { $inc: { quantity: -qty } });
      }
      // Decrement cheese
      if (item.cheese?.inventoryId) {
        await Inventory.findByIdAndUpdate(item.cheese.inventoryId, { $inc: { quantity: -qty } });
      }
      // Decrement vegetables
      if (item.vegetables && item.vegetables.length > 0) {
        for (const veg of item.vegetables) {
          if (veg.inventoryId) {
            await Inventory.findByIdAndUpdate(veg.inventoryId, { $inc: { quantity: -qty } });
          }
        }
      }
    }

    const order = await Order.create({
      user: req.user._id,
      items,
      totalAmount,
      paymentId: paymentId || '',
      razorpayOrderId: razorpayOrderId || '',
      razorpaySignature: razorpaySignature || '',
      isPaid: !!paymentId,
      status: 'Order Received',
    });

    const populatedOrder = await Order.findById(order._id).populate('user', 'name email');

    // Emit new order event to admin room via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.to('admin-room').emit('newOrder', populatedOrder);
    }

    res.status(201).json({ message: 'Order placed successfully!', order: populatedOrder });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error during order creation.' });
  }
};

// GET /api/orders/my-orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get my orders error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/orders (admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// PUT /api/orders/:id/status (admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Order Received', 'In Kitchen', 'Sent to Delivery', 'Delivered'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status.' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    order.status = status;
    order.statusHistory.push({ status, changedAt: new Date() });
    await order.save();

    // Emit status update to the user's room via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.to(`user-${order.user.toString()}`).emit('orderStatusUpdated', {
        orderId: order._id,
        status: order.status,
        statusHistory: order.statusHistory,
      });
    }

    res.json({ message: 'Order status updated.', order });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
