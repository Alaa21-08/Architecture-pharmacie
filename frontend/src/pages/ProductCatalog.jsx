import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaSearch, FaFilter } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';

const ProductCatalog = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            // In a real app, this would use the Spring Data REST endpoints properly
            // Here we might need to adjust based on how the HATEOAS response looks
            const response = await axios.get('/api/products');
            // Spring Data REST returns items in the _embedded property
            const fetchedProducts = response.data._embedded ? response.data._embedded.products : [];
            setProducts(fetchedProducts);
        } catch (error) {
            console.error('Error fetching products:', error);
            // Fallback data for demo if backend not connected
            setProducts([
                { id: 1, name: "Ibuprofène 400mg", description: "Anti-douleur générique", category: "Douleur", price: 4.50, stockQuantity: 50, prescriptionRequired: false },
                { id: 2, name: "Sirop Toux Sèche", description: "Sirop apaisant 150ml", category: "Rhume", price: 8.90, stockQuantity: 20, prescriptionRequired: false },
                { id: 3, name: "Amoxicilline 500mg", description: "Antibiotique large spectre", category: "Antibiotiques", price: 12.50, stockQuantity: 100, prescriptionRequired: true },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get('/api/products/categories');
            setCategories(['All', ...response.data]);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setCategories(['All', 'Douleur', 'Rhume', 'Antibiotiques', 'Vitamines']);
        }
    };

    const filteredProducts = products.filter(product => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="animate-fade-in">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold mb-4 text-slate-800">Catalogue <span className="text-primary">Produits</span></h1>
                <p className="text-slate-500 max-w-2xl mx-auto">Découvrez notre large gamme de médicaments et produits de santé. Livrés chez vous en toute sécurité.</p>
            </div>

            <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 w-full md:w-auto hide-scrollbar">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${activeCategory === category
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-64">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Rechercher un produit..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => {
                        // Spring Data REST often puts ID in links, manually ensure ID is accessible or parse it
                        const productId = product.id || (product._links?.self?.href.split('/').pop());
                        return (
                            <ProductCard
                                key={productId}
                                product={{ ...product, id: parseInt(productId) }}
                                onAddToCart={addToCart}
                            />
                        );
                    })}
                </div>
            )}

            {!loading && filteredProducts.length === 0 && (
                <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
                    <FaFilter className="mx-auto text-4xl text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-600">Aucun produit trouvé</h3>
                    <p className="text-slate-500">Essayez de modifier vos filtres de recherche.</p>
                </div>
            )}
        </div>
    );
};

export default ProductCatalog;
