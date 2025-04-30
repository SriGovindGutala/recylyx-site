'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 1]);

  return (
    <section id="about" ref={ref} className="py-20 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
            Our Story
          </h2>
          <p className="text-lg text-[var(--foreground)]/80 max-w-3xl mx-auto">
            Learn about our journey to create a more sustainable future through eco-friendly products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section with Parallax */}
          <motion.div
            className="relative rounded-2xl overflow-hidden h-[400px] lg:h-[500px]"
            style={{
              scale: imageScale,
              opacity: imageOpacity
            }}
          >
            {/* This would be replaced with an actual image */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-green)] to-[var(--accent-green)] flex items-center justify-center">
              <span className="text-white text-opacity-30 text-9xl">
                <FaQuoteLeft />
              </span>
            </div>
          </motion.div>

          {/* Content Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-[var(--primary-green)] mb-2">Our Mission</h3>
              <p className="text-[var(--foreground)]/80">
                At Recylyx, we're on a mission to make sustainable living accessible to everyone.
                We believe that small changes in our daily habits can lead to significant positive
                impacts on our planet. Our carefully curated selection of eco-friendly products
                helps you reduce waste, conserve resources, and live more sustainably without
                compromising on quality or style.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-2xl font-semibold text-[var(--primary-green)] mb-2">How We Started</h3>
              <p className="text-[var(--foreground)]/80">
                Founded in 2020 by a group of environmental enthusiasts, Recylyx began as a small
                online store offering a handful of plastic-free alternatives. As awareness of
                environmental issues grew, so did our product range and customer base. Today,
                we're proud to offer hundreds of sustainable products that help our customers
                reduce their environmental footprint.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl font-semibold text-[var(--primary-green)] mb-2">Our Values</h3>
              <ul className="list-disc pl-5 space-y-2 text-[var(--foreground)]/80">
                <li><span className="font-medium text-[var(--foreground)]">Sustainability</span> - We prioritize products that minimize environmental impact.</li>
                <li><span className="font-medium text-[var(--foreground)]">Quality</span> - We believe sustainable products should be durable and effective.</li>
                <li><span className="font-medium text-[var(--foreground)]">Transparency</span> - We're honest about our products and their environmental impact.</li>
                <li><span className="font-medium text-[var(--foreground)]">Community</span> - We support and educate our community on sustainable living.</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[var(--primary-green)] hover:bg-[var(--dark-green)] text-white px-6 py-3 rounded-full font-medium transition-colors"
              >
                Learn More About Us
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Team Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-center mb-10 text-[var(--foreground)]">Meet Our Team</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((member) => (
              <motion.div
                key={member}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-[#2C3E2E]/20 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all"
              >
                {/* Team Member Image */}
                <div className="h-48 bg-[var(--light-green)]/20 relative">
                  {/* This would be replaced with actual team member images */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-[var(--primary-green)]/30"></div>
                  </div>
                </div>

                {/* Team Member Info */}
                <div className="p-4 text-center">
                  <h4 className="font-semibold text-lg mb-1 text-[var(--foreground)]">Team Member {member}</h4>
                  <p className="text-sm text-[var(--primary-green)] mb-2">
                    {member === 1 && 'Founder & CEO'}
                    {member === 2 && 'Head of Sustainability'}
                    {member === 3 && 'Product Designer'}
                    {member === 4 && 'Community Manager'}
                  </p>
                  <p className="text-sm text-[var(--foreground)]/70">
                    Passionate about creating a sustainable future through innovative eco-friendly solutions.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
