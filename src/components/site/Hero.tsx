import Link from 'next/link';
import Screen, { part } from './Screen';
import Hint from './Hint';
import LiveType from './LiveType';
import { contact, site } from '@/data/work';

export default function Hero() {
  const [first, last] = site.fullName;
  return (
    <Screen id="top" scene="home" enter="name" className="hero">
      <p className="hero-intro m" style={part(0, 90)}>
        Frontend and full-stack engineer in Lagos. I build the web side of real products: event sites that take
        gifts and seat bookings, a marketplace that books artisans through WhatsApp, a relapse-prevention platform.
      </p>

      <h1 className="hero-name">
        <LiveType weight={[700, 800]} width={[75, 100]} className="hero-line">
          {first}
        </LiveType>{' '}
        <LiveType weight={[700, 800]} width={[75, 100]} className="hero-line">
          {last}
        </LiveType>
      </h1>

      <div className="hero-foot m" style={part(0, 40)}>
        <div className="hero-actions">
          <Link href="/#work" className="button">
            See selected work
          </Link>
          <a href={`mailto:${contact.email}`} className="link-quiet">
            Email me
          </a>
        </div>
        <Hint
          fine="Scroll, or press the down arrow. Every project has a world of its own."
          touch="Swipe up. Every project has a world of its own."
        />
      </div>
    </SceneZone>
  );
}
