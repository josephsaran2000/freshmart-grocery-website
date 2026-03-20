import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { cartItems } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <Link to="/">FreshMart 🛒</Link>
            </div>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Shop</Link></li>
                <li>
                    <Link to="/cart">
                        Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                </li>
                {user ? (
                    <>
                        <li><span className="welcome-text">Hi, {user.name || user.email.split('@')[0]}</span></li>
                        <li><Link to="/orders">My Orders</Link></li>
                        {user.role === 'ROLE_ADMIN' && <li><Link to="/admin">Admin</Link></li>}
                        <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
                    </>
                ) : (
                    <li><Link to="/login" className="login-link">Login</Link></li>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
