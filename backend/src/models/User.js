class User {
  constructor({
    _id,
    name,
    email,
    password,
    role = 'MEMBER',
    createdAt = new Date(),
    updatedAt = new Date(),
  }) {
    this._id = _id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = User;