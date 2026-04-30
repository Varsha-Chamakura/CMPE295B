import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login: setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const user = await login(email, password);
      if (!user) throw new Error("Invalid credentials");
      setUser(user);
      navigate(user.role === "coach" ? "/coach" : "/home");
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (type) => {
    if (type === "coach") {
      setEmail("alex@fittrack.com");
      setPassword("demo1234");
    } else {
      setEmail("alice@email.com");
      setPassword("demo1234");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-500">FitTrack</h1>
          <p className="text-gray-500 text-sm mt-1">AI-Powered Fitness Coaching</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white rounded-lg py-2 text-sm font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-2">Demo accounts</p>
            <div className="flex gap-2">
              <button
                onClick={() => fillDemo("coach")}
                className="flex-1 text-xs border border-blue-200 text-blue-500 rounded-lg py-1.5 hover:bg-blue-50 transition-colors"
              >
                Coach Alex
              </button>
              <button
                onClick={() => fillDemo("client")}
                className="flex-1 text-xs border border-gray-200 text-gray-500 rounded-lg py-1.5 hover:bg-gray-50 transition-colors"
              >
                Alice (Client)
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          SJSU CMPE 295B Capstone Project
        </p>
      </div>
    </div>
  );
}
