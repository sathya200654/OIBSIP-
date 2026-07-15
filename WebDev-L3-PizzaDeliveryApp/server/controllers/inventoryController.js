const Inventory = require('../models/Inventory');

// GET /api/inventory
const getAllInventory = async (req, res) => {
  try {
    const items = await Inventory.find().sort('category name');
    res.json(items);
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// PUT /api/inventory/:id
const updateStock = async (req, res) => {
  try {
    const { quantity } = req.body;
    const item = await Inventory.findByIdAndUpdate(
      req.params.id,
      { quantity: Number(quantity) },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found.' });
    }

    res.json({ message: 'Stock updated successfully.', item });
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// PUT /api/inventory/:id/threshold
const updateThreshold = async (req, res) => {
  try {
    const { threshold } = req.body;
    const item = await Inventory.findByIdAndUpdate(
      req.params.id,
      { threshold: Number(threshold) },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found.' });
    }

    res.json({ message: 'Threshold updated successfully.', item });
  } catch (error) {
    console.error('Update threshold error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getAllInventory, updateStock, updateThreshold };
