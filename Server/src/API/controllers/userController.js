import * as userService from '../../BL/services/userService.js';

export async function getMe(req, res) {
    const user = await userService.getUserById(req.user.id);
    res.status(200).json({ success: true, data: user });
}

export async function updateMe(req, res) {
    const user = await userService.updateUser(req.user.id, req.body);
    res.status(200).json({ success: true, data: user });
}

export async function createUser(req, res) {
    const user = await userService.createUser(req.body);
    res.status(201).json({ success: true, data: user });
}

export async function getAllUsers(req, res) {
    const users = await userService.getAllUsers();
    res.status(200).json({ success: true, data: users });
}

export async function getUserById(req, res) {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json({ success: true, data: user });
}

export async function updateUser(req, res) {
    const user = await userService.updateUser(req.params.id, req.body);
    res.status(200).json({ success: true, data: user });
}

export async function updateUserRole(req, res) {
    const user = await userService.updateUserRole(req.params.id, req.body.role, req.user.id);
    res.status(200).json({ success: true, data: user });
}

export async function updateUserStatus(req, res) {
    const user = await userService.updateUserStatus(req.params.id, req.body.isActive, req.user.id);
    res.status(200).json({ success: true, data: user });
}

export async function deactivateUser(req, res) {
    const user = await userService.deactivateUser(req.params.id, req.user.id);
    res.status(200).json({ success: true, data: user });
}
