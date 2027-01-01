import User from '../models/userModel.js';

export function createUser(data) {
    return User.create(data);
}

export function findAllUsers() {
    return User.find();
}

export function findUserById(id) {
    return User.findById(id);
}

export function findUserByEmail(email) {
    return User.findOne({ email });
}

export function findUserByEmailWithPassword(email) {
    return User.findOne({ email }).select('+password');
}

export function updateUserById(id, data) {
    return User.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
}
