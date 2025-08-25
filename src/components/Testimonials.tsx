import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sophie Martin',
      role: 'Directrice Marketing',
      company: 'EcoStyle',
      quote: 'Le CMS développé par PréstaWeb nous a permis de gagner en autonomie pour la gestion de notre site. L\'équipe a été à l\'écoute de nos besoins et a livré un produit sur mesure qui dépasse nos attentes.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      rating: 5,
    },
    {
      id: 2,
      name: 'Thomas Dubois',
      role: 'Fondateur',
      company: 'TechVision',
      quote: 'Notre site e-commerce a vu une augmentation de 40% des conversions après sa refonte par PréstaWeb. Le design moderne et l\'expérience utilisateur fluide ont transformé notre présence en ligne.',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      rating: 5,
    },
    {
      id: 3,
      name: 'Julie Lemaire',
      role: 'Responsable Communication',
      company: 'GreenGarden',
      quote: 'PréstaWeb a su traduire notre vision en une plateforme web intuitive et esthétique. Le processus de développement était transparent et l\'équipe a été réactive à chaque étape.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      rating: 4,
    },
  ];

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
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

  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <section id="témoignages" className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.span variants={itemVariants} className="inline-block text-[#007BFF] font-semibold mb-2">
            Ce que disent nos clients
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Témoignages
          </motion.h2>
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-lg text-gray-600">
            Découvrez ce que nos clients pensent de notre travail et de notre approche collaborative.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 overflow-hidden">
            {/* Arrière-plan décoratif */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-b from-[#007BFF]/10 to-[#40E0D0]/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-t from-[#007BFF]/10 to-[#40E0D0]/10 rounded-full -ml-32 -mb-32"></div>

            <div className="relative">
              <div className="absolute -top-2 left-0 text-6xl text-[#40E0D0]/20 font-serif">"</div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                <motion.div
                  className="md:w-1/3 flex flex-col items-center"
                  variants={itemVariants}
                >
                  <motion.div
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-800">{testimonials[activeIndex].name}</h3>
                  <p className="text-[#007BFF] font-medium">{testimonials[activeIndex].role}</p>
                  <p className="text-gray-600 mb-4">{testimonials[activeIndex].company}</p>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonials[activeIndex].rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                        ></path>
                      </svg>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  key={testimonials[activeIndex].id}
                  className="md:w-2/3"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                >
                  <p className="text-xl text-gray-700 italic leading-relaxed relative z-10">
                    "{testimonials[activeIndex].quote}"
                  </p>
                </motion.div>
              </div>

              <div className="absolute -bottom-2 right-0 text-6xl text-[#40E0D0]/20 font-serif">"</div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  activeIndex === index ? 'bg-[#007BFF]' : 'bg-gray-300'
                }`}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              />
            ))}
          </div>

          {/* Boutons précédent/suivant */}
          <button
            className="absolute top-1/2 -left-4 transform -translate-y-1/2 md:-left-12 bg-white rounded-full w-10 h-10 shadow-lg flex items-center justify-center focus:outline-none z-10"
            onClick={() => setActiveIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))}
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button
            className="absolute top-1/2 -right-4 transform -translate-y-1/2 md:-right-12 bg-white rounded-full w-10 h-10 shadow-lg flex items-center justify-center focus:outline-none z-10"
            onClick={() => setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length)}
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
