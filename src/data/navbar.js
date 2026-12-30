/**
 * Navbar menus for cardano.org.
 *
 * Each menu is defined ONCE: an optional promo tile (`featured`) plus link
 * columns. The desktop mega menu and the mobile menu both render from this
 * definition (src/theme/NavbarItem/DropdownNavbarItem), and the flat `items`
 * array Docusaurus requires for a dropdown is derived from it, so the
 * menus cannot drift apart.
 *
 * Shapes:
 *   featured: {title, description, image, to|href, cta, placement, icon, ratio?}
 *     placement 'start' puts the promo tile before the columns, 'end' after.
 *     ratio '4:5' (tall) or '1:1' (square); defaults to '4:5' at the start
 *     and '1:1' at the end. icon is used for the promo's row in the mobile
 *     menu.
 *   columns:  [{title, items: [{label, description?, to|href, icon}]}]
 *
 * icon is a feature icon name (Figma "Icon / Feature"): block, build, code,
 * doc, eth, exchange, eye, gear, link, list, money, overview, profile, sun,
 * talent, or wallet. Files: static/img/web2026/icons/feature/<name>-light.svg
 * and <name>-dark.svg.
 *
 * The component translates these strings with ids keyed by the English
 * text (navbar.mega.*), so label and description changes create new keys.
 *
 * How to edit the menus: docs/get-involved/components/navbar.md
 */

/** Flatten a mega menu definition into the mobile drawer's link list,
 *  keeping the featured tile in its desktop position. */
function toMobileItems({featured, columns}) {
  const link = ({to, href, label}) => (href ? {href, label} : {to, label});
  const items = columns.flatMap((column) => column.items.map(link));
  if (!featured) {
    return items;
  }
  const tile = link({to: featured.to, href: featured.href, label: featured.title});
  return featured.placement === 'end' ? [...items, tile] : [tile, ...items];
}

function megaMenu({label, featured, columns}) {
  return {
    type: 'dropdown',
    label,
    position: 'left',
    items: toMobileItems({featured, columns}),
    mega: true,
    customProps: {featured, columns},
  };
}

