import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import { products } from '../data/mockData';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const categories = ['Ready-To-Wear', 'Bags', 'Shoes', 'Accessories'];
  const colors = ['Black', 'White', 'Beige', 'Red', 'Brown', 'Grey', 'Pink', 'Burgundy', 'Champagne'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'One Size'];

  const colorSwatches = {
    Black: '#000000',
    White: '#FFFFFF',
    Beige: '#F5F5DC',
    Red: '#DC143C',
    Brown: '#8B4513',
    Grey: '#808080',
    Pink: '#FFC0CB',
    Burgundy: '#800020',
    Champagne: '#F7E7CE'
  };

  useEffect(() => {
    let result = [...products];

    // Apply filters
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedColors.length > 0) {
      result = result.filter(p => p.colors.some(c => selectedColors.includes(c)));
    }

    if (selectedSizes.length > 0) {
      result = result.filter(p => p.sizes.some(s => selectedSizes.includes(s)));
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Apply search
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => b.id - a.id);
        break;
    }

    setFilteredProducts(result);
  }, [selectedCategories, selectedColors, selectedSizes, priceRange, sortBy, searchParams]);

  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setPriceRange([0, 5000]);
  };

  const FilterSection = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <div className="border-b border-gray-200 py-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex justify-between items-center w-full text-sm font-medium tracking-wider"
        >
          {title}
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && <div className="mt-4">{children}</div>}
      </div>
    );
  };

  const FiltersContent = () => (
    <>
      {/* Categories */}
      <FilterSection title="CATÉGORIES">
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="mr-3"
              />
              <span className="text-sm">{category}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Colors */}
      <FilterSection title="COULEURS">
        <div className="grid grid-cols-5 gap-3">
          {colors.map(color => (
            <button
              key={color}
              onClick={() => toggleColor(color)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                selectedColors.includes(color) ? 'border-black scale-110' : 'border-gray-300'
              }`}
              style={{ backgroundColor: colorSwatches[color] }}
              title={color}
            />
          ))}
        </div>
      </FilterSection>

      {/* Sizes */}
      <FilterSection title="TAILLES">
        <div className="grid grid-cols-3 gap-2">
          {sizes.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`py-2 text-sm border transition-colors ${
                selectedSizes.includes(size)
                  ? 'bg-black text-white border-black'
                  : 'bg-white border-gray-300 hover:border-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="PRIX">
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full"
          />
          <div className="flex justify-between text-sm">
            <span>€0</span>
            <span>€{priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      {/* Clear Filters */}
      <button
        onClick={clearFilters}
        className="w-full mt-4 py-2 text-sm border border-black hover:bg-black hover:text-white transition-colors"
      >
        RÉINITIALISER
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-wider mb-4">BOUTIQUE FEMME</h1>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="text-sm text-gray-600">{filteredProducts.length} articles</p>
            <div className="flex gap-4">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="md:hidden px-4 py-2 border border-black text-sm"
              >
                FILTRES
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
              >
                <option value="newest">Plus récent</option>
                <option value="price-low">Prix croissant</option>
                <option value="price-high">Prix décroissant</option>
                <option value="name">Nom (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <FiltersContent />
            </div>
          </aside>

          {/* Mobile Filters Modal */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-medium tracking-wider">FILTRES</h2>
                    <button onClick={() => setIsMobileFilterOpen(false)}>
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <FiltersContent />
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-600">Aucun produit trouvé</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-6 py-2 bg-black text-white text-sm hover:bg-gray-800"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
        <img
          src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div>
        <h3 className="text-sm font-medium tracking-wide line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mt-1">€{product.price.toLocaleString()}</p>
        {product.new && (
          <span className="inline-block mt-2 text-xs bg-black text-white px-2 py-1">
            NOUVEAU
          </span>
        )}
      </div>
    </Link>
  );
};

export default ShopPage;
