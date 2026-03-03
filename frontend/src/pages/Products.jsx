import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import './Products.css';

const dummyProducts = [
    { id: 1, name: 'Fresh Carrots', price: 2.5, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80' },
    { id: 2, name: 'Red Apples', price: 3.0, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=300&q=80' },
    { id: 3, name: 'Chicken Breast', price: 8.5, category: 'Meat', imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&q=80' },
    { id: 4, name: 'Orange Juice', price: 4.0, category: 'Juice', imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451b02?w=300&q=80' },
    { id: 5, name: 'Broccoli', price: 2.0, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&q=80' },
    { id: 6, name: 'Bananas', price: 1.5, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=300&q=80' },
    { id: 7, name: 'Beef Steak', price: 12.0, category: 'Meat', imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&q=80' },
    { id: 8, name: 'Apple Juice', price: 3.5, category: 'Juice', imageUrl: 'https://images.unsplash.com/photo-1622597467836-f38240f95213?w=300&q=80' }
];

const Products = () => {
    const [products, setProducts] = useState(dummyProducts);
    const [filter, setFilter] = useState('All');
    const { addToCart } = useCart();

    useEffect(() => {
        // In a real app, fetch from backend here.
        if (filter === 'All') {
            setProducts(dummyProducts);
        } else {
            setProducts(dummyProducts.filter(p => p.category === filter));
        }
    }, [filter]);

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
                                <p className="price">${product.price.toFixed(2)}</p>
                                <button
                                    className="add-to-cart-btn"
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Cart
                                </button>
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
