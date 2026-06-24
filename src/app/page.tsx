import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navbar />
      <Hero />
      
      {/* Quick Links Section */}
      <section className="py-24 bg-neutral-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,83,9,0.05),transparent_70%)]" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-2">
              Explore Our World
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
              Discover More
            </h2>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
              Navigate through our different sections to explore our menu, learn about our story, view our gallery, and get in touch.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <Link href="/about" className="group">
              <div className="border border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors mb-2">About Us</h3>
                <p className="text-neutral-400 text-sm">Learn about our story and passion for coffee</p>
              </div>
            </Link>
            
            <Link href="/menu" className="group">
              <div className="border border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors mb-2">Our Menu</h3>
                <p className="text-neutral-400 text-sm">Explore our signature coffees and delicious dishes</p>
              </div>
            </Link>
            
            <Link href="/gallery" className="group">
              <div className="border border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors mb-2">Gallery</h3>
                <p className="text-neutral-400 text-sm">View photos of our café and creations</p>
              </div>
            </Link>
            
            <Link href="/blog" className="group">
              <div className="border border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors mb-2">Blogs</h3>
                <p className="text-neutral-400 text-sm">Read our latest coffee stories and tips</p>
              </div>
            </Link>
            
            <Link href="/contact" className="group">
              <div className="border border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-amber-500 transition-colors mb-2">Contact</h3>
                <p className="text-neutral-400 text-sm">Get in touch or reserve a table</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </main>
  );
}