import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

/**
 * One footer link from themeConfig.footer. `icon` (social items) is consumed
 * by the social row and never reaches the DOM.
 */
export default function FooterLinkItem({item, className, children}) {
  const {
    to,
    href,
    label,
    prependBaseUrlToHref,
    className: itemClassName,
    icon,
    ...props
  } = item;
  const toUrl = useBaseUrl(to);
  const normalizedHref = useBaseUrl(href, {forcePrependBaseUrl: true});
  return (
    <Link
      className={clsx(className, itemClassName)}
      {...(href
        ? {href: prependBaseUrlToHref ? normalizedHref : href}
        : {to: toUrl})}
      {...props}>
      {children ?? label}
    </Link>
  );
}
