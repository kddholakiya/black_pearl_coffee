"use client";

import * as React from "react";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export default function Blogs() {
  const BLOG_POSTS = getBlogPosts();

  return (
    <section id="blogs" className="py-24 bg-neutral-900/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(180,83,9,0.05),transparent_50%)]" />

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
            Our Blog
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
            Latest Stories
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
            Explore the world of coffee through our expert articles, brewing guides, 
            and behind-the-scenes stories from Black Pearl Coffee.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.id}`}>
                <Card className="group h-full border-neutral-800 bg-neutral-950/40 hover:border-neutral-700 hover:bg-neutral-900/60 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300 z-10" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-20">
                      <Badge className="bg-amber-700/90 text-white border-0 backdrop-blur-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader className="p-6 pb-3">
                    <div className="flex items-center gap-4 text-xs text-neutral-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors line-clamp-2">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-neutral-400 line-clamp-3 mt-2">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-6 pt-0 flex-grow" />

                  <CardFooter className="p-6 pt-0">
                    <Button
                      variant="link"
                      className="text-amber-500 hover:text-amber-400 px-0 group-hover:translate-x-2 transition-transform duration-300"
                    >
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-neutral-700 bg-transparent text-neutral-300 hover:bg-neutral-900 hover:text-neutral-50 px-8"
          >
            View All Articles
          </Button>
        </motion.div>
      </div>
    </section>
  );
}