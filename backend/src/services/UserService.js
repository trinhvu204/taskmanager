const UserRepository = require("../repositories/UserRepository");
const bcrypt = require("bcryptjs");

class UserService {
  constructor() {
    this.repo = new UserRepository();
  }

  async create(data) {
    const exist = await this.repo.findByEmail(data.email);
    if (exist) throw new Error("Email already exists");

    data.password = await bcrypt.hash(data.password, 10);
    return this.repo.create(data);
  }

  getAll() {
    return this.repo.findAll();
  }

  getById(id) {
    return this.repo.findById(id);
  }

  update(id, data) {
    delete data.password;
    return this.repo.update(id, data);
  }

  async updatePassword(id, password) {
    const hash = await bcrypt.hash(password, 10);
    return this.repo.updatePassword(id, hash);
  }

  delete(id) {
    return this.repo.delete(id);
  }
}

module.exports = UserService;
