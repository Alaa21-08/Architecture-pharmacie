import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBox, FaClock, FaCheckCircle, FaTruck, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const OrderManagement = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('/api/orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
            // Mock data for demo
            setOrders([
                {
                    id: 1,
                    customerName: "Utilisateur Demo",
                    items: [
                        { productName: "Doliprane 1000mg", quantity: 2, subtotal: 7.60 },
                        { productName: "Vitamine C", quantity: 1, subtotal: 5.50 }
                    ],
                    totalAmount: 13.10,
                    status: "CONFIRMED",
                    createdAt: "2024-12-14T10:30:00"
                },
                {
                    id: 2,
                    customerName: "Utilisateur Demo",
                    items: [
                        { productName: "Masques FFP2", quantity: 1, subtotal: 15.00 }
                    ],
                    totalAmount: 15.00,
                    status: "DELIVERED",
                    createdAt: "2024-12-10T14:20:00"
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'PENDING': return <span className="badge badge-warning flex items-center gap-1"><FaClock /> En attente</span>;
            case 'CONFIRMED': return <span className="badge badge-success flex items-center gap-1"><FaCheckCircle /> Confirmée</span>;
            case 'SHIPPED': return <span className="badge badge-success flex items-center gap-1 bg-blue-100 text-blue-800"><FaTruck /> Expédiée</span>;
            case 'DELIVERED': return <span className="badge badge-success flex items-center gap-1 bg-green-100 text-green-800"><FaCheckCircle /> Livrée</span>;
            default: return <span className="badge bg-slate-100 text-slate-800">{status}</span>;
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <FaBox className="text-primary" /> Mes Commandes
            </h1>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : orders.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <FaBox className="mx-auto text-4xl text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-600">Aucune commande</h3>
                    <p className="text-slate-500 mb-8">Vous n'avez pas encore passé de commande.</p>
                    <Link to="/" className="btn btn-primary">Commencer mes achats</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map(order => (
                        <div key={order.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="bg-slate-50 px-6 py-4 flex justify-between items-center border-b border-slate-100">
                                <div>
                                    <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">Commande #{order.id}</p>
                                    <p className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleDateString()} à {new Date(order.createdAt).toLocaleTimeString()}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    {getStatusBadge(order.status)}
                                    <span className="font-bold text-lg">{order.totalAmount.toFixed(2)} €</span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="space-y-4 mb-6">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center text-sm">
                                            <div className="flex items-center gap-3">
                                                <span className="bg-slate-100 rounded px-2 py-1 font-mono text-xs text-slate-600">x{item.quantity}</span>
                                                <span className="font-medium text-slate-700">{item.productName}</span>
                                            </div>
                                            <span className="text-slate-500">{item.subtotal.toFixed(2)} €</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-end pt-4 border-t border-slate-100">
                                    <Link to="/delivery" className="btn btn-secondary text-sm">
                                        <FaMapMarkerAlt className="text-primary" /> Suivre la livraison
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderManagement;
