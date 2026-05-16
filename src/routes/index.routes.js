import { Router } from "express";
import { router as productsRouter } from './products.routes.js'
import { router as typesRouter } from './types.routes.js'
import { router as cartRouter } from "./cart.routes.js";

const router = new Router()

router.use('/products', productsRouter)
router.use('/types', typesRouter)
router.use('/cart', cartRouter)

export { router }