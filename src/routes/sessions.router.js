import { Router } from "express";
import passport from "passport";

import {
  register,
  login,
  current,
  forgotPassword,
  resetPassword,
  resetPasswordView,
  resetPasswordForm,
  logout
} from "../controllers/sessions.controller.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.get(
  "/current",
  passport.authenticate("current", { session: false }),
  current
);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

router.get("/reset-password-view", resetPasswordView);
router.post("/reset-password-form", resetPasswordForm);

router.post("/logout", logout);

export default router;
