import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, getCartTotal } = useCart();
    const navigate = useNavigate();

    return (
        <div className="cart-container">
            <h2 className="cart-title">Your Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is currently empty. 🛒</p>
                    <button className="continue-shopping-btn" onClick={() => navigate('/products')}>
                        Continue Shopping
                    </button>
                </div>
            ) : (
                <div className="cart-content">
                    <div className="cart-items-list">
                        {cartItems.map(item => (
                            <div className="cart-item" key={item.id}>
                                <div className="item-img">
                                    <img src={item.imageUrl} alt={item.name} />
                                </div>
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p className="item-category">{item.category}</p>
                                </div>
                                <div className="item-price-qty">
                                    <p className="item-price">${item.price.toFixed(2)}</p>
                                    <p className="item-qty">Qty: {item.quantity}</p>
                                </div>
                                <div className="item-total">
                                    <p className="item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal:</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Delivery:</span>
                            <span>$5.00</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total:</span>
                            <span>${(getCartTotal() + 5).toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn" onClick={() => navigate('/checkout')}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
