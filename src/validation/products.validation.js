import Joi from "joi";

const addProducts = Joi.object({
    name: Joi.string().min(3).max(20).required().messages({
        'string.min': 'Name must contain minimum 3 letters',
        'string.max': 'Name must contain maximum 20 letters',
        'any.required': 'Name is required'
    }),
    count: Joi.number().positive().required().messages({
        'number.positive': 'Count is must be positive number',
        'any.required': 'Count is required'
    }),
    size: Joi.string().min(1).max(3).required().messages({
        'string.min': 'Size must contain minimum 1 character',
        'string.max': 'Size must contain maximum 3 characters',
        'any.required': 'Size is required'
    }),
    type_id: Joi.number().positive().integer().required().messages({
        'number.integer': 'Type id must be integer number',
        'any.required': 'Type id required'
    })
})

const updateProducts = Joi.object({
    name: Joi.string().min(3).max(20).required().messages({
        'string.min': 'Name must contain minimum 3 letters',
        'string.max': 'Name must contain maximum 20 letters',
        'any.required': 'Name is required'
    }),
    count: Joi.number().positive().required().messages({
        'number.positive': 'Count is must be positive number',
        'any.required': 'Count is required'
    }),
    size: Joi.string().min(1).max(3).required().messages({
        'string.min': 'Size must contain minimum 1 character',
        'string.max': 'Size must contain maximum 3 characters',
        'any.required': 'Size is required'
    }),
    type_id: Joi.number().positive().integer().required().messages({
        'number.integer': 'Type id must be integer number',
        'any.required': 'Type id required'
    })
})

export { addProducts, updateProducts }