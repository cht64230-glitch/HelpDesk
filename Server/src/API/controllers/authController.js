import * as authService from '../../BL/services/authService.js';

export async function register(req, res) {
    const user = await authService.register(req.body);
    res.status(201).json({ success: true, data: user });
}

export async function login(req, res) {
    const result = await authService.login(req.body);
    res.status(200).json({ success: true, data: result });
}
