require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');

const clearData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        await Product.deleteMany({});
        console.log('All products deleted');

        await Category.deleteMany({});
        console.log('All categories deleted');

        console.log('Database cleared successfully');
        process.exit(0);
    } catch (err) {
        console.error('Failed to clear database:', err);
        process.exit(1);
    }
};

clearData();
