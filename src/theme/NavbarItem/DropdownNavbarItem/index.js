import React, {useEffect, useLayoutEffect, useId, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import OriginalDropdownNavbarItem from '@theme-original/NavbarItem/DropdownNavbarItem';
import {useLocation} from '@docusaurus/router';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/*
 * Navbar menus (Figma "Navigation - Cardano.org": Navbar, Submenu / *,
 * Submenu / Item, Card / Promo, Mobile / Navbar). The menu definitions live
 * in src/data/navbar.js; how to edit them is documented in
 * docs/get-involved/components/navbar.md.
 *
 * Items marked `mega` render as a mega menu panel on desktop and as an
 * accordion section in the mobile menu. Every other dropdown (the locale
 * picker) keeps the stock Docusaurus behavior.
 */

const HOVER_OPEN_DELAY = 80;
const HOVER_CLOSE_DELAY = 120;
// Keep in sync with the panel's max-width in styles.module.css, which
// reserves the same margin via calc(100vw - 32px), 32 = 2 * VIEWPORT_MARGIN.
const VIEWPORT_MARGIN = 16;

// Ids are written out as template literals so scripts/check-dynamic-translations.js
// can find them; keep them in that form.

/**
 * Two-tone feature icon (Figma "Icon / Feature"). Both theme variants are
 * rendered and CSS shows the one matching the active color mode, so the
 * server render and hydration agree.
 */
function FeatureIcon({name}) {
  const light = useBaseUrl(`/img/web2026/icons/feature/${name}-light.svg`);
  const dark = useBaseUrl(`/img/web2026/icons/feature/${name}-dark.svg`);
  return (
    <>
      <img className={styles.iconLight} src={light} alt="" width="30" height="30" decoding="async" />
      <img className={styles.iconDark} src={dark} alt="" width="30" height="30" decoding="async" />
    </>
  );
}

/** Link row (Figma "Submenu / Item"): icon tile, title, and description. */
function SubmenuItem({to, href, icon, title, description}) {
  return (
    <Link className={styles.item} to={to} href={href}>
      {icon && (
        <span className={styles.itemIcon} aria-hidden="true">
          <FeatureIcon name={icon} />
        </span>
      )}
      <span className={styles.itemText}>
        <span className={styles.itemTitle}>{title}</span>
        {description && <span className={styles.itemDescription}>{description}</span>}
      </span>
    </Link>
  );
}

function ColumnItem({item}) {
  return (
    <SubmenuItem
      to={item.to}
      href={item.href}
      icon={item.icon}
      title={translate({id: `navbar.mega.label.${item.label}`, message: item.label})}
      description={item.description && translate({id: `navbar.mega.description.${item.label}`, message: item.description})}
    />
  );
}

/** Art-led promo tile (Figma "Card / Promo"), dark in both themes. */
function PromoCard({featured}) {
  const image = useBaseUrl(featured.image);
  const noise = useBaseUrl('/img/web2026/footer/noise.png');
  const ratio = featured.ratio ?? (featured.placement === 'end' ? '1:1' : '4:5');
  const cta = translate({id: `navbar.mega.featured.cta.${featured.title}`, message: featured.cta});
  return (
    <Link
      className={clsx(styles.promo, ratio === '1:1' ? styles.promoSquare : styles.promoTall)}
      to={featured.to}
      href={featured.href}>
      <img src={image} alt="" className={styles.promoArt} decoding="async" />
      <span className={styles.promoScrim} aria-hidden="true" />
      <span className={styles.promoNoise} style={{backgroundImage: `url(${noise})`}} aria-hidden="true" />
      <span className={styles.promoBody}>
        <span className={styles.promoText}>
          <span className={styles.promoTitle}>
            {translate({id: `navbar.mega.featured.title.${featured.title}`, message: featured.title})}
          </span>
          <span className={styles.promoDescription}>
            {translate({id: `navbar.mega.featured.description.${featured.title}`, message: featured.description})}
          </span>
        </span>
        <span className={clsx('button button--primary button--arrow', styles.promoCta, cta.length > 20 && styles.promoCtaLong)}>
          <span className={styles.promoLabel}>{cta}</span>
          <span className={styles.promoEnd} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

function MegaColumn({column}) {
  return (
    <div className={styles.column}>
      <div className={styles.columnTitle}>{translate({id: `navbar.mega.column.${column.title}`, message: column.title})}</div>
      <ul className={styles.columnList}>
        {column.items.map((item) => (
          <li key={item.label}>
            <ColumnItem item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MegaDropdownNavbarItem({label, className, customProps}) {
  const {featured, columns} = customProps;
  const [open, setOpen] = useState(false);
  // The panel contents mount on the first open and stay mounted. While no
  // panel content exists, its links cannot sit (invisibly) inside the
  // viewport, so Docusaurus does not prefetch all their route chunks and
  // tile images on every page load.
  const [everOpened, setEverOpened] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const hoverTimer = useRef(null);
  // Set while the panel is open because the pointer rests on it. A click
  // that follows a hover-open confirms the menu instead of toggling it shut
  // under the cursor.
  const openedByHover = useRef(false);
  const location = useLocation();
  const panelId = useId();

  // Close when navigating (state adjusted during render, as React
  // recommends for state derived from a changed value), and clean pending
  // timers on unmount.
  const [openedOn, setOpenedOn] = useState(location.pathname);
  if (openedOn !== location.pathname) {
    setOpenedOn(location.pathname);
    setOpen(false);
  }
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // While open: close on click outside, and on Escape regardless of where
  // focus sits (hover-opening never focuses the trigger, so a handler on
  // the item itself would not hear the key).
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // The panel centers on its trigger; near the viewport edges that center
  // position would push it off-screen, so compute a corrective shift the
  // transform picks up. The geometry comes from the untransformed trigger
  // plus the panel's layout width, never from the panel's own rect: the
  // panel animates its transform, so a rect read while that transition is
  // still running would fold the previous shift into the new one and make
  // the panel drift a little further on every reopen.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const root = rootRef.current;
    if (!open || !panel || !root) {
      return;
    }
    const trigger = root.getBoundingClientRect();
    const width = panel.offsetWidth;
    const centeredLeft = trigger.left + trigger.width / 2 - width / 2;
    const centeredRight = centeredLeft + width;
    let shift = 0;
    if (centeredLeft < VIEWPORT_MARGIN) {
      shift = VIEWPORT_MARGIN - centeredLeft;
    } else if (centeredRight > window.innerWidth - VIEWPORT_MARGIN) {
      shift = window.innerWidth - VIEWPORT_MARGIN - centeredRight;
    }
    panel.style.setProperty('--mega-menu-shift', `${shift}px`);
  }, [open]);

  // Hover-intent opening is a mouse behavior; on touch the synthetic
  // mouseenter that precedes each tap would re-arm the open timer and
  // fight the click toggle. Only ever called from event handlers, so the
  // timer ref is never touched during render.
  const armHoverIntent = (event, next, delay) => {
    if (event.pointerType !== 'mouse') {
      return;
    }
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      openedByHover.current = next;
      setOpen(next);
      if (next) {
        setEverOpened(true);
      }
    }, delay);
  };

  // The menu definition is a build-time constant, so build the subtree once.
  const inner = useMemo(() => {
    const tile = featured ? <PromoCard featured={featured} /> : null;
    const atEnd = featured?.placement === 'end';
    return (
      <div className={styles.panelInner}>
        {!atEnd && tile}
        {columns.map((column) => (
          <MegaColumn key={column.title} column={column} />
        ))}
        {atEnd && tile}
      </div>
    );
  }, [featured, columns]);

  return (
    <li
      ref={rootRef}
      className={clsx('navbar-mega', styles.mega, className)}
      data-open={open || undefined}
      data-columns={columns.length}
      onPointerEnter={(event) => armHoverIntent(event, true, HOVER_OPEN_DELAY)}
      onPointerLeave={(event) => armHoverIntent(event, false, HOVER_CLOSE_DELAY)}
      onBlur={(event) => {
        // Tabbing past the last link (or anywhere outside) closes the panel.
        if (open && !rootRef.current?.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}>
      <button
        ref={triggerRef}
        className={styles.trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          clearTimeout(hoverTimer.current);
          if (open && openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          openedByHover.current = false;
          const next = !open;
          setOpen(next);
          if (next) {
            setEverOpened(true);
          }
        }}>
        {label}
        <span className={styles.chevron} aria-hidden="true" />
      </button>

      {/* Delegated convenience handler: closes the panel when any link in it
          is clicked. Keyboard users are covered because activating a link
          with Enter fires a click event, the div itself is not interactive. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div
        id={panelId}
        ref={panelRef}
        className={styles.panel}
        onClick={(event) => {
          // Links to the current page produce no route change, which the
          // close-on-navigate effect cannot see.
          if (event.target.closest('a')) {
            setOpen(false);
          }
        }}>
        {(open || everOpened) && inner}
      </div>
    </li>
  );
}

function pathOf(item) {
  return (item.to ?? item.href ?? '').split('#')[0].replace(/\/$/, '');
}

/**
 * Mobile menu section (Figma "Mobile / Navbar", State=Open): a full-width
 * row that expands into Submenu / Item rows. The promo tile becomes the
 * first (or, for placement 'end', the last) row.
 */
function MobileMegaNavbarItem({label, customProps, onClick}) {
  const {featured, columns} = customProps;
  const {pathname} = useLocation();
  const listId = useId();
  const current = pathname.replace(/\/$/, '');
  const links = columns.flatMap((column) => column.items);
  const containsActive = [...links, ...(featured ? [featured] : [])].some(
    (item) => pathOf(item) && pathOf(item) === current,
  );
  const [open, setOpen] = useState(containsActive);
  // Open the section when navigation moves into it (adjusted during render).
  const [wasActive, setWasActive] = useState(containsActive);
  if (wasActive !== containsActive) {
    setWasActive(containsActive);
    if (containsActive) {
      setOpen(true);
    }
  }

  const promoRow = featured && (
    <li key="promo">
      <SubmenuItem
        to={featured.to}
        href={featured.href}
        icon={featured.icon}
        title={translate({id: `navbar.mega.featured.title.${featured.title}`, message: featured.title})}
        description={translate({id: `navbar.mega.featured.description.${featured.title}`, message: featured.description})}
      />
    </li>
  );
  const atEnd = featured?.placement === 'end';

  return (
    <li className={styles.mobileSection}>
      <button
        type="button"
        className={styles.mobileRow}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}>
        {label}
        <span className={styles.mobileChevron} aria-hidden="true" />
      </button>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <ul
        id={listId}
        className={styles.mobileList}
        hidden={!open}
        onClick={(event) => {
          if (event.target.closest('a')) {
            onClick?.();
          }
        }}>
        {!atEnd && promoRow}
        {links.map((item) => (
          <li key={item.label}>
            <ColumnItem item={item} />
          </li>
        ))}
        {atEnd && promoRow}
      </ul>
    </li>
  );
}

export default function DropdownNavbarItem({mobile = false, ...props}) {
  const mega =
    props.mega &&
    props.customProps &&
    Array.isArray(props.customProps.columns);

  // Not marked as mega (the locale picker): the stock Docusaurus dropdown.
  // Strip mega-specific props so they don't leak onto DOM elements.
  if (!mega) {
    const {customProps, mega: _mega, ...passthroughProps} = props;
    return <OriginalDropdownNavbarItem mobile={mobile} {...passthroughProps} />;
  }

  if (mobile) {
    return (
      <MobileMegaNavbarItem
        label={props.label}
        customProps={props.customProps}
        onClick={props.onClick}
      />
    );
  }

  // The desktop panel is hidden below 997px by CSS, the mobile menu then
  // takes over. Rendering it unconditionally keeps the server render and
  // hydration identical at every width.
  return (
    <MegaDropdownNavbarItem
      label={props.label}
      className={props.className}
      customProps={props.customProps}
    />
  );
}
