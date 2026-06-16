import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role
    },
    config.jwtSecret,
    {
      expiresIn: "24h"
    }
  );
};

export const generateResetToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email
    },
    config.jwtResetSecret,
    {
      expiresIn: "1h"
    }
  );
};

export const verifyResetToken = (token) => {
  return jwt.verify(token, config.jwtResetSecret);
};
