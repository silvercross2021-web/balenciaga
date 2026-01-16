import React from 'react';
import { Link } from 'react-router-dom';
import { collections } from '../data/mockData';

const CollectionsListPage = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-wider text-center mb-4">
          COLLECTIONS
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Découvrez nos collections exclusives qui définissent l'avant-garde de la mode contemporaine
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.slug}`}
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden mb-4">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h2 className="text-xl font-bold tracking-wider mb-2">{collection.name}</h2>
              <p className="text-sm text-gray-600 mb-2">{collection.description}</p>
              <p className="text-sm font-medium">{collection.productCount} articles</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionsListPage;
