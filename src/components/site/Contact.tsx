import CopyEmail from './CopyEmail';
import LiveType from './LiveType';
import Screen, { part } from './Screen';
import { contact, site } from '@/data/work';

export default function Contact() {
  const [user, domain] = contact.email.split('@');
  return (
    <Screen id="contact" scene="quiet" enter="letter" className="calm contact">
      <h2 className="section-title m" style={part(0, 90)}>
        Contact
      </h2>
      <p className="section-lede m" style={part(0.2, 80)}>If you are hiring, or have a product that needs a frontend people remember, write to me.</p>

      <a href={`mailto:${contact.email}`} className="contact-email" data-cursor="Write">
        <LiveType weight={[650, 800]} width={[78, 88]} reach={1.6}>
          {user}
        </LiveType>
        <wbr />
        <LiveType weight={[650, 800]} width={[78, 88]} reach={1.6}>
          {`@${domain}`}
        </LiveType>
      </a>

      <div className="contact-row m" style={part(0.7, 60)}>
        <CopyEmail email={contact.email} />
        <ul className="contact-links">
          {contact.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={contact.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
