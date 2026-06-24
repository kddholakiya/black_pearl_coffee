"use client";

import * as React from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <section id="contact" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(180,83,9,0.05),transparent_50%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Contact Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
            Get in Touch
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
            Have questions or want to reserve a table? We'd love to hear from you. 
            Reach out to us and let's create your perfect coffee experience.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Visit Us</h3>
                <p className="text-neutral-400 leading-relaxed">
                  123 Elegance Avenue, Suite 100<br />
                  Luxury District, NY 10001
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Call Us</h3>
                <p className="text-neutral-400">
                  <a href="tel:+12125551234" className="hover:text-amber-500 transition-colors">
                    +1 (212) 555-1234
                  </a>
                </p>
                <p className="text-sm text-neutral-500 mt-1">Available during business hours</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Email Us</h3>
                <p className="text-neutral-400">
                  <a href="mailto:hello@blackpearlcoffee.com" className="hover:text-amber-500 transition-colors">
                    hello@blackpearlcoffee.com
                  </a>
                </p>
                <p className="text-sm text-neutral-500 mt-1">We respond within 24 hours</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Business Hours</h3>
                <p className="text-neutral-400 leading-relaxed">
                  Monday - Friday: 7:00 AM - 9:00 PM<br />
                  Saturday - Sunday: 8:00 AM - 10:00 PM
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/40"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                  <p className="text-neutral-400">Interactive Map</p>
                  <p className="text-sm text-neutral-500 mt-1">Loading location...</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-2xl border border-neutral-800 bg-neutral-900/40">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Full Name
                </label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (212) 555-1234"
                  className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your requirements or questions..."
                  rows={5}
                  className="w-full border border-neutral-800 rounded-lg bg-neutral-950/50 px-4 py-3 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/20 transition-all"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white border-0 py-6 text-base shadow-lg shadow-amber-900/30"
              >
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}