import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Home.css';

const categories = [
    { id: 'veg', name: 'Vegetables', icon: '🥦', color: '#ecfdf5' },
    { id: 'fruit', name: 'Fruits', icon: '🍎', color: '#fef2f2' },
    { id: 'meat', name: 'Meat', icon: '🥩', color: '#fff7ed' },
    { id: 'juice', name: 'Juice', icon: '🧃', color: '#f0f9ff' },
];

const Home = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    React.useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('/api/products');
                // Just take the first 4 products for the featured section
                setFeaturedProducts(res.data.slice(0, 4));
            } catch (err) {
                console.error("Error fetching featured products", err);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = (product) => {
        if (!user) {
            alert('Please login to add products to your cart.');
            navigate('/login');
            return;
        }
        addToCart(product);
    };

    const handleSubscribe = () => {
        if (!email) {
            alert('Please enter your email address.');
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        // Mock subscription success
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 4000);
    };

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
                                <button className="quick-add-btn" onClick={() => handleAddToCart(product)}>+</button>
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
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button onClick={handleSubscribe}>Subscribe</button>
                    </div>
                    {subscribed && <p style={{ color: '#4ade80', marginTop: '10px', fontWeight: 'bold' }}>Thank you for subscribing!</p>}
                </div>
            </section>
        </div>
    );
};

export default Home;
