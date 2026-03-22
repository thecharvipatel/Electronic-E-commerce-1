require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/electro');
        
        const adminEmail = 'admin@electro.com';
        const adminPassword = 'admin123';
        
        const existingAdmin = await User.findOne({ email: adminEmail });
        if (existingAdmin) {
            existingAdmin.password = adminPassword;
            existingAdmin.role = 'admin';
            await existingAdmin.save();
            console.log('Admin password updated successfully');
        } else {
            const admin = new User({
                email: adminEmail,
                password: adminPassword,
                role: 'admin'
            });
            await admin.save();
            console.log('Admin seeded successfully!');
        }
        
        await mongoose.disconnect();
    } catch (err) {
        console.error('Error seeding admin:', err);
    }
};

seedAdmin();
