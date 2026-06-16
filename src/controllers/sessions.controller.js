import {
  usersRepository,
  cartsRepository
} from "../repositories/index.js";

import UserDTO from "../dto/user.dto.js";
import { createHash, isValidPassword } from "../utils/bcrypt.js";
import {
  generateToken,
  generateResetToken,
  verifyResetToken
} from "../utils/jwt.js";
import { sendPasswordResetEmail } from "../services/mail.service.js";

export const register = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      age,
      password,
      role
    } = req.body;

    if (!first_name || !last_name || !email || !password) {
      return res.status(400).send({
        status: "error",
        message: "Faltan datos obligatorios"
      });
    }

    const existingUser = await usersRepository.getUserByEmail(email);

    if (existingUser) {
      return res.status(400).send({
        status: "error",
        message: "Ya existe un usuario con ese email"
      });
    }

    const cart = await cartsRepository.createCart();

    const hashedPassword = await createHash(password);

    const newUser = await usersRepository.createUser({
      first_name,
      last_name,
      email,
      age,
      password: hashedPassword,
      role: role || "user",
      cart: cart._id
    });

    res.status(201).send({
      status: "success",
      message: "Usuario registrado correctamente",
      payload: new UserDTO(newUser)
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al registrar usuario"
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await usersRepository.getUserByEmail(email);

    if (!user) {
      return res.status(401).send({
        status: "error",
        message: "Credenciales inválidas"
      });
    }

    const validPassword = await isValidPassword(password, user.password);

    if (!validPassword) {
      return res.status(401).send({
        status: "error",
        message: "Credenciales inválidas"
      });
    }

    const token = generateToken(user);

    res.cookie("jwtCookieToken", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000
    });

    res.send({
      status: "success",
      message: "Login correcto",
      token
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al iniciar sesión"
    });
  }
};

export const current = async (req, res) => {
  const userDTO = new UserDTO(req.user);

  res.send({
    status: "success",
    payload: userDTO
  });
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await usersRepository.getUserByEmail(email);

    if (!user) {
      return res.status(404).send({
        status: "error",
        message: "No existe un usuario con ese email"
      });
    }

    const token = generateResetToken(user);

    await sendPasswordResetEmail(user.email, token);

    res.send({
      status: "success",
      message: "Correo de recuperación enviado"
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: "Error al enviar correo de recuperación"
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).send({
        status: "error",
        message: "Token y nueva contraseña son obligatorios"
      });
    }

    const decoded = verifyResetToken(token);

    const user = await usersRepository.getUserById(decoded.id);

    if (!user) {
      return res.status(404).send({
        status: "error",
        message: "Usuario no encontrado"
      });
    }

    const samePassword = await isValidPassword(newPassword, user.password);

    if (samePassword) {
      return res.status(400).send({
        status: "error",
        message: "No podés usar la misma contraseña anterior"
      });
    }

    const hashedPassword = await createHash(newPassword);

    await usersRepository.updatePassword(user._id, hashedPassword);

    res.send({
      status: "success",
      message: "Contraseña actualizada correctamente"
    });

  } catch (error) {
    res.status(400).send({
      status: "error",
      message: "El enlace expiró o no es válido"
    });
  }
};

export const resetPasswordView = async (req, res) => {
  const { token } = req.query;

  res.send(`
    <html>
      <head>
        <title>Restablecer contraseña</title>
      </head>
      <body style="font-family: Arial; max-width: 500px; margin: 40px auto;">
        <h2>Restablecer contraseña</h2>
        <form method="POST" action="/api/sessions/reset-password-form">
          <input type="hidden" name="token" value="${token}" />
          <label>Nueva contraseña</label>
          <br />
          <input name="newPassword" type="password" required style="width:100%; padding:8px;" />
          <br /><br />
          <button type="submit" style="padding:10px 15px;">Cambiar contraseña</button>
        </form>
      </body>
    </html>
  `);
};

export const resetPasswordForm = async (req, res) => {
  req.body.token = req.body.token;
  req.body.newPassword = req.body.newPassword;

  try {
    const { token, newPassword } = req.body;

    const decoded = verifyResetToken(token);
    const user = await usersRepository.getUserById(decoded.id);

    const samePassword = await isValidPassword(newPassword, user.password);

    if (samePassword) {
      return res.send("No podés usar la misma contraseña anterior");
    }

    const hashedPassword = await createHash(newPassword);

    await usersRepository.updatePassword(user._id, hashedPassword);

    res.send("Contraseña actualizada correctamente");
  } catch (error) {
    res.send("El enlace expiró o no es válido");
  }
};

export const logout = async (req, res) => {
  res.clearCookie("jwtCookieToken");

  res.send({
    status: "success",
    message: "Logout correcto"
  });
};
