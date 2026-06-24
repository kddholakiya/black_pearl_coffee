"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  span?: "row" | "col" | "both";
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "1",
    src: "/images/gallery-interior-1.jpg",
    alt: "Elegant café interior seating area",
    title: "Main Lounge",
    category: "Interior",
    span: "row"
  },
  {
    id: "2",
    src: "/images/gallery-coffee-making.jpg",
    alt: "Barista preparing premium coffee",
    title: "Coffee Artistry",
    category: "Process",
  },
  {
    id: "3",
    src: "/images/gallery-barista.jpg",
    alt: "Expert barista at work",
    title: "Master Barista",
    category: "Team",
  },
  {
    id: "4",
    src: "/images/gallery-signature-drink.jpg",
    alt: "Signature drink presentation",
    title: "Signature Creation",
    category: "Drinks",
    span: "col"
  },
  {
    id: "5",
    src: "/images/gallery-dessert.jpg",
    alt: "Premium dessert selection",
    title: "Artisan Desserts",
    category: "Food",
  },
  {
    id: "6",
    src: "/images/gallery-interior-2.jpg",
    alt: "Cozy café corner",
    title: "Private Corner",
    category: "Interior",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(180,83,9,0.05),transparent_50%)]" />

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
            Our Gallery
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
            Visual Journey
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
            Step into our world of elegance and taste through our curated gallery, 
            showcasing the artistry that defines Black Pearl Coffee.
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                relative overflow-hidden rounded-2xl border border-neutral-800 group
                ${item.span === "row" ? "col-span-2 row-span-2" : ""}
                ${item.span === "col" ? "row-span-2" : ""}
                ${item.span === "both" ? "col-span-2 row-span-2" : ""}
              `}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs font-semibold text-amber-500 uppercase tracking-wider mb-1">
                  {item.category}
                </p>
                <h3 className="text-lg font-bold text-neutral-50">
                  {item.title}
                </h3>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="border border-neutral-700 bg-transparent text-neutral-300 hover:bg-neutral-900 hover:text-neutral-50 px-8 py-3 rounded-lg text-sm font-medium transition-all duration-300">
            Explore Full Gallery
          </button>
        </motion.div>
      </div>
    </section>
  );
}