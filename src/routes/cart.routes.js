import { Router } from "express";
import cartController from "../controller/cart.controller.js";
import validate from "../middleware/middleware.js";
import { addToCart } from "../validation/cart.validation.js";

const router = new Router()

router
    .get('/', cartController.get)
    .post('/', validate(addToCart), cartController.post)
    .delete('/', cartController.clear)
    .delete('/:id', cartController.delete)

export { router }