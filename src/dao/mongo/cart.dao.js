const Cart = require('../../models/cart.model');

class CartDAO {
    async create() {
        try {
            const cart = await Cart.create({ products: [] });
            return cart.toObject();
        } catch (error) {
            throw error;
        }
    }

    async getById(id) {
        try {
            const cart = await Cart.findById(id).populate('products.product').lean();
            return cart;
        } catch (error) {
            throw error;
        }
    }

    async addProduct(cartId, productId) {
        try {
            const cart = await Cart.findById(cartId);
            if (!cart) return null;

            const existingProduct = cart.products.find(
                (p) => p.product.toString() === productId
            );

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.products.push({ product: productId, quantity: 1 });
            }

            await cart.save();
            return await this.getById(cartId);
        } catch (error) {
            throw error;
        }
    }

    async removeProduct(cartId, productId) {
        try {
            const cart = await Cart.findById(cartId);
            if (!cart) return null;

            cart.products = cart.products.filter(
                (p) => p.product.toString() !== productId
            );

            await cart.save();
            return await this.getById(cartId);
        } catch (error) {
            throw error;
        }
    }

    async updateProducts(cartId, products) {
        try {
            const cart = await Cart.findByIdAndUpdate(
                cartId,
                { products },
                { new: true }
            ).populate('products.product').lean();
            return cart;
        } catch (error) {
            throw error;
        }
    }

    async updateProductQuantity(cartId, productId, quantity) {
        try {
            const cart = await Cart.findById(cartId);
            if (!cart) return null;

            const product = cart.products.find(
                (p) => p.product.toString() === productId
            );

            if (!product) return null;

            product.quantity = quantity;
            await cart.save();
            return await this.getById(cartId);
        } catch (error) {
            throw error;
        }
    }

    async emptyCart(cartId) {
        try {
            const cart = await Cart.findByIdAndUpdate(
                cartId,
                { products: [] },
                { new: true }
            ).lean();
            return cart;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new CartDAO();
