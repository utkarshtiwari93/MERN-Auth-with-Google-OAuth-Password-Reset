import React, { useState } from "react";
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { ClipLoader } from "react-spinners";

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1: Send OTP
  const handleSendOtp = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/send-otp`,
        { email },
        { withCredentials: true }
      );
      console.log(result.data);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verify-otp`,
        { email, otp },
        { withCredentials: true }
      );
      console.log(result.data);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async () => {
    setError("");
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/reset-password`,
        { email, password: newPassword },
        { withCredentials: true }
      );
      console.log(result.data);
      navigate("/signin");
    } catch (err) {
      setError(err.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <IoMdArrowBack
            size={20}
            className="text-[#ff4d2d] cursor-pointer"
            onClick={() => navigate("/signin")}
          />
          <h1 className="text-xl font-semibold">Forgot Password</h1>
        </div>

        {/* Step 1 - Email */}
        {step === 1 && (
          <div className="mb-6">
            <label className="block mb-1 text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              placeholder="Your email"
              required
            />
            <button
              type="button"
              onClick={handleSendOtp}
              className="w-full mt-4 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 text-sm flex justify-center"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="#fff" /> : "Send OTP"}
            </button>
            {error && <p className="text-red-500 text-center text-sm mt-1">*{error}</p>}
          </div>
        )}

        {/* Step 2 - OTP */}
        {step === 2 && (
          <div className="mb-6">
            <label className="block mb-1 text-sm font-medium" htmlFor="otp">
              OTP
            </label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              placeholder="Enter received OTP"
              required
            />
            <button
              type="button"
              onClick={handleVerifyOtp}
              className="w-full mt-4 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 text-sm flex justify-center"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="#fff" /> : "Verify OTP"}
            </button>
            {error && <p className="text-red-500 text-center text-sm mt-1">*{error}</p>}
          </div>
        )}

        {/* Step 3 - Reset Password */}
        {step === 3 && (
          <div>
            <div className="mb-6 relative">
              <label className="block mb-1 text-sm font-medium" htmlFor="newPassword">
                New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
                placeholder="Enter new password"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-gray-500 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>

            <div className="mb-6 relative">
              <label className="block mb-1 text-sm font-medium" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                type={showConfirm ? "text" : "password"}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
                placeholder="Confirm new password"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-gray-500 cursor-pointer"
                onClick={() => setShowConfirm((prev) => !prev)}
              >
                {showConfirm ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>

            <button
              type="button"
              className="w-full mt-4 py-2 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 text-sm flex justify-center"
              onClick={handleResetPassword}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="#fff" /> : "Reset Password"}
            </button>
            {error && <p className="text-red-500 text-center text-sm mt-1">*{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
