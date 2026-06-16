import nodemailer from "nodemailer";
import config from "../config/config.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: config.mailUser,
    pass: config.mailPass
  }
});

export const sendPasswordResetEmail = async (email, token) => {
  const resetLink = `${config.frontUrl}/api/sessions/reset-password-view?token=${token}`;

  await transporter.sendMail({
    from: `Ecommerce Backend <${config.mailUser}>`,
    to: email,
    subject: "Restablecer contraseña",
    html: `
      <div style="font-family: Arial, sans-serif;">
        <h2>Recuperación de contraseña</h2>
        <p>Hacé click en el siguiente botón para restablecer tu contraseña.</p>
        <a href="${resetLink}"
          style="display:inline-block; padding:12px 18px; background:#0d6efd; color:white; text-decoration:none; border-radius:6px;">
          Restablecer contraseña
        </a>
        <p>Este enlace expira en 1 hora.</p>
        <p>Si no solicitaste este cambio, ignorá este correo.</p>
      </div>
    `
  });
};
