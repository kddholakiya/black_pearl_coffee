"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Globe, Heart, Leaf, Coffee, Users } from "lucide-react";

export default function About() {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(180,83,9,0.05),transparent_50%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Our Story
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 leading-tight mb-4">
            Where Passion Meets{" "}
            <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-neutral-400">
            Born from a deep reverence for coffee culture and an unwavering commitment to quality, 
            Black Pearl Coffee represents the pinnacle of luxury café experiences.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center mb-24">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl">
              <Image
                src="/images/cafe-interior-main.jpg"
                alt="Elegant interior of Black Pearl Coffee café"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-amber-700/30 rounded-3xl hidden lg:block" />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              Our journey began with a simple yet profound belief: that exceptional coffee deserves an equally exceptional setting. 
              Every detail of our sanctuary has been meticulously curated—from the hand-selected beans sourced from exclusive micro-lots across the globe, 
              to our master baristas trained in the most refined brewing techniques.
            </p>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              We don't just serve coffee; we orchestrate moments of pure indulgence. Each cup tells a story of premium beans, masterful technique, 
              and unwavering passion for the perfect brew.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex flex-col gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-100">Premium Quality</h3>
                <p className="text-sm text-neutral-500">Only the finest beans from exclusive micro-lots</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500">
                  <Coffee className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-100">Fresh Daily</h3>
                <p className="text-sm text-neutral-500">Roasted in-house every single morning</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-100">Expert Baristas</h3>
                <p className="text-sm text-neutral-500">Award-winning coffee masters at your service</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-100">Made with Love</h3>
                <p className="text-sm text-neutral-500">Every cup crafted with passion and precision</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-2">
              Our Values
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50">
              What We Stand For
            </h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-neutral-800 bg-neutral-900/20 rounded-2xl p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 mb-6">
                <Globe className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-100 mb-3">Sustainability</h3>
              <p className="text-neutral-400 leading-relaxed">
                We source our beans from sustainable farms and support fair trade practices, ensuring every cup contributes to a better future for coffee communities worldwide.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-neutral-800 bg-neutral-900/20 rounded-2xl p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 mb-6">
                <Leaf className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-100 mb-3">Organic & Natural</h3>
              <p className="text-neutral-400 leading-relaxed">
                Our commitment to organic ingredients extends beyond coffee. We use natural sweeteners, organic milk alternatives, and locally-sourced whenever possible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border border-neutral-800 bg-neutral-900/20 rounded-2xl p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 mb-6">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-100 mb-3">Community First</h3>
              <p className="text-neutral-400 leading-relaxed">
                We believe in the power of community. Our space is designed to bring people together, fostering connections and creating memorable experiences.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-neutral-800 pt-16"
        >
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-500 mb-2">15+</p>
            <p className="text-sm text-neutral-400 uppercase tracking-wider">Years Experience</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-500 mb-2">50K+</p>
            <p className="text-sm text-neutral-400 uppercase tracking-wider">Happy Customers</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-500 mb-2">25+</p>
            <p className="text-sm text-neutral-400 uppercase tracking-wider">Coffee Varieties</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-amber-500 mb-2">12</p>
            <p className="text-sm text-neutral-400 uppercase tracking-wider">Expert Baristas</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}