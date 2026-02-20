"use client"; // This makes it a client-side component

import { useState } from "react";

export default function LoginPage() {
  // Step 1: Create states for email and password
  const [email, setEmail] = useState("");
  

  // Step 2: Handle login submit
  const handleLogin = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Email:", email);
   
    // Later you can call API here to authenticate the user
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      {/* Login Card */}
      <form 
        onSubmit={handleLogin} 
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <a href="/">
  <img 
    src="images/l1.jpg" // replace with your logo path
    alt="Logo" 
    className="h-10"
  />
</a>
        </div>

        {/* Heading */}
        <h2 className=" text-black text-xl font-semibold text-left ">Sign in</h2>
        <p className= "text-sm text-black font-light font-sans mb-2 ">Enter your email and we'll send you a verification code</p>

        {/* Email Input */}
        <div className="mb-4">
         
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="text-black w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

       
        

        {/* Forgot Password Link */}
       

        {/* Login Button */}
        <button 
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition font-semibold"
        >
          Continue
        </button>

       
      </form>
    </div>
  );
}