export default class CartsRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async createCart() {
    return await this.dao.create();
  }

  async getCartById(id) {
    return await this.dao.getById(id);
  }

  async updateCartProducts(id, products) {
    return await this.dao.updateProducts(id, products);
  }

  async deleteProductFromCart(cartId, productId) {
    return await this.dao.deleteProduct(cartId, productId);
  }
}
