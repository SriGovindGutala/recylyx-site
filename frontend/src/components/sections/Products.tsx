'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaStar, FaLeaf, FaShoppingCart } from 'react-icons/fa';

// Mock product data
const products = [
  {
    id: 1,
    name: 'Bamboo Toothbrush Set',
    description: 'Eco-friendly bamboo toothbrushes with biodegradable handles.',
    price: 12.99,
    rating: 4.8,
    image: '/bamboo-toothbrush.jpg', // This would be replaced with actual images
    category: 'Bathroom',
    ecoFeatures: ['Biodegradable', 'Plastic-free', 'Sustainable materials']
  },
  {
    id: 2,
    name: 'Reusable Produce Bags',
    description: 'Set of 5 mesh bags for grocery shopping, reducing plastic waste.',
    price: 15.99,
    rating: 4.9,
    image: '/produce-bags.jpg',
    category: 'Kitchen',
    ecoFeatures: ['Reusable', 'Washable', 'Plastic alternative']
  },
  {
    id: 3,
    name: 'Organic Cotton T-Shirt',
    description: 'Soft, comfortable t-shirt made from 100% organic cotton.',
    price: 24.99,
    rating: 4.7,
    image: '/organic-tshirt.jpg',
    category: 'Fashion',
    ecoFeatures: ['Organic materials', 'Ethically made', 'Chemical-free']
  },
  {
    id: 4,
    name: 'Stainless Steel Water Bottle',
    description: 'Durable, insulated bottle that keeps drinks hot or cold for hours.',
    price: 29.99,
    rating: 4.9,
    image: '/water-bottle.jpg',
    category: 'Lifestyle',
    ecoFeatures: ['Reusable', 'BPA-free', 'Reduces plastic waste']
  },
];

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="products" className="py-20 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            Our Eco-Friendly Products
          </h2>
          <p className="text-lg text-[var(--foreground)]/80 max-w-3xl mx-auto">
            Discover our range of sustainable products designed to help you reduce your environmental footprint without compromising on quality.
          </p>
        </motion.div>

        {/* Product Categories */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {['All', 'Bathroom', 'Kitchen', 'Fashion', 'Lifestyle'].map((category) => (
            <motion.button
              key={category}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                category === 'All'
                  ? 'bg-[var(--primary-green)] text-white'
                  : 'bg-[var(--natural-beige)] text-[var(--dark-green)] border border-[var(--primary-green)] hover:bg-[var(--accent-green)] hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-[#2C3E2E]/20 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Product Image */}
              <div className="h-48 bg-[var(--light-green)]/20 relative">
                {/* This would be replaced with actual images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[var(--primary-green)] text-opacity-30 text-6xl">
                    {product.category === 'Bathroom' && <FaLeaf />}
                    {product.category === 'Kitchen' && <FaLeaf />}
                    {product.category === 'Fashion' && <FaLeaf />}
                    {product.category === 'Lifestyle' && <FaLeaf />}
                  </span>
                </div>

                {/* Eco Badge */}
                <div className="absolute top-2 left-2 bg-[var(--primary-green)] text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <FaLeaf size={10} />
                  <span>Eco-Friendly</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={12} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <span className="text-xs text-[var(--foreground)]/60 ml-1">({product.rating})</span>
                </div>

                <h3 className="font-semibold text-lg mb-1 text-[var(--foreground)]">{product.name}</h3>
                <p className="text-sm text-[var(--foreground)]/70 mb-3 line-clamp-2">{product.description}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {product.ecoFeatures.map((feature, index) => (
                    <span key={index} className="text-xs bg-[var(--accent-green)]/10 text-[var(--primary-green)] px-2 py-0.5 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-bold text-[var(--primary-green)]">${product.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-[var(--primary-green)] text-white p-2 rounded-full"
                  >
                    <FaShoppingCart size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[var(--primary-green)] hover:bg-[var(--dark-green)] text-white px-8 py-3 rounded-full font-medium transition-colors"
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
