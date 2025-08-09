import React, { useState } from "react";
import { useAuthStore } from "../../stores/useAuthStore";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register, token, error, loading } = useAuthStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(email, password);
    if (!error) toast.success("Registered!");
  };

  return (
    <div className="max-w-md mx-auto mt-20 px-6 py-8 rounded shadow bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-6">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="Email"
          type="email"
          value={email}
          autoComplete="email"
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full p-2 border rounded"
          placeholder="Password"
          type="password"
          value={password}
          autoComplete="new-password"
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-blue-300"
          disabled={loading}
        >
          Register
        </button>
      </form>
      <div className="mt-4 text-gray-500">
        Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
      </div>
      {error && <div className="text-red-500 mt-4">{error}</div>}
    </div>
  );
}
