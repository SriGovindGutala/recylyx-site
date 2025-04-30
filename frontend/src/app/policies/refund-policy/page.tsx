import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Refund Policy | Recylyx',
  description: 'Refund Policy for Recylyx - Learn about our returns, exchanges, and refund procedures.',
};

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-[var(--background)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-[#2C3E2E]/80 rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)] dark:text-white mb-6">Refund Policy</h1>
          <p className="text-[var(--foreground)]/90 dark:text-white/90 mb-4">Last Updated: {new Date().toLocaleDateString('en-IN')}</p>
          
          <div className="prose prose-green dark:prose-invert max-w-none text-[var(--foreground)]/90 dark:text-white/90">
            <p>
              At Recylyx, we want you to be completely satisfied with your purchase. This Refund Policy outlines our procedures for returns, exchanges, and refunds.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Return Eligibility</h2>
            <p>
              You may return most new, unopened items within 30 days of delivery for a full refund. We also accept returns of used items within 7 days of delivery if the product is defective or significantly different from what was described on our website.
            </p>
            
            <p>To be eligible for a return, your item must be:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>In the same condition that you received it</li>
              <li>In the original packaging, when possible</li>
              <li>Accompanied by the receipt or proof of purchase</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Non-Returnable Items</h2>
            <p>The following items cannot be returned:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Personal care items that have been opened or used (for hygiene reasons)</li>
              <li>Gift cards</li>
              <li>Downloadable products</li>
              <li>Customized or personalized products</li>
              <li>Items marked as "Final Sale" or "Non-Returnable"</li>
              <li>Perishable goods</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Return Process</h2>
            <p>To initiate a return, please follow these steps:</p>
            <ol className="list-decimal pl-6 mb-4 space-y-2">
              <li>Contact our customer service team at returns@recylyx.com or call +91-1234567890 to request a return authorization.</li>
              <li>Our team will provide you with a Return Merchandise Authorization (RMA) number and return instructions.</li>
              <li>Pack the item securely in its original packaging if possible.</li>
              <li>Include your order number, RMA number, and reason for return.</li>
              <li>Ship the item to the address provided in the return instructions.</li>
            </ol>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Return Shipping</h2>
            <p>
              You are responsible for the cost of returning the item unless the return is due to our error (you received an incorrect or defective item). For returns due to our error, we will provide a prepaid shipping label.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Refund Process</h2>
            <p>
              Once we receive and inspect your return, we will notify you about the status of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within 7-10 business days.
            </p>
            
            <h3 className="text-lg font-medium mt-6 mb-3 text-[var(--foreground)] dark:text-white">Full Refunds</h3>
            <p>
              Full refunds are issued for:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Unopened items returned within 30 days of delivery</li>
              <li>Defective items reported within 7 days of delivery</li>
              <li>Incorrect items shipped by us</li>
            </ul>
            
            <h3 className="text-lg font-medium mt-6 mb-3 text-[var(--foreground)] dark:text-white">Partial Refunds</h3>
            <p>
              Partial refunds may be issued for:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Items returned beyond 7 days but within 30 days that show signs of use or wear</li>
              <li>Items missing parts or accessories</li>
              <li>Items not in their original condition</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Exchanges</h2>
            <p>
              If you need to exchange an item for the same product (e.g., different size or color), please follow the return process above and specify that you want an exchange. Once we receive the original item, we will ship the replacement.
            </p>
            <p>
              For exchanges due to our error, we will cover the shipping costs for both the return and the replacement item.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Damaged or Defective Items</h2>
            <p>
              If you receive a damaged or defective item, please contact us within 48 hours of delivery with photos of the damage. We will arrange for a return or replacement at no cost to you.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Cancellations</h2>
            <p>
              You can cancel an order before it is shipped by contacting our customer service team. Once an order has been shipped, you will need to follow our return process.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Refund to Original Payment Method</h2>
            <p>
              Refunds are always issued to the original payment method used for the purchase:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Credit/Debit Card: 5-7 business days</li>
              <li>Net Banking: 3-5 business days</li>
              <li>UPI: 1-3 business days</li>
              <li>Digital Wallets: 1-2 business days</li>
              <li>Cash on Delivery: Bank account transfer (3-5 business days)</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Store Credit</h2>
            <p>
              In some cases, we may offer store credit instead of a refund. Store credit can be used for future purchases on our website and is valid for one year from the date of issue.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--foreground)] dark:text-white">Contact Us</h2>
            <p>
              If you have any questions about our refund policy, please contact our customer service team:
            </p>
            <p className="mb-4">
              Email: returns@recylyx.com<br />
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

export default RefundPolicy;
