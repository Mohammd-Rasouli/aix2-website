import { consultancyCredentials as c } from '@/content/pages/consultancy';
import { SectionHead } from '@/components/ds/SectionHead';
import styles from './Credentials.module.css';

/**
 * Who you work with, as a Deep Blue band under the Consultancy hero: four credentials set large,
 * each with its fact IDs (docs/facts.md). The band re-points the colour tokens, so the shared
 * section head reads white and gold on blue in both themes.
 */
export function Credentials() {
  return (
    <section id={c.id} className={styles.band} aria-labelledby={`${c.id}-title`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <SectionHead id={`${c.id}-title`} mark="01" name={c.name} what={c.what} title={c.title} body={c.line} />
        </div>
        <ul className={styles.items}>
          {c.items.map((it) => (
            <li key={it.figure} className={styles.item} data-facts={it.facts.join(' ')}>
              <span className={styles.figure}>{it.figure}</span>
              <span className={styles.text}>{it.text}</span>
            </li>
          ))}
        </ul>
        <p className={styles.footer} data-facts={c.footerFacts.join(' ')}>
          {c.footer}
        </p>
      </div>
    </section>
  );
}
