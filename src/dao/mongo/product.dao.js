const Product = require('../../models/product.model');

class ProductDAO {
    async getAll({ limit = 10, page = 1, query = null, sort = null } = {}) {
        try {
            const filter = {};
            if (query) {
                // Try to match category or availability (status)
                if (query === 'true' || query === 'false') {
                    filter.status = query === 'true';
                } else {
                    filter.category = { $regex: query, $options: 'i' };
                }
            }

            const options = {
                limit: parseInt(limit),
                page: parseInt(page),
                lean: true
            };

            if (sort) {
                options.sort = { price: sort === 'asc' ? 1 : -1 };
            }

            const result = await Product.paginate(filter, options);
            return result;
        } catch (error) {
            throw error;
        }
    }

    async getById(id) {
        try {
            return await Product.findById(id).lean();
        } catch (error) {
            throw error;
        }
    }

    async create(productData) {
        try {
            const product = await Product.create(productData);
            return product.toObject();
        } catch (error) {
            throw error;
        }
    }

    async update(id, productData) {
        try {
            // Don't allow modifying the _id
            delete productData._id;
            const updated = await Product.findByIdAndUpdate(id, productData, {
                new: true,
                lean: true
            });
            return updated;
        } catch (error) {
            throw error;
        }
    }

    async delete(id) {
        try {
            return await Product.findByIdAndDelete(id).lean();
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new ProductDAO();
