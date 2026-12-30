import React from 'react';
import styles from '../styles.module.css';

/** Copyright line from themeConfig.footer.copyright, rendered as plain text. */
export default function FooterCopyright({copyright}) {
  return <p className={styles.copyright}>{copyright}</p>;
}
