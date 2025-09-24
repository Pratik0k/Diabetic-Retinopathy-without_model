import React, { useEffect } from "react";
import { FaMoon } from "react-icons/fa";
import { FiSun } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../redux/themeSlice.js";
import Logo from "./Logo.jsx";
import Login from "./Login.jsx";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  const navigate=useNavigate();

  useEffect(() => {
    const element = document.documentElement;
    if (theme === "dark") {
      element.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      element.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [theme]);

 const handleSignup=()=>{
    navigate('/login')
 }

  return (
    <div
     className={`fixed top-0 left-0 w-full z-50 shadow-md px-6 py-4 flex justify-between items-center transition-all duration-300 ${
  theme === "dark" 
    ? "bg-[#0F0233] text-white"   // Dark mode background
    :  "bg-[#FFFFFF] text-[#0F0233]" // Light mode background
}`}
    >
      <h1 className="font-bold text-3xl hover:scale-90 transition-transform duration-300 cursor-pointer">
       <Logo />
      </h1>

      <div className="flex items-center gap-8 font-semibold text-lg mr-5">
        <h2 className="hover:text-blue-500 cursor-pointer">Home</h2>
        <h2 className="hover:text-blue-500 cursor-pointer">Details</h2>
        <Link to='/adddetails'><h2 className="hover:text-blue-500 cursor-pointer">Add Records</h2></Link>
      </div>

      <div className="flex items-center gap-4">
        <div
          onClick={() => dispatch(toggleTheme())}
          className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer shadow
    ${theme === "light" ? "hover:bg-gray-100" : "dark:hover:bg-gray-700"}`}
        >
          {theme === "dark" ? <FiSun size={15} /> : <FaMoon size={15} />}
        </div>

        <button onClick={handleSignup} className="bg-blue-500 px-5 py-2 text-white rounded hover:bg-blue-600">
          SIGN UP
        </button>
      </div>
    </div>
  );
};

export default Navbar;
