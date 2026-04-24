import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  
  function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  if (email === "admin@test.com") {
    login("admin");
    navigate("/dashboard");
  } else {
    login("user");
    navigate("/landing");
  }
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-blue-400 to-blue-800">
      
      <div className="backdrop-blur-lg bg-white/70 border border-white/20 shadow-xl rounded-2xl p-8 w-80 text-blue-900">
        
        <h2 className="text-2xl font-semibold text-center mb-6">
          Welcome Back 
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/80 placeholder-gray/400 focus:outline-none focus:ring-2 focus:ring-blue"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/80 placeholder-gray/400 focus:outline-none focus:ring-2 focus:ring-blue"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-sm text-white/80"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between text-sm text-blue/80">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" />
              Remember
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-blue-600 font-semibold py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Login
          </button>

        </form>

        {/* Footer */}
        <p className="text-sm text-center mt-6 text-blue/80">
          Don’t have an account?{" "}
          <span className="underline cursor-pointer">Sign up</span>
        </p>
      </div>
    </div>
  );
}