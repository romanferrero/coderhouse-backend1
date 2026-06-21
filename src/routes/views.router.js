const { Router } = require('express');
const productDAO = require('../dao/mongo/product.dao');
const cartDAO = require('../dao/mongo/cart.dao');

const router = Router();

// GET /products - Product list with pagination
router.get('/products', async (req, res) => {
    try {
        const { limit = 10, page = 1, query, sort } = req.query;
        const result = await productDAO.getAll({
            limit: parseInt(limit),
            page: parseInt(page),
            query: query || null,
            sort: sort || null
        });

        const baseUrl = '/products';
        const buildLink = (p) => {
            if (!p) return null;
            const params = new URLSearchParams();
            params.set('page', p);
            params.set('limit', limit);
            if (query) params.set('query', query);
            if (sort) params.set('sort', sort);
            return `${baseUrl}?${params.toString()}`;
        };

        res.render('products', {
            products: result.docs,
            page: result.page,
            totalPages: result.totalPages,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: buildLink(result.prevPage),
            nextLink: buildLink(result.nextPage)
        });
    } catch (error) {
        res.status(500).render('error', { message: error.message });
    }
});

// GET /products/:pid - Product detail
router.get('/products/:pid', async (req, res) => {
    try {
        const product = await productDAO.getById(req.params.pid);
        if (!product) {
            return res.status(404).render('error', { message: 'Producto no encontrado' });
        }
        res.render('productDetail', { product });
    } catch (error) {
        res.status(500).render('error', { message: error.message });
    }
});

// GET /carts/:cid - Cart view
router.get('/carts/:cid', async (req, res) => {
    try {
        const cart = await cartDAO.getById(req.params.cid);
        if (!cart) {
            return res.status(404).render('error', { message: 'Carrito no encontrado' });
        }
        res.render('cart', { cart });
    } catch (error) {
        res.status(500).render('error', { message: error.message });
    }
});

// GET /realtimeproducts - Real-time products (Socket.IO)
router.get('/realtimeproducts', async (req, res) => {
    try {
        const result = await productDAO.getAll({ limit: 100, page: 1 });
        res.render('realTimeProducts', { products: result.docs });
    } catch (error) {
        res.status(500).render('error', { message: error.message });
    }
});

module.exports = router;
