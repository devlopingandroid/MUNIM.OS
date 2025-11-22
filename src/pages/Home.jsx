import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Brain, Target, Zap, Globe, Lock } from 'lucide-react';

function Home() {
  const features = [
    {
      icon: Shield,
      title: "Fraud & Bill Detective",
      description: "AI-powered OCR and tamper detection for invoice verification and fraud prevention."
    },
    {
      icon: Brain,
      title: "Company Brain",
      description: "RAG-powered chatbot with document intelligence and conversation history."
    },
    {
      icon: Target,
      title: "SaaS Zombie Killer",
      description: "Real-time tracking of unused licenses and automatic cost optimization."
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description: "Live dashboards with savings tracking and efficiency scoring."
    },
    {
      icon: Globe,
      title: "Enterprise Integration",
      description: "Seamless ERP, Slack, Gmail, and WhatsApp connectivity."
    },
    {
      icon: Lock,
      title: "Private LLM",
      description: "On-premise deployment with dedicated security and 99.95% SLA."
    }
  ];

  return (
    <div id="home_page" className="min-h-screen bg-navy-950">
      <section id="home_hero" className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950"></div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-navy-600/30 rounded-full blur-3xl animate-pulse delay-75"></div>
        </div>

        <div className="relative max-w-8xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              IT'S TIME TO<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-blue-400">
                EXPECT MORE.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
              An Enterprise OS redefining corporate intelligence, finance, compliance & knowledge.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="group bg-accent-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-2xl shadow-accent-blue/40 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                to="/contact"
                className="bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 border border-white/10"
              >
                Contact Sales →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="home_features" className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy-950 mb-4">
              Everything Your Enterprise Needs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful modules designed to transform your corporate operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-accent-blue/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-accent-blue to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-navy-950 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="home_pricing" className="py-20 bg-navy-950">
        <div className="max-w-8xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Flexible pricing for teams of all sizes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent-blue/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white mb-2">FREE</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">₹0</span>
                <span className="text-white/60">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="text-white/70 text-sm">✓ Basic OCR</li>
                <li className="text-white/70 text-sm">✓ 20 monthly bill scans</li>
                <li className="text-white/70 text-sm">✓ Basic SaaS tracking</li>
                <li className="text-white/70 text-sm">✓ Limited storage</li>
              </ul>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-medium transition-colors">
                Start Free →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent-blue/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Lite</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">₹19,499</span>
                <span className="text-white/60">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="text-white/70 text-sm">✓ Unlimited bill uploads</li>
                <li className="text-white/70 text-sm">✓ SaaS usage (10 apps)</li>
                <li className="text-white/70 text-sm">✓ Monthly saving summary</li>
                <li className="text-white/70 text-sm">✓ Priority email support</li>
              </ul>
              <button className="w-full bg-accent-blue hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors shadow-lg shadow-accent-blue/30">
                Upgrade to Go →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-accent-blue/20 to-blue-600/20 backdrop-blur-sm border-2 border-accent-blue relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 bg-accent-blue text-white text-xs px-3 py-1 rounded-full font-semibold">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">PLUS</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">₹79,999</span>
                <span className="text-white/60">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="text-white/90 text-sm">✓ Full Fraud Detection Engine</li>
                <li className="text-white/90 text-sm">✓ Real-time SaaS Zombie tracking</li>
                <li className="text-white/90 text-sm">✓ AI RAG Chatbot</li>
                <li className="text-white/90 text-sm">✓ Team access + roles</li>
                <li className="text-white/90 text-sm">✓ Slack + Gmail + WhatsApp</li>
              </ul>
              <button className="w-full bg-accent-blue hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors shadow-xl shadow-accent-blue/50">
                Get Plus →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent-blue/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white mb-2">PRO</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">₹1,99,999</span>
                <span className="text-white/60">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="text-white/70 text-sm">✓ Private LLM</li>
                <li className="text-white/70 text-sm">✓ On-prem deployment</li>
                <li className="text-white/70 text-sm">✓ Full ML fraud engine</li>
                <li className="text-white/70 text-sm">✓ ERP integrations</li>
                <li className="text-white/70 text-sm">✓ Dedicated Manager</li>
                <li className="text-white/70 text-sm">✓ SLA 99.95%</li>
              </ul>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-medium transition-colors">
                Contact Enterprise →
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-accent-green/20 to-green-600/20 backdrop-blur-sm border border-accent-green/30 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Commission Model</h3>
            <p className="text-white/80 mb-4">Pay only 20% of the money we save you</p>
            <p className="text-white/60 text-sm">Zero-risk pricing for companies</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
