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

function SignUp() {
  const primaryColor = "#ff4d2d";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  // Input states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  // Handle form submission
  const handleSignUp = async (e) => {
    e.preventDefault(); // prevent page refresh
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { fullName, email, password, mobile, role },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      setErr("");
      setLoading(false);
      navigate("/signin"); // redirect after signup
    } catch (error) {
      setErr(error.response?.data?.message || "Signup failed!");
      setLoading(false);
    }
  };

  // Handle Google Authentication
  const handleGoogleAuth = async () => {
   // setErr(""); // clear previous error
    if (!mobile) {
      setErr("Mobile number is required!");
      document.getElementById("mobile")?.focus();
      return;
    }

    try {
      const provider = new GoogleAuthProvider();
      const googleResult = await signInWithPopup(auth, provider);
      const { displayName, email } = googleResult.user;

      const response = await axios.post(
        `${serverUrl}/api/auth/google-auth`,
        { fullName: displayName, email, mobile, role },
        { withCredentials: true }
      );

      // Store user data in redux
      dispatch(setUserData(response.data));

      console.log("Google Auth Success:", response.data);
      navigate("/signin");
    } catch (error) {
      console.error("Google Auth Error:", error.response?.data || error.message);
      setErr(error.response?.data?.message || "Google authentication failed!");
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
          Create an account to get started
        </p>

        {/* Signup Form */}
        <form onSubmit={handleSignUp} className="space-y-3">
          {/* Full Name */}
          <div>
            <label className="block mb-1 text-sm font-medium" htmlFor="name">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              placeholder="Your name"
              required
            />
          </div>

          {/* Email */}
          <div>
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
          </div>

          {/* Mobile */}
          <div>
            <label className="block mb-1 text-sm font-medium" htmlFor="mobile">
              Mobile
            </label>
            <input
              type="tel"
              id="mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              placeholder="Enter mobile no."
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm font-medium" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
                placeholder="Your password"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-[10px] text-gray-500 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="block mb-1 text-sm font-medium" htmlFor="role">
              Role
            </label>
            <div className="flex gap-2">
              {["user", "owner", "delivery"].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={`px-3 py-1 rounded-md border text-sm cursor-pointer ${
                    role === r
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 text-sm"
            disabled={loading}
          >
            {loading ? <ClipLoader size={20} color="#fff" /> : "Sign Up"}
          </button>

          {err && <p className="text-red-500 text-center">*{err}</p>}
        </form>

        {/* Google login */}
        <div className="mt-3">
          <button
            onClick={handleGoogleAuth}
            className="w-full flex items-center justify-center gap-2 py-2 border rounded-md hover:bg-gray-100 text-sm"
          >
            <FcGoogle size={18} />
            <span className="font-medium">Login with Google</span>
          </button>
        </div>

        {/* Already have an account */}
        <p className="text-center text-gray-600 mt-3 text-sm">
          Already have an account?{" "}
          <a href="/signin" className="text-orange-500 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
