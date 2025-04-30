import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Shipping Policy | Recylyx',
  description: 'Shipping Policy for Recylyx - Learn about our shipping methods, delivery times, and costs.',
};

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-[var(--background)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-[#2C3E2E]/80 rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)] dark:text-white mb-6">Shipping Policy</h1>
          <p className="text-[var(--foreground)]/90 dark:text-white/90 mb-4">Last Updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="prose prose-green dark:prose-invert max-w-none text-[var(--foreground)]/90 dark:text-white/90">
            <p>
              At Recylyx, we strive to deliver your eco-friendly products promptly and efficiently. This Shipping Policy outlines our shipping methods, delivery times, and costs.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Domestic Shipping (Within India)</h2>
            
            <h3 className="text-lg font-medium mt-6 mb-3 text-[var(--foreground)] dark:text-white">Shipping Methods and Delivery Times</h3>
            <p>We offer the following shipping options for deliveries within India:</p>
            <table className="w-full border-collapse mb-4">
              <thead>
                <tr className="bg-[var(--natural-beige)] dark:bg-[#2C3E2E]">
                  <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Shipping Method</th>
                  <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Estimated Delivery Time</th>
                  <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Standard Shipping</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">4-7 business days</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹99 (Free for orders above ₹999)</td>
                </tr>
                <tr className="bg-[var(--natural-beige)]/30 dark:bg-[#2C3E2E]/30">
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Express Shipping</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">2-3 business days</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹199</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Same-Day Delivery</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Same day (orders placed before 12 PM)</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹299 (Available only in select metro cities)</td>
                </tr>
              </tbody>
            </table>
            
            <p>
              <strong>Note:</strong> Business days are Monday through Saturday, excluding national holidays. Delivery times are estimates and not guaranteed. Actual delivery times may vary based on your location, weather conditions, and other factors.
            </p>
            
            <h3 className="text-lg font-medium mt-6 mb-3 text-[var(--foreground)] dark:text-white">Order Processing Time</h3>
            <p>
              All orders are processed within 1-2 business days after payment confirmation. Orders placed on weekends or holidays will be processed on the next business day.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">International Shipping</h2>
            <p>
              We currently ship to select countries internationally. International shipping rates and delivery times vary by destination:
            </p>
            <table className="w-full border-collapse mb-4">
              <thead>
                <tr className="bg-[var(--natural-beige)] dark:bg-[#2C3E2E]">
                  <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Region</th>
                  <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Estimated Delivery Time</th>
                  <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">South Asia (Bangladesh, Nepal, Sri Lanka)</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">7-10 business days</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹799</td>
                </tr>
                <tr className="bg-[var(--natural-beige)]/30 dark:bg-[#2C3E2E]/30">
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Southeast Asia</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">10-15 business days</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹1,499</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Middle East</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">12-18 business days</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹1,999</td>
                </tr>
                <tr className="bg-[var(--natural-beige)]/30 dark:bg-[#2C3E2E]/30">
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">Europe, North America, Australia</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">14-21 business days</td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">₹2,499</td>
                </tr>
              </tbody>
            </table>
            
            <p>
              <strong>Important:</strong> International customers are responsible for all customs duties, taxes, and import fees imposed by their country. These charges are not included in the shipping cost and will be collected at the time of delivery.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Shipping Restrictions</h2>
            <p>
              Due to the nature of some of our products, there may be restrictions on shipping certain items to specific locations. If we are unable to ship an item to your location, we will notify you and provide a refund for the item.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Order Tracking</h2>
            <p>
              Once your order is shipped, you will receive a confirmation email with a tracking number and instructions on how to track your package. You can also track your order by logging into your account on our website.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Shipping Address</h2>
            <p>
              It is your responsibility to provide accurate shipping information. We are not responsible for orders shipped to incorrect addresses provided by customers. If you need to change your shipping address after placing an order, please contact our customer service immediately.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Delivery Issues</h2>
            <p>
              If your package is returned to us due to an incorrect address, refused delivery, or failure to collect from a local post office, you will be responsible for the return shipping costs. We will contact you to arrange reshipment, which will incur additional shipping charges.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Eco-Friendly Packaging</h2>
            <p>
              As part of our commitment to sustainability, all our products are shipped in eco-friendly, biodegradable packaging materials. We minimize plastic use and prioritize recycled and recyclable materials.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Contact Us</h2>
            <p>
              If you have any questions about our shipping policy, please contact our customer service team:
            </p>
            <p className="mb-4">
              Email: shipping@recylyx.com<br />
              Phone: +91-1234567890<br />
              Hours: Monday to Saturday, 9:00 AM to 6:00 PM IST
            </p>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Link 
              href="/"
              className="text-[var(--primary-green)] dark:text-[var(--accent-green)] hover:underline font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
