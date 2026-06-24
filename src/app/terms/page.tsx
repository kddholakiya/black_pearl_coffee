"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function TermsOfServicePage() {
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
              Terms of Service
            </h1>
            <p className="text-neutral-400 mb-12">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <div className="space-y-8 text-neutral-300">
              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing or using Black Pearl Coffee's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">2. Services</h2>
                <p className="mb-4">
                  Black Pearl Coffee provides:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Coffee and beverage services</li>
                  <li>Food and dining services</li>
                  <li>Table reservation system</li>
                  <li>Catering services (where available)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">3. Reservations</h2>
                <p className="mb-4">
                  When making a reservation:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Please arrive on time for your reservation</li>
                  <li>Reservations may be cancelled with at least 24 hours notice</li>
                  <li>We reserve the right to cancel reservations for no-shows</li>
                  <li>Large parties may require a deposit</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">4. Payment</h2>
                <p className="mb-4">
                  Payment terms:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>We accept major credit cards, cash, and mobile payments</li>
                  <li>Prices are subject to change without notice</li>
                  <li>Gratuities are at your discretion</li>
                  <li>Refunds are handled on a case-by-case basis</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">5. Conduct</h2>
                <p>
                  We expect all customers to conduct themselves respectfully. We reserve the right to refuse service to anyone who is disruptive, disrespectful, or violates our policies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">6. Intellectual Property</h2>
                <p>
                  All content on our website, including text, images, logos, and designs, is the property of Black Pearl Coffee and may not be used without permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">7. Limitation of Liability</h2>
                <p>
                  Black Pearl Coffee shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">8. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-amber-500 mb-4">9. Contact Us</h2>
                <p>
                  If you have any questions about these Terms of Service, please contact us at:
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
