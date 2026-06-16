import UsersDAO from "../dao/users.dao.js";
import ProductsDAO from "../dao/products.dao.js";
import CartsDAO from "../dao/carts.dao.js";
import TicketsDAO from "../dao/tickets.dao.js";

import UsersRepository from "./users.repository.js";
import ProductsRepository from "./products.repository.js";
import CartsRepository from "./carts.repository.js";
import TicketsRepository from "./tickets.repository.js";

export const usersRepository = new UsersRepository(new UsersDAO());
export const productsRepository = new ProductsRepository(new ProductsDAO());
export const cartsRepository = new CartsRepository(new CartsDAO());
export const ticketsRepository = new TicketsRepository(new TicketsDAO());
