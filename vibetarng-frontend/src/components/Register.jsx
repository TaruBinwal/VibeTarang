import React, { useState } from "react";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      alert("Registration successful! Please log in.");
      setLoading(false);
      // Optionally redirect to login page here
    } catch (err) {
      setError("An error occurred");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400">
      <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl flex w-[850px] max-w-full">
        {/* Left: Registration Form Section */}
        <div className="flex-1 px-10 py-12 flex flex-col justify-center">
          <div className="mb-6 text-2xl font-bold">
            Sign Up <span className="text-gray-400">/ Create Your Account</span>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-3 border rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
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
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-lg font-semibold text-lg shadow-md"
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </form>
          <div className="mt-6 text-center text-gray-600 text-sm">
            Already have an account? <a href="/login" className="text-purple-600 hover:underline">Log in</a>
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
              <button className="bg-white/30 px-6 py-2 rounded-full text-white font-medium border border-white/40 hover:bg-white/40 transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
