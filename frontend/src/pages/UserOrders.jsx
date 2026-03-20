import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UserOrders.css';

const UserOrders = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const res = await axios.get(`/api/orders/user/${user.id}`);
                setOrders(res.data.reverse()); // Show newest first
            } catch (err) {
                console.error('Failed to fetch orders:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user, navigate]);

    if (!user) return null;

    if (loading) {
        return <div className="user-orders-loading">Loading your orders...</div>;
    }

    return (
        <div className="user-orders-container">
            <div className="user-orders-header">
                <h2>My Orders</h2>
                <p>View your past purchases from FreshMart.</p>
            </div>

            {orders.length === 0 ? (
                <div className="no-orders">
                    <p>You haven't placed any orders yet.</p>
                    <button className="shop-now-btn" onClick={() => navigate('/products')}>Start Shopping</button>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-card-header">
                                <div>
                                    <span className="order-id">Order #{order.id}</span>
                                    <span className="order-date">Placed on {new Date(order.orderDate).toLocaleDateString()}</span>
                                </div>
                                <span className="order-total">Total: ${order.totalAmount.toFixed(2)}</span>
                            </div>

                            <div className="order-shipping-info">
                                <p><strong>Shipped to:</strong> {order.customerName}</p>
                                <p>{order.customerAddress}</p>
                            </div>

                            <div className="order-items-list">
                                {order.items?.map((item, idx) => (
                                    <div key={idx} className="order-item-row">
                                        <span className="item-name">{item.productName}</span>
                                        <span className="item-qty-price">{item.quantity} x ${item.price.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="order-card-footer">
                                <span className="status-badge shipped">Completed</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserOrders;
