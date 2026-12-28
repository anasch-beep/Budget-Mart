const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.join(__dirname, '.env') });

const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');
const SessionBudget = require('./models/SessionBudget');
const CustomRequest = require('./models/CustomRequest');
const sampleProducts = require('./data/products');

const importData = async () => {
  await connectDB();

  await Promise.all([
    Product.deleteMany({}),
    Cart.deleteMany({}),
    Order.deleteMany({}),
    SessionBudget.deleteMany({}),
    CustomRequest.deleteMany({}),
    User.deleteMany({}),
  ]);

  const [adminPasswordHash, customerPasswordHash] = await Promise.all([
    User.hashPassword('Admin@123'),
    User.hashPassword('Customer@123'),
  ]);

  const createdUsers = await User.insertMany([
    {
      name: 'BudgetMart Admin',
      email: 'admin@budgetmart.com',
      passwordHash: adminPasswordHash,
      role: 'Admin',
    },
    {
      name: 'Ayesha Tariq',
      email: 'customer@budgetmart.com',
      passwordHash: customerPasswordHash,
      role: 'Customer',
    },
  ]);

  const adminUser = createdUsers[0];
  const productsWithOwner = sampleProducts.map((product) => ({
    ...product,
    createdBy: adminUser._id,
  }));

  const insertedProducts = await Product.insertMany(productsWithOwner);

  console.log(`Seeded ${createdUsers.length} users and ${insertedProducts.length} products.`);
  console.log('Admin login:    admin@budgetmart.com / Admin@123');
  console.log('Customer login: customer@budgetmart.com / Customer@123');

  await mongoose.connection.close();
  process.exit(0);
};

const destroyData = async () => {
  await connectDB();

  await Promise.all([
    Product.deleteMany({}),
    Cart.deleteMany({}),
    Order.deleteMany({}),
    SessionBudget.deleteMany({}),
    CustomRequest.deleteMany({}),
    User.deleteMany({}),
  ]);

  console.log('All Budget-Mart collections cleared.');
  await mongoose.connection.close();
  process.exit(0);
};

const run = async () => {
  try {
    if (process.argv[2] === '-d') {
      await destroyData();
    } else {
      await importData();
    }
  } catch (error) {
    console.error(`Seeder error: ${error.message}`);
    process.exit(1);
  }
};

run();
