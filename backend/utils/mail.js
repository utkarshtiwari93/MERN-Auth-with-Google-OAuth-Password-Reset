import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// ✅ Transporter using Gmail + App Password
const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 587, // TLS port
  secure: false, // use TLS, not SSL
  auth: {
    user: process.env.EMAIL, // your Gmail
    pass: process.env.PASS,  // your App Password (not Gmail password)
  },
  tls: {
    rejectUnauthorized: false, // fix self-signed cert issue
  },
});

// ✅ Send OTP mail function
export const sendOtp = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to,
      subject: "Reset Your Password",
      html: `<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`,
    });

    console.log(`✅ OTP sent successfully to ${to}`);
  } catch (error) {
    console.error("❌ Error sending OTP:", error);
    throw new Error("Failed to send OTP email");
  }
};
