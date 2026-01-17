import express from "express";
import { signUp, signIn, signOut, sendOtpController, verifyOtp, resetPassword, googleAuth } from "../controllers/auth.controllers.js";

const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/signin", signIn);
authRouter.get("/signout", signOut);

// Forgot password routes
authRouter.post("/send-otp",   sendOtpController);
authRouter.post("/verify-otp", verifyOtp);
authRouter.post("/reset-password", resetPassword);
authRouter.post("/google-auth", googleAuth);


export default authRouter;
