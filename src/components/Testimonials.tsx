"use client";

import * as React from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Alexandra Chen",
    role: "Food Critic",
    content: "Black Pearl Coffee has redefined my expectations of what a café experience should be. The attention to detail, from the perfectly extracted espresso to the elegant ambiance, is simply unparalleled.",
    rating: 5,
    image: "/images/customer-1.jpg"
  },
  {
    id: "2",
    name: "Marcus Williams",
    role: "Regular Customer",
    content: "I've tried coffee shops around the world, but Black Pearl stands in a league of its own. The baristas here are true artisans, and every visit feels like a special occasion.",
    rating: 5,
    image: "/images/customer-2.jpg"
  },
  {
    id: "3",
    name: "Sophie Laurent",
    role: "Coffee Enthusiast",
    content: "The moment you step inside, you're transported to a world of refined elegance. Their signature blend is absolutely divine, and the service is consistently impeccable.",
    rating: 5,
    image: "/images/customer-3.jpg"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,83,9,0.05),transparent_70%)]" />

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
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
            Guest Experiences
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
            Discover what our valued guests have to say about their extraordinary 
            experiences at Black Pearl Coffee.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group h-full border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-amber-500/10 group-hover:text-amber-500/20 transition-colors duration-300">
                  <Quote className="h-16 w-16 fill-current" />
                </div>

                <CardContent className="p-8">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-neutral-300 leading-relaxed mb-6 line-clamp-4">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-amber-900/30">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-50">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-amber-500">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>

                {/* Decorative bottom border */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-amber-500 to-amber-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-neutral-50 mb-2">15K+</p>
            <p className="text-sm text-neutral-500 uppercase tracking-wider">Happy Customers</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-neutral-50 mb-2">4.9</p>
            <p className="text-sm text-neutral-500 uppercase tracking-wider">Average Rating</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-neutral-50 mb-2">50+</p>
            <p className="text-sm text-neutral-500 uppercase tracking-wider">Coffee Varieties</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-neutral-50 mb-2">10+</p>
            <p className="text-sm text-neutral-500 uppercase tracking-wider">Years Excellence</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}