const { Router } = require('express');
const productDAO = require('../dao/mongo/product.dao');

const router = Router();

// GET /api/products - List products with pagination
router.get('/', async (req, res) => {
    try {
        const { limit = 10, page = 1, query, sort } = req.query;

        const result = await productDAO.getAll({
            limit: parseInt(limit),
            page: parseInt(page),
            query: query || null,
            sort: sort || null
        });

        const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;
        const buildLink = (p) => {
            if (!p) return null;
            const params = new URLSearchParams();
            params.set('page', p);
            params.set('limit', limit);
            if (query) params.set('query', query);
            if (sort) params.set('sort', sort);
            return `${baseUrl}?${params.toString()}`;
        };

        res.json({
            status: 'success',
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: buildLink(result.prevPage),
            nextLink: buildLink(result.nextPage)
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// GET /api/products/:pid - Get product by ID
router.get('/:pid', async (req, res) => {
    try {
        const product = await productDAO.getById(req.params.pid);
        if (!product) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        }
        res.json({ status: 'success', payload: product });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// POST /api/products - Create product
router.post('/', async (req, res) => {
    try {
        const { title, description, code, price, status, stock, category, thumbnails } = req.body;

        if (!title || !description || !code || price === undefined || stock === undefined || !category) {
            return res.status(400).json({
                status: 'error',
                message: 'Campos obligatorios: title, description, code, price, stock, category'
            });
        }

        const product = await productDAO.create({
            title, description, code, price, status, stock, category, thumbnails
        });

        // Emit Socket.IO event
        const io = req.app.get('io');
        if (io) io.emit('productUpdated', { action: 'create', product });

        res.status(201).json({ status: 'success', payload: product });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// PUT /api/products/:pid - Update product
router.put('/:pid', async (req, res) => {
    try {
        const product = await productDAO.update(req.params.pid, req.body);
        if (!product) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        }

        // Emit Socket.IO event
        const io = req.app.get('io');
        if (io) io.emit('productUpdated', { action: 'update', product });

        res.json({ status: 'success', payload: product });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// DELETE /api/products/:pid - Delete product
router.delete('/:pid', async (req, res) => {
    try {
        const product = await productDAO.delete(req.params.pid);
        if (!product) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        }

        // Emit Socket.IO event
        const io = req.app.get('io');
        if (io) io.emit('productUpdated', { action: 'delete', product });

        res.json({ status: 'success', payload: product });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

module.exports = router;
