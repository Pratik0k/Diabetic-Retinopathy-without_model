import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar.jsx";
import Home from "./Components/Home.jsx";
import Login from "./Components/Login.jsx"; // example login page
import AddDetails from "./Components/AddDetails.jsx";
import DiseasePage from "./Components/DiseasePage.jsx";
import Recommend from "./Components/Recommend.jsx";
import Signup from "./Components/Signup.jsx";
import VerifyOTP from "./Components/VerifyOTP.jsx";
import Suggestion from "./Components/Suggestions.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        {/* Navbar */}
        {/* <Navbar /> */}

        {/* Main Content */}
        <main className=""> 
          <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
             <Route path="/addDetails" element={<AddDetails/>} />
              <Route path="/disease" element={<DiseasePage/>} />
              <Route path="/recommend" element={<Recommend/>} />
              <Route path="/suggestion" element={<Suggestion/>} />
               <Route path="/signup" element={<Signup />} />
                 <Route path="/verify-otp" element={<VerifyOTP/>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
