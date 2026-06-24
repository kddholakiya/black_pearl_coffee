"use client";

import * as React from "react";
import Image from "next/image";
import { Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  image: string;
  badge?: string;
}

const CATEGORIES = ["All", "Signature Coffee", "Specialty Coffee", "Breakfast", "Bakery", "Tea", "Refreshments", "Healthy", "Desserts"];

const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Black Pearl Signature Espresso",
    category: "Signature Coffee",
    price: 6.50,
    rating: 4.9,
    reviews: 234,
    description: "Our exclusive house blend featuring notes of dark chocolate, caramel, and hints of citrus.",
    image: "/images/espresso.jpg",
    badge: "Signature"
  },
  {
    id: "2",
    name: "Luxury Vanilla Cappuccino",
    category: "Specialty Coffee",
    price: 7.00,
    rating: 4.8,
    reviews: 189,
    description: "Perfectly pulled espresso topped with velvety microfoam and premium Madagascar vanilla.",
    image: "/images/cappuccino.jpg",
    badge: "Popular"
  },
  {
    id: "3",
    name: "Artisan Latte Art Creation",
    category: "Signature Coffee",
    price: 7.50,
    rating: 4.9,
    reviews: 156,
    description: "Beautifully crafted latte with intricate designs, using our premium single-origin beans.",
    image: "/images/latte-art.jpg",
    badge: "Artisan"
  },
  {
    id: "4",
    name: "Belgian Chocolate Mocha",
    category: "Specialty Coffee",
    price: 7.25,
    rating: 4.7,
    reviews: 143,
    description: "Rich espresso blended with premium Belgian chocolate and steamed milk.",
    image: "/images/mocha.jpg"
  },
  {
    id: "5",
    name: "Butter Croissant",
    category: "Bakery",
    price: 5.50,
    rating: 4.8,
    reviews: 267,
    description: "Flaky, buttery French pastry baked fresh in-house every morning.",
    image: "/images/croissant.jpg",
    badge: "Fresh"
  },
  {
    id: "6",
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 8.50,
    rating: 4.9,
    reviews: 198,
    description: "Decadent warm chocolate cake with a molten center, served with vanilla bean ice cream.",
    image: "/images/chocolate-cake.jpg",
    badge: "Chef's Choice"
  },
  {
    id: "7",
    name: "Avocado Toast",
    category: "Breakfast",
    price: 9.50,
    rating: 4.8,
    reviews: 312,
    description: "Sourdough bread topped with creamy avocado, poached eggs, cherry tomatoes, and microgreens.",
    image: "/images/avocado-toast.jpg",
    badge: "Popular"
  },
  {
    id: "8",
    name: "Premium Loose Leaf Tea",
    category: "Tea",
    price: 5.00,
    rating: 4.7,
    reviews: 145,
    description: "Hand-selected premium tea leaves including Earl Grey, Jasmine, and Matcha options.",
    image: "/images/tea.jpg",
    badge: "Organic"
  },
  {
    id: "9",
    name: "Fresh Mint Mojito",
    category: "Refreshments",
    price: 8.00,
    rating: 4.6,
    reviews: 178,
    description: "Refreshing blend of fresh mint, lime, and sparkling water with a hint of sweetness.",
    image: "/images/mojito.jpg",
    badge: "Refreshing"
  },
  {
    id: "10",
    name: "Iced Caramel Macchiato",
    category: "Specialty Coffee",
    price: 7.75,
    rating: 4.8,
    reviews: 203,
    description: "Espresso with vanilla syrup, milk, and caramel drizzle over ice for a perfect summer treat.",
    image: "/images/caramel-macchiato.jpg"
  },
  {
    id: "11",
    name: "Matcha Latte",
    category: "Tea",
    price: 6.75,
    rating: 4.7,
    reviews: 167,
    description: "Premium Japanese matcha powder whisked with steamed milk and honey.",
    image: "/images/matcha-latte.jpg",
    badge: "Superfood"
  },
  {
    id: "12",
    name: "Berry Smoothie Bowl",
    category: "Healthy",
    price: 10.50,
    rating: 4.9,
    reviews: 189,
    description: "Blend of acai, mixed berries, banana, topped with granola, chia seeds, and fresh fruit.",
    image: "/images/smoothie-bowl.jpg",
    badge: "Healthy"
  }
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredItems = selectedCategory === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,83,9,0.03),transparent_70%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Our Menu
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
            Signature Creations
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
            Each item is meticulously crafted using premium ingredients and time-honored techniques 
            to deliver an unforgettable culinary experience.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white border-0"
                  : "border-neutral-700 bg-transparent text-neutral-300 hover:bg-neutral-900 hover:text-neutral-50"
              }
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card className="group overflow-hidden border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 h-full flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.badge && (
                    <Badge className="absolute top-4 left-4 bg-amber-700 text-white font-medium border-0 px-3 py-1 shadow-lg">
                      {item.badge}
                    </Badge>
                  )}
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardHeader className="p-6 pb-3">
                  <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                    <span className="text-amber-500 uppercase tracking-wider font-medium">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span className="font-semibold text-neutral-300">{item.rating}</span>
                      <span className="text-neutral-500">({item.reviews})</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors">
                    {item.name}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-neutral-400 line-clamp-2 mt-2">
                    {item.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-6 pt-0 flex-grow" />

                <CardFooter className="flex items-center justify-between border-t border-neutral-800 bg-neutral-950/40 p-6 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-neutral-50">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white border-0 px-4"
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add to Order
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Results Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-8 text-neutral-500"
        >
          <p>Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}</p>
        </motion.div>
      </div>
    </section>
  );
}