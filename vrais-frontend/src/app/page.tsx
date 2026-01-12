import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import SolutionSection from '@/components/SolutionSection';
import Footer from '@/components/Footer';
import BackgroundOrbs from '@/components/BackgroundOrbs';

export default function Home() {
  return (
    <div className="selection:bg-lilac selection:text-deep relative flex min-h-screen w-full flex-col font-sans">
      {/* Global Background Elements */}
      <BackgroundOrbs />

      {/* Sticky Navigation */}
      <Navbar />

      <main className="z-10 flex flex-grow flex-col gap-24 pb-20 sm:gap-32">
        <Hero />
        <ProblemSection />
        <SolutionSection />
      </main>

      <Footer />
    </div>
  );
}
