import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  TrendingUp, Shield, Target, Brain, FileText, Crosshair,
  User, HelpCircle, Lock, Settings, LogOut, ChevronDown
} from 'lucide-react';
import Swal from 'sweetalert2';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3B82F6',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, logout',
      background: '#1A2B5E',
      color: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        logout();
        navigate('/');
      }
    });
  };

  const stats = [
    { label: 'Total Savings', value: '₹12,50,000', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Security Threats', value: '2', icon: Shield, color: 'text-red-400' },
    { label: 'Efficiency Score', value: '94%', icon: Target, color: 'text-blue-400' },
  ];

  const modules = [
    {
      title: 'SaaS Audit & Zombie Killer',
      description: 'Track unused licenses and optimize costs',
      icon: Crosshair,
      path: '/dashboard/saas-audit',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Fraud & Bill Detective',
      description: 'OCR extraction and tamper detection',
      icon: FileText,
      path: '/dashboard/fraud-detective',
      gradient: 'from-red-500 to-red-600'
    },
    {
      title: 'Company Brain (RAG Chatbot)',
      description: 'AI-powered knowledge assistant',
      icon: Brain,
      path: '/dashboard/company-brain',
      gradient: 'from-purple-500 to-purple-600'
    },
  ];

  return (
    <div id="dashboard_page" className="min-h-screen bg-navy-950 pt-24 pb-12">
      <div className="max-w-8xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-white mb-2">
              Hi {user?.name || 'User'}, how may I assist you today?
            </h1>
            <p className="text-white/60">Welcome to your MUNIM.OS dashboard</p>
          </motion.div>

          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 hover:bg-white/10 transition-all"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-blue-600 rounded-lg flex items-center justify-center">
                <User className="text-white" size={20} />
              </div>
              <div className="text-left hidden md:block">
                <p className="text-white font-medium text-sm">{user?.name}</p>
                <p className="text-white/60 text-xs">{user?.company}</p>
              </div>
              <ChevronDown className="text-white/60" size={18} />
            </button>

            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-56 bg-navy-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
              >
                <div className="py-2">
                  <button className="w-full px-4 py-2.5 text-left text-white/80 hover:bg-white/5 flex items-center gap-3 transition-colors">
                    <User size={18} />
                    <span>My Profile</span>
                  </button>
                  <button className="w-full px-4 py-2.5 text-left text-white/80 hover:bg-white/5 flex items-center gap-3 transition-colors">
                    <HelpCircle size={18} />
                    <span>Help & Documentation</span>
                  </button>
                  <button className="w-full px-4 py-2.5 text-left text-white/80 hover:bg-white/5 flex items-center gap-3 transition-colors">
                    <Lock size={18} />
                    <span>Change Password</span>
                  </button>
                  <button className="w-full px-4 py-2.5 text-left text-white/80 hover:bg-white/5 flex items-center gap-3 transition-colors">
                    <Settings size={18} />
                    <span>Settings</span>
                  </button>
                  <div className="border-t border-white/10 my-2"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 text-left text-red-400 hover:bg-white/5 flex items-center gap-3 transition-colors"
                  >
                    <LogOut size={18} />
                    <span>Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-accent-blue/30 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={stat.color} size={28} />
                <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
              </div>
              <p className="text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Link
                  to={module.path}
                  className="group block bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-accent-blue/50 hover:shadow-2xl hover:shadow-accent-blue/20 transition-all duration-300"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${module.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <module.icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{module.title}</h3>
                  <p className="text-white/60">{module.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
