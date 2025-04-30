'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLeaf } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
  };

  const inputClasses = "w-full px-4 py-3 rounded-lg bg-white dark:bg-[#1A2E1C] border border-[var(--primary-green)]/50 focus:border-[var(--primary-green)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-green)]/50 transition-colors text-[var(--foreground)] dark:text-white placeholder-gray-500 dark:placeholder-gray-300 font-medium";

  return (
    <section id="contact" className="py-20 bg-[var(--natural-beige)] dark:bg-[#1A2E1C]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-[var(--foreground)]/90 dark:text-white/90 max-w-3xl mx-auto">
            Have questions about our products or sustainability practices? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white dark:bg-[#2C3E2E]/80 rounded-2xl shadow-lg p-8 border border-[var(--primary-green)]/20">
              <h3 className="text-2xl font-semibold mb-6 text-[var(--foreground)] dark:text-white">Send Us a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[var(--foreground)] dark:text-white mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[var(--foreground)] dark:text-white mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-[var(--foreground)] dark:text-white mb-1">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                  >
                    <option value="">Select a subject</option>
                    <option value="Product Inquiry">Product Inquiry</option>
                    <option value="Sustainability Question">Sustainability Question</option>
                    <option value="Order Support">Order Support</option>
                    <option value="Partnership Opportunity">Partnership Opportunity</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[var(--foreground)] dark:text-white mb-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={inputClasses}
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[var(--primary-green)] hover:bg-[var(--dark-green)] text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <FaLeaf />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div className="bg-[var(--primary-green)] text-white rounded-2xl shadow-lg p-8 mb-8">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">Email Us</h4>
                    <p className="text-white/80">info@recylyx.com</p>
                    <p className="text-white/80">support@recylyx.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <FaPhone className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">Call Us</h4>
                    <p className="text-white/80">+1 (555) 123-4567</p>
                    <p className="text-white/80">Mon-Fri, 9am-5pm EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">Visit Us</h4>
                    <p className="text-white/80">
                      123 Eco Street, Green Building<br />
                      Sustainable City, EC 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white dark:bg-[#2C3E2E]/80 rounded-2xl shadow-lg p-8 border border-[var(--primary-green)]/20">
              <h3 className="text-2xl font-semibold mb-6 text-[var(--foreground)] dark:text-white">Frequently Asked Questions</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-[var(--primary-green)] dark:text-[var(--accent-green)]">Do you ship internationally?</h4>
                  <p className="text-[var(--foreground)]/90 dark:text-white/90 text-sm">Yes, we ship to most countries worldwide. Shipping rates vary by location.</p>
                </div>

                <div>
                  <h4 className="font-medium text-[var(--primary-green)] dark:text-[var(--accent-green)]">What makes your products eco-friendly?</h4>
                  <p className="text-[var(--foreground)]/90 dark:text-white/90 text-sm">Our products are made from sustainable materials, use minimal packaging, and are designed to reduce waste.</p>
                </div>

                <div>
                  <h4 className="font-medium text-[var(--primary-green)] dark:text-[var(--accent-green)]">Do you have a physical store?</h4>
                  <p className="text-[var(--foreground)]/90 dark:text-white/90 text-sm">Yes, our flagship store is located in Sustainable City. We also have pop-up shops at various eco-markets.</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 text-[var(--primary-green)] dark:text-[var(--accent-green)] font-medium flex items-center gap-1"
              >
                View All FAQs
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
