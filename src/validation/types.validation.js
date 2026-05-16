import Joi from "joi"

const addTypes = Joi.object({
    title: Joi.string().min(3).max(20).required().messages({
        'string.min': 'Type must contain minimum 3 letters',
        'string.max': 'Type must contain maximum 20 letters',
        'any.required': 'Type is required'
    })
})

const updateTypes = Joi.object({
    title: Joi.string().min(3).max(20).required().messages({
        'string.min': 'Type must contain minimum 3 letters',
        'string.max': 'Type must contain maximum 20 letters',
        'any.required': 'Type is required'
    })
})

export { addTypes, updateTypes }