'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { auth, db } from '../../firebase';
import { createUserWithEmailAndPassword ,updateProfile} from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { FirebaseError } from 'firebase/app';

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  firebase?: string;
  success?: string;
};

// Clean & Reusable Helper Function for Password Validation
const checkPasswordStrength = (pass: string): string => {
  if (pass.length < 6) return 'Password must be at least 6 characters long';
  
  const specialCharRegex = /[^A-Za-z0-9]/;
  const alphaRegex = /[A-Za-z]/;
  if (!specialCharRegex.test(pass) || !alphaRegex.test(pass)) {
    return 'Password must contain at least one special character and one alphabet';
  }
  return ''; // No error
};

export default function SignupPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Phase 1: Real-time validation during typing
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);
 let currentError = '';
  if (name === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.trim() && !emailRegex.test(value)) {
      currentError = 'Invalid email format';
    }
  }
   

    if (name === 'password') {
      currentError = checkPasswordStrength(value); // Used helper function here
    }

    if (name === 'confirmPassword') {
      if (updatedData.password !== value) {
        currentError = 'Passwords do not match';
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: currentError,
      firebase: '',
      success: '',
    }));
  };

  // Phase 2: Final gatekeeper check on form submission
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim()) newErrors.email = 'Please enter your email';
    if (!formData.password.trim()) newErrors.password = 'Please enter a password';
    if (!formData.confirmPassword.trim()) newErrors.confirmPassword = 'Please confirm your password';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (formData.password) {
      newErrors.password = checkPasswordStrength(formData.password); // Used helper function here
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Clean up empty strings from error object
    if (!newErrors.password) delete newErrors.password;
    if (!newErrors.confirmPassword) delete newErrors.confirmPassword;

    setErrors((prev) => ({
      ...prev,
      ...newErrors,
      firebase: '',
      success: '',
    }));

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      // 👇 Ye naya add karein — Firebase Auth profile mein naam save karega
    await updateProfile(userCredential.user, {
      displayName: formData.name,
    });

      await addDoc(collection(db, 'users'), {
        uid: userCredential.user.uid,
        name: formData.name,
        email: formData.email,
        role: "user",
        createdAt: new Date().toISOString(),
      });

      setErrors({
        success: 'Signup successful! Redirecting...',
        firebase: '',
      });

      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
setIsLoading(false); // 👈 is line ko add kar do
      setTimeout(() => {
          setErrors({});
        router.push('/user');
      }, 1500
    );
      

    } catch (err: unknown) {
      setIsLoading(false);
      if (err instanceof FirebaseError) {
        if (err.code === 'auth/email-already-in-use') {
          setErrors((prev) => ({
            ...prev,
            firebase: 'Already registered. Go to login.',
          }));
        } else {
          setErrors((prev) => ({
            ...prev,
            firebase: err.message || 'Something went wrong. Please try again.',
          }));
        }
      }
    }
 
  };

  return (
    <div className="min-h-dvh flex items-center justify-center  px-3">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-[#0e1d41] border-2 border-gray-900 text-white px-6 py-4 rounded-2xl shadow-4xl">
        <h1 className="text-3xl font-bold text-center mb-6 mt-3">Signup</h1>

        {/* Name */}
        <div className="mb-3">
          <label className="block mb-1 font-semibold">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full px-4 py-2  border-[3px] border-gray-300   rounded-md focus:outline-none focus:border-blue-700 transition"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2 border-[3px] border-gray-300 rounded-md text-white focus:outline-none focus:border-blue-700 transition "
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="block mb-1 font-semibold">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-2 border-[3px] border-gray-300 rounded-md text-white focus:outline-none focus:border-blue-700 transition  pr-10"
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block mb-1 font-semibold">Confirm Password</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full px-4 py-2 rounded-md  pr-10 border-[3px] border-gray-300 focus:outline-none focus:border-blue-700 transition"
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full text-white py-2 rounded-md font-medium transition ${
            isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? 'Signing up...' : 'Signup'}
        </button>

        {/* Firebase / Success Message */}
        {errors.firebase && (
          <p className="mt-4 text-red-500 text-center text-sm">{errors.firebase}</p>
        )}
        {errors.success && (
          <p className="mt-4 text-green-500 text-center text-sm">{errors.success}</p>
        )}

        {/* Footer */}
        <p className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => router.push('/login')}
            className="text-blue-400 font-semibold hover:underline"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}
