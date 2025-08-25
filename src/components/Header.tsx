import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <span className="text-[#007BFF] font-bold text-2xl md:text-3xl">Présta<span className="text-[#40E0D0]">Web</span></span>
          </motion.div>

          {/* Menu pour desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Accueil', 'Services', 'Portfolio', 'Processus', 'Témoignages', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`font-medium transition-colors ${scrolled ? 'text-[#007BFF] hover:text-[#40E0D0]' : 'text-white hover:text-[#40E0D0]'}`}
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-5 py-2 rounded-full font-medium"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 123, 255, 0.5)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              Demander un devis
            </motion.button>
          </nav>

          {/* Hamburger menu pour mobile */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className={`z-50 ${scrolled ? 'text-[#007BFF]' : 'text-white'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <motion.div
          className="fixed inset-0 bg-white z-40 md:hidden flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
        >
          <div className="flex flex-col items-center space-y-6">
            {['Accueil', 'Services', 'Portfolio', 'Processus', 'Témoignages', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-[#007BFF] hover:text-[#40E0D0]"
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
                onClick={toggleMenu}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="mt-6 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-5 py-2 rounded-full font-medium"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 123, 255, 0.5)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              Demander un devis
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
