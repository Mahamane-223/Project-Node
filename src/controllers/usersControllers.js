import * as usersService from '../services/usersServices.js';

const getAllusers = async (req, res, next) => {
    try {
        const result = await usersService.getallUsers();
        res.json(result);
    } catch (error) {
        next(error);
    }
};
const getUserById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const result = await usersService.getUserById(id);
        res.json(result);
    } catch (error) {
        next(error);
    }
};
const createUser = async (req, res, next) => {
    try {
        const userData = req.body;
        
        if (!userData.email || !userData.name || !userData.password) {
            return res.status(400).json({ error: 'Missing required fields: email, name, and password' });
        }

        const user = await usersService.createUser(userData);
        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
};
const updateUser = async (req, res, next) => {
    try {
        const userID = req.params.id;

        const userData = req.body;

        const user = await usersService.updateUser(userID, userData);
        res.json(user);

    }   catch (error) {
        next(error);
    }
};   

const deleteUser = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const deleteRes = await usersService.deleteUser(userId);

        if (!deleteRes) {
            return res.json({
                message: 'User Not found!'
            });
        }
        
        res.json({
            message: 'User deleted succefully!'
        });
    } catch (error) {
        next(error);
    }
};

export {
  getAllusers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};