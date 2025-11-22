import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <nav id="home_navbar" className="fixed top-0 w-full z-50 bg-navy-950/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-8xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-navy-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold text-white">
              MUNIM<span className="text-accent-blue">.OS</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {!user && (
              <>
                <Link
                  to="/login"
                  className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/contact"
                  className="bg-accent-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 shadow-lg shadow-accent-blue/30"
                >
                  Contact Sales →
                </Link>
              </>
            )}
            {user && (
              <Link
                to="/dashboard"
                className="bg-accent-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 shadow-lg shadow-accent-blue/30"
              >
                Dashboard
              </Link>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-navy-900/95 backdrop-blur-xl border-t border-white/10"
        >
          <div className="px-6 py-4 space-y-3">
            {!user && (
              <>
                <Link
                  to="/login"
                  className="block text-white/80 hover:text-white transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/contact"
                  className="block bg-accent-blue text-white px-6 py-2.5 rounded-lg font-medium text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Sales →
                </Link>
              </>
            )}
            {user && (
              <Link
                to="/dashboard"
                className="block bg-accent-blue text-white px-6 py-2.5 rounded-lg font-medium text-center"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;
