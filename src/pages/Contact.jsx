import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    topic: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = ['firstName', 'lastName', 'company', 'email', 'phone', 'message'];
    const emptyFields = requiredFields.filter(field => !formData[field]);

    if (emptyFields.length > 0) {
      Swal.fire({
        icon: 'error',
        title: 'Required Fields Missing',
        text: 'Please fill in all required fields',
        background: '#1A2B5E',
        color: '#fff',
        confirmButtonColor: '#3B82F6',
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'Our team will contact you within 1 business day.',
      background: '#1A2B5E',
      color: '#fff',
      confirmButtonColor: '#22C55E',
    });

    setFormData({
      firstName: '',
      lastName: '',
      company: '',
      email: '',
      phone: '',
      country: '',
      topic: '',
      message: '',
    });
  };

  return (
    <div id="contact_page" className="min-h-screen bg-navy-950 pt-32 pb-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Sales</h1>
          <p className="text-xl text-white/70">
            Ready to transform your enterprise? Let's talk.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                  placeholder="John"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Company *
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                placeholder="Your Company"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                  placeholder="john@company.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                  placeholder="+91 98XXX XXXXX"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                  placeholder="India"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Topic
                </label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all"
                >
                  <option value="" className="bg-navy-900">Select a topic</option>
                  <option value="sales" className="bg-navy-900">Sales Inquiry</option>
                  <option value="demo" className="bg-navy-900">Request Demo</option>
                  <option value="support" className="bg-navy-900">Technical Support</option>
                  <option value="partnership" className="bg-navy-900">Partnership</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/50 outline-none transition-all resize-none"
                placeholder="Tell us about your requirements..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-accent-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-xl shadow-accent-blue/30"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
