
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/users/register", form);

      setMessage(response.data.message || "Registration successful!");
      setTimeout(() => navigate("/login"), 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          CRM Register
        </h1>

        <input name="name" placeholder="Full Name"
          value={form.name} onChange={handleChange}
          required className="w-full p-3 border rounded-lg mb-4" />

        <input name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange}
          required className="w-full p-3 border rounded-lg mb-4" />

        <input name="password" type="password" placeholder="Password"
          value={form.password} onChange={handleChange}
          required minLength={6}
          className="w-full p-3 border rounded-lg mb-4" />

        <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
          Register
        </button>

        {message && <p className="mt-4 text-center">{message}</p>}

        <p className="text-center mt-4">
          Already registered? <Link to="/login" className="text-blue-600">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
