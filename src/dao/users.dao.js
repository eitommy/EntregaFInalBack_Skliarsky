import userModel from "./models/user.model.js";

export default class UsersDAO {
  async getById(id) {
    return await userModel.findById(id).populate("cart");
  }

  async getByEmail(email) {
    return await userModel.findOne({ email }).populate("cart");
  }

  async create(userData) {
    return await userModel.create(userData);
  }

  async update(id, data) {
    return await userModel.findByIdAndUpdate(id, data, { new: true });
  }

  async updatePassword(id, hashedPassword) {
    return await userModel.findByIdAndUpdate(
      id,
      { password: hashedPassword },
      { new: true }
    );
  }
}
