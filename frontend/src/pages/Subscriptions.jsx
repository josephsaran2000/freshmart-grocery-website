import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Subscriptions.css';

const Subscriptions = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialProductId = queryParams.get('productId');

    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(initialProductId || '');
    const [frequency, setFrequency] = useState('Daily');
    const [placingTime, setPlacingTime] = useState('08:00');
    const [deliveryTime, setDeliveryTime] = useState('09:00');
    const [customerAddress, setCustomerAddress] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (!user) {
            alert('Please login to create a subscription.');
            navigate('/login');
            return;
        }

        const fetchDailyProducts = async () => {
            try {
                const res = await axios.get('/api/products');
                const dailyProducts = res.data.filter(p => p.isDailyNeed);
                setProducts(dailyProducts);
            } catch (err) {
                console.error("Error fetching daily products", err);
            }
        };
        fetchDailyProducts();
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedProduct) {
            alert("Please select a product to subscribe to.");
            return;
        }

        const productDetails = products.find(p => p.id === parseInt(selectedProduct));

        if (!productDetails) return;

        const subscriptionData = {
            userId: user.id,
            customerName: user.name || user.email.split('@')[0],
            customerAddress: customerAddress,
            frequency: frequency,
            placingTime: placingTime,
            deliveryTime: deliveryTime,
            items: [
                {
                    productId: productDetails.id,
                    productName: productDetails.name,
                    quantity: 1, // Defaulting to 1 for simplicity, can be expanded
                    price: productDetails.price
                }
            ]
        };

        try {
            await axios.post('/api/subscriptions', subscriptionData);
            setIsSuccess(true);
        } catch (error) {
            console.error('Error creating subscription:', error);
            alert('Failed to create subscription. Please try again.');
        }
    };

    if (isSuccess) {
        return (
            <div className="subscription-success">
                <div className="success-icon">✅</div>
                <h2>Subscription Created Successfully!</h2>
                <p>Your {frequency.toLowerCase()} subscription has been set up.</p>
                <button className="back-home-btn" onClick={() => navigate('/')}>Return to Home</button>
            </div>
        );
    }

    return (
        <div className="subscriptions-container">
            <div className="subscriptions-header">
                <h2>Set Up Your Subscription</h2>
                <p>Never run out of your daily essentials.</p>
            </div>

            <div className="subscription-form-section">
                <form className="subscription-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Select Product</label>
                        <select
                            value={selectedProduct}
                            onChange={(e) => setSelectedProduct(e.target.value)}
                            required
                        >
                            <option value="">-- Choose a product --</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>
                                    {p.name} - ${p.price.toFixed(2)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="input-group row-group">
                        <div className="half-width">
                            <label>Frequency</label>
                            <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                                <option value="Daily">Daily</option>
                                <option value="Weekly">Weekly</option>
                            </select>
                        </div>
                        <div className="half-width">
                            <label>Delivery Address</label>
                            <input
                                type="text"
                                value={customerAddress}
                                onChange={(e) => setCustomerAddress(e.target.value)}
                                required
                                placeholder="123 Fresh Ave"
                            />
                        </div>
                    </div>

                    <div className="input-group row-group">
                        <div className="half-width">
                            <label>Order Placing Time</label>
                            <input
                                type="time"
                                value={placingTime}
                                onChange={(e) => setPlacingTime(e.target.value)}
                                required
                            />
                        </div>
                        <div className="half-width">
                            <label>Preferred Delivery Time</label>
                            <input
                                type="time"
                                value={deliveryTime}
                                onChange={(e) => setDeliveryTime(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="subscribe-confirm-btn">
                        Confirm Subscription
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Subscriptions;
