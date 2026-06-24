export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Art of Espresso: Mastering the Perfect Shot",
    excerpt: "Discover the secrets behind pulling the perfect espresso shot, from grind size to extraction time, and elevate your home brewing game.",
    category: "Brewing Guides",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    image: "/images/espresso.jpg"
  },
  {
    id: "2",
    title: "Exploring Single-Origin Coffees: A World Tour",
    excerpt: "Journey through the distinct flavor profiles of coffees from different regions, from Ethiopian bright notes to Colombian richness.",
    category: "Coffee Culture",
    date: "Dec 10, 2024",
    readTime: "8 min read",
    image: "/images/latte-art.jpg"
  },
  {
    id: "3",
    title: "The Black Pearl Story: From Vision to Reality",
    excerpt: "Learn about our journey and the passion that drove us to create a truly exceptional coffee experience in the heart of the city.",
    category: "Café Stories",
    date: "Dec 5, 2024",
    readTime: "6 min read",
    image: "/images/cafe-interior-main.jpg"
  }
];

export function getBlogPosts(): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogPost(id: string): BlogPost | undefined {
  return BLOG_POSTS.find(post => post.id === id);
}
