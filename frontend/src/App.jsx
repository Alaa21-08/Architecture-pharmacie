import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { FaShoppingCart, FaPills, FaBoxOpen, FaTruck } from 'react-icons/fa';

import ProductCatalog from './pages/ProductCatalog';
import ShoppingCart from './pages/ShoppingCart';
import OrderManagement from './pages/OrderManagement';
import DeliveryTracking from './pages/DeliveryTracking';
import Header from './components/Header';

function App() {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return;
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const clearCart = () => setCart([]);

    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <Router>
            <div className="min-h-screen bg-slate-50">
                <Header cartItemCount={cartItemCount} />

                <main className="container mx-auto py-8 px-4">
                    <Routes>
                        <Route path="/" element={<ProductCatalog addToCart={addToCart} />} />
                        <Route path="/cart" element={
                            <ShoppingCart
                                cart={cart}
                                updateQuantity={updateQuantity}
                                removeFromCart={removeFromCart}
                                clearCart={clearCart}
                            />
                        } />
                        <Route path="/orders" element={<OrderManagement />} />
                        <Route path="/delivery" element={<DeliveryTracking />} />
                    </Routes>
                </main>

                <footer className="bg-slate-800 text-white py-8 mt-12">
                    <div className="container mx-auto text-center">
                        <p className="opacity-75">© 2024 Pharmacie en Ligne. Votre partenaire santé.</p>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
