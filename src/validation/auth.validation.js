import Joi from "joi";

const register = Joi.object({
    username: Joi.string().min(3).max(255).required().messages({
        'string.min': 'Username must be 3 letters at least',
        'string.max': 'Username must be 255 letters maximum',
        'any.required': 'Username is required'
    }),
    email: Joi.string().email().max(60).required().messages({
        'string.email': 'Please provide a valid email address',
        'string.max': 'Email must be 60 letters maximum',
        'any.required': 'Email is required'
    }),
    password: Joi.number().integer().required().messages({
        'number.integer': 'Password must be a numeric value',
        'any.required': 'Password is required'
    })
})

const login = Joi.object({
    username: Joi.string().min(3).max(255).required().messages({
        'string.min': 'Username must be 3 letters at least',
        'string.max': 'Username must be 255 letters maximum',
        'any.required': 'Username is required'
    }),
    password: Joi.number().integer().required().messages({
        'number.integer': 'Password must be a numeric value',
        'any.required': 'Password is required'
    })
})

export {
    register,
    login
}