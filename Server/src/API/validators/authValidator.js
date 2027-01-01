import Joi from 'joi';
import { name, email, password, phone } from './userFields.js';

export const registerSchema = Joi.object({
    name: name.required(),
    email: email.required(),
    password: password.required(),
    phone
});

export const loginSchema = Joi.object({
    email: email.required(),
    password: Joi.string().required()
});
