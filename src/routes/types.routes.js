import { Router } from "express";
import typesController from "../controller/types.controller.js";
import validate from "../middleware/middleware.js";
import { addTypes, updateTypes } from "../validation/types.validation.js";

const router = new Router()

router
    .get('/', typesController.get)
    .post('/', validate(addTypes), typesController.post)
    .get('/:id', typesController.getById)
    .put('/:id',validate(updateTypes), typesController.put)
    .delete('/:id', typesController.delete)

export { router } 