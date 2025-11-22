import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft } from 'lucide-react';
import Swal from 'sweetalert2';

function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      Swal.fire({
        icon: 'error',
        title: 'Email Required',
        text: 'Please enter your email address',
        background: '#1A2B5E',
        color: '#fff',
        confirmButtonColor: '#3B82F6',
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Reset Link Sent!',
      text: 'Check your email for password reset instructions',
      background: '#1A2B5E',
      color: '#fff',
      confirmButtonColor: '#3B82F6',
    });
    setEmail('');
  };

  return (
    <div id="forgot_password_page" className="min-h-screen bg-navy-950 flex items-center justify-center px-6 py-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-navy-600/30 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl">
          <Link to="/login" className="inline-flex items-center text-accent-blue hover:text-blue-400 mb-6 transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Back to Login
          </Link>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
            <p className="text-white/60">Enter your email to receive reset instructions</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                  placeholder="your.email@company.com"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-accent-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 shadow-xl shadow-accent-blue/30"
            >
              Send Reset Link
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default ForgotPassword;
