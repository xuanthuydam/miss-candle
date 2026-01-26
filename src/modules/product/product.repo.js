import { randomUUID } from 'crypto';

const products = [];

export const productRepo = {
  findAll() {
    return products;
  },

  findById(id) {
    return products.find(u => u.id === id);
  },

  create(data) {
    const product = {
      id: randomUUID(),
      name: data.name,
      email: data.email,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    products.push(product);
    return product;
  },

  update(id, data) {
    const product = this.findById(id);
    if (!product) return null;

    Object.assign(product, data, {
      updatedAt: new Date()
    });

    return product;
  },

  delete(id) {
    const index = products.findIndex(u => u.id === id);
    if (index === -1) return false;

    products.splice(index, 1);
    return true;
  }
};
