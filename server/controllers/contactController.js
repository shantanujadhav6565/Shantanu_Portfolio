
import Message from "../models/Message.js";
import sendEmail from "../utils/sendEmail.js";

export const createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (
      cleanName.length > 80 ||
      cleanEmail.length > 254 ||
      cleanMessage.length > 3000
    ) {
      return res.status(400).json({
        success: false,
        message: "Input exceeds the allowed length.",
      });
    }

    // Save message in MongoDB
    const newMessage = await Message.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
    });

    // Send email notification
    let emailSent = false;

    try {
      emailSent = await sendEmail({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      });
    } catch (emailError) {
      console.error("Email Error:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Your message has been submitted successfully.",
      emailNotification: emailSent,
    });

  } catch (error) {
    console.error("Contact Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};