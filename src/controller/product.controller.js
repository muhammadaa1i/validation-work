import { pool } from '../config/db.js'

class ProductController {
    async get(req, res) {
        try {
            const product = await pool.query('SELECT * FROM products')

            if (product.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Products not found'
                })
            }

            return res.status(200).json({
                success: true,
                data: product.rows
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async getById(req, res) {
        try {
            const id = +req.params.id

            const chosenProduct = await pool.query('SELECT * FROM products WHERE id = $1', [id])

            if (chosenProduct.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found product with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: 'Product found successfully',
                data: chosenProduct.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async post(req, res) {
        try {
            const { name, count, size, type_id } = req.body

            const newProduct = await pool.query('INSERT INTO products(name, count, size, type_id) VALUES($1, $2, $3, $4) RETURNING *', [name, count, size, type_id])

            return res.status(201).json({
                success: true,
                message: 'Product added successfully',
                data: newProduct.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async put(req, res) {
        try {
            const id = +req.params.id
            const { name, count, size, type_id } = req.body

            const updatedProduct = await pool.query('UPDATE products SET name = $1, count = $2, size = $3, type_id = $4 WHERE id = $5 RETURNING *', [name, count, size, type_id, id])

            if (updatedProduct.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found product with id ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: 'Product updated successfully',
                data: updatedProduct.rows[0]
            })

        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async delete(req, res) {
        try {
            const id = +req.params.id

            const deletedProduct = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id])

            if (deletedProduct.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found product with id ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: 'Product deleted successfully',
                data: deletedProduct.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

export default new ProductController()