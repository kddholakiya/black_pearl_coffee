import Navbar from '@/components/Navbar';
import Menu from '@/components/Menu';
import Footer from '@/components/Footer';

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navbar />
      <Menu />
      <Footer />
    </main>
  );
}