import Link from 'next/link';
import Brand from '@/components/Brand/Brand';
import ContactItem from '@/components/ContactItem/ContactItem';
import { CLINIC, NAV_LINKS, getWhatsAppHref } from '@/config/site';
import styles from './Footer.module.css';

const LocationIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
      clipRule="evenodd"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <Brand className={styles.brand} />

            <p className={styles.description}>
              Cuidado veterinário de excelência com atendimento humanizado,
              tecnologia avançada e suporte 24 horas para o seu pet.
            </p>

            <nav aria-label="Links do rodapé">
              <ul className={styles.navLinks}>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.navLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.contactList}>
              <ContactItem icon={<LocationIcon />} label="Endereço">
                <a href={CLINIC.mapLink} target="_blank" rel="noopener noreferrer">
                  {CLINIC.address.street}
                  <br />
                  {CLINIC.address.neighborhood} — {CLINIC.address.city}
                  <br />
                  CEP {CLINIC.address.zip}
                </a>
              </ContactItem>

              <ContactItem icon={<PhoneIcon />} label="Telefone">
                <a href={CLINIC.phoneHref}>{CLINIC.phone}</a>
                <span className={styles.contactDivider}>·</span>
                <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </ContactItem>

              <ContactItem icon={<ClockIcon />} label="Horário">
                {CLINIC.hours}
              </ContactItem>
            </div>
          </div>

          <div className={styles.mapCol}>
            <div className={styles.mapWrap}>
              <iframe
                title="Localização da clínica no mapa"
                src={CLINIC.mapEmbedUrl}
                className={styles.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={CLINIC.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              Abrir no Google Maps
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {year} {CLINIC.name}. Todos os direitos reservados.
          </p>
          <p className={styles.credit}>Clínica Veterinária Premium</p>
        </div>
      </div>
    </footer>
  );
}
