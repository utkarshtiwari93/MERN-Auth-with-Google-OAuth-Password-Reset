import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners";

function SignIn() {
  const primaryColor = "#ff4d2d";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle form login
  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Email and Password are required");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const res = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { email, password },
        { withCredentials: true }
      );
      console.log("Login success:", res.data);
      dispatch(setUserData(res.data));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle Google login
  const handleGoogleAuth = async () => {
    try {
      setLoading(true);
      setError("");
      const provider = new GoogleAuthProvider();
      const googleResult = await signInWithPopup(auth, provider);

      const { displayName, email } = googleResult.user;

      const response = await axios.post(
        `${serverUrl}/api/auth/google-auth`,
        {
          fullName: displayName,
          email,
          mobile: "", // collect if needed
          role: "user",
        },
        { withCredentials: true }
      );

      console.log("Google Auth Success:", response.data);
      dispatch(setUserData(response.data));
      navigate("/dashboard");
    } catch (err) {
      console.error("Google Auth Error:", err.response?.data || err.message);
      setError("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen w-full flex items-center justify-center p-2"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="bg-white rounded-xl shadow-md w-full max-w-sm p-6"
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1
          className="text-2xl font-bold mb-3 text-center"
          style={{ color: primaryColor }}
        >
          FoodieGo
        </h1>
        <p className="text-gray-600 mb-4 text-center text-sm">
          Welcome back! Please login to continue
        </p>

        <form onSubmit={handleSignIn} className="space-y-3">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-2 text-gray-500 cursor-pointer"
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
            <div className="text-right mt-1">
              <a href="/forgot-password" className="text-orange-500 text-sm">
                Forgot Password?
              </a>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md text-white flex items-center justify-center ${
              loading ? "bg-gray-400" : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {loading ? <ClipLoader size={20} color="#fff" /> : "Login"}
          </button>

          {/* Error message */}
          {error && (
            <p className="text-red-500 text-center text-sm mt-1">*{error}</p>
          )}
        </form>

        {/* Google login */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2 border mt-3 rounded-md hover:bg-gray-100"
        >
          <FcGoogle size={18} />
          {loading ? "Please wait..." : "Login with Google"}
        </button>

        {/* Signup link */}
        <p className="text-center text-gray-600 mt-3 text-sm">
          Don't have an account?{" "}
          <a href="/signup" className="text-orange-500 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
