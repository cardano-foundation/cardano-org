import React from 'react';
import LinkItem from '../LinkItem';
import styles from '../styles.module.css';

/**
 * Legal links in the bottom bar ("Privacy • Terms • About"): the footer
 * column with className "footer-legal". The column title names the list for
 * screen readers.
 */
export default function FooterLegal({column}) {
  return (
    <ul className={styles.legal} aria-label={column.title}>
      {column.items.map((item) => (
        <li key={item.href ?? item.to}>
          <LinkItem item={item} className={styles.link} />
        </li>
      ))}
    </ul>
  );
}
