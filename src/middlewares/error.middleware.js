export const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  res.status(500).send({
    status: "error",
    message: "Error interno del servidor"
  });
};
