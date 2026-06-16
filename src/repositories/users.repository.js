export default class UsersRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async getUserById(id) {
    return await this.dao.getById(id);
  }

  async getUserByEmail(email) {
    return await this.dao.getByEmail(email);
  }

  async createUser(userData) {
    return await this.dao.create(userData);
  }

  async updateUser(id, data) {
    return await this.dao.update(id, data);
  }

  async updatePassword(id, hashedPassword) {
    return await this.dao.updatePassword(id, hashedPassword);
  }
}
