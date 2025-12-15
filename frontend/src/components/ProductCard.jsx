import React from 'react';
import { FaPlus, FaPrescriptionBottle } from 'react-icons/fa';

const ProductCard = ({ product, onAddToCart }) => {
    const { name, description, price, category, stockQuantity, imageUrl, prescriptionRequired } = product;

    return (
        <div className="card h-full flex flex-col group">
            <div className="relative h-48 overflow-hidden bg-slate-100 p-4 flex items-center justify-center">
                {imageUrl ? (
                    <img src={imageUrl} alt={name} className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-300" />
                ) : (
                    <FaPrescriptionBottle className="text-slate-300 text-6xl" />
                )}

                {prescriptionRequired && (
                    <span className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded shadow-sm">
                        Ordonnance requise
                    </span>
                )}

                <span className="absolute top-2 left-2 bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded shadow-sm opacity-90">
                    {category}
                </span>
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-800 mb-1">{name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-grow">{description}</p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-primary">{price.toFixed(2)} €</span>
                        <span className={`text-xs ${stockQuantity > 0 ? 'text-green-600' : 'text-red-500'} font-medium`}>
                            {stockQuantity > 0 ? 'En stock' : 'Rupture de stock'}
                        </span>
                    </div>

                    <button
                        onClick={() => onAddToCart(product)}
                        disabled={stockQuantity <= 0}
                        className={`btn ${stockQuantity > 0 ? 'btn-primary' : 'bg-slate-300 cursor-not-allowed text-slate-500'} rounded-full px-4 py-2 text-sm`}
                    >
                        <FaPlus className="mr-1" /> Ajouter
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
