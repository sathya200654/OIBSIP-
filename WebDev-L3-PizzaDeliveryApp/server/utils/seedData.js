const mongoose = require('mongoose');
const Inventory = require('../models/Inventory');
require('dotenv').config();

const seedItems = [
  // Pizza Bases
  { name: 'Classic Thin Crust', category: 'base', quantity: 100, price: 120, threshold: 20, image: '🫓' },
  { name: 'Hand Tossed', category: 'base', quantity: 100, price: 140, threshold: 20, image: '🍞' },
  { name: 'Cheese Burst', category: 'base', quantity: 100, price: 180, threshold: 20, image: '🧀' },
  { name: 'Whole Wheat', category: 'base', quantity: 100, price: 150, threshold: 20, image: '🌾' },
  { name: 'Gluten-Free', category: 'base', quantity: 100, price: 200, threshold: 20, image: '🌿' },

  // Sauces
  { name: 'Classic Tomato', category: 'sauce', quantity: 100, price: 30, threshold: 20, image: '🍅' },
  { name: 'Pesto Basil', category: 'sauce', quantity: 100, price: 50, threshold: 20, image: '🌿' },
  { name: 'BBQ', category: 'sauce', quantity: 100, price: 40, threshold: 20, image: '🔥' },
  { name: 'White Garlic', category: 'sauce', quantity: 100, price: 45, threshold: 20, image: '🧄' },
  { name: 'Spicy Arrabbiata', category: 'sauce', quantity: 100, price: 45, threshold: 20, image: '🌶️' },

  // Cheeses
  { name: 'Mozzarella', category: 'cheese', quantity: 100, price: 60, threshold: 20, image: '🧀' },
  { name: 'Cheddar', category: 'cheese', quantity: 100, price: 70, threshold: 20, image: '🧈' },
  { name: 'Parmesan', category: 'cheese', quantity: 100, price: 80, threshold: 20, image: '🫕' },

  // Vegetables
  { name: 'Onion', category: 'vegetable', quantity: 100, price: 20, threshold: 20, image: '🧅' },
  { name: 'Capsicum', category: 'vegetable', quantity: 100, price: 25, threshold: 20, image: '🫑' },
  { name: 'Mushroom', category: 'vegetable', quantity: 100, price: 35, threshold: 20, image: '🍄' },
  { name: 'Black Olive', category: 'vegetable', quantity: 100, price: 40, threshold: 20, image: '🫒' },
  { name: 'Tomato', category: 'vegetable', quantity: 100, price: 20, threshold: 20, image: '🍅' },
  { name: 'Sweet Corn', category: 'vegetable', quantity: 100, price: 25, threshold: 20, image: '🌽' },
  { name: 'Jalapeño', category: 'vegetable', quantity: 100, price: 30, threshold: 20, image: '🌶️' },
  { name: 'Spinach', category: 'vegetable', quantity: 100, price: 25, threshold: 20, image: '🥬' },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Check if data already exists
    const existingCount = await Inventory.countDocuments();
    if (existingCount > 0) {
      console.log(`ℹ️  Database already has ${existingCount} inventory items. Skipping seed.`);
      console.log('   To re-seed, clear the inventory collection first.');
      process.exit(0);
    }

    await Inventory.insertMany(seedItems);
    console.log(`🌱 Seeded ${seedItems.length} inventory items successfully!`);

    // Create default admin user
    const User = require('../models/User');
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (!existingAdmin) {
      await User.create({
        name: 'PEETZA Admin',
        email: 'admin@peetza.com',
        password: 'admin123',
        role: 'admin',
        isVerified: true,
      });
      console.log('👤 Default admin created: admin@peetza.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists. Skipping admin seed.');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
