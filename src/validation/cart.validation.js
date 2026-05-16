import Joi from "joi";

const addToCart = Joi.object({
    product_id: Joi.number().integer().positive().required().messages({
        'number.base': 'Product id must be integer number',
        'any.required': "Product id isn't provided"
    }),
    quantity: Joi.number().integer().required().messages({
        'number.base': 'Quantity must be a number',
        'any.required': 'Quantity is required'
    })
})

export {
    addToCart
}