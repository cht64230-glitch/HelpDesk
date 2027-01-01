import Joi from 'joi';
import { ROLES } from '../../shared/constants/roles.js';
import { name, email, password, phone } from './userFields.js';

const role = Joi.string().valid(...Object.values(ROLES));
const avatar = Joi.string().trim();

export const createUserSchema = Joi.object({
    name: name.required(),
    email: email.required(),
    password: password.required(),
    role,
    phone,
    avatar
});

export const updateUserSchema = Joi.object({
    name,
    email,
    phone,
    avatar
}).min(1);

export const updateRoleSchema = Joi.object({
    role: role.required()
});

export const updateStatusSchema = Joi.object({
    isActive: Joi.boolean().required()
});
