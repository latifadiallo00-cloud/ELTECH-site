import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { InstallGuide } from './components/InstallGuide';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-50">
      <Header />
      <main className="pt-16">
        <Hero />
        <Features />
        <InstallGuide />
        <FeedbackSection />
      </main>
      <Footer />
    </div>
  );
}
