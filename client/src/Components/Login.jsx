import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'; // <-- Import useNavigate
import {
  FaSignInAlt,
  FaMoon,
  FaQuestionCircle,
} from "react-icons/fa";
import { FiSun } from "react-icons/fi";
import { MdLockOutline, MdEmail, MdVisibility, MdVisibilityOff } from "react-icons/md"; // Added MdEmail

const Login = () => {
  // --- Start: Logic from the first file ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = () => {
    let formErrors = {};
    if (!email || !emailRegex.test(email)) {
      formErrors.email = 'A valid email is required';
    }
    if (!password || password.length < 6) {
      formErrors.password = 'Password must be at least 6 characters';
    }
    return formErrors;
  };

  const handleLogin = async () => {
    const formErrors = validateForm();
    setErrors(formErrors); // Set errors immediately

    if (Object.keys(formErrors).length === 0) {
      try {
        const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('user', JSON.stringify(data.user));
          alert('Login successful!');
          navigate('/');
        } else {
          // Set a general error if login fails on the server
          setErrors({ api: 'Invalid email or password' });
        }
      } catch (error) {
        console.error('Error during login:', error);
        setErrors({ api: 'Login failed due to a network error.' });
      }
    }
  };
  
  const goToSignup = () => {
    navigate('/signup');
  };
  // --- End: Logic from the first file ---

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div
      className={`flex mt-0 justify-center items-center min-h-screen p-5 transition-colors duration-500 ${
        theme === "dark" ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div
        className={`p-6 rounded-2xl w-[420px] transition-all duration-500 ${
          theme === "dark"
            ? "bg-gray-900 text-white shadow-2xl shadow-purple-900/40"
            : "bg-white text-black shadow-2xl shadow-gray-400/40 ring-1 ring-gray-200"
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <FaSignInAlt className="text-blue-500 mr-2" />
            <h2 className="text-xl font-semibold">Login</h2>
          </div>
          <div
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full cursor-pointer shadow-md"
          >
            {theme === "dark" ? <FiSun size={15} /> : <FaMoon size={15} />}
          </div>
        </div>
        
        {/* API Error Display */}
        {errors.api && <p className="text-red-500 text-sm text-center mb-4">{errors.api}</p>}

        <div className="mb-4">
          <label className="flex items-center mb-2">
            <MdEmail className="mr-2" />
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email} // <-- Bind value
            onChange={(e) => setEmail(e.target.value)} // <-- Add onChange
            className={`w-full p-2 border rounded-md focus:ring-2 focus:outline-none ${
              errors.email ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            } ${theme === "light" ? "placeholder-gray-600" : "placeholder-gray-300"}`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div className="mb-4 relative">
          <label className="flex items-center mb-2">
            <MdLockOutline className="mr-2" />
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              value={password} // <-- Bind value
              onChange={(e) => setPassword(e.target.value)} // <-- Add onChange
              className={`w-full p-2 border rounded-md pr-10 focus:ring-2 focus:outline-none ${
                errors.password ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-blue-500'
              } ${theme === "light" ? "placeholder-gray-600" : "placeholder-gray-300"}`}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none"
            >
              {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        <button 
          onClick={handleLogin} // <-- Add onClick
          className="w-full bg-blue-700 text-white p-2 rounded-md flex items-center justify-center hover:bg-blue-800 shadow-md hover:shadow-lg transition"
        >
          <FaSignInAlt className="mr-2" /> Login
        </button>

        <div className="flex justify-between items-center mt-4">
            <a href="#" className="flex items-center text-sm text-blue-600 hover:underline">
                <FaQuestionCircle className="mr-1" />
                <span>Forgot password?</span>
            </a>
            <p className="text-sm">
                Don't have an account?{' '}
                <span onClick={goToSignup} className="text-blue-600 cursor-pointer hover:underline">
                    Sign up
                </span>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;