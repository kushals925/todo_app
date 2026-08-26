import { useState, useContext } from "react";
import apiClient from "../api/apiClient";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            // Create account
            await apiClient.post("/auth/signup", formData);

            // Automatically log in after signup
            const res = await apiClient.post("/auth/login", {
                identifier: formData.username,
                password: formData.password,
            });

            // Store token and go to dashboard
            login(res.data.token);

        } catch (error) {
            console.error(
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Signup failed. Please try again."
            );
        }
    };

    return (
        <div className="auth-page">

            <form
                className="auth-card"
                onSubmit={handleSubmit}
            >

                <h2>Sign Up</h2>

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    required
                />

                <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                />

                <input
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                />

                <button type="submit">
                    Sign Up
                </button>

                <p>
                    Already have an account?{" "}

                    <span
                        style={{
                            color: "#2563eb",
                            cursor: "pointer",
                            fontWeight: "bold"
                        }}
                        onClick={() => navigate("/login")}
                    >
                        Log in
                    </span>
                </p>

            </form>

        </div>
    );
}