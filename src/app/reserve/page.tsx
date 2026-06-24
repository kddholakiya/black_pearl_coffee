import Navbar from '@/components/Navbar';
import Reservation from '@/components/Reservation';
import Footer from '@/components/Footer';

export default function ReservePage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navbar />
      <Reservation />
      <Footer />
    </main>
  );
}