require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');

const migrate = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const categories = await Category.find();
        const categoryMap = {};
        categories.forEach(cat => {
            categoryMap[cat.name.toLowerCase()] = cat._id;
        });

        const products = await Product.find();
        console.log(`Found ${products.length} products`);

        let updatedCount = 0;
        for (const product of products) {
            // Check if category is a string and needs migration
            if (typeof product.category === 'string' || mongoose.Types.ObjectId.isValid(product.category) === false) {
                const catName = String(product.category).toLowerCase();
                const catId = categoryMap[catName];
                
                if (catId) {
                    product.category = catId;
                    await product.save();
                    updatedCount++;
                    console.log(`Updated product: ${product.name} with category: ${catName}`);
                } else {
                    console.log(`Category not found for product: ${product.name} (Category: ${product.category})`);
                }
            }
        }

        console.log(`Migration complete. Updated ${updatedCount} products.`);
        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err);
        process.exit(1);
    }
};

migrate();
