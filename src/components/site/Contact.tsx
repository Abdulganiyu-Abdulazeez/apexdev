import CopyEmail from './CopyEmail';
import LiveType from './LiveType';
import { contact } from '@/data/work';

export default function Contact() {
  const [user, domain] = contact.email.split('@');
  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter contact">
      <h2 id="contact-title" className="section-title">
        Contact
      </h2>
      <p className="section-lede">If you are hiring, or have a product that needs a frontend people remember, write to me.</p>

      <a href={`mailto:${contact.email}`} className="contact-email" data-cursor="Write">
        {user}
        <wbr />@{domain}
      </a>

      <div className="contact-row">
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
