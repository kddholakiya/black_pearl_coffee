import Navbar from '@/components/Navbar';
import Blogs from '@/components/Blogs';
import Footer from '@/components/Footer';

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navbar />
      <Blogs />
      <Footer />
    </main>
  );
}