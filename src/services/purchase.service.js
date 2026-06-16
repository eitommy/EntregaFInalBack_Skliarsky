import { v4 as uuidv4 } from "uuid";
import {
  cartsRepository,
  productsRepository,
  ticketsRepository
} from "../repositories/index.js";

export const purchaseCartService = async (cartId, user) => {
  const cart = await cartsRepository.getCartById(cartId);

  if (!cart) {
    return {
      statusCode: 404,
      response: {
        status: "error",
        message: "Carrito no encontrado"
      }
    };
  }

  let totalAmount = 0;
  const purchasedProducts = [];
  const failedProducts = [];

  for (const item of cart.products) {
    const product = item.product;
    const quantity = item.quantity;

    if (!product) {
      continue;
    }

    if (product.stock >= quantity) {
      const newStock = product.stock - quantity;

      await productsRepository.updateProduct(product._id, {
        stock: newStock
      });

      totalAmount += product.price * quantity;

      purchasedProducts.push({
        product: product._id,
        quantity,
        price: product.price
      });
    } else {
      failedProducts.push({
        product: product._id,
        title: product.title,
        requestedQuantity: quantity,
        availableStock: product.stock
      });
    }
  }

  if (purchasedProducts.length === 0) {
    return {
      statusCode: 400,
      response: {
        status: "error",
        message: "No se pudo comprar ningún producto por falta de stock",
        failedProducts
      }
    };
  }

  const ticket = await ticketsRepository.createTicket({
    code: uuidv4(),
    amount: totalAmount,
    purchaser: user.email,
    products: purchasedProducts
  });

  const purchasedIds = purchasedProducts.map(item => item.product.toString());

  const remainingProducts = cart.products
    .filter(item => !purchasedIds.includes(item.product._id.toString()))
    .map(item => ({
      product: item.product._id,
      quantity: item.quantity
    }));

  await cartsRepository.updateCartProducts(cartId, remainingProducts);

  return {
    statusCode: 200,
    response: {
      status: "success",
      message: "Compra procesada correctamente",
      ticket,
      failedProducts
    }
  };
};
