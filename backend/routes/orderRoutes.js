const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Create an order
router.post('/checkout', async (req, res) => {
    try {
        const { items, totalAmount, paymentMethod, shippingAddress } = req.body;

        const newOrder = new Order({
            items,
            totalAmount,
            paymentMethod,
            shippingAddress
        });

        await newOrder.save();
        
        // Handle payment logic based on method
        if (paymentMethod === 'paypal') {
            // Here you would integrate with PayPal API
            // For now, we simulate success
            res.status(201).json({ message: 'Order placed, proceed to PayPal', orderId: newOrder._id });
        } else {
            res.status(201).json({ message: 'Order placed successfully (COD)', orderId: newOrder._id });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update payment status (simulating PayPal callback)
router.post('/payment-success/:id', async (req, res) => {
    // ... success logic ...
});

// Admin: Get all orders
router.get('/all', async (req, res) => {
    try {
        const orders = await Order.find().populate('userId', 'email').sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Update order status
router.put('/status/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.paymentStatus = status; // Reusing paymentStatus for general tracking status
        await order.save();
        res.status(200).json({ message: 'Order status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;
