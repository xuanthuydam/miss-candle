import { userRepo } from './user.repo.js';
import { AppError } from '../../core/errors/AppError.js';

export const userService = {
  getAll() {
    return userRepo.findAll();
  },

  getById(id) {
    const user = userRepo.findById(id);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  },

  create(payload) {
    if (!payload.name || !payload.email) {
      throw new AppError('Name and email are required', 400);
    }
    return userRepo.create(payload);
  },

  update(id, payload) {
    const user = userRepo.update(id, payload);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  },

  delete(id) {
    const ok = userRepo.delete(id);
    if (!ok) {
      throw new AppError('User not found', 404);
    }
  }
};
