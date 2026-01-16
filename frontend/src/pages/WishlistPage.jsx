import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product, product.sizes[0], product.colors[0], 1);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-16">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h1 className="text-3xl font-bold tracking-wider mb-4">FAVORIS</h1>
          <p className="text-gray-600 mb-8">Votre liste de favoris est vide</p>
          <Link
            to="/shop"
            className="inline-block bg-black text-white px-8 py-3 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
          >
            DÉCOUVRIR NOS PRODUITS
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-wider">FAVORIS ({wishlist.length})</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div key={product.id} className="group relative">
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>

              <Link to={`/product/${product.slug}`}>
                <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-sm font-medium tracking-wide mb-1">{product.name}</h3>
                <p className="text-sm text-gray-600">€{product.price.toLocaleString()}</p>
              </Link>

              <button
                onClick={() => handleAddToCart(product)}
                className="mt-3 w-full bg-black text-white py-2 text-xs font-medium tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                AJOUTER AU PANIER
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
