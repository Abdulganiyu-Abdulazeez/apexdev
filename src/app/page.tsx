import About from '@/components/site/About';
import Contact from '@/components/site/Contact';
import Deck from '@/components/site/Deck';
import Hero from '@/components/site/Hero';
import SelectedWork from '@/components/site/SelectedWork';
import WorkIndex from '@/components/site/WorkIndex';
import { flagship, otherRows } from '@/data/work';

const screens = [
  { id: 'top', label: 'Start' },
  ...flagship.map((f) => ({ id: f.slug, label: f.name })),
  { id: 'more', label: 'Other projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'background', label: 'Background' },
  { id: 'contact', label: 'Contact' },
];

export default function Home() {
  return (
    <Deck screens={screens}>
      <Hero />
      <SelectedWork />
      <SceneZone scene="quiet" className="calm">
        <WorkIndex items={otherRows} />
        <About />
        <Contact />
      </SceneZone>
    </>
  );
}
