'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { collection, query, where, getDocs } from "firebase/firestore";
import { db,auth } from "../../../firebase";
import { FirebaseError } from "firebase/app";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleLogin = async () => {
    const { email, password } = formData;

    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }

    try {
     const userCredential = await signInWithEmailAndPassword(
  auth,
  email,
  password
);
const q = query(
  collection(db, "users"),
  where("uid", "==", userCredential.user.uid)
);

const querySnapshot = await getDocs(q);
if (!querySnapshot.empty) {
  const userData = querySnapshot.docs[0].data();

  setSuccess("Login successful!");
  setError("");

  if (userData.role === "admin") {
    router.push("/dashboard");
  } else {
    router.push("/user");
  }

  return;
}
    } catch (err: unknown) {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        setError("Invalid credentials. Please check your email or password.");
        break;

      case "auth/too-many-requests":
        setError("Too many attempts. Please try again later.");
        break;

      default:
        setError("Login failed. Please try again.");
        break;
    }
  } else {
    setError("An unexpected error occurred.");
  }

  setSuccess("");
}
  };

  const handleForgotPassword = async () => {
    const { email } = formData;

    if (!email) {
      setError('Please enter your email to reset your password.');
      setSuccess('');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess('Password reset email sent. Check your inbox.');
      setError('');
    } catch (err: unknown) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        typeof (err as { code: string }).code === 'string'
      ) {
        const code = (err as { code: string }).code;
        if (code === 'auth/user-not-found') {
          setError('Email not found. Please check and try again.');
        } else {
          setError('Failed to send reset email. Try again later.');
        }
      } else {
        setError('An unexpected error occurred.');
      }
      setSuccess('');
    }
  };
  return (
    <div className=" min-h-dvh  flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#0e1d41] border border-white text-white p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Email</label>
<input
  type="email"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Enter your Email"
  className="w-full px-4 py-2  border-[3px] border-gray-300 rounded-md focus:outline-none focus:border-blue-700  transition"
/>

        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block mb-1 font-semibold">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your Password"
              className="w-full px-4 py-2   pr-10 border-[3px] border-gray-300 rounded-md focus:outline-none focus:border-blue-700  transition"
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-4">
          <button
            className="text-sm text-blue-400 hover:underline"
            onClick={handleForgotPassword}
          >
            Forgot password?
          </button>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition"
        >
          Login
        </button>

        {/* Error / Success Message */}
        {error && <p className="mt-4 text-red-500 text-center text-sm">{error}</p>}
        {success && <p className="mt-4 text-green-500 text-center text-sm">{success}</p>}

        {/* Footer */}
        <p className="mt-4 text-center text-sm">
          Don’t have an account?{' '}
          <button
            onClick={() => router.push('/')}
            className="text-blue-400 font-semibold hover:underline"
          >
            Signup
          </button>
        </p>
      </div>
    </div>
  );
}