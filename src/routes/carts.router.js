import { Router } from "express";
import passport from "passport";
import { authorize } from "../middlewares/auth.middleware.js";

import {
  createCart,
  getCartById,
  addProductToCart,
  deleteProductFromCart,
  purchaseCart
} from "../controllers/carts.controller.js";

const router = Router();

router.post(
  "/",
  passport.authenticate("current", { session: false }),
  authorize("user"),
  createCart
);

router.get(
  "/:cid",
  passport.authenticate("current", { session: false }),
  authorize("user", "admin"),
  getCartById
);

router.post(
  "/:cid/products/:pid",
  passport.authenticate("current", { session: false }),
  authorize("user"),
  addProductToCart
);

router.delete(
  "/:cid/products/:pid",
  passport.authenticate("current", { session: false }),
  authorize("user"),
  deleteProductFromCart
);

router.post(
  "/:cid/purchase",
  passport.authenticate("current", { session: false }),
  authorize("user"),
  purchaseCart
);

export default router;
