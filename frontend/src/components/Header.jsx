import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaShoppingCart, FaPills, FaBoxOpen, FaTruck } from 'react-icons/fa';

const Header = ({ cartItemCount }) => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'text-primary font-bold bg-green-50' : 'text-slate-600 hover:text-primary hover:bg-slate-50';
    };

    return (
        <nav className="glass-nav sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-display font-bold text-primary-dark">
                        <FaPills className="text-3xl" />
                        <span>Pharma<span className="text-primary">Connect</span></span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-1">
                        <Link to="/" className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${isActive('/')}`}>
                            <FaPills /> Produits
                        </Link>
                        <Link to="/orders" className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${isActive('/orders')}`}>
                            <FaBoxOpen /> Commandes
                        </Link>
                        <Link to="/delivery" className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${isActive('/delivery')}`}>
                            <FaTruck /> Suivi Livraison
                        </Link>
                    </div>

                    <Link to="/cart" className="relative p-2 text-slate-600 hover:text-primary transition-colors">
                        <div className="p-2 bg-slate-100 rounded-full hover:bg-green-50 transition-colors">
                            <FaShoppingCart size={24} />
                        </div>
                        {cartItemCount > 0 && (
                            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                                {cartItemCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Header;
