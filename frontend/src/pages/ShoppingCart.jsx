import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaTrash, FaMinus, FaPlus, FaCreditCard, FaLock } from 'react-icons/fa';

const ShoppingCart = ({ cart, updateQuantity, removeFromCart, clearCart }) => {
    const navigate = useNavigate();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zip: ''
    });

    const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const handleCheckout = async (e) => {
        e.preventDefault();
        setIsCheckingOut(true);

        try {
            const orderData = {
                customerName: formData.name,
                customerEmail: formData.email,
                customerPhone: formData.phone,
                customerAddress: `${formData.address}, ${formData.zip} ${formData.city}`,
                items: cart.map(item => ({
                    productId: item.id,
                    productName: item.name,
                    quantity: item.quantity,
                    unitPrice: item.price,
                    subtotal: item.price * item.quantity
                })),
                totalAmount: totalAmount,
                status: 'PENDING'
            };

            const response = await axios.post('/api/orders', orderData);

            if (response.status === 200) {
                // Automatically create delivery for the order
                const order = response.data;
                try {
                    await axios.post('/api/deliveries', {
                        orderId: order.id,
                        deliveryAddress: formData.address,
                        city: formData.city,
                        postalCode: formData.zip,
                        status: 'PREPARING'
                    });
                } catch (deliveryError) {
                    console.error("Error creating delivery:", deliveryError);
                }

                clearCart();
                navigate('/orders'); // Redirect to orders page
            }
        } catch (error) {
            console.error('Error creating order:', error);
            alert('Une erreur est survenue lors de la commande. Veuillez réessayer.');
        } finally {
            setIsCheckingOut(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    if (cart.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Votre panier est vide</h2>
                <p className="text-slate-500 mb-8">Découvrez nos produits et commencez vos achats.</p>
                <button onClick={() => navigate('/')} className="btn btn-primary">
                    Retour au catalogue
                </button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
            <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6">Mon Panier ({cart.length} articles)</h2>
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    {cart.map(item => (
                        <div key={item.id} className="p-4 border-b border-slate-100 flex items-center gap-4 last:border-0 hover:bg-slate-50 transition-colors">
                            <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-contain p-2" />
                                ) : (
                                    <span className="text-xs text-slate-400">No Image</span>
                                )}
                            </div>

                            <div className="flex-grow">
                                <h3 className="font-bold text-slate-800">{item.name}</h3>
                                <p className="text-sm text-slate-500">{item.category}</p>
                                <p className="font-bold text-primary mt-1">{item.price.toFixed(2)} €</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="p-1 rounded-full hover:bg-slate-200 text-slate-500"
                                >
                                    <FaMinus size={12} />
                                </button>
                                <span className="w-8 text-center font-bold">{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 rounded-full hover:bg-slate-200 text-slate-500"
                                >
                                    <FaPlus size={12} />
                                </button>
                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-4"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6 sticky top-24">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <FaLock className="text-primary text-sm" />
                        Résumé de la commande
                    </h3>

                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-slate-600">
                            <span>Sous-total</span>
                            <span>{totalAmount.toFixed(2)} €</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>Livraison</span>
                            <span className="text-green-600">Gratuite</span>
                        </div>
                        <div className="border-t border-slate-100 pt-3 mt-3 flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>{totalAmount.toFixed(2)} €</span>
                        </div>
                    </div>

                    <form onSubmit={handleCheckout} className="space-y-4">
                        <h4 className="font-bold text-sm text-slate-500 uppercase tracking-wider mb-2">Informations de livraison</h4>
                        <input type="text" name="name" placeholder="Nom complet" required className="input-field" onChange={handleInputChange} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="email" name="email" placeholder="Email" required className="input-field" onChange={handleInputChange} />
                            <input type="tel" name="phone" placeholder="Téléphone" required className="input-field" onChange={handleInputChange} />
                        </div>
                        <input type="text" name="address" placeholder="Adresse" required className="input-field" onChange={handleInputChange} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" name="city" placeholder="Ville" required className="input-field" onChange={handleInputChange} />
                            <input type="text" name="zip" placeholder="Code Postal" required className="input-field" onChange={handleInputChange} />
                        </div>

                        <button
                            type="submit"
                            disabled={isCheckingOut}
                            className="btn btn-primary btn-block mt-6"
                        >
                            {isCheckingOut ? (
                                <span className="flex items-center gap-2">
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    Traitement...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <FaCreditCard /> Payer {totalAmount.toFixed(2)} €
                                </span>
                            )}
                        </button>
                        <p className="text-xs text-center text-slate-400 mt-4">
                            Paiement 100% sécurisé. Vos données sont protégées.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ShoppingCart;
