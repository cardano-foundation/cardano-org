import React from 'react';
import {useThemeConfig} from '@docusaurus/theme-common';
import FooterLinks from './Links';
import FooterLogo from './Logo';
import FooterCopyright from './Copyright';
import FooterLayout from './Layout';
import FooterSocial from './Social';
import FooterLegal from './Legal';

// Column classNames in themeConfig.footer.links that are not link columns.
const SOCIAL_COLUMN = 'footer-social';
const LEGAL_COLUMN = 'footer-legal';

/**
 * Site footer (Figma "Footer" and "Mobile / Footer"). All links come from
 * themeConfig.footer in docusaurus.config.js: link columns, the social row
 * (column with className "footer-social"), and the legal links in the bottom
 * bar (column with className "footer-legal").
 */
function Footer() {
  const {footer} = useThemeConfig();
  if (!footer) {
    return null;
  }
  const {copyright, links = [], logo} = footer;
  const social = links.find((column) => column.className === SOCIAL_COLUMN);
  const legal = links.find((column) => column.className === LEGAL_COLUMN);
  const columns = links.filter(
    (column) =>
      column.className !== SOCIAL_COLUMN && column.className !== LEGAL_COLUMN,
  );
  return (
    <FooterLayout
      logo={logo && <FooterLogo logo={logo} />}
      social={social && <FooterSocial column={social} />}
      links={columns.length > 0 && <FooterLinks links={columns} />}
      legal={legal && <FooterLegal column={legal} />}
      copyright={copyright && <FooterCopyright copyright={copyright} />}
    />
  );
}

export default React.memo(Footer);
