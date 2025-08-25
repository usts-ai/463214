import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

const Portfolio: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const categories = ['Tous', 'E-commerce', 'Corporate', 'Landing Page', 'Application Web', 'Blog'];

  const projects: Project[] = [
    {
      id: 1,
      title: 'Site Corporate Premium',
      category: 'Corporate',
      image: 'https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Site vitrine élégant et professionnel pour une entreprise de conseil, avec une interface intuitive et des sections personnalisables.'
    },
    {
      id: 2,
      title: 'Boutique en ligne BioMarket',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'E-commerce responsive avec gestion de panier, paiement sécurisé et interface d\'administration complète pour la gestion des produits.'
    },
    {
      id: 3,
      title: 'Landing Page Startup',
      category: 'Landing Page',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Landing page optimisée pour les conversions, animations fluides et formulaire d\'inscription intégré avec suivi des performances.'
    },
    {
      id: 4,
      title: 'Blog Magazine Mode',
      category: 'Blog',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Blog magazine avec catégories, système de recherche avancé et intégration des réseaux sociaux pour partage facile des articles.'
    },
    {
      id: 5,
      title: 'Dashboard Analytics',
      category: 'Application Web',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Application web de tableau de bord analytique avec graphiques interactifs, filtres personnalisables et rapports exportables.'
    },
    {
      id: 6,
      title: 'E-commerce Boutique Luxe',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Boutique en ligne haut de gamme avec visualisation 3D des produits, filtres avancés et programme de fidélité intégré.'
    },
  ];

  const filteredProjects = selectedCategory === 'Tous' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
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
            className="inline-block text-[#007BFF] font-semibold mb-2"
          >
            Notre Portfolio
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          >
            Projets Réalisés
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Découvrez nos récentes créations web, chacune conçue avec soin pour répondre aux besoins spécifiques de nos clients.
          </motion.p>

          {/* Filtres de catégories */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center mt-8 mb-12 gap-2"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full ${
                  selectedCategory === category
                    ? 'bg-[#007BFF] text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                } transition-colors duration-300 font-medium text-sm shadow-sm`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Grille de projets */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="bg-white rounded-xl overflow-hidden shadow-lg group relative cursor-pointer"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              onClick={() => openModal(project)}
              layout
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="text-white">
                    <h3 className="font-bold text-xl">{project.title}</h3>
                    <p className="text-sm text-gray-200">{project.category}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-[#007BFF] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">{project.description.substring(0, 100)}...</p>
                <motion.div
                  className="mt-4 flex justify-end"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  <button className="text-[#007BFF] font-medium flex items-center">
                    Voir détails
                    <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal projet */}
        {showModal && selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-80 md:h-96 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              <div className="p-8">
                <span className="inline-block bg-[#E6F7FF] text-[#007BFF] px-3 py-1 text-sm font-medium rounded-full mb-4">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">{selectedProject.title}</h3>
                <p className="text-gray-600 mb-6">{selectedProject.description}</p>
                
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-bold text-lg mb-3 text-gray-800">Technologies utilisées</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'API REST'].map((tech) => (
                      <span key={tech} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8 flex justify-between items-center">
                  <button onClick={closeModal} className="text-gray-600">
                    Fermer
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex items-center bg-[#007BFF] text-white px-6 py-3 rounded-lg font-medium"
                  >
                    Discuter de votre projet
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
