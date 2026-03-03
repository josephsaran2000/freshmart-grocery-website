import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const dummyOrders = [
    { id: 101, customerName: 'John Doe', totalAmount: 45.50, status: 'Processing' },
    { id: 102, customerName: 'Jane Smith', totalAmount: 12.00, status: 'Shipped' }
];

const Admin = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('products'); // products, orders

    // Guard
    if (!user || user.role !== 'ROLE_ADMIN') {
        return (
            <div className="admin-access-denied">
                <h2>Access Denied</h2>
                <p>You do not have permission to view this page.</p>
                <button onClick={() => navigate('/')}>Return Home</button>
            </div>
        );
    }

    return (
        <div className="admin-container">
            <div className="admin-sidebar">
                <h2>Admin Panel</h2>
                <ul>
                    <li className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>Manage Products</li>
                    <li className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>View Orders</li>
                </ul>
            </div>

            <div className="admin-content">
                <div className="admin-header">
                    <h2>{activeTab === 'products' ? 'Product Management' : 'Order Overview'}</h2>
                    {activeTab === 'products' && <button className="add-new-btn">+ Add New Product</button>}
                </div>

                {activeTab === 'products' ? (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td><img src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=50" alt="Carrot" /></td>
                                    <td>Fresh Carrots</td>
                                    <td>Vegetables</td>
                                    <td>$2.50</td>
                                    <td className="actions">
                                        <button className="edit-btn">Edit</button>
                                        <button className="del-btn">Delete</button>
                                    </td>
                                </tr>
                                {/* More mock entries can go here */}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dummyOrders.map(order => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>{order.customerName}</td>
                                        <td>${order.totalAmount.toFixed(2)}</td>
                                        <td><span className={`status-badge ${order.status.toLowerCase()}`}>{order.status}</span></td>
                                        <td><button className="view-order-btn">View Details</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
