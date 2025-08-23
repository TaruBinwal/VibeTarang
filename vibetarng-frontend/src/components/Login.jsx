import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password,setPassword]= useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
    const navigate = useNavigate();

  const handleLearnMoreClick = () => {
    console.log("button presses register");
       navigate("/home");
   // navigate("/register"); // Redirect to your registration route
  };
    
  const handleSubmit = async (e) =>{
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res= await fetch("http://localhost:5000/api/auth/login",{
        method:"POST",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify({email,password}),
      });

      const data = await res.json();
      if(!res.ok){
        setError(data.message || "Login failed");
        setLoading(false);
        return ;
      }
      localStorage.setItem("token",data.token);
      //Redirect or update UI her 
      alert("Login succesful!");
      setLoading(false);
      navigate("/home");
    } catch (error) {
      setError("an aerror occured");
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400">
      <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl flex w-[850px] max-w-full">
        {/* Left: Login Form Section */}
        <div className="flex-1 px-10 py-12 flex flex-col justify-center">
          <div className="mb-6 text-2xl font-bold">
            Log In <span className="text-gray-400">/ Sign Up On Circle</span>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 border rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-400"
               value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-purple-500" /> Remember me
              </label>
              <a href="#" className="text-purple-600 hover:underline">
                Forgot Password?
              </a>
            </div>
             <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-lg font-semibold text-lg shadow-md"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>
          <div className="my-4 flex items-center">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="mx-2 text-gray-500 text-xs">or connect with</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>
          <div className="flex justify-center gap-4">
            <button className="bg-red-500 hover:bg-red-600 text-white rounded-full px-6 py-2 text-sm">
              Google
            </button>
            {/* Add more social buttons as needed */}
          </div>
          <div className="mt-6 text-center text-gray-600 text-sm">
            Don’t have an account? <a href="#" className="text-purple-600 hover:underline">Sign up</a>
          </div>
        </div>
        {/* Right: Circle Accent Section */}
        <div className="flex-1 bg-gradient-to-tr from-pink-400 via-purple-400 to-indigo-500 rounded-r-2xl flex flex-col justify-center items-center text-white text-center relative">
          <div className="absolute w-60 h-60 bg-white/20 rounded-full -top-20 right-1/2 translate-x-1/2 blur-2xl"></div>
          <div>
            <span className="block text-3xl font-extrabold mb-2">Circle</span>
            <span className="text-base opacity-80">
              Connect with friends and the world around you.<br />
              Messaging, calling, and much more.
            </span>
            <div className="mt-6">
              <button className="bg-white/30 px-6 py-2 rounded-full text-white font-medium border border-white/40 hover:bg-white/40 transition" onClick={handleLearnMoreClick}> 
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


// const Login = () => {
//   return (
//     <div className="min-h-screen flex">
//       {/* Left gradient panel - hidden on small screens */}
//       <div className="hidden lg:flex flex-1 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 dark:from-pink-600 dark:via-purple-600 dark:to-indigo-800">
//         {/* You can add logo or illustration here */}
//       </div>
      
//       {/* Right form panel */}
//       <div className="flex flex-1 flex-col justify-center px-8 py-12 bg-white dark:bg-gray-900">
//         <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
//           Welcome Back
//         </h2>
        
//         <form className="space-y-6">
//           <div>
//             <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
//               Email address
//             </label>
//             <input 
//               type="email" 
//               id="email" 
//               required 
//               className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white" 
//             />
//           </div>
          
//           <div>
//             <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
//               Password
//             </label>
//             <input 
//               type="password" 
//               id="password" 
//               required 
//               className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white" 
//             />
//           </div>
          
//           <button 
//             type="submit" 
//             className="w-full py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           >
//             Log In
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
