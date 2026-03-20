import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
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
        if (!formData.email || !formData.password) {
            setError('Please fill in all fields.');
            return;
        }

        try {
            if (isLogin) {
                // Login Flow
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: formData.email, password: formData.password })
                });

                const data = await response.json();

                if (response.ok) {
                    login(data);
                    navigate('/');
                } else {
                    setError(data.message || 'Login failed. Please check your credentials.');
                }
            } else {
                // Registration Flow
                if (!formData.name) {
                    setError('Please enter your name.');
                    return;
                }

                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password, role: 'ROLE_USER' })
                });

                if (response.ok) {
                    const data = await response.json();
                    login(data);
                    navigate('/');
                } else {
                    const errorText = await response.text();
                    try {
                        const errorData = JSON.parse(errorText);
                        setError(errorData.message || 'Registration failed.');
                    } catch {
                        setError('Registration failed. Email might already be in use.');
                    }
                }
            }
        } catch (err) {
            setError('Network error. Please try again later.');
            console.error('Authentication Error:', err);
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
                            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
                        </div>
                    )}

                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                    </div>

                    <button type="submit" className="auth-btn">
                        {isLogin ? 'Log In' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-switch">
                    <p>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <span onClick={() => setIsLogin(!isLogin)} className="switch-text">
                            {isLogin ? ' Sign Up' : ' Log In'}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
