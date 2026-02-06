import *as userService from '../service/user.service.js';
export const getUsers = async (req, res) => {
    const users = userService.getAll();
    res.json(users);
};
export const createUser = (req, res) => {
    const user = userService.create(req.body);
    res.status(201).json(user);
};
export const updateUser = (req, res) => {
    const user =  userService.update(req.params.id, req.body);
    res.json(user);
};
export const deleteUser = (req, res) => {
    userService.remove(req,params.id);
    res.status(204).send();
};