import Joi from 'joi';

export const name = Joi.string().trim().min(2).max(50);
export const email = Joi.string().trim().lowercase().email();
export const password = Joi.string().min(8).max(72, 'utf8');
export const phone = Joi.string().trim().pattern(/^[0-9+\-\s]{7,20}$/);
