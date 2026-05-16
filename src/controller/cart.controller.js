import { pool } from "../config/db.js"

class CartController {
    async get(req, res) {
        try {
            const products = await pool.query('SELECT * FROM cart ORDER BY id ASC')

            if (products.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Products aren't found"
                })
            }

            return res.status(200).json({
                success: true,
                data: products.rows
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
            const { product_id, quantity } = req.body

            const initialQuantity = Math.max(1, quantity)

            const newProduct = await pool.query('INSERT INTO cart (product_id, quantity) VALUES ($1, $2) ON CONFLICT (product_id) DO UPDATE SET quantity = GREATEST(1, cart.quantity + $3) RETURNING *',[product_id, initialQuantity, quantity])

            return res.status(201).json({
                success: true,
                data: newProduct.rows[0]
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

            const deletedProduct = await pool.query('DELETE FROM cart WHERE id = $1 RETURNING *', [id])

            if (deletedProduct.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found product with id: ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                data: deletedProduct.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async clear(req, res) {
        try {
            const deleted = await pool.query('DELETE FROM cart')

            return res.status(200).json({
                success: true,
                length: deleted.rows.length,
                data: deleted.rows
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

export default new CartController()