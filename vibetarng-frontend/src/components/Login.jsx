import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left gradient panel - hidden on small screens */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 dark:from-pink-600 dark:via-purple-600 dark:to-indigo-800">
        {/* You can add logo or illustration here */}
      </div>
      
      {/* Right form panel */}
      <div className="flex flex-1 flex-col justify-center px-8 py-12 bg-white dark:bg-gray-900">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
          Welcome Back
        </h2>
        
        <form className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Email address
            </label>
            <input 
              type="email" 
              id="email" 
              required 
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white" 
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input 
              type="password" 
              id="password" 
              required 
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white" 
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
