const fs = require('fs').promises;
const path = require('path');

class ProductManager {
    constructor() {
        this.path = path.join(__dirname, '..', '..', '..', 'data', 'products.json');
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
        const products = await this._readFile();
        if (products.length === 0) return 1;
        return Math.max(...products.map((p) => p.id)) + 1;
    }

    async getAll({ limit = 10, page = 1, query = null, sort = null } = {}) {
        let products = await this._readFile();

        // Filter
        if (query) {
            if (query === 'true' || query === 'false') {
                products = products.filter((p) => p.status === (query === 'true'));
            } else {
                products = products.filter((p) =>
                    p.category.toLowerCase().includes(query.toLowerCase())
                );
            }
        }

        // Sort
        if (sort) {
            products.sort((a, b) =>
                sort === 'asc' ? a.price - b.price : b.price - a.price
            );
        }

        // Paginate
        const totalDocs = products.length;
        const totalPages = Math.ceil(totalDocs / limit) || 1;
        const offset = (page - 1) * limit;
        const docs = products.slice(offset, offset + limit);

        return {
            docs,
            totalDocs,
            limit,
            totalPages,
            page,
            hasPrevPage: page > 1,
            hasNextPage: page < totalPages,
            prevPage: page > 1 ? page - 1 : null,
            nextPage: page < totalPages ? page + 1 : null
        };
    }

    async getById(id) {
        const products = await this._readFile();
        return products.find((p) => p.id === id) || null;
    }

    async create(productData) {
        const products = await this._readFile();
        const newProduct = {
            id: await this._getNextId(),
            ...productData,
            status: productData.status !== undefined ? productData.status : true,
            thumbnails: productData.thumbnails || []
        };
        products.push(newProduct);
        await this._writeFile(products);
        return newProduct;
    }

    async update(id, productData) {
        const products = await this._readFile();
        const index = products.findIndex((p) => p.id === id);
        if (index === -1) return null;

        // Don't modify the id
        delete productData.id;
        products[index] = { ...products[index], ...productData };
        await this._writeFile(products);
        return products[index];
    }

    async delete(id) {
        const products = await this._readFile();
        const index = products.findIndex((p) => p.id === id);
        if (index === -1) return null;

        const deleted = products.splice(index, 1)[0];
        await this._writeFile(products);
        return deleted;
    }
}

module.exports = new ProductManager();
