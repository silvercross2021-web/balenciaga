import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      {/* Newsletter Section */}
      <div className="border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-medium tracking-wider mb-4">NEWSLETTER</h3>
            <p className="text-sm text-gray-600 mb-6">
              Inscrivez-vous pour recevoir nos dernières actualités et offres exclusives
            </p>
            {subscribed ? (
              <div className="text-sm text-green-600">Merci pour votre inscription !</div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Entrez votre email"
                  className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors text-sm font-medium"
                >
                  S'INSCRIRE
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Column 1 */}
            <div>
              <h4 className="text-xs font-medium tracking-wider mb-4">AIDE</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/contact" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-sm text-gray-600 hover:text-black transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/shipping" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Livraison
                  </Link>
                </li>
                <li>
                  <Link to="/returns" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Retours
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-xs font-medium tracking-wider mb-4">À PROPOS</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Notre Histoire
                  </Link>
                </li>
                <li>
                  <Link to="/craftsmanship" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Savoir-faire
                  </Link>
                </li>
                <li>
                  <Link to="/sustainability" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Engagement
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Carrières
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="text-xs font-medium tracking-wider mb-4">LÉGAL</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Politique de Confidentialité
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Conditions Générales
                  </Link>
                </li>
                <li>
                  <Link to="/cookies" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Politique des Cookies
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h4 className="text-xs font-medium tracking-wider mb-4">SUIVEZ-NOUS</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-black transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-black transition-colors">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
            <p>© 2026 BALENCIAGA. Tous droits réservés.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <span>France</span>
              <span>EUR €</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
