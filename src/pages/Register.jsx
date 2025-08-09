import React, { useState } from "react";
import { useAuthStore } from "../stores/useAuthStore";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // <-- Full Name
  const { register, loginWithGoogle, token, error, loading } = useAuthStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(email, password, name);
    if (!error) toast.success("Registered!");
  };

  const handleGoogleSignUp = async () => {
    await loginWithGoogle();
    if (!error) toast.success("Signed up with Google!");
  };

  return (
    <div className="max-w-md mx-auto mt-20 px-6 py-8 rounded shadow bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-6">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="Full Name"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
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
      <button
        onClick={handleGoogleSignUp}
        className="w-full mt-4 p-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:bg-red-300"
        disabled={loading}
      >
        Sign Up with Google
      </button>
      <div className="mt-4 text-gray-500">
        Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
      </div>
      {error && <div className="text-red-500 mt-4">{error}</div>}
    </div>
  );
}
