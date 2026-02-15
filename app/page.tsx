'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const features = [
    {
      title: 'Easy Integration',
      description: 'Seamlessly integrate our SaaS into your existing workflows with minimal effort.',
    },
    {
      title: 'Real-Time Analytics',
      description: 'Track performance and gain insights with real-time data dashboards.',
    },
    {
      title: 'Secure by Design',
      description: 'Built-in enterprise-grade security to protect your data.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'tween', duration: 0.6 }}
        className="fixed w-full bg-gray-900 bg-opacity-95 backdrop-blur-md z-50 shadow-md"
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-blue-400">SaaSify</a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-blue-400 transition duration-300">
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <a
            href="#"
            className="hidden md:inline-block px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Get Started
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.5 }}
              className="fixed inset-0 bg-gray-900 z-40 flex flex-col items-center justify-center"
            >
              <nav className="flex flex-col items-center space-y-8 text-2xl">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="hover:text-blue-400 transition duration-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#"
                  className="mt-6 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="pt-32 md:pt-40 px-6 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Supercharge Your Business with <span className="text-blue-400">SaaSify</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          A powerful, modern SaaS platform built to scale with your business needs.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#" className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-300">
            Start Free Trial
          </a>
          <a href="#" className="px-6 py-3 border border-blue-400 rounded-lg hover:bg-blue-900 transition duration-300">
            Learn More
          </a>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16"
        >
          <img
            src="https://via.placeholder.com/900x500?text=Dashboard+Preview"
            alt="SaaS Dashboard Preview"
            className="rounded-lg shadow-xl mx-auto"
          />
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-800"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Powerful Features</h2>
          <motion.div
            variants={{
              hidden: { opacity: 1 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5 }}
                className="bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} SaaSify. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;