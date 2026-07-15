const Inventory = require('../models/Inventory');

// GET /api/pizzas/options
const getPizzaOptions = async (req, res) => {
  try {
    const items = await Inventory.find({ available: true, quantity: { $gt: 0 } }).sort('name');

    const options = {
      bases: items.filter(i => i.category === 'base'),
      sauces: items.filter(i => i.category === 'sauce'),
      cheeses: items.filter(i => i.category === 'cheese'),
      vegetables: items.filter(i => i.category === 'vegetable'),
    };

    res.json(options);
  } catch (error) {
    console.error('Get pizza options error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getPizzaOptions };
