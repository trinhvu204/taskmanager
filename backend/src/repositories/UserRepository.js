const UserModel = require("../models/UserSchema");

class UserRepository {
  create(data) {
    return UserModel.create(data);
  }

  findByEmail(email) {
    return UserModel.findOne({ email });
  }

  findById(id) {
    return UserModel.findById(id);
  }
  update(id, data) {  
    return UserModel.findByIdAndUpdate(id, data, { new: true });
  }
   findAll() {
    return UserModel.find();
  }
    delete(id) {
    return UserModel.findByIdAndDelete(id);
  }
}

module.exports = UserRepository;
