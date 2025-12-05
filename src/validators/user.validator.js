const Joi = require('joi');

const passwordRegex = /^(?=.{8,32}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};:'",.<>/?\\|`~]).*$/;

const UserJoiSchema = Joi.object({
    name: Joi.string().min(4).max(10).required().messages({
        'string.min': 'Name should be at least 4 characters long',
        'string.max': 'Name can be at most 10 characters long',
    }),
    email: Joi.string().email().min(5).required().messages({
        'string.min': 'Email should be at least 5 characters long',
        'string.email': 'Email must be a valid email address',
    }),
    password: Joi.string().pattern(passwordRegex).required().messages({
        'string.empty': 'Password is required',
        'string.pattern.base': 'Password must be 8-32 chars and include uppercase, lowercase, number and special character',
    }),
});

module.exports = UserJoiSchema;