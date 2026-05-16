// import bcrypt from 'bcrypt'
// import { pool } from '../config/db.js'

// class AuthController {
//     async register(req, res) {
//         try {
//             const { username, email, password } = req.body

//             const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email])

//             if (existing.rows.length > 0) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'This email already exists'
//                 })
//             }

//             const salt = await bcrypt.genSalt(10)
//             const hashPassword = await bcrypt.hash(password, salt)

//             const newUser = await pool.query('INSERT INTO users(username, email, password) VALUES($1, $2, $3) RETURNING id, username, email, password', [password])

//             return res.status(201).json({
//                 success: true,
//                 message: "Foydalanuvchi ro'yxatdan o'tgan"
//             })
//         } catch (err) {
//             return res.status(500).json({
//                 success: false,
//                 message: err.message
//             })
//         }
//     }
// }

// export default new AuthController()