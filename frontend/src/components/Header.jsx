import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount, wishlist } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'SPRING 26', path: '/collections/spring-26' },
    { name: 'GIFTS', path: '/shop/gifts' },
    { name: 'FRAGRANCES', path: '/shop/fragrances' },
    { name: 'BAGS', path: '/shop/bags' },
    { name: 'WOMEN', path: '/shop/women', hasSubmenu: true },
    { name: 'MEN', path: '/shop/men', hasSubmenu: true },
    { name: 'COUTURE', path: '/couture' },
    { name: 'EXPLORE', path: '/explore' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-200">
      {/* Main Header */}
      <div className="px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left - Menu Items */}
          <nav className="hidden lg:flex items-center space-x-6">
            {menuItems.slice(0, 4).map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-xs font-medium tracking-wider hover:opacity-60 transition-opacity"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Center - Logo */}
          <Link to="/" className="text-xl lg:text-2xl font-bold tracking-widest">
            BALENCIAGA
          </Link>

          {/* Right - Actions & Menu Items */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            {/* Desktop Menu Items */}
            <nav className="hidden lg:flex items-center space-x-6">
              {menuItems.slice(4).map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-xs font-medium tracking-wider hover:opacity-60 transition-opacity"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hover:opacity-60 transition-opacity"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to={isAuthenticated ? "/account" : "/login"}
                className="hover:opacity-60 transition-opacity"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>

              <Link
                to="/wishlist"
                className="relative hover:opacity-60 transition-opacity"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative hover:opacity-60 transition-opacity"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {getCartCount()}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden hover:opacity-60 transition-opacity"
                aria-label="Menu"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="py-4 border-t border-gray-200">
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="RECHERCHER"
                className="flex-1 bg-transparent border-none outline-none text-sm tracking-wider placeholder:text-gray-400"
                autoFocus
              />
              <button type="submit" className="ml-4 hover:opacity-60 transition-opacity">
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-6 space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-medium tracking-wider hover:opacity-60 transition-opacity"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
