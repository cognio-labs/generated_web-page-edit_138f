import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Code, Linkedin, Twitter, Github } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const features = [
    {
      title: 'Modern Design',
      description: 'Sleek and intuitive interface designed for user engagement.',
      icon: Camera,
    },
    {
      title: 'Powerful Performance',
      description: 'Optimized for speed and efficiency, delivering a seamless experience.',
      icon: Code,
    },
    {
      title: 'Scalable Solutions',
      description: 'Built to grow with your needs, adapting to future demands.',
      icon: ArrowRight,
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Github, href: '#' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white font-sans antialiased">
      {/* Header */}
      <header className="w-full py-6 px-6 md:px-12 sticky top-0 z-50 bg-gray-900/80 backdrop-blur-sm">
        <nav className="container mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500"
          >
            Aura
          </motion.div>
          <ul className="hidden md:flex space-x-8">
            {navItems.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                <a href={item.href} className="hover:text-blue-400">
                  {item.name}
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <button className="px-5 py-2 border border-blue-500 text-blue-400 rounded-full hover:bg-blue-500 hover:text-white transition-colors duration-300">
              Get Started
            </button>
          </motion.div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 md:pt-32 md:pb-48 px-6">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-700/20 to-blue-700/20 opacity-50"></div>
          <div className="container mx-auto relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
            >
              Unlock Your Digital Potential
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
            >
              Aura provides cutting-edge solutions to elevate your online presence and drive meaningful engagement.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center space-x-6"
            >
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                <span>Explore Features</span>
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-gray-600 text-gray-300 font-semibold rounded-lg hover:bg-gray-800 hover:border-gray-700 transition-all duration-300">
                Learn More
              </button>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6">
          <div className="container mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl font-bold mb-16"
            >
              Why Choose Aura?
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.2 }}
                  className="bg-gray-800/50 p-8 rounded-xl shadow-lg border border-gray-700 hover:border-blue-500 transition-colors duration-300"
                >
                  <div className="mb-6 p-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 w-fit mx-auto">
                    <feature.icon className="w-12 h-12 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-gray-800/30">
          <div className="container mx-auto flex flex-col md:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <img
                src="https://placehold.co/600x400/7c3a0e/ffffff?text=About+Us"
                alt="About Aura"
                className="rounded-xl shadow-xl w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 text-center md:text-left"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Crafting Tomorrow's Digital Experiences
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                We are a passionate team dedicated to building innovative digital solutions. Our mission is to empower businesses with the tools they need to thrive in the ever-evolving digital landscape. We believe in collaboration, creativity, and delivering exceptional value.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Discover Our Story
              </button>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6">
          <div className="container mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl font-bold mb-16"
            >
              Let's Connect
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-gray-800/50 p-12 rounded-xl shadow-xl border border-gray-700 max-w-4xl mx-auto"
            >
              <p className="text-xl text-gray-300 mb-8">
                Have a project in mind or just want to say hello? Reach out to us!
              </p>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="px-6 py-4 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="px-6 py-4 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  className="px-6 py-4 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 md:col-span-2"
                ></textarea>
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 md:col-span-2 mx-auto w-full md:w-auto"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 border-t border-gray-700">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
              Aura
            </div>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Aura. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                aria-label={`Follow us on ${link.icon.name}`}
              >
                <link.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;