import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}