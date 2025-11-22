import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer id="home_footer" className="bg-navy-950 border-t border-white/5 pt-16 pb-2">
      <div className="max-w-8xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-navy-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold text-white">
                MUNIM<span className="text-accent-blue">.OS</span>
              </span>
            </div>
            <p className="text-white/60 text-sm">
              Corporate Operating System redefining enterprise intelligence, finance, compliance & knowledge.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={16} className="text-accent-blue" />
                <span>Bangalore, India</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Phone size={16} className="text-accent-blue" />
                <span>+91-98XXX-XXXXX</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Mail size={16} className="text-accent-blue" />
                <span>support@munimos.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-white/60 hover:text-white text-sm transition-colors">
                Home
              </Link>
              <Link to="/contact" className="block text-white/60 hover:text-white text-sm transition-colors">
                Contact Sales
              </Link>
              <a href="#" className="block text-white/60 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <div className="space-y-2">
              <a href="#" className="block text-white/60 hover:text-white text-sm transition-colors">
                Help Center
              </a>
              <a href="#" className="block text-white/60 hover:text-white text-sm transition-colors">
                Documentation
              </a>
              <a href="#" className="block text-white/60 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

       
      </div>
    </footer>
  );
}

export default Footer;
