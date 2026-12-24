import Link from 'next/link';
import SceneZone from './SceneZone';
import Hint from './Hint';
import LiveType from './LiveType';
import { contact, site } from '@/data/work';

export default function Hero() {
  const [first, last] = site.fullName;
  return (
    <SceneZone scene="home" id="top" className="hero gutter">
      <p className="hero-intro">
        Frontend and full-stack engineer in Lagos. I build the web side of real products: event sites that take
        gifts and seat bookings, a marketplace that books artisans through WhatsApp, a relapse-prevention platform.
      </p>

      <h1 className="hero-name">
        <span className="hero-line">
          <span>{first}</span>
        </span>
        <span className="hero-line">
          <span>{last}</span>
        </span>
      </h1>

      <div className="hero-foot">
        <div className="hero-actions">
          <Link href="/#work" className="button">
            See selected work
          </Link>
          <a href={`mailto:${contact.email}`} className="link-quiet">
            Email me
          </a>
        </div>
        <Hint
          fine="Move your cursor. Every project below has a world of its own."
          touch="Every project below has a world of its own."
        />
      </div>
    </SceneZone>
  );
}
