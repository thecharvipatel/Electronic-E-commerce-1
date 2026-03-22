const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        price: Number,
        quantity: Number
    }],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['paypal', 'cod'], required: true },
    paymentStatus: { type: String, default: 'pending' },
    shippingAddress: {
        name: String,
        address: String,
        city: String,
        pinCode: String,
        phone: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
