import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };
  
  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.footer 
      className="bg-gradient-to-r from-[#1A202C] to-[#2D3748] text-white pt-16 pb-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="text-[#007BFF]">Présta</span>
              <span className="text-[#40E0D0]">Web</span>
            </h3>
            <p className="text-gray-300 mb-4">
              Solutions personnalisées de développement web pour valoriser votre présence en ligne. Expert en CMS et sites sur mesure.
            </p>
            <div className="flex space-x-4 mt-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                <motion.a
                  key={social}
                  href={`#${social}`}
                  className="bg-[#007BFF] hover:bg-[#40E0D0] w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {/* Simplified social icons */}
                    {social === 'facebook' && <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />}
                    {social === 'twitter' && <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />}
                    {social === 'instagram' && <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465.668.25 1.236.585 1.8 1.15.563.564.897 1.132 1.15 1.8.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.15 1.8c-.564.563-1.132.897-1.8 1.15-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.8-1.15 4.902 4.902 0 01-1.15-1.8c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.15-1.8A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />}
                    {social === 'linkedin' && <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />}
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              {['Création de site web', 'Refonte de site', 'Applications web', 'CMS personnalisés', 'E-commerce', 'UX/UI Design'].map((service) => (
                <motion.li 
                  key={service} 
                  className="text-gray-300 hover:text-[#40E0D0] transition-colors"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <a href="#services">{service}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-white">Liens utiles</h3>
            <ul className="space-y-2">
              {['À propos', 'Portfolio', 'Blog', 'Politique de confidentialité', 'CGV', 'FAQ'].map((link) => (
                <motion.li 
                  key={link} 
                  className="text-gray-300 hover:text-[#40E0D0] transition-colors"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <a href={`#${link.toLowerCase().replace(/ /g, '-')}`}>{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-300">
                <svg className="w-6 h-6 text-[#40E0D0] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span>15 Rue de l'Innovation, 75001 Paris, France</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <svg className="w-6 h-6 text-[#40E0D0] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span>contact@prestaweb.fr</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <svg className="w-6 h-6 text-[#40E0D0] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>01 23 45 67 89</span>
              </li>
            </ul>

            <motion.form 
              className="mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="mb-3">
                <input type="email" placeholder="Votre email" className="w-full bg-gray-800 rounded px-4 py-2 text-white border-2 border-gray-700 focus:border-[#40E0D0] focus:outline-none transition-colors" />
              </div>
              <motion.button 
                className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] py-2 px-4 rounded text-white font-medium"
                whileHover={{ scale: 1.03, boxShadow: '0 0 15px rgba(0, 123, 255, 0.3)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                S'abonner à la newsletter
              </motion.button>
            </motion.form>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm"
          variants={childVariants}
        >
          <p>© {currentYear} PréstaWeb. Tous droits réservés.</p>
          <p className="mt-2">Conçu avec passion par une équipe de développeurs experts</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
