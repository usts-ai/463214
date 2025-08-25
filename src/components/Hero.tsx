import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Hero: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1A202C 0%, #2D3748 100%)',
      }}
    >
      {/* Particules animées en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] opacity-20"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              x: [
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
              ],
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
              ],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              filter: 'blur(8px)',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="flex flex-col md:flex-row items-center"
        >
          {/* Contenu texte */}
          <motion.div variants={itemVariants} className="w-full md:w-1/2 text-white mb-10 md:mb-0">
            <motion.span
              className="inline-block text-[#40E0D0] font-semibold mb-2"
              variants={itemVariants}
            >
              Solutions Web Sur Mesure
            </motion.span>
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight" 
              variants={itemVariants}
            >
              Trouvez le prestataire web <span className="text-[#40E0D0] italic">idéal</span> pour votre projet
            </motion.h1>
            <motion.p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg" variants={itemVariants}>
              Notre plateforme vous connecte aux meilleurs développeurs et designers pour créer des sites web exceptionnels, personnalisés et entièrement gérables.
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4" variants={itemVariants}>
              <motion.button
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium"
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 123, 255, 0.5)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                Commencer maintenant
              </motion.button>
              <motion.button
                className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-[#007BFF] transition-colors"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                Voir nos services
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div variants={itemVariants} className="w-full md:w-1/2 relative">
            <motion.div
              className="w-full aspect-square max-w-md mx-auto"
              initial={{ rotate: -5 }}
              animate={{ rotate: 5 }}
              transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            >
              <img
                src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                alt="Développement web"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <motion.div
                className="absolute -top-5 -left-5 bg-white p-4 rounded-lg shadow-xl"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <span className="text-sm font-medium text-gray-700">100% Responsive</span>
                </div>
              </motion.div>
              <motion.div
                className="absolute -bottom-5 -right-5 bg-white p-4 rounded-lg shadow-xl"
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                  <span className="text-sm font-medium text-gray-700">Design moderne</span>
                </div>
              </motion.div>
            </motion.div>
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full bg-[#40E0D0] opacity-20 blur-3xl"></div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <span className="text-white text-sm mb-2">Découvrir plus</span>
          <motion.div
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
            initial={{ y: 0 }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div className="w-1.5 h-3 bg-white rounded-full mt-2"></motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
