import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Check } from 'lucide-react';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    phone: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order placement
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      navigate('/account/orders');
    }, 3000);
  };

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-white pt-16 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold tracking-wider mb-4">COMMANDE CONFIRMÉE</h1>
          <p className="text-gray-600 mb-6">
            Merci pour votre commande ! Vous allez recevoir un email de confirmation.
          </p>
          <p className="text-sm text-gray-500">Redirection vers votre compte...</p>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold tracking-wider mb-8">COMMANDE</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Info */}
              <div>
                <h2 className="text-xl font-bold tracking-wider mb-4">INFORMATIONS DE CONTACT</h2>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                  required
                />
              </div>

              {/* Shipping Address */}
              <div>
                <h2 className="text-xl font-bold tracking-wider mb-4">ADRESSE DE LIVRAISON</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Prénom"
                      className="px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                      required
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Nom"
                      className="px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Adresse"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Ville"
                      className="px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                      required
                    />
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      placeholder="Code postal"
                      className="px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                      required
                    />
                  </div>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                    required
                  >
                    <option value="France">France</option>
                    <option value="Belgique">Belgique</option>
                    <option value="Suisse">Suisse</option>
                    <option value="Luxembourg">Luxembourg</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Téléphone"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
                    required
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h2 className="text-xl font-bold tracking-wider mb-4">MODE DE PAIEMENT</h2>
                <div className="space-y-3">
                  <label className="flex items-center border border-gray-300 p-4 cursor-pointer hover:border-black transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span>Carte de crédit / débit</span>
                  </label>
                  <label className="flex items-center border border-gray-300 p-4 cursor-pointer hover:border-black transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span>PayPal</span>
                  </label>
                </div>
              </div>

              {/* Terms */}
              <div className="text-xs text-gray-600 space-y-2">
                <p>
                  En passant commande, vous acceptez nos{' '}
                  <a href="/terms" className="underline hover:no-underline">
                    Conditions Générales
                  </a>{' '}
                  et notre{' '}
                  <a href="/privacy" className="underline hover:no-underline">
                    Politique de Confidentialité
                  </a>
                  .
                </p>
                <p>
                  Les retours sont gratuits sous 30 jours. Consultez notre{' '}
                  <a href="/returns" className="underline hover:no-underline">
                    politique de retours
                  </a>
                  .
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
              >
                CONFIRMER LA COMMANDE
              </button>
            </form>
          </div>

          {/* Right - Order Summary */}
          <div>
            <div className="bg-gray-50 p-6 sticky top-24">
              <h2 className="text-xl font-bold tracking-wider mb-6">RÉCAPITULATIF</h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                    <div className="w-20 h-24 bg-gray-200 flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium">{item.name}</h3>
                      <p className="text-xs text-gray-600">
                        {item.selectedColor} / {item.selectedSize}
                      </p>
                      <p className="text-xs text-gray-600">Qté: {item.quantity}</p>
                      <p className="text-sm font-medium mt-1">€{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-gray-300 pt-4">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>€{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Livraison</span>
                  <span>{shipping === 0 ? 'Gratuite' : `€${shipping}`}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-3">
                  <span>Total</span>
                  <span>€{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
