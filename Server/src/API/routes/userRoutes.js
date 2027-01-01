import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import authorize from '../middlewares/authorizationMiddleware.js';
import { ROLES } from '../../shared/constants/roles.js';
import validate from '../middlewares/validateMiddleware.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidator.js';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.use(authMiddleware, authorize(ROLES.ADMIN));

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
