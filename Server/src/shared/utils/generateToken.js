import jwt from 'jsonwebtoken';

function generateToken({ id, role }) {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1d' });
}

export default generateToken;
