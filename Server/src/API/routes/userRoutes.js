import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import authorize from '../middlewares/authorizationMiddleware.js';
import { ROLES } from '../../shared/constants/roles.js';
import validate from '../middlewares/validateMiddleware.js';
import { createUserSchema, updateUserSchema, updateRoleSchema, updateStatusSchema } from '../validators/userValidator.js';
import * as userController from '../controllers/userController.js';

const router = express.Router();

// own profile, for every logged in user. must stay above the admin-only rule
router.get(
    '/me',
    authMiddleware,
    userController.getMe
);

router.patch(
    '/me',
    authMiddleware,
    validate(updateUserSchema),
    userController.updateMe
);

// all routes below are for admins only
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
    '/:id/role',
    validate(updateRoleSchema),
    userController.updateUserRole
);

router.patch(
    '/:id/status',
    validate(updateStatusSchema),
    userController.updateUserStatus
);

router.patch(
    '/:id/deactivate',
    userController.deactivateUser
);

export default router;
