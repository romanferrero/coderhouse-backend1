const { Router } = require('express');
const cartDAO = require('../dao/mongo/cart.dao');

const router = Router();

// POST /api/carts - Create cart
router.post('/', async (req, res) => {
    try {
        const cart = await cartDAO.create();
        res.status(201).json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// GET /api/carts/:cid - Get cart by ID (with populate)
router.get('/:cid', async (req, res) => {
    try {
        const cart = await cartDAO.getById(req.params.cid);
        if (!cart) {
            return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        }
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// POST /api/carts/:cid/products/:pid - Add product to cart
router.post('/:cid/products/:pid', async (req, res) => {
    try {
        const cart = await cartDAO.addProduct(req.params.cid, req.params.pid);
        if (!cart) {
            return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        }
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// DELETE /api/carts/:cid/products/:pid - Remove product from cart
router.delete('/:cid/products/:pid', async (req, res) => {
    try {
        const cart = await cartDAO.removeProduct(req.params.cid, req.params.pid);
        if (!cart) {
            return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        }
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// PUT /api/carts/:cid - Update all products in cart
router.put('/:cid', async (req, res) => {
    try {
        const { products } = req.body;
        if (!products || !Array.isArray(products)) {
            return res.status(400).json({
                status: 'error',
                message: 'Se requiere un array de productos'
            });
        }
        const cart = await cartDAO.updateProducts(req.params.cid, products);
        if (!cart) {
            return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        }
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// PUT /api/carts/:cid/products/:pid - Update product quantity
router.put('/:cid/products/:pid', async (req, res) => {
    try {
        const { quantity } = req.body;
        if (quantity === undefined || quantity < 1) {
            return res.status(400).json({
                status: 'error',
                message: 'Se requiere una cantidad valida (>= 1)'
            });
        }
        const cart = await cartDAO.updateProductQuantity(
            req.params.cid, req.params.pid, parseInt(quantity)
        );
        if (!cart) {
            return res.status(404).json({
                status: 'error',
                message: 'Carrito o producto no encontrado'
            });
        }
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// DELETE /api/carts/:cid - Empty cart
router.delete('/:cid', async (req, res) => {
    try {
        const cart = await cartDAO.emptyCart(req.params.cid);
        if (!cart) {
            return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        }
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

module.exports = router;
