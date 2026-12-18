import React, {useState} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import LinkItem from '../LinkItem';
import styles from '../styles.module.css';

function Column({column, index, open, onToggle}) {
  const listId = `footer-links-${index}`;
  return (
    <div className={clsx(styles.column, open && styles.columnOpen)}>
      {/* Desktop: a plain title. Below 996px: an accordion toggle. Only one of
          the two is displayed, so screen readers announce the title once. */}
      <div className={styles.columnTitle}>{column.title}</div>
      <button
        type="button"
        className={styles.columnToggle}
        aria-expanded={open}
        aria-controls={listId}
        onClick={onToggle}>
        <span>{column.title}</span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      <ul id={listId} className={styles.columnList}>
        {column.items.map((item, i) => (
          <li key={item.href ?? item.to ?? i}>
            <LinkItem item={item} className={styles.link} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Link columns from themeConfig.footer.links. Side by side on desktop; below
 * 996px they collapse to accordions with the first column open.
 */
export default function FooterLinks({links}) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (index) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  return (
    <nav
      className={styles.columns}
      aria-label={translate({id: 'theme.footer.linksLabel', message: 'Footer'})}>
      {links.map((column, index) => (
        <Column
          key={column.title ?? index}
          column={column}
          index={index}
          open={open.has(index)}
          onToggle={() => toggle(index)}
        />
      ))}
    </nav>
  );
}
