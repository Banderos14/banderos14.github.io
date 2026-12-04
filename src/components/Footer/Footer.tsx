import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/i18n';
import { EMAIL, socials } from '@/data/links';
import Marquee from '@/components/Marquee/Marquee';
import s from './Footer.module.scss';

const SITE = ['about', 'systems', 'work', 'contact'] as const;

export default function Footer() {
  const { t } = useLocale();
  const [legalOpen, setLegalOpen] = useState(false);
  const legalPanel = useRef<HTMLElement>(null);

  useEffect(() => {
    const panel = legalPanel.current;
    if (!legalOpen || !panel) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const frame = window.requestAnimationFrame(() => {
        panel.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    let scrolled = false;
    const scroll = () => {
      if (scrolled) return;
      scrolled = true;
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const animationEnd = (event: AnimationEvent) => {
      if (event.target === panel) scroll();
    };
    panel.addEventListener('animationend', animationEnd);
    const fallback = window.setTimeout(scroll, 320);
    return () => {
      panel.removeEventListener('animationend', animationEnd);
      window.clearTimeout(fallback);
    };
  }, [legalOpen]);
  const year = new Date().getFullYear();

  return (
    <footer className={s.footer}>
      <Marquee />

      <div className={s.body}>
        <div className={s.brand}>
          <p className={s.mark}>
            <img src="/logo.svg" alt="" width={155} height={146} loading="lazy" />
            Anton Shyshenko
          </p>
          <p className={s.blurb}>{t.footer.blurb}</p>
        </div>

        <nav className={s.col} aria-labelledby="footer-site">
          <h2 id="footer-site">{t.footer.site}</h2>
          <ul>
            {SITE.map((id) => (
              <li key={id}>
                <a href={`#${id}`}>{t.nav[id]}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={s.col} aria-labelledby="footer-elsewhere">
          <h2 id="footer-elsewhere">{t.footer.elsewhere}</h2>
          <ul>
            {socials.map((l) => (
              <li key={l.id}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <span className="sr-only"> {t.a11y.new_tab}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${EMAIL}`}>{t.contact.email}</a>
            </li>
          </ul>
        </nav>

        <div className={s.colophon}>
          <p>
            <strong>© {year} Anton Shyshenko</strong>
          </p>
          <button type="button" className={s.legalToggle} aria-expanded={legalOpen}
            aria-controls="mentions-legales" onClick={() => setLegalOpen((open) => !open)}>
            {t.footer.legal.title}
          </button>
          <a href="#top" className={s.top}>
            {t.footer.top} <span aria-hidden="true">↑</span>
          </a>
        </div>
        <section ref={legalPanel} id="mentions-legales" className={s.legal} hidden={!legalOpen}
          aria-labelledby="mentions-legales-title">
          <div className={s.legalClip}>
            <div className={s.legalContent}>
              <h2 id="mentions-legales-title">{t.footer.legal.title}</h2>
              <p>{t.footer.legal.purpose}</p>
              <p><strong>{t.footer.legal.publisher}:</strong> Anton Shyshenko · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p><strong>{t.footer.legal.host}:</strong> GitHub Pages (GitHub, Inc.), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.</p>
              <p>{t.footer.legal.privacy}{' '}<a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">{t.footer.legal.hostInfo}</a></p>
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
}
