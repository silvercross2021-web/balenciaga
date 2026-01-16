import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-16">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold tracking-wider mb-4">PANIER</h1>
          <p className="text-gray-600 mb-8">Votre panier est vide</p>
          <Link
            to="/shop"
            className="inline-block bg-black text-white px-8 py-3 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
          >
            CONTINUER VOS ACHATS
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold tracking-wider mb-8">PANIER ({cart.length})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 border-b border-gray-200 pb-6">
                <Link to={`/product/${item.slug}`} className="w-32 h-40 flex-shrink-0 bg-gray-100">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <Link to={`/product/${item.slug}`} className="font-medium hover:underline">
                        {item.name}
                      </Link>
                      <p className="text-sm text-gray-600 mt-1">
                        Couleur: {item.selectedColor}
                      </p>
                      <p className="text-sm text-gray-600">
                        Taille: {item.selectedSize}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">€{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-300">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                      className="text-gray-600 hover:text-black transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 sticky top-24">
              <h2 className="text-xl font-bold tracking-wider mb-6">RÉSUMÉ</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>€{getCartTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Livraison</span>
                  <span>{getCartTotal() > 200 ? 'Gratuite' : '€15'}</span>
                </div>
                <div className="border-t border-gray-300 pt-4 flex justify-between font-bold">
                  <span>Total</span>
                  <span>€{(getCartTotal() + (getCartTotal() > 200 ? 0 : 15)).toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-black text-white text-center py-4 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors mb-4"
              >
                COMMANDER
              </Link>

              <Link
                to="/shop"
                className="block w-full text-center py-4 text-sm border border-black hover:bg-gray-100 transition-colors"
              >
                CONTINUER VOS ACHATS
              </Link>

              {getCartTotal() < 200 && (
                <p className="text-xs text-gray-600 mt-4 text-center">
                  Plus que €{(200 - getCartTotal()).toLocaleString()} pour bénéficier de la livraison gratuite
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
