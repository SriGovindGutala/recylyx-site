import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Recylyx',
  description: 'Privacy Policy for Recylyx - Learn how we collect, use, and protect your personal information.',
};

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[var(--background)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-[#2C3E2E]/80 rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)] dark:text-white mb-6">Privacy Policy</h1>
          <p className="text-[var(--foreground)]/90 dark:text-white/90 mb-4">Last Updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="prose prose-green dark:prose-invert max-w-none text-[var(--foreground)]/90 dark:text-white/90">
            <p>
              At Recylyx, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Information We Collect</h2>
            <p>We may collect personal information that you voluntarily provide to us when you:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Register on our website</li>
              <li>Place an order</li>
              <li>Subscribe to our newsletter</li>
              <li>Participate in promotions or surveys</li>
              <li>Contact our customer service</li>
            </ul>
            
            <p>The personal information we may collect includes:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Name, email address, phone number, and billing/shipping address</li>
              <li>Payment information (processed securely through our payment processors)</li>
              <li>Order history and preferences</li>
              <li>Communications with our customer service team</li>
            </ul>
            
            <p>We also automatically collect certain information when you visit our website, including:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>IP address and device information</li>
              <li>Browser type and version</li>
              <li>Pages you visit and how you interact with our website</li>
              <li>Referring website or source</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">How We Use Your Information</h2>
            <p>We may use the information we collect for various purposes, including to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about orders, products, services, and promotions</li>
              <li>Personalize your shopping experience</li>
              <li>Improve our website, products, and services</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Comply with legal obligations</li>
              <li>Prevent fraud and enhance security</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Information Sharing and Disclosure</h2>
            <p>We may share your information with:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Service providers who help us operate our business (payment processors, shipping companies, etc.)</li>
              <li>Marketing partners (with your consent)</li>
              <li>Legal authorities when required by law or to protect our rights</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Your Rights</h2>
            <p>Under Indian data protection laws, you have certain rights regarding your personal information:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Right to access and obtain a copy of your personal information</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to delete your information (in certain circumstances)</li>
              <li>Right to withdraw consent for marketing communications</li>
              <li>Right to lodge a complaint with a supervisory authority</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to collect information about your browsing activities. You can manage your cookie preferences through your browser settings.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Children's Privacy</h2>
            <p>
              Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be indicated by an updated "Last Updated" date. We encourage you to review this Privacy Policy periodically.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy, please contact us at:
            </p>
            <p className="mb-4">
              Email: privacy@recylyx.com<br />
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

export default PrivacyPolicy;
