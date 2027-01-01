import express from 'express';
import validate from '../middlewares/validateMiddleware.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidator.js';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.post(
    '/',
    validate(createUserSchema),
    userController.createUser
);

router.get(
    '/',
    userController.getAllUsers
);

router.get(
    '/:id',
    userController.getUserById
);

router.patch(
    '/:id',
    validate(updateUserSchema),
    userController.updateUser
);

router.patch(
    '/:id/deactivate',
    userController.deactivateUser
);

export default router;
