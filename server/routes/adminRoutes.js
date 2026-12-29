
import express from "express";
import { rateLimit } from "express-rate-limit";

import adminAuth from "../middleware/adminAuth.js";

import {
  adminLogin,
  adminLogout,
  getAdminProfile,
  getMessages,
  updateMessageStatus,
  deleteMessage,
  replyToMessage,
} from "../controllers/adminController.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Try again later.",
  },
});

// AUTHENTICATION
router.post("/login", loginLimiter, adminLogin);
router.post("/logout", adminLogout);
router.get("/me", adminAuth, getAdminProfile);

// MESSAGES
router.get("/messages", adminAuth, getMessages);

router.patch(
  "/messages/:id",
  adminAuth,
  updateMessageStatus
);

// REPLY
router.post(
  "/messages/:id/reply",
  adminAuth,
  replyToMessage
);

// DELETE
router.delete(
  "/messages/:id",
  adminAuth,
  deleteMessage
);

export default router;