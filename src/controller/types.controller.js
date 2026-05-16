import { pool } from "../config/db.js"

class TypesController {
    async get(req, res) {
        try {
            const types = await pool.query('SELECT * FROM types')

            if (types.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Type isn't found with id ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                data: types.rows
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

            const chosenType = await pool.query('SELECT * FROM types WHERE id = $1', [id])

            if (chosenType.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Type not found with id ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                message: 'Type found successfully',
                data: chosenType.rows[0]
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
            const { title } = req.body

            const addedType = await pool.query('INSERT INTO types(title) VALUES($1) RETURNING *', [title])

            return res.status(201).json({
                success: true,
                data: addedType.rows[0],
                message: 'Type added successfully'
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
            const { title } = req.body

            const updatedType = await pool.query('UPDATE types SET title = $1 WHERE id = $2 RETURNING *', [title, id])

            if (updatedType.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found type with id ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                data: updatedType.rows[0],
                message: 'Updated successfully'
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

            const deletedType = await pool.query('DELETE FROM types WHERE id = $1 RETURNING *', [id])

            if (deletedType.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Not found type with id ${id}`
                })
            }

            return res.status(200).json({
                success: true,
                data: deletedType.rows[0],
                message: 'Deleted successfully'
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

export default new TypesController()