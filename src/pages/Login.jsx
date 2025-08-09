import React, { useState } from "react";
import { useAuthStore } from "../stores/useAuthStore";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loginWithGoogle, token, error, loading } = useAuthStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token) navigate("/");
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
    if (!error) toast.success("Logged in!");
  };

  return (
    <div className="max-w-md mx-auto mt-20 px-6 py-8 rounded shadow-md bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="Email"
          value={email}
          autoComplete="email"
          onChange={e => setEmail(e.target.value)}
        />
        <input
          className="w-full p-2 border rounded"
          placeholder="Password"
          type="password"
          value={password}
          autoComplete="current-password"
          onChange={e => setPassword(e.target.value)}
        />
        <button
          className="w-full bg-blue-600 text-white p-2 rounded cursor-pointer"
          disabled={loading}
        >
          Login
        </button>
      </form>
      <button
        onClick={loginWithGoogle}
        className="w-full mt-4 p-2 rounded bg-red-500 text-white cursor-pointer"
        disabled={loading}
      >
        Login with Google
      </button>
      <div className="mt-4 text-gray-500">
        Don&apos;t have an account? <Link to="/register" className="text-blue-600">Register</Link>
      </div>
      {error && <div className="text-red-500 mt-4">{error}</div>}
    </div>
  );
}
