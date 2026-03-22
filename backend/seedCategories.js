require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');

const seedCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/electro');
        
        const categories = [
            { name: 'Phones', description: 'Smartphones and mobile devices' },
            { name: 'Laptops', description: 'Portable computers for work and play' },
            { name: 'Audio', description: 'Headphones, speakers, and sound systems' }
        ];
        
        for (const cat of categories) {
            const exists = await Category.findOne({ name: cat.name });
            if (!exists) {
                await new Category(cat).save();
                console.log(`Seeded category: ${cat.name}`);
            }
        }
        
        console.log('Category seeding complete!');
        await mongoose.disconnect();
    } catch (err) {
        console.error('Error seeding categories:', err);
    }
};

seedCategories();
