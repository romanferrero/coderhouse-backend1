const fs = require('fs').promises;
const path = require('path');

class CartManager {
    constructor() {
        this.path = path.join(__dirname, '..', '..', '..', 'data', 'carts.json');
        this.init();
    }

    async init() {
        try {
            await fs.access(this.path);
        } catch {
            await fs.mkdir(path.dirname(this.path), { recursive: true });
            await fs.writeFile(this.path, JSON.stringify([], null, 2));
        }
    }

    async _readFile() {
        const data = await fs.readFile(this.path, 'utf-8');
        return JSON.parse(data);
    }

    async _writeFile(data) {
        await fs.writeFile(this.path, JSON.stringify(data, null, 2));
    }

    async _getNextId() {
        const carts = await this._readFile();
        if (carts.length === 0) return 1;
        return Math.max(...carts.map((c) => c.id)) + 1;
    }

    async create() {
        const carts = await this._readFile();
        const newCart = {
            id: await this._getNextId(),
            products: []
        };
        carts.push(newCart);
        await this._writeFile(carts);
        return newCart;
    }

    async getById(id) {
        const carts = await this._readFile();
        return carts.find((c) => c.id === id) || null;
    }

    async addProduct(cartId, productId) {
        const carts = await this._readFile();
        const cart = carts.find((c) => c.id === cartId);
        if (!cart) return null;

        const existingProduct = cart.products.find((p) => p.product === productId);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.products.push({ product: productId, quantity: 1 });
        }

        await this._writeFile(carts);
        return cart;
    }

    async removeProduct(cartId, productId) {
        const carts = await this._readFile();
        const cart = carts.find((c) => c.id === cartId);
        if (!cart) return null;

        cart.products = cart.products.filter((p) => p.product !== productId);
        await this._writeFile(carts);
        return cart;
    }

    async updateProducts(cartId, products) {
        const carts = await this._readFile();
        const cart = carts.find((c) => c.id === cartId);
        if (!cart) return null;

        cart.products = products;
        await this._writeFile(carts);
        return cart;
    }

    async updateProductQuantity(cartId, productId, quantity) {
        const carts = await this._readFile();
        const cart = carts.find((c) => c.id === cartId);
        if (!cart) return null;

        const product = cart.products.find((p) => p.product === productId);
        if (!product) return null;

        product.quantity = quantity;
        await this._writeFile(carts);
        return cart;
    }

    async emptyCart(cartId) {
        const carts = await this._readFile();
        const cart = carts.find((c) => c.id === cartId);
        if (!cart) return null;

        cart.products = [];
        await this._writeFile(carts);
        return cart;
    }
}

module.exports = new CartManager();
