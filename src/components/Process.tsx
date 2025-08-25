import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const Process: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const steps: Step[] = [
    {
      id: 1,
      title: 'Consultation & Analyse',
      description: 'Nous commençons par comprendre vos besoins, objectifs et public cible pour définir la meilleure stratégie web.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>`,
    },
    {
      id: 2,
      title: 'Conception & Design',
      description: 'Création de maquettes et prototypes interactifs qui correspondent à votre identité visuelle et aux tendances actuelles.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`,
    },
    {
      id: 3,
      title: 'Développement',
      description: 'Transformation des maquettes en sites fonctionnels avec un code propre, optimisé et facilement maintenable.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>`,
    },
    {
      id: 4,
      title: 'Test & Optimisation',
      description: 'Tests rigoureux sur différents appareils et navigateurs pour garantir performance, sécurité et expérience utilisateur optimale.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>`,
    },
    {
      id: 5,
      title: 'Formation & Déploiement',
      description: 'Mise en ligne du site et formation sur l\'utilisation du CMS pour vous permettre de gérer votre contenu en toute autonomie.',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`,
    },
  ];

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
    hidden: { y: 20, opacity: 0 },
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
    <section id="processus" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="text-center mb-20"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block text-[#007BFF] font-semibold mb-2"
          >
            Notre Méthodologie
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          >
            Comment Nous Travaillons
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Notre processus éprouvé garantit des résultats exceptionnels pour chaque projet, du concept initial au lancement final.
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Ligne de connexion */}
          <div className="hidden md:block absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-1 bg-gray-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step) => (
              <motion.div
                key={step.id}
                variants={itemVariants}
                className="flex flex-col items-center text-center"
              >
                <motion.div 
                  className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg mb-6 border-4 border-white relative z-20"
                  style={{ background: `linear-gradient(135deg, #007BFF, #40E0D0)` }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="text-white" dangerouslySetInnerHTML={{ __html: step.icon }} />
                  <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-[#40E0D0] text-white flex items-center justify-center font-bold text-lg shadow">
                    {step.id}
                  </div>
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="mt-20 text-center"
          variants={itemVariants}
        >
          <motion.button
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-10 py-4 rounded-full font-medium shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 123, 255, 0.5)' }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            Commencer votre projet
          </motion.button>
          <p className="mt-4 text-gray-600">Prêt à lancer votre projet web ? Contactez-nous dès aujourd'hui !</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
