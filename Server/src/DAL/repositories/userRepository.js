import User from '../models/userModel.js';

export const createUser = (data) => User.create(data);

export const findAllUsers = () => User.find();

export const findUserById = (id) => User.findById(id);

export const findUserByEmail = (email) => User.findOne({ email });


export const findUserByEmailWithPassword = (email) =>
    User.findOne({ email }).select('+password');

export const updateUserById = (id, data) =>
    User.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
