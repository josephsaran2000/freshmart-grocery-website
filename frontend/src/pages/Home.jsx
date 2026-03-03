import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Home.css';

// Reuse similar dummy data or fetch API
const featuredProducts = [
    { id: 1, name: 'Fresh Carrots', price: 2.5, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80' },
    { id: 2, name: 'Red Apples', price: 3.0, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=300&q=80' },
    { id: 3, name: 'Chicken Breast', price: 8.5, category: 'Meat', imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&q=80' },
    { id: 4, name: 'Orange Juice', price: 4.0, category: 'Juice', imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451b02?w=300&q=80' },
];

const categories = [
    { id: 'veg', name: 'Vegetables', icon: '🥦', color: '#ecfdf5' },
    { id: 'fruit', name: 'Fruits', icon: '🍎', color: '#fef2f2' },
    { id: 'meat', name: 'Meat', icon: '🥩', color: '#fff7ed' },
    { id: 'juice', name: 'Juice', icon: '🧃', color: '#f0f9ff' },
];

const Home = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>Fresh Groceries <br /> <span className="highlight">Delivered to You</span></h1>
                    <p>Get the highest quality vegetables, fruits, meat, and juice delivered directly to your doorstep with our fast and reliable delivery service.</p>
                    <div className="hero-buttons">
                        <button className="cta-btn primary" onClick={() => navigate('/products')}>Shop Now</button>
                        <button className="cta-btn secondary" onClick={() => navigate('/products')}>View Categories</button>
                    </div>
                </div>
                <div className="hero-image">
                    <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80" alt="Groceries basket" />
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <div className="section-header">
                    <h2>Shop by Category</h2>
                    <p>Explore our wide variety of freshness</p>
                </div>
                <div className="category-grid">
                    {categories.map(cat => (
                        <div key={cat.id} className="category-wrap" style={{ backgroundColor: cat.color }} onClick={() => navigate('/products')}>
                            <div className="cat-icon">{cat.icon}</div>
                            <h3>{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="featured-section">
                <div className="section-header featured-header">
                    <h2>Featured Products</h2>
                    <button className="view-all-btn" onClick={() => navigate('/products')}>View All →</button>
                </div>

                <div className="featured-grid">
                    {featuredProducts.map(product => (
                        <div key={product.id} className="home-product-card">
                            <div className="img-container">
                                <img src={product.imageUrl} alt={product.name} />
                            </div>
                            <div className="home-product-info">
                                <h3>{product.name}</h3>
                                <p className="price">${product.price.toFixed(2)}</p>
                                <button className="quick-add-btn" onClick={() => addToCart(product)}>+</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter Banner */}
            <section className="newsletter">
                <div className="newsletter-content">
                    <h2>Get 20% Off Your First Order</h2>
                    <p>Subscribe to our newsletter to receive news, updates, and exclusive offers.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter your email address" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
