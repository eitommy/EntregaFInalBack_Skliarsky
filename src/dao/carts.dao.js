import cartModel from "./models/cart.model.js";

export default class CartsDAO {
  async create() {
    return await cartModel.create({ products: [] });
  }

  async getById(id) {
    return await cartModel.findById(id).populate("products.product");
  }

  async updateProducts(id, products) {
    return await cartModel.findByIdAndUpdate(
      id,
      { products },
      { new: true }
    ).populate("products.product");
  }

  async deleteProduct(cartId, productId) {
    return await cartModel.findByIdAndUpdate(
      cartId,
      {
        $pull: {
          products: {
            product: productId
          }
        }
      },
      { new: true }
    ).populate("products.product");
  }
}
