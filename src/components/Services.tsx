import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  delay: number;
}

const Services: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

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
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: (delay: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
        delay: delay * 0.1,
      },
    }),
  };

  const services: Service[] = [
    {
      id: 1,
      title: 'Sites Web Personnalisés',
      description: 'Design sur mesure et développement de sites adaptés à l\'identité de votre marque et à vos objectifs commerciaux.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`,
      delay: 0,
    },
    {
      id: 2,
      title: 'Système de Gestion de Contenu',
      description: 'CMS intuitifs permettant de gérer facilement vos contenus, avec des interfaces simples pour les mises à jour.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>`,
      delay: 1,
    },
    {
      id: 3,
      title: 'Optimisation SEO',
      description: 'Amélioration du référencement pour augmenter la visibilité de votre site web dans les résultats des moteurs de recherche.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>`,
      delay: 2,
    },
    {
      id: 4,
      title: 'E-commerce',
      description: 'Création de boutiques en ligne personnalisées avec systèmes de paiement sécurisés et gestion des stocks intégrée.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>`,
      delay: 3,
    },
    {
      id: 5,
      title: 'Applications Web',
      description: 'Développement d\'applications web personnalisées pour répondre à des besoins spécifiques et améliorer votre productivité.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>`,
      delay: 4,
    },
    {
      id: 6,
      title: 'Support & Maintenance',
      description: 'Assistance technique continue et mises à jour régulières pour garantir la sécurité et les performances de votre site web.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`,
      delay: 5,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.span
            variants={itemVariants}
            custom={0}
            className="inline-block text-[#007BFF] font-semibold mb-2"
          >
            Nos Services
          </motion.span>
          <motion.h2
            variants={itemVariants}
            custom={1}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          >
            Solutions Web Complètes
          </motion.h2>
          <motion.p
            variants={itemVariants}
            custom={2}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Nous proposons une gamme complète de services pour créer et gérer votre présence en ligne, adaptés à vos besoins spécifiques.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              custom={service.delay}
              variants={itemVariants}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100 group hover:border-[#007BFF]"
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="mb-6 rounded-full bg-[#E6F7FF] w-16 h-16 flex items-center justify-center text-[#007BFF] group-hover:bg-[#007BFF] group-hover:text-white transition-colors">
                <div dangerouslySetInnerHTML={{ __html: service.icon }} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-[#007BFF] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
              <motion.a
                href="#contact"
                className="mt-4 inline-flex items-center font-medium text-[#007BFF]"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                En savoir plus
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
