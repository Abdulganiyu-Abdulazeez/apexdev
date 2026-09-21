import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import StacksSection from '@/components/sections/StacksSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/layout/Footer';
import InteractiveArcadeBackground from '@/components/canvas/InteractiveArcadeBackground';
import Preloader from '@/components/brand/Preloader';

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Animated Brand Intro Preloader */}
      <Preloader />

      {/* Interactive 3D Three.js Responsive Background */}
      <InteractiveArcadeBackground />

      {/* Global Navigation Header */}
      <Navbar />

      {/* Main Content Stream */}
      <div className="flex-1 flex flex-col z-10">
        <HeroSection />
        <AboutSection />
        <StacksSection />
        <ProjectsSection />
        <CapabilitiesSection />
        <ContactSection />
      </div>

      {/* Global Footer */}
      <Footer />
    </main>
  );
}
