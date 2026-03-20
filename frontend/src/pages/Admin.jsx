import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Admin.css';

const Admin = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('products'); // 'products', 'orders', 'subscriptions'

    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [subscriptions, setSubscriptions] = useState([]);

    const [showAddForm, setShowAddForm] = useState(false);
    const [editProductId, setEditProductId] = useState(null);
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        category: '',
        price: '',
        imageUrl: '',
        isDailyNeed: false
    });

    useEffect(() => {
        if (user && user.role === 'ROLE_ADMIN') {
            fetchProducts();
            fetchOrders();
            fetchSubscriptions();
        }
    }, [user]);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('/api/products');
            setProducts(res.data);
        } catch (err) {
            console.error('Error fetching products:', err);
        }
    };

    const fetchOrders = async () => {
        try {
            const res = await axios.get('/api/orders');
            setOrders(res.data.reverse()); // latest first
        } catch (err) {
            console.error('Error fetching orders:', err);
        }
    };

    const fetchSubscriptions = async () => {
        try {
            const res = await axios.get('/api/subscriptions');
            setSubscriptions(res.data.reverse());
        } catch (err) {
            console.error('Error fetching subscriptions:', err);
        }
    };

    const handleSaveProduct = async (e) => {
        e.preventDefault();
        try {
            if (editProductId) {
                await axios.put(`/api/products/${editProductId}`, newProduct);
                alert("Product updated successfully!");
            } else {
                await axios.post('/api/products', newProduct);
                alert("Product added successfully!");
            }
            setShowAddForm(false);
            setEditProductId(null);
            setNewProduct({ name: '', description: '', category: '', price: '', imageUrl: '', isDailyNeed: false });
            fetchProducts();
        } catch (err) {
            console.error('Error saving product:', err);
            alert("Failed to save product");
        }
    };

    const handleEditClick = (product) => {
        setEditProductId(product.id);
        setNewProduct({
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.price,
            imageUrl: product.imageUrl,
            isDailyNeed: product.isDailyNeed || false
        });
        setShowAddForm(true);
    };

    const handleDeleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(`/api/products/${id}`);
                fetchProducts();
            } catch (err) {
                console.error('Error deleting product:', err);
            }
        }
    };

    const handleCancelForm = () => {
        setShowAddForm(false);
        setEditProductId(null);
        setNewProduct({ name: '', description: '', category: '', price: '', imageUrl: '', isDailyNeed: false });
    };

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
                    <li className={activeTab === 'subscriptions' ? 'active' : ''} onClick={() => setActiveTab('subscriptions')}>Subscriptions</li>
                </ul>
            </div>

            <div className="admin-content">
                <div className="admin-header">
                    <h2>{activeTab === 'products' ? 'Product Management' : activeTab === 'subscriptions' ? 'Subscriptions' : 'Order Overview'}</h2>
                    {activeTab === 'products' && (
                        <button className="add-new-btn" onClick={() => {
                            setEditProductId(null);
                            setNewProduct({ name: '', description: '', category: '', price: '', imageUrl: '', isDailyNeed: false });
                            setShowAddForm(true);
                        }}>+ Add New Product</button>
                    )}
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
                                {products.map(product => (
                                    <tr key={product.id}>
                                        <td>{product.id}</td>
                                        <td><img src={product.imageUrl} alt={product.name} width="50" style={{ objectFit: 'cover', borderRadius: '4px' }} /></td>
                                        <td>{product.name}</td>
                                        <td>{product.category}</td>
                                        <td>${product.price.toFixed(2)}</td>
                                        <td className="actions">
                                            <button className="add-new-btn" style={{ padding: '4px 8px', fontSize: '0.8rem', marginRight: '5px', backgroundColor: '#3b82f6' }} onClick={() => handleEditClick(product)}>Edit</button>
                                            <button className="del-btn" style={{ padding: '4px 8px', fontSize: '0.8rem' }} onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                                {products.length === 0 && (
                                    <tr><td colSpan="6" style={{ textAlign: 'center' }}>No products found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                ) : activeTab === 'orders' ? (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Items</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>{order.customerName}</td>
                                        <td>{order.items?.length || 0} items</td>
                                        <td>${order.totalAmount.toFixed(2)}</td>
                                        <td><span className="status-badge shipped">Completed</span></td>
                                    </tr>
                                ))}
                                {orders.length === 0 && (
                                    <tr><td colSpan="5" style={{ textAlign: 'center' }}>No orders found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Sub ID</th>
                                    <th>Customer</th>
                                    <th>Items</th>
                                    <th>Frequency</th>
                                    <th>Order Time</th>
                                    <th>Delivery Time</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subscriptions.map(sub => (
                                    <tr key={sub.id}>
                                        <td>#{sub.id}</td>
                                        <td>{sub.customerName}</td>
                                        <td>{sub.items?.map(i => i.productName).join(', ')}</td>
                                        <td>{sub.frequency}</td>
                                        <td>{sub.placingTime}</td>
                                        <td>{sub.deliveryTime}</td>
                                        <td><span className="status-badge shipped">{sub.status}</span></td>
                                    </tr>
                                ))}
                                {subscriptions.length === 0 && (
                                    <tr><td colSpan="7" style={{ textAlign: 'center' }}>No subscriptions found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal for Add/Edit Product */}
            {showAddForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>{editProductId ? 'Edit Product' : 'Add New Product'}</h3>
                        <form onSubmit={handleSaveProduct}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} required>
                                    <option value="">Select Category</option>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Meat">Meat</option>
                                    <option value="Juice">Juice</option>
                                    <option value="Dairy">Dairy</option>
                                    <option value="Bakery">Bakery</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Price ($)</label>
                                <input type="number" step="0.01" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })} required />
                            </div>
                            <div className="form-group">
                                <label>Image URL</label>
                                <input type="url" value={newProduct.imageUrl} onChange={e => setNewProduct({ ...newProduct, imageUrl: e.target.value })} required />
                            </div>
                            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <input type="checkbox" checked={newProduct.isDailyNeed} onChange={e => setNewProduct({ ...newProduct, isDailyNeed: e.target.checked })} style={{ width: 'auto' }} />
                                <label style={{ margin: 0 }}>Is this a Daily/Weekly Need Product? (Requires Subscription)</label>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={handleCancelForm}>Cancel</button>
                                <button type="submit" className="save-btn">{editProductId ? 'Update Product' : 'Save Product'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
