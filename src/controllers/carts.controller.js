import {
  cartsRepository,
  productsRepository
} from "../repositories/index.js";
import { purchaseCartService } from "../services/purchase.service.js";

export const createCart = async (req, res) => {
  try {
    const cart = await cartsRepository.createCart();

    res.status(201).send({
      status: "success",
      message: "Carrito creado correctamente",
      payload: cart
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al crear carrito"
    });
  }
};

export const getCartById = async (req, res) => {
  try {
    const { cid } = req.params;

    const cart = await cartsRepository.getCartById(cid);

    if (!cart) {
      return res.status(404).send({
        status: "error",
        message: "Carrito no encontrado"
      });
    }

    res.send({
      status: "success",
      payload: cart
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al obtener carrito"
    });
  }
};

export const addProductToCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const cart = await cartsRepository.getCartById(cid);

    if (!cart) {
      return res.status(404).send({
        status: "error",
        message: "Carrito no encontrado"
      });
    }

    const product = await productsRepository.getProductById(pid);

    if (!product) {
      return res.status(404).send({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    const existingProduct = cart.products.find(
      item => item.product._id.toString() === pid
    );

    let updatedProducts;

    if (existingProduct) {
      updatedProducts = cart.products.map(item => {
        if (item.product._id.toString() === pid) {
          return {
            product: item.product._id,
            quantity: item.quantity + 1
          };
        }

        return {
          product: item.product._id,
          quantity: item.quantity
        };
      });
    } else {
      updatedProducts = [
        ...cart.products.map(item => ({
          product: item.product._id,
          quantity: item.quantity
        })),
        {
          product: pid,
          quantity: 1
        }
      ];
    }

    const updatedCart = await cartsRepository.updateCartProducts(cid, updatedProducts);

    res.send({
      status: "success",
      message: "Producto agregado al carrito",
      payload: updatedCart
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al agregar producto al carrito"
    });
  }
};

export const deleteProductFromCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const updatedCart = await cartsRepository.deleteProductFromCart(cid, pid);

    if (!updatedCart) {
      return res.status(404).send({
        status: "error",
        message: "Carrito no encontrado"
      });
    }

    res.send({
      status: "success",
      message: "Producto eliminado del carrito",
      payload: updatedCart
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al eliminar producto del carrito"
    });
  }
};

export const purchaseCart = async (req, res) => {
  try {
    const { cid } = req.params;

    const result = await purchaseCartService(cid, req.user);

    res.status(result.statusCode).send(result.response);

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al procesar la compra"
    });
  }
};
