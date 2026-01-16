import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, MapPin, Heart, Bell, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orders } from '../data/mockData';

const AccountPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'orders', label: 'Mes Commandes', icon: Package },
    { id: 'addresses', label: 'Mes Adresses', icon: MapPin },
    { id: 'wishlist', label: 'Favoris', icon: Heart },
    { id: 'newsletter', label: 'Newsletter', icon: Bell },
    { id: 'profile', label: 'Profil', icon: User }
  ];

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-wider">MON COMPTE</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'bg-black text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'orders' && <OrdersTab />}
            {activeTab === 'addresses' && <AddressesTab user={user} />}
            {activeTab === 'wishlist' && <WishlistTab />}
            {activeTab === 'newsletter' && <NewsletterTab />}
            {activeTab === 'profile' && <ProfileTab user={user} />}
          </div>
        </div>
      </div>
    </div>
  );
};

const OrdersTab = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  if (selectedOrder) {
    return (
      <div>
        <button
          onClick={() => setSelectedOrder(null)}
          className="mb-6 text-sm underline hover:no-underline"
        >
          ← Retour aux commandes
        </button>

        <div className="bg-gray-50 p-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-bold tracking-wider mb-2">Commande {selectedOrder.id}</h2>
              <p className="text-sm text-gray-600">Passée le {selectedOrder.date}</p>
            </div>
            <span className={`px-4 py-1 text-sm ${
              selectedOrder.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }`}>
              {selectedOrder.status}
            </span>
          </div>

          {/* Timeline */}
          <div className="space-y-4 mb-6">
            {selectedOrder.timeline.map((step, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed ? 'bg-black text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {step.completed ? '✓' : index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{step.status}</p>
                  <p className="text-xs text-gray-600">{step.date}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm mb-4">Numéro de suivi: <span className="font-medium">{selectedOrder.tracking}</span></p>
        </div>

        {/* Items */}
        <div className="space-y-4">
          {selectedOrder.items.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-gray-200 pb-4">
              <div className="w-24 h-32 bg-gray-100">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-600">
                  {item.selectedColor} / {item.selectedSize}
                </p>
                <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                <p className="text-sm font-medium mt-2">€{item.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-right">
          <p className="text-xl font-bold">Total: €{selectedOrder.total.toLocaleString()}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-wider mb-6">MES COMMANDES</h2>
      {orders.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-600 mb-4">Vous n'avez pas encore de commandes</p>
          <Link to="/shop" className="inline-block bg-black text-white px-6 py-3 text-sm">
            COMMENCER VOS ACHATS
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className="border border-gray-200 p-6 hover:border-black cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold mb-1">Commande {order.id}</h3>
                  <p className="text-sm text-gray-600">{order.date}</p>
                </div>
                <span className={`px-3 py-1 text-xs ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {order.status}
                </span>
              </div>
              <div className="flex gap-4 mb-4">
                {order.items.slice(0, 3).map((item) => (
                  <div key={item.id} className="w-16 h-20 bg-gray-100">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                ))}
                {order.items.length > 3 && (
                  <div className="w-16 h-20 bg-gray-100 flex items-center justify-center text-sm">
                    +{order.items.length - 3}
                  </div>
                )}
              </div>
              <p className="font-medium">Total: €{order.total.toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AddressesTab = ({ user }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-wider mb-6">MES ADRESSES</h2>
      {user.addresses?.length === 0 ? (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-600 mb-4">Aucune adresse enregistrée</p>
          <button className="bg-black text-white px-6 py-3 text-sm">
            AJOUTER UNE ADRESSE
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {user.addresses.map((address) => (
            <div key={address.id} className="border border-gray-200 p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold">{address.name}</h3>
                {address.isDefault && (
                  <span className="text-xs bg-black text-white px-2 py-1">PAR DÉFAUT</span>
                )}
              </div>
              <p className="text-sm text-gray-600">{address.street}</p>
              <p className="text-sm text-gray-600">{address.postalCode} {address.city}</p>
              <p className="text-sm text-gray-600">{address.country}</p>
              <p className="text-sm text-gray-600 mt-2">{address.phone}</p>
              <div className="mt-4 flex gap-4">
                <button className="text-sm underline hover:no-underline">Modifier</button>
                <button className="text-sm underline hover:no-underline">Supprimer</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const WishlistTab = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-wider mb-6">MES FAVORIS</h2>
      <p className="text-gray-600 mb-4">
        Retrouvez tous vos articles favoris dans la{' '}
        <Link to="/wishlist" className="underline hover:no-underline">
          page favoris
        </Link>
      </p>
    </div>
  );
};

const NewsletterTab = () => {
  const [isSubscribed, setIsSubscribed] = useState(true);

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-wider mb-6">NEWSLETTER</h2>
      <div className="space-y-4">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={isSubscribed}
            onChange={(e) => setIsSubscribed(e.target.checked)}
            className="w-5 h-5"
          />
          <span className="text-sm">
            Je souhaite recevoir les actualités et offres exclusives de BALENCIAGA
          </span>
        </label>
        <button className="bg-black text-white px-6 py-3 text-sm hover:bg-gray-800 transition-colors">
          ENREGISTRER LES PRÉFÉRENCES
        </button>
      </div>
    </div>
  );
};

const ProfileTab = ({ user }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-wider mb-6">MON PROFIL</h2>
      <div className="space-y-4 max-w-md">
        <div>
          <label className="block text-sm font-medium mb-2">Nom</label>
          <input
            type="text"
            defaultValue={user.name}
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            defaultValue={user.email}
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
          />
        </div>
        <button className="bg-black text-white px-6 py-3 text-sm hover:bg-gray-800 transition-colors">
          ENREGISTRER LES MODIFICATIONS
        </button>
      </div>
    </div>
  );
};

export default AccountPage;
