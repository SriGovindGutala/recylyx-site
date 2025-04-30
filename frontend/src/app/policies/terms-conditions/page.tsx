import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms and Conditions | Recylyx',
  description: 'Terms and Conditions for Recylyx - Learn about the rules governing the use of our website and services.',
};

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-[var(--background)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-[#2C3E2E]/80 rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)] dark:text-white mb-6">Terms and Conditions</h1>
          <p className="text-[var(--foreground)]/90 dark:text-white/90 mb-4">Last Updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="prose prose-green dark:prose-invert max-w-none text-[var(--foreground)]/90 dark:text-white/90">
            <p>
              Welcome to Recylyx. These Terms and Conditions govern your use of our website and the purchase of products from our online store. By accessing our website or placing an order, you agree to be bound by these Terms and Conditions.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using our website, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">2. Use of Website</h2>
            <p>
              You may use our website for lawful purposes only. You agree not to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Use the website in any way that violates any applicable laws</li>
              <li>Engage in any conduct that restricts or inhibits anyone's use of the website</li>
              <li>Use the website to impersonate any person or entity</li>
              <li>Attempt to gain unauthorized access to any portion of the website</li>
              <li>Collect or store personal data about other users without their consent</li>
              <li>Use the website for any commercial solicitation purposes without our prior written consent</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">3. Account Registration</h2>
            <p>
              To place orders on our website, you may need to create an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account. You agree to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Provide accurate and complete information when creating your account</li>
              <li>Update your information promptly if there are any changes</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">4. Products and Pricing</h2>
            <p>
              We strive to provide accurate product descriptions and pricing information. However, we do not warrant that product descriptions, pricing, or other content on the website is accurate, complete, reliable, current, or error-free.
            </p>
            <p>
              All prices are in Indian Rupees (INR) and include GST unless otherwise stated. We reserve the right to change prices at any time without notice.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">5. Orders and Payment</h2>
            <p>
              When you place an order, you offer to purchase the products at the prices indicated. We reserve the right to accept or decline your order for any reason.
            </p>
            <p>
              Payment must be made at the time of placing an order. We accept various payment methods as indicated on our website. All payments are processed securely through our payment processors.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">6. Shipping and Delivery</h2>
            <p>
              We ship products throughout India and to select international destinations. Delivery times are estimates only and are not guaranteed. We are not responsible for delays caused by customs, weather conditions, or other factors beyond our control.
            </p>
            <p>
              Risk of loss and title for items purchased pass to you upon delivery of the items to the carrier.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">7. Returns and Refunds</h2>
            <p>
              Our return and refund policy is outlined separately. Please refer to our Refund Policy for detailed information.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">8. Intellectual Property</h2>
            <p>
              All content on our website, including text, graphics, logos, images, and software, is the property of Recylyx and is protected by Indian and international copyright laws. You may not reproduce, distribute, display, or create derivative works from any content without our prior written consent.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">9. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Recylyx shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of our website or products.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">10. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless Recylyx, its officers, directors, employees, agents, and suppliers from any claims, losses, liabilities, expenses, damages, or demands arising out of your use of our website or violation of these Terms and Conditions.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">11. Governing Law</h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising under these Terms and Conditions shall be subject to the exclusive jurisdiction of the courts in [Your City], India.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">12. Changes to Terms and Conditions</h2>
            <p>
              We reserve the right to modify these Terms and Conditions at any time. The updated version will be effective as of the "Last Updated" date. Your continued use of the website after any changes indicates your acceptance of the modified Terms and Conditions.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">13. Contact Information</h2>
            <p>
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <p className="mb-4">
              Email: legal@recylyx.com<br />
              Phone: +91-1234567890<br />
              Address: 123 Eco Street, Green Building, Sustainable City, India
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

export default TermsAndConditions;
