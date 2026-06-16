import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import passport from "passport";

import config from "./config/config.js";
import initializePassport from "./config/passport.config.js";

import sessionsRouter from "./routes/sessions.router.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

app.use("/api/sessions", sessionsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

app.get("/", (req, res) => {
  res.send({
    status: "success",
    message: "Servidor Ecommerce funcionando correctamente"
  });
});

try {
  await mongoose.connect(config.mongoUrl);
  console.log("Conectado a MongoDB");

  app.listen(config.port, () => {
    console.log(`Servidor escuchando en puerto ${config.port}`);
  });
} catch (error) {
  console.error("Error conectando a MongoDB:", error.message);
}
