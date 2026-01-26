import { productRepo } from './product.repo.js';
import { AppError } from '../../core/errors/AppError.js';

export const productService = {
  getAll() {
    return productRepo.findAll();
  },

  getById(id) {
    const product = productRepo.findById(id);
    if (!product) {
      throw new AppError('product not found', 404);
    }
    return product;
  },

  create(payload) {
    if (!payload.name || !payload.email) {
      throw new AppError('Name and email are required', 400);
    }
    return productRepo.create(payload);
  },

  update(id, payload) {
    const product = productRepo.update(id, payload);
    if (!product) {
      throw new AppError('product not found', 404);
    }
    return product;
  },

  delete(id) {
    const ok = productRepo.delete(id);
    if (!ok) {
      throw new AppError('product not found', 404);
    }
  }
};
