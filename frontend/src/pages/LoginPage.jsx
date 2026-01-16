import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      login(formData.email, formData.password);
      navigate('/account');
    } else {
      register(formData.name, formData.email, formData.password);
      navigate('/account');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-md mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold tracking-wider text-center mb-8">
          {isLogin ? 'CONNEXION' : 'CRÉER UN COMPTE'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Nom complet"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
              required
            />
          )}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email"
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
            required
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Mot de passe"
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
            required
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-4 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
          >
            {isLogin ? 'SE CONNECTER' : 'CRÉER UN COMPTE'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm underline hover:no-underline"
          >
            {isLogin ? 'Créer un compte' : 'Vous avez déjà un compte ? Se connecter'}
          </button>
        </div>

        {isLogin && (
          <div className="mt-4 text-center">
            <Link to="/forgot-password" className="text-sm underline hover:no-underline">
              Mot de passe oublié ?
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
