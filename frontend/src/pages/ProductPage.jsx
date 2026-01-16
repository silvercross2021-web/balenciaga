import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronDown } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { toast } from '../hooks/use-toast';

const ProductPage = () => {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link to="/shop" className="text-sm underline">Retour à la boutique</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({ title: 'Veuillez sélectionner une taille', variant: 'destructive' });
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    toast({ title: 'Ajouté au panier', description: `${product.name} a été ajouté à votre panier` });
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
    toast({ title: 'Ajouté aux favoris', description: `${product.name} a été ajouté à vos favoris` });
  };

  const AccordionItem = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
      <div className="border-b border-gray-200">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex justify-between items-center w-full py-4 text-left text-sm font-medium tracking-wider hover:opacity-60 transition-opacity"
        >
          {title}
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && <div className="pb-4 text-sm text-gray-600">{children}</div>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm mb-8">
          <Link to="/" className="hover:underline">Accueil</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:underline">Boutique</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Image Gallery */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3 w-20">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-[3/4] border-2 overflow-hidden transition-all ${
                    selectedImage === index ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 aspect-[3/4] bg-gray-100">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right - Product Info */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-wider mb-2">{product.name}</h1>
            <p className="text-xl mb-6">€{product.price.toLocaleString()}</p>

            {product.new && (
              <span className="inline-block mb-4 text-xs bg-black text-white px-3 py-1">
                NOUVEAU
              </span>
            )}

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium tracking-wider mb-3">
                COULEUR: {selectedColor}
              </label>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-sm border transition-all ${
                      selectedColor === color
                        ? 'bg-black text-white border-black'
                        : 'bg-white border-gray-300 hover:border-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium tracking-wider mb-3">
                TAILLE: {selectedSize || 'Sélectionner'}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm border transition-all ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'bg-white border-gray-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-medium tracking-wider mb-3">QUANTITÉ</label>
              <div className="flex items-center border border-gray-300 w-32">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
              >
                AJOUTER AU PANIER
              </button>
              <button
                onClick={handleAddToWishlist}
                className="w-full border border-black py-4 text-sm font-medium tracking-wider hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-black' : ''}`} />
                {isInWishlist(product.id) ? 'DANS LES FAVORIS' : 'AJOUTER AUX FAVORIS'}
              </button>
            </div>

            {/* Accordions */}
            <div>
              <AccordionItem title="DESCRIPTION" defaultOpen={true}>
                <p>{product.description}</p>
              </AccordionItem>
              <AccordionItem title="MATÉRIAUX & COMPOSITION">
                <p>{product.materials}</p>
                <p className="mt-2">Fabriqué en {product.madeIn}</p>
              </AccordionItem>
              <AccordionItem title="TAILLE & COUPE">
                <p>Le mannequin mesure 175 cm et porte une taille S.</p>
                <p className="mt-2">Coupe ajustée. Nous recommandons de prendre votre taille habituelle.</p>
              </AccordionItem>
              <AccordionItem title="LIVRAISON & RETOURS">
                <p>Livraison standard gratuite pour les commandes supérieures à 200€.</p>
                <p className="mt-2">Retours gratuits sous 30 jours.</p>
                <p className="mt-2">Livraison express disponible (1-2 jours ouvrables).</p>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-wider mb-8">VOUS AIMEREZ AUSSI</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <Link key={product.id} to={`/product/${product.slug}`} className="group">
                  <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">€{product.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
