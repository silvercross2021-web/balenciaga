import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { collections, products } from '../data/mockData';

const CollectionPage = () => {
  const { slug } = useParams();
  const collection = collections.find(c => c.slug === slug);
  const collectionProducts = products.filter(p => p.collectionId === collection?.id);

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Collection non trouvée</h1>
          <Link to="/" className="text-sm underline">Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={collection.image}
          alt={collection.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold tracking-widest mb-4">
              {collection.name}
            </h1>
            <p className="text-lg max-w-2xl mx-auto px-4">
              {collection.description}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold tracking-wider">
              {collectionProducts.length} ARTICLES
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {collectionProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
                <p className="text-sm text-gray-600 mt-1">€{product.price.toLocaleString()}</p>
                {product.new && (
                  <span className="inline-block mt-2 text-xs bg-black text-white px-2 py-1">
                    NOUVEAU
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CollectionPage;
