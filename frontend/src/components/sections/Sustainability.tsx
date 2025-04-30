'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaRecycle, FaLeaf, FaSeedling, FaWater, FaSolarPanel } from 'react-icons/fa';

const Sustainability = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const features = [
    {
      icon: <FaRecycle className="text-[var(--accent-green)] text-4xl" />,
      title: 'Recycled Materials',
      description: 'We use recycled materials whenever possible to reduce waste and conserve resources.'
    },
    {
      icon: <FaLeaf className="text-[var(--accent-green)] text-4xl" />,
      title: 'Biodegradable Packaging',
      description: 'Our packaging is designed to break down naturally, leaving no harmful residues.'
    },
    {
      icon: <FaSeedling className="text-[var(--accent-green)] text-4xl" />,
      title: 'Sustainable Sourcing',
      description: 'We partner with suppliers who share our commitment to ethical and sustainable practices.'
    },
    {
      icon: <FaWater className="text-[var(--accent-green)] text-4xl" />,
      title: 'Water Conservation',
      description: 'Our production processes are designed to minimize water usage and prevent pollution.'
    },
    {
      icon: <FaSolarPanel className="text-[var(--accent-green)] text-4xl" />,
      title: 'Renewable Energy',
      description: 'Our facilities are powered by renewable energy sources to reduce our carbon footprint.'
    }
  ];

  return (
    <section
      id="sustainability"
      ref={ref}
      className="py-20 relative overflow-hidden bg-[var(--natural-beige)] dark:bg-[#1A2E1C]/90"
    >
      {/* Parallax Background Elements */}
      <motion.div
        className="absolute top-20 left-10 text-[var(--primary-green)] opacity-10"
        style={{ y: y1 }}
      >
        <FaLeaf size={200} />
      </motion.div>

      <motion.div
        className="absolute bottom-40 right-20 text-[var(--primary-green)] opacity-10"
        style={{ y: y2 }}
      >
        <FaRecycle size={180} />
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/2 text-[var(--primary-green)] opacity-10"
        style={{ y: y3 }}
      >
        <FaSeedling size={150} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] dark:text-white mb-4">
            Our Commitment to Sustainability
          </h2>
          <p className="text-lg text-[var(--foreground)]/90 dark:text-white/90 max-w-3xl mx-auto">
            We believe in creating products that not only serve your needs but also protect our planet for future generations.
          </p>
        </motion.div>

        {/* Sustainability Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-[#2C3E2E]/80 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-[var(--foreground)] dark:text-white">{feature.title}</h3>
              <p className="text-[var(--foreground)]/90 dark:text-white/90">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Environmental Impact */}
        <motion.div
          className="mt-20 bg-[var(--primary-green)] text-white p-8 rounded-2xl shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">5,000+</h3>
              <p className="text-white/80">Trees Planted</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">10 Tons</h3>
              <p className="text-white/80">Plastic Saved</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">30%</h3>
              <p className="text-white/80">Carbon Footprint Reduction</p>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold mb-6 text-[var(--foreground)] dark:text-white">Our Certifications</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {['Certified B Corp', 'Carbon Neutral', 'Fair Trade', 'Organic', 'Cruelty-Free'].map((cert, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-[#2C3E2E]/80 px-6 py-3 rounded-full shadow-md"
              >
                <span className="font-medium text-[var(--primary-green)] dark:text-[var(--accent-green)]">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sustainability;
