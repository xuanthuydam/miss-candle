import { userService } from './user.service.js';

export const userController = {
  getAll(req, res) {
    const users = userService.getAll();
    res.json(users);
  },

  getById(req, res) {
    const user = userService.getById(req.params.id);
    res.json(user);
  },

  create(req, res) {
    const user = userService.create(req.body);
    res.status(201).json(user);
  },

  update(req, res) {
    const user = userService.update(req.params.id, req.body);
    res.json(user);
  },

  delete(req, res) {
    userService.delete(req.params.id);
    res.status(204).send();
  }
};
