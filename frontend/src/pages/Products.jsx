import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Products.css';

const Products = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState('All');
    const { addToCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('/api/products');
                setAllProducts(res.data);
                setProducts(res.data);
            } catch (err) {
                console.error("Error fetching products", err);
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

    useEffect(() => {
        if (filter === 'All') {
            setProducts(allProducts);
        } else {
            setProducts(allProducts.filter(p => p.category === filter));
        }
    }, [filter, allProducts]);

    return (
        <div className="products-container">
            <div className="products-header">
                <h2>Our Fresh Products</h2>
                <p>Finest quality groceries handpicked for you.</p>
            </div>

            <div className="product-filters">
                {['All', 'Vegetables', 'Fruits', 'Meat', 'Juice'].map(category => (
                    <button
                        key={category}
                        className={filter === category ? 'active' : ''}
                        onClick={() => setFilter(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="product-grid">
                {products.length > 0 ? (
                    products.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="img-container">
                                <img src={product.imageUrl} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <span className="category-tag">{product.category}</span>
                                {product.isDailyNeed && <span className="daily-need-tag">Daily Essential</span>}
                                <p className="price">${product.price.toFixed(2)}</p>
                                {product.isDailyNeed ? (
                                    <button
                                        className="add-to-cart-btn subscribe-btn"
                                        onClick={() => navigate(`/subscriptions?productId=${product.id}`)}
                                    >
                                        Subscribe Now
                                    </button>
                                ) : (
                                    <button
                                        className="add-to-cart-btn"
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        Add to Cart
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-products">No products found in this category.</p>
                )}
            </div>
        </div>
    );
};

export default Products;
