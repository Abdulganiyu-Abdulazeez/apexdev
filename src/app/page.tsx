import Hero from '@/components/site/Hero';
import SelectedWork from '@/components/site/SelectedWork';
import WorkIndex from '@/components/site/WorkIndex';
import About from '@/components/site/About';
import Contact from '@/components/site/Contact';
import SceneZone from '@/components/site/SceneZone';

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <SceneZone scene="quiet" className="calm">
        <WorkIndex />
        <About />
        <Contact />
      </SceneZone>
    </>
  );
}
