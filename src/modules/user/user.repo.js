import { randomUUID } from 'crypto';

const users = [];

export const userRepo = {
  findAll() {
    return users;
  },

  findById(id) {
    return users.find(u => u.id === id);
  },

  create(data) {
    const user = {
      id: randomUUID(),
      name: data.name,
      email: data.email,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.push(user);
    return user;
  },

  update(id, data) {
    const user = this.findById(id);
    if (!user) return null;

    Object.assign(user, data, {
      updatedAt: new Date()
    });

    return user;
  },

  delete(id) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  }
};
