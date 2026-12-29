import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Message from "../models/Message.js";
import { sendReplyEmail } from "../utils/sendEmail.js";

// COOKIE CONFIGURATION
const cookieOptions = () => ({
  httpOnly: true,

  // HTTPS required in production
  secure: process.env.NODE_ENV === "production",

  // Cross-site cookie for Vercel + Render
  sameSite:
    process.env.NODE_ENV === "production"
      ? "none"
      : "lax",

  path: "/",

  maxAge: 24 * 60 * 60 * 1000,
});

// ADMIN LOGIN
export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !process.env.ADMIN_USERNAME ||
      !process.env.ADMIN_PASSWORD_HASH ||
      !process.env.JWT_SECRET
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid login details.",
      });
    }

    const usernameMatch =
      username === process.env.ADMIN_USERNAME;

    const passwordMatch = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!usernameMatch || !passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect username or password.",
      });
    }

    const token = jwt.sign(
      {
        role: "admin",
        username: process.env.ADMIN_USERNAME,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.cookie("adminToken", token, cookieOptions());

    return res.status(200).json({
      success: true,
      message: "Admin login successful.",
      admin: {
        username: process.env.ADMIN_USERNAME,
      },
    });

  } catch (error) {
    console.error("Admin Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed.",
    });
  }
};

// ADMIN LOGOUT
export const adminLogout = (req, res) => {
  res.clearCookie("adminToken", cookieOptions());

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};

// ADMIN PROFILE
export const getAdminProfile = (req, res) => {
  return res.status(200).json({
    success: true,
    admin: {
      username: req.admin.username,
    },
  });
};

// GET ALL MESSAGES
export const getMessages = async (req, res) => {
  try {
    const filter = {};

    if (req.query.status === "read") {
      filter.isRead = true;
    } else if (req.query.status === "unread") {
      filter.isRead = false;
    }

    const messages = await Message.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    const total = await Message.countDocuments();

    const unread = await Message.countDocuments({
      isRead: false,
    });

    const read = total - unread;

    return res.status(200).json({
      success: true,
      stats: {
        total,
        unread,
        read,
      },
      messages,
    });

  } catch (error) {
    console.error("Get Messages Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch messages.",
    });
  }
};

// UPDATE READ / UNREAD
export const updateMessageStatus = async (req, res) => {
  try {
    const { isRead } = req.body;

    if (typeof isRead !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isRead must be true or false.",
      });
    }

    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead },
      { new: true, runValidators: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message status updated.",
      data: message,
    });

  } catch (error) {
    const badId = error.name === "CastError";

    return res.status(badId ? 400 : 500).json({
      success: false,
      message: badId
        ? "Invalid message ID."
        : "Unable to update message.",
    });
  }
};

// SEND REPLY
export const replyToMessage = async (req, res) => {
  try {
    const { reply } = req.body;

    if (
      typeof reply !== "string" ||
      !reply.trim() ||
      reply.trim().length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "Reply must contain 1 to 5000 characters.",
      });
    }

    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    // SEND EMAIL TO VISITOR
    await sendReplyEmail({
      name: message.name,
      email: message.email,
      reply: reply.trim(),
    });

    // SAVE REPLY IN MONGODB
    message.replies.push({
      message: reply.trim(),
      sentAt: new Date(),
    });

    message.isRead = true;

    await message.save();

    return res.status(200).json({
      success: true,
      message: "Reply sent successfully.",
      data: message,
    });

  } catch (error) {
    console.error("Reply Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send reply. Please try again.",
    });
  }
};

// DELETE MESSAGE
export const deleteMessage = async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(
      req.params.id
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message deleted successfully.",
    });

  } catch (error) {
    const badId = error.name === "CastError";

    return res.status(badId ? 400 : 500).json({
      success: false,
      message: badId
        ? "Invalid message ID."
        : "Unable to delete message.",
    });
  }
};