    import React, { useState } from "react";
    import axios from "axios";
    import { useNavigate } from "react-router-dom";

    const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const nav = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
        const res = await axios.post("http://localhost:5000/login", formData);
        console.log("Login Response:", res.data);
        localStorage.setItem("token", res.data.token);
        alert("Login Successful!");
        nav("/Dashboard");
        } catch (err) {
        console.error("Login Error:", err);
            if (err.response && err.response.data.error) {
            setError(err.response.data.error);
        } else {
            setError("Something went wrong. Please try again.");
        }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-300 to-blue-400 p-4">
        <div className="bg-indigo-200/20 shadow-lg rounded-2xl w-full max-w-md p-8">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Welcome Back 👋
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
                </label>
                <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
                className="w-full px-4 py-2 border border-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
                </label>
                <input
                type="password"
                name="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="********"
                className="w-full px-4 py-2 border border-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
            </div>

            {error && (
                <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            <div className="flex items-center justify-between text-sm">
                <a href="/forgot-password" className="text-indigo-900 hover:underline">
                Forgot password?
                </a>
            </div>

            <button
                type="submit"
                className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-200"
            >
                Login
            </button>
            </form>

            <p className="text-center text-sm text-gray-900 mt-5">
            Don’t have an account?{" "}
            <a href="/" onClick={() => { nav("/"); }} className="text-indigo-900 hover:underline">
                Sign up
            </a>
            </p>
        </div>
        </div>
    );
    };

    export default Login;
