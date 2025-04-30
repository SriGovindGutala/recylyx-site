'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaLeaf, FaInstagram, FaTwitter, FaFacebook, FaYoutube } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const Footer = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.footer
      className="bg-[var(--dark-green)] text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="col-span-1 md:col-span-1">
            <Link href="#home" className="flex items-center gap-2 mb-4">
              <FaLeaf className="h-8 w-8 text-[var(--accent-green)]" />
              <span className="text-xl font-bold text-white">Recylyx</span>
            </Link>
            <p className="text-gray-300 mb-4">
              Sustainable products for a better planet. Join us in making a difference, one eco-friendly choice at a time.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#8BC34A' }}
                className="text-white hover:text-[var(--accent-green)]"
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#8BC34A' }}
                className="text-white hover:text-[var(--accent-green)]"
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#8BC34A' }}
                className="text-white hover:text-[var(--accent-green)]"
              >
                <FaFacebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#8BC34A' }}
                className="text-white hover:text-[var(--accent-green)]"
              >
                <FaYoutube size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-[var(--accent-green)]">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Products', 'Sustainability', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div variants={itemVariants} className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-[var(--accent-green)]">Categories</h3>
            <ul className="space-y-2">
              {['Eco Home', 'Sustainable Fashion', 'Zero Waste', 'Organic Food', 'Eco Beauty'].map((item) => (
                <li key={item}>
                  <Link
                    href="#products"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants} className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-[var(--accent-green)]">Stay Updated</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for eco tips and exclusive offers.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-md bg-[var(--primary-green)] text-white placeholder-gray-300 border border-[var(--accent-green)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[var(--accent-green)] hover:bg-[var(--light-green)] text-[var(--dark-green)] font-medium px-4 py-2 rounded-md transition-colors"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="border-t border-[var(--primary-green)] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} Recylyx. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
            <Link href="/policies/privacy-policy" className="text-gray-300 hover:text-white text-sm">
              Privacy Policy
            </Link>
            <Link href="/policies/terms-conditions" className="text-gray-300 hover:text-white text-sm">
              Terms & Conditions
            </Link>
            <Link href="/policies/shipping-policy" className="text-gray-300 hover:text-white text-sm">
              Shipping Policy
            </Link>
            <Link href="/policies/refund-policy" className="text-gray-300 hover:text-white text-sm">
              Refund Policy
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
