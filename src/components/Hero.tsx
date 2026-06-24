"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-950 to-amber-950/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(180,83,9,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(120,53,15,0.1),transparent_50%)]" />
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Badge
                variant="secondary"
                className="mx-auto lg:mx-0 border-amber-900/50 bg-amber-950/40 text-amber-500 px-4 py-2 text-sm"
              >
                <Sparkles className="mr-2 h-4 w-4 inline" />
                Premium Luxury Café Experience
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl text-neutral-50 leading-tight"
            >
              Discover the Art of{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Perfect Coffee
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="max-w-xl text-base sm:text-lg lg:text-xl text-neutral-400 leading-relaxed"
            >
              At Black Pearl Coffee, we craft more than beverages—we create experiences. 
              Each cup tells a story of premium beans, masterful technique, and unwavering passion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/menu">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white border-0 px-8 py-6 text-base shadow-lg shadow-amber-900/30"
                >
                  Explore Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-neutral-700 bg-transparent text-neutral-300 hover:bg-neutral-900 hover:text-neutral-50 px-8 py-6 text-base"
                >
                  Reserve a Table
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 border-t border-neutral-800 pt-8"
            >
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-neutral-50">100%</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Arabica Beans</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-neutral-50">24h</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Fresh Roasts</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-neutral-50">4.9★</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Guest Rating</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl">
              <Image
                src="/images/hero-coffee.jpg"
                alt="Premium coffee experience at Black Pearl Coffee"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
            </div>

            {/* Floating Review Card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 right-6 lg:-left-12 lg:right-auto lg:w-80 hidden sm:flex items-center gap-4 rounded-2xl border border-neutral-800 bg-neutral-950/95 p-6 shadow-2xl backdrop-blur-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-700/20 text-amber-500">
                <Star className="h-7 w-7 fill-current" />
              </div>
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Barista's Choice
                </p>
                <p className="text-sm font-bold text-neutral-50">
                  Black Pearl Signature Blend
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-950 to-transparent" />
    </section>
  );
}