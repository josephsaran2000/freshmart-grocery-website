import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Login.css';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError('Please fill in all fields.');
            return;
        }

        try {

            // LOGIN
            if (isLogin) {

                const response = await axios.post(
                    "http://localhost:8080/api/auth/login",
                    {
                        email: formData.email,
                        password: formData.password
                    }
                );

                const data = response.data;

                // Save JWT token if backend sends it
                if (data.token) {
                    localStorage.setItem("token", data.token);
                }

                login({
                    email: data.email || formData.email,
                    name: data.name || formData.email.split('@')[0],
                    role: data.role || "ROLE_USER"
                });

                navigate('/');

            }
            // REGISTER
            else {

                if (!formData.name) {
                    setError('Please enter your name.');
                    return;
                }

                await axios.post(
                    "http://localhost:8080/api/auth/register",
                    {
                        name: formData.name,
                        email: formData.email,
                        password: formData.password
                    }
                );

                alert("Registration successful! Please login.");
                setIsLogin(true);
            }

        } catch (error) {
            console.error("FULL ERROR:", error);

            setError(
                error.response?.data ||
                error.response?.data?.message ||
                error.message ||
                "Server error"
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>{isLogin ? 'Welcome Back!' : 'Create an Account'}</h2>
                <p className="auth-subtitle">
                    {isLogin ? 'Sign in to access your cart and past orders.' : 'Join fresh groceries delivery network today.'}
                </p>

                {error && <div className="auth-error">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                            />
                        </div>
                    )}

                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" className="auth-btn">
                        {isLogin ? 'Log In' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-switch">
                    <p>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <span
                            onClick={() => setIsLogin(!isLogin)}
                            className="switch-text"
                        >
                            {isLogin ? ' Sign Up' : ' Log In'}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;