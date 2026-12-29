
import nodemailer from "nodemailer";

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Contact form notification
const sendEmail = async ({ name, email, message }) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: process.env.EMAIL_TO,
    replyTo: email,
    subject: `New Portfolio Message from ${name}`,
    text: `
Name: ${name}
Email: ${email}

Message:
${message}
    `,
  });

  return true;
};

// Admin reply to visitor
export const sendReplyEmail = async ({
  name,
  email,
  reply,
}) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: `"Portfolio Admin" <${process.env.SMTP_USER}>`,
    to: email,
    replyTo: process.env.SMTP_USER,
    subject: "Re: Your message to my portfolio",
    text: `
Hello ${name},

Thank you for contacting me through my portfolio.

${reply}

Best Regards,
Shantanu Jadhav
Portfolio
    `,
  });

  return true;
};

export default sendEmail;