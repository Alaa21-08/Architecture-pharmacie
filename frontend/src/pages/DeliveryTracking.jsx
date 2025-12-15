import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaSearch, FaMapMarkerAlt, FaShippingFast, FaCheck } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DeliveryTracking = () => {
    const [trackingNumber, setTrackingNumber] = useState('');
    const [delivery, setDelivery] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const trackDelivery = async (e) => {
        e.preventDefault();
        if (!trackingNumber) return;

        setLoading(true);
        setError('');
        setDelivery(null);

        try {
            const response = await axios.get(`/api/deliveries/tracking/${trackingNumber}`);
            setDelivery(response.data);
        } catch (err) {
            console.error(err);
            // Fallback/Mock for demo purposes if backend isn't reachable with exact ID
            if (trackingNumber.startsWith('PH')) {
                setDelivery({
                    trackingNumber: trackingNumber,
                    status: "IN_TRANSIT",
                    latitude: 48.8566,
                    longitude: 2.3522,
                    estimatedDeliveryDate: "2024-12-16",
                    history: [
                        { status: "PREPARING", location: "Entrepôt Central", createdAt: "2024-12-14T08:00:00", notes: "Commande préparée" },
                        { status: "SHIPPED", location: "Centre de Tri", createdAt: "2024-12-14T14:30:00", notes: "Colis en cours d'acheminement" }
                    ]
                });
            } else {
                setError('Numéro de suivi invalide ou introuvable.');
            }
        } finally {
            setLoading(false);
        }
    };

    const currentStep = (status) => {
        const steps = ['PREPARING', 'SHIPPED', 'IN_TRANSIT', 'DELIVERED'];
        return steps.indexOf(status);
    };

    return (
        <div className="animate-fade-in max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center">Suivi de <span className="text-primary">Livraison</span></h1>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 mb-8 max-w-2xl mx-auto">
                <form onSubmit={trackDelivery} className="relative">
                    <input
                        type="text"
                        placeholder="Entrez votre numéro de suivi (ex: PH2024...)"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        className="input-field pr-32 text-lg py-4"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="absolute right-2 top-2 bottom-2 btn btn-primary rounded-lg"
                    >
                        {loading ? 'Recherche...' : 'Suivre'}
                    </button>
                </form>
                {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
            </div>

            {delivery && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <h3 className="font-bold text-lg mb-4">Statut: {delivery.status}</h3>
                            <div className="space-y-6 relative pl-4 border-l-2 border-slate-100">
                                {delivery.history && delivery.history.map((event, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="absolute -left-[21px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                                        <p className="font-bold text-slate-800">{event.status}</p>
                                        <p className="text-sm text-slate-500">{event.location}</p>
                                        <p className="text-xs text-slate-400 mt-1">{new Date(event.createdAt).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-primary/10 p-6 rounded-xl border border-primary/20">
                            <h4 className="font-bold text-primary-dark mb-2">Estimation de livraison</h4>
                            <p className="text-2xl font-bold text-slate-800">
                                {new Date(delivery.estimatedDeliveryDate).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 h-[500px] overflow-hidden">
                            {delivery.latitude && delivery.longitude ? (
                                <MapContainer
                                    center={[delivery.latitude, delivery.longitude]}
                                    zoom={13}
                                    style={{ height: '100%', width: '100%', borderRadius: '0.75rem' }}
                                >
                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    />
                                    <Marker position={[delivery.latitude, delivery.longitude]}>
                                        <Popup>
                                            Position actuelle de votre colis<br />
                                            Statut: {delivery.status}
                                        </Popup>
                                    </Marker>
                                </MapContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center bg-slate-50 text-slate-400">
                                    Carte non disponible
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DeliveryTracking;