function getNavbarItems() {
  return [
    megaMenu({
      label: 'Learn',
      featured: {
        title: 'What is Cardano?',
        description: 'The platform, how it works and why it is different.',
        image: '/img/nav/learn.webp',
        to: '/what-is-cardano',
        cta: 'Start here',
        placement: 'start',
        icon: 'overview',
      },
      columns: [
        {
          title: 'Get to know',
          items: [
            {to: '/learn', label: 'Learn step by step', description: 'A guided path from beginner to advanced', icon: 'list'},
            {to: '/what-is-a-wallet', label: 'What is a Wallet?', description: 'Understand wallet types and security', icon: 'wallet'},
            {to: '/common-scams', label: 'Protect your ada', description: 'Don\'t fall for scams', icon: 'eye'},
          ],
        },
        {
          title: 'Go deeper',
          items: [
            {to: '/how-cardano-works', label: 'How Cardano works', description: 'Consensus, ledger, tokens and upgrades in plain terms', icon: 'gear'},
            {to: '/fees-and-transactions', label: 'Cardano Fees & Transactions', description: 'How fees are calculated and why they are predictable', icon: 'money'},
            {to: '/smart-contracts', label: 'Smart contracts and DApps', description: 'How contracts run on Cardano and how to use apps safely', icon: 'code'},
            {to: '/research', label: 'Cardano Research', description: 'Peer-reviewed research and papers', icon: 'doc'},
            {href: '/insights', label: 'Cardano Insights', description: 'On-chain or regularly refreshed data', icon: 'overview'},
          ],
        },
      ],
    }),
    megaMenu({
      label: 'Use',
      featured: {
        title: 'Cardano Apps',
        description: 'Explore curated applications built on Cardano.',
        image: '/img/nav/use.webp',
        to: '/apps',
        cta: 'Explore apps',
        placement: 'start',
        icon: 'build',
      },
      columns: [
        {
          title: 'Get set up',
          items: [
            {to: '/wallets', label: 'Find a Wallet', description: 'Find the right wallet for you', icon: 'wallet'},
            {to: '/where-to-get-ada', label: 'Where to get ada?', description: 'Obtain ada to use Cardano', icon: 'exchange'},
          ],
        },
        {
          title: 'Do more',
          items: [
            {to: '/stake-pool-delegation', label: 'Stake your ada', description: 'Delegate to a stake pool and earn rewards', icon: 'block'},
            {to: '/governance/delegate', label: 'Delegate your vote', description: 'Lend your voting power to a DRep', icon: 'profile'},
            {to: '/defi', label: 'DeFi', description: 'Swap, lend and earn with open applications', icon: 'money'},
          ],
        },
      ],
    }),
    megaMenu({
      label: 'Build',
      featured: {
        title: 'Start Here',
        description: 'The 7-module path from zero to shipping, fundamentals through production.',
        image: '/img/nav/build.webp',
        href: 'https://developers.cardano.org/docs/developers/',
        cta: 'Start the curriculum',
        placement: 'start',
        icon: 'code',
      },
      columns: [
        {
          title: 'Get started',
          items: [
            {to: '/why-build-on-cardano', label: 'Why build on Cardano?', description: 'What changes for developers and where to start', icon: 'eye'},
            {to: '/developers', label: 'Start building on Cardano', description: 'Developer resources and tooling', icon: 'build'},
            {to: '/exchanges', label: 'Integrate Cardano', description: 'Exchange and integration guides', icon: 'exchange'},
          ],
        },
        {
          title: 'Tools & Ecosystem',
          items: [
            {href: 'https://developers.cardano.org', label: 'Developer Portal', description: 'Cardano developer portal and docs', icon: 'code'},
            {href: 'https://developers.cardano.org/tools', label: 'Builder Tools', description: 'Tools to build on Cardano', icon: 'gear'},
            {to: '/entities/', label: 'Companies building on Cardano', description: 'Companies, associations, and collaborations', icon: 'talent'},
          ],
        },
      ],
    }),
    megaMenu({
      label: 'Participate',
      featured: {
        title: 'Delegate your voting power',
        description: 'Your ada is your voice. Choose a DRep to represent you in Cardano governance.',
        image: '/img/nav/participate.webp',
        to: '/governance/delegate',
        cta: 'Choose a DRep',
        placement: 'end',
        icon: 'profile',
      },
      columns: [
        {
          title: 'Connect',
          items: [
            {to: '/news', label: 'News', description: 'Latest Cardano news and updates', icon: 'doc'},
            {to: '/community', label: 'Community', description: 'Forum, chats and local groups', icon: 'talent'},
            {to: '/ambassadors', label: 'Ambassador Program', description: 'Meet Cardano Ambassadors', icon: 'profile'},
            {to: '/signal-operator-notification', label: 'Operator Notifications', description: 'Technical updates for stake pool operators', icon: 'list'},
          ],
        },
        {
          title: 'Engage',
          items: [
            {to: '/events', label: 'Cardano Events', description: 'Join Cardano community events', icon: 'sun'},
            {to: '/docs/get-involved', label: 'Get involved in cardano.org', description: 'If you\'d like to participate, this will get you started', icon: 'build'},
            {to: '/stake-pool-operation', label: 'Run a Stake Pool', description: 'Operate a pool and help secure the network', icon: 'block'},
            {to: '/node-diversity', label: 'Node Diversity', description: 'Independent node implementations for Cardano', icon: 'gear'},
          ],
        },
        {
          title: 'Governance',
          items: [
            {to: '/governance', label: 'Governance Overview', description: 'How Cardano governance works', icon: 'overview'},
            {to: '/governance#tools', label: 'Governance Tools', description: 'Tools for governance participation', icon: 'gear'},
            {to: '/governance/treasury', label: 'The Cardano Treasury', description: 'How the community fund is filled and spent', icon: 'money'},
            {to: '/constitution', label: 'Cardano Constitution', description: 'The ratified Cardano Constitution', icon: 'doc'},
          ],
        },
      ],
    }),
    megaMenu({
      label: 'Solutions',
      featured: {
        title: 'AI Agents',
        description: 'Why AI needs Cardano.',
        image: '/img/nav/solutions.webp',
        to: '/ai',
        cta: 'Explore AI on Cardano',
        placement: 'start',
        icon: 'gear',
      },
      columns: [
        {
          title: 'For Enterprise',
          items: [
            {to: '/solutions', label: 'Enterprise Solutions', description: 'Case studies and proven deployments', icon: 'build'},
            {href: 'https://cardanofoundation.org/contact', label: 'Contact the Foundation', description: 'Partner with the Cardano Foundation', icon: 'link'},
          ],
        },
        {
          title: 'Use Cases',
          items: [
            {to: '/use-cases', label: 'All Use Cases', description: 'Explore blockchain applications', icon: 'overview'},
            {to: '/use-cases#identity', label: 'Identity', description: 'Credentials and verification', icon: 'profile'},
            {to: '/use-cases#finance', label: 'Finance', description: 'DeFi and stablecoins', icon: 'money'},
            {to: '/use-cases#supply-chain', label: 'Supply Chain', description: 'Traceability and provenance', icon: 'block'},
          ],
        },
        {
          title: 'Finance',
          items: [
            {to: '/stablecoins', label: 'Stablecoins', description: 'Dollar-pegged assets native to Cardano', icon: 'money'},
            {to: '/programmable-tokens', label: 'Programmable Tokens', description: 'Compliant tokens for regulated assets', icon: 'code'},
          ],
        },
      ],
    }),
  ];
}

/**
 * Icon links shown on the right of the desktop navbar and at the bottom of
 * the mobile menu. icon picks the glyph in static/img/web2026/nav/<icon>.svg.
 */
const navbarIconLinks = [
  {
    icon: 'github',
    label: 'cardano.org on GitHub',
    href: 'https://github.com/cardano-foundation/cardano-org',
  },
  {
    icon: 'discord',
    label: 'Cardano on Discord',
    to: '/community/#discord',
  },
];

module.exports = getNavbarItems;
module.exports.navbarIconLinks = navbarIconLinks;
