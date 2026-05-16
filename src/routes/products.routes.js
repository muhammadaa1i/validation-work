import { Router } from "express";
import productController from "../controller/product.controller.js";
import validate from "../middleware/middleware.js";
import { addProducts, updateProducts } from "../validation/products.validation.js";

const router = new Router()

router
    .get('/', productController.get)
    .post('/', validate(addProducts), productController.post)
    .put('/:id', validate(updateProducts), productController.put)
    .delete('/:id', productController.delete)
    .get('/:id', productController.getById)

export { router }