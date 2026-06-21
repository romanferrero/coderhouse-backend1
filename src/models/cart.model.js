const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    products: {
        type: [{
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product'
            },
            quantity: {
                type: Number,
                default: 1
            }
        }],
        default: []
    }
}, { timestamps: true });

// Middleware to auto-populate products on find
cartSchema.pre('findOne', function () {
    this.populate('products.product');
});

module.exports = mongoose.model('Cart', cartSchema);
