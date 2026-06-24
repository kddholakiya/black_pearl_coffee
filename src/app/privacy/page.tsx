"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navbar />
      
      <section className="py-24 bg-neutral-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,83,9,0.05),transparent_70%)]" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-neutral-50 mb-4">
              Privacy Policy
            </h1>
            <p className="text-neutral-400 mb-12">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <div className="space-y-8 text-neutral-300">
              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">1. Information We Collect</h2>
                <p className="mb-4">
                  At Black Pearl Coffee, we collect information you provide directly to us when you make a reservation, sign up for our newsletter, or contact us. This may include:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Name and contact information</li>
                  <li>Reservation details</li>
                  <li>Payment information (processed securely)</li>
                  <li>Communication preferences</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">2. How We Use Your Information</h2>
                <p className="mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Process and manage your reservations</li>
                  <li>Send you updates and promotional content (with your consent)</li>
                  <li>Respond to your inquiries and provide customer service</li>
                  <li>Improve our services and customer experience</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">3. Information Sharing</h2>
                <p>
                  We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or as necessary to provide our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">4. Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">5. Your Rights</h2>
                <p className="mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">6. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <p className="mt-2 text-amber-500">
                  hello@blackpearlcoffee.com
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
