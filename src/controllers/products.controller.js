import { productsRepository } from "../repositories/index.js";

export const getProducts = async (req, res) => {
  try {
    const products = await productsRepository.getProducts();

    res.send({
      status: "success",
      payload: products
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al obtener productos"
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { pid } = req.params;

    const product = await productsRepository.getProductById(pid);

    if (!product) {
      return res.status(404).send({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    res.send({
      status: "success",
      payload: product
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al obtener producto"
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      code,
      price,
      status,
      stock,
      category,
      thumbnails
    } = req.body;

    const existingProduct = await productsRepository.getProductByCode(code);

    if (existingProduct) {
      return res.status(400).send({
        status: "error",
        message: "Ya existe un producto con ese código"
      });
    }

    const product = await productsRepository.createProduct({
      title,
      description,
      code,
      price,
      status,
      stock,
      category,
      thumbnails
    });

    res.status(201).send({
      status: "success",
      message: "Producto creado correctamente",
      payload: product
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al crear producto"
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { pid } = req.params;

    const updatedProduct = await productsRepository.updateProduct(pid, req.body);

    if (!updatedProduct) {
      return res.status(404).send({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    res.send({
      status: "success",
      message: "Producto actualizado correctamente",
      payload: updatedProduct
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al actualizar producto"
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { pid } = req.params;

    const deletedProduct = await productsRepository.deleteProduct(pid);

    if (!deletedProduct) {
      return res.status(404).send({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    res.send({
      status: "success",
      message: "Producto eliminado correctamente"
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al eliminar producto"
    });
  }
};
