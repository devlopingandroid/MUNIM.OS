import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/91 8059598001?text=Hi%20I%20need%20help%20with%20MUNIM.OS"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
    >
      <MessageCircle className="text-white" size={28} />
    </motion.a>
  );
}

export default WhatsAppButton;
