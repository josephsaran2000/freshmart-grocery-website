import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isSuccess, setIsSuccess] = useState(false);

    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        address: '',
        paymentMethod: 'card'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (cartItems.length === 0) return;

        const orderData = {
            userId: user?.id,
            customerName: formData.fullName,
            customerAddress: formData.address,
            paymentMethod: formData.paymentMethod,
            totalAmount: getCartTotal() + 5,
            items: cartItems.map(item => ({
                productId: item.id,
                productName: item.name,
                quantity: item.quantity,
                price: item.price
            }))
        };

        try {
            await axios.post('/api/orders', orderData);
            setIsSuccess(true);
            clearCart();
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order. Please try again.');
        }
    };

    if (isSuccess) {
        return (
            <div className="checkout-success">
                <div className="success-icon">✅</div>
                <h2>Order Placed Successfully!</h2>
                <p>Thank you for shopping at FreshMart. Your order is being processed.</p>
                <button className="back-home-btn" onClick={() => navigate('/')}>Return to Home</button>
            </div>
        );
    }

    return (
        <div className="checkout-container">
            <div className="checkout-header">
                <h2>Checkout Securely</h2>
                <p>Please enter your details to complete your order.</p>
            </div>

            <div className="checkout-content">
                <div className="checkout-form-section">
                    <form className="checkout-form" onSubmit={handlePlaceOrder}>
                        <h3>Shipping Details</h3>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="John Doe" />
                        </div>
                        <div className="input-group">
                            <label>Delivery Address</label>
                            <textarea name="address" value={formData.address} onChange={handleChange} required placeholder="123 Fresh Ave, Grocery City"></textarea>
                        </div>

                        <h3>Payment Method</h3>
                        <div className="input-group">
                            <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                                <option value="card">💳 Credit/Debit Card</option>
                                <option value="cod">💵 Cash on Delivery</option>
                            </select>
                        </div>

                        <button type="submit" className="pay-btn" disabled={cartItems.length === 0}>
                            Complete Order • ${(getCartTotal() + 5).toFixed(2)}
                        </button>
                    </form>
                </div>

                <div className="checkout-summary">
                    <h3>Items ({cartItems.reduce((acc, c) => acc + c.quantity, 0)})</h3>
                    <div className="mini-cart">
                        {cartItems.map(item => (
                            <div key={item.id} className="mini-cart-item">
                                <span>{item.quantity}x {item.name}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-totals">
                        <p>Subtotal: <span>${getCartTotal().toFixed(2)}</span></p>
                        <p>Delivery: <span>$5.00</span></p>
                        <p className="grand-total">Total: <span>${(getCartTotal() + 5).toFixed(2)}</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
