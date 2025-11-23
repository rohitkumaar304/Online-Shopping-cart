const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Product = require('../models/Product');
const User = require('../models/User');
const productList = require('../data/products');

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert products
    await Product.insertMany(productList);
    console.log(`Inserted ${productList.length} products`);

    // Create default users if they don't exist
    const adminUser = await User.findOne({ email: 'admin@megamart.com' });
    if (!adminUser) {
      const admin = new User({
        username: 'admin',
        email: 'admin@megamart.com',
        password: 'admin123'
      });
      await admin.save();
      console.log('Created admin user');
    }

    const testUser = await User.findOne({ email: 'user@megamart.com' });
    if (!testUser) {
      const user = new User({
        username: 'testuser',
        email: 'user@megamart.com',
        password: 'user123'
      });
      await user.save();
      console.log('Created test user');
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

