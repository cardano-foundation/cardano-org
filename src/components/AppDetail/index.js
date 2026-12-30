import React, { useEffect, useMemo, useRef, useState } from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import clsx from "clsx";

import { Categories, Properties, Showcases } from "@site/src/data/apps";
import {
  getAppStats,
  isTrackable,
  formatTxCount,
  STATS_GENERATED_AT,
} from "@site/src/utils/appStats";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import AppTile from "@site/src/components/AppTile";
import { jsonLdString } from "@site/src/utils/jsonLd";
import { safeUrl } from "@site/src/utils/safeUrl";
import useCopyToClipboard from "@site/src/utils/useCopyToClipboard";

import EditOnGitHubCallout from "@site/src/components/Layout/EditOnGitHubCallout";
import GitHubIcon from "@site/src/components/icons/GitHubIcon";
import styles from "./styles.module.css";
import { scrollBehavior } from "@site/src/utils/jsUtils";
import Grid from "@site/src/components/Layout/Grid";
import LogoTile from "@site/src/components/Layout/LogoTile";
import { resolveIconSrc } from "@site/src/utils/appIcon";
import useImageFallback from "@site/src/utils/useImageFallback";

const APPS_JS_GITHUB_URL =
  "https://github.com/cardano-foundation/cardano-org/blob/staging/src/data/apps.js";

function buildJsonLd(app) {
  return jsonLdString({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.title,
    description: app.description,
    url: app.website,
    applicationCategory: Categories[app.category].label,
    ...(app.source ? { codeRepository: app.source } : {}),
    ...(app.x ? { sameAs: [`https://x.com/${app.x}`] } : {}),
  });
}

const RELATED_LIMIT = 4;
const DRAG_THRESHOLD_PX = 3;
const CAROUSEL_GAP_PX = 12; // mirrors `gap` on .carouselTrack in styles.module.css

function TagPill({ tag, def }) {
  if (!def) return null;
  return (
    <Link
      to={`/apps?tags=${tag}`}
      className={styles.categoryPill}
      style={{ "--pill-color": def.color }}
      title={def.description}
    >
      <span className={styles.tagDot} style={{ backgroundColor: def.color }} />
      {def.label}
    </Link>
  );
}

function getRelatedApps(currentApp) {
  return Showcases
    .filter((s) => s.category === currentApp.category && s.slug !== currentApp.slug)
    .sort((a, b) => {
      const txDiff = (getAppStats(b)?.txCount ?? 0) - (getAppStats(a)?.txCount ?? 0);
      return txDiff !== 0 ? txDiff : a.title.localeCompare(b.title);
    })
    .slice(0, RELATED_LIMIT);
}

function CarouselSlide({ href, eager, onError }) {
  return (
    <img
      src={href}
      alt=""
      aria-hidden
      loading={eager ? "eager" : "lazy"}
      width={1280}
      height={720}
      className={styles.carouselSlide}
      onError={onError}
    />
  );
}

function PreviewCarousel({ urls, onError }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const dragRef = useRef(null);
  const canPrev = active > 0;
  const canNext = active < urls.length - 1;

  const getStep = () => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return 1;
    return el.firstElementChild.offsetWidth + CAROUSEL_GAP_PX;
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / getStep());
      setActive((prev) => (prev === idx ? prev : idx));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, [urls]);

  const scrollTo = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * getStep(), behavior: scrollBehavior() });
  };

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * getStep(), behavior: scrollBehavior() });
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
    el.style.scrollSnapType = "none";
    el.style.cursor = "grabbing";
  };

  const onPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX) drag.moved = true;
    el.scrollLeft = drag.startScroll - dx;
  };

  const onPointerUp = (e) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    dragRef.current = null;
    if (!el) return;
    el.style.cursor = "";
    el.style.scrollSnapType = "";
    if (drag && drag.moved) {
      const step = getStep();
      const idx = Math.round(el.scrollLeft / step);
      el.scrollTo({ left: idx * step, behavior: scrollBehavior() });
    }
  };

  return (
    <figure className={styles.preview}>
      <div className={styles.carouselViewport}>
        <div
          className={styles.carouselTrack}
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {urls.map((url, idx) => (
            <CarouselSlide key={url} href={url} eager={idx === 0} onError={onError} />
          ))}
        </div>
        <button
          type="button"
          className={clsx(styles.carouselArrow, styles.carouselArrowPrev)}
          onClick={() => scrollBy(-1)}
          disabled={!canPrev}
          aria-label={translate({ id: "apps.carousel.prev", message: "Previous" })}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden focusable="false">
            <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button
          type="button"
          className={clsx(styles.carouselArrow, styles.carouselArrowNext)}
          onClick={() => scrollBy(1)}
          disabled={!canNext}
          aria-label={translate({ id: "apps.carousel.next", message: "Next" })}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden focusable="false">
            <path fill="currentColor" d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z" />
          </svg>
        </button>
      </div>
      <div className={styles.carouselDots} role="tablist" aria-label="Screenshots">
        {urls.map((_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`Screenshot ${idx + 1}`}
            className={clsx(styles.carouselDot, idx === active && styles.carouselDotActive)}
            onClick={() => scrollTo(idx)}
          />
        ))}
      </div>
    </figure>
  );
}

function SinglePreview({ href, onError }) {
  return (
    <figure className={styles.preview}>
      <img
        src={href}
        alt=""
        aria-hidden
        loading="lazy"
        width={1280}
        height={720}
        onError={onError}
      />
    </figure>
  );
}

// Screenshots section. A screenshot that fails to load drops out, and the
// section with its heading disappears when none is left.
function PreviewSection({ urls }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const { ref, onError, hasFailed } = useImageFallback();
  const hrefs = urls.map((url) => withBaseUrl(url)).filter((href) => !hasFailed(href));
  if (hrefs.length === 0) return null;
  return (
    <section ref={ref} className={styles.previewWrap}>
      <h2 className={styles.previewHeading}>
        {translate({
          id: "apps.detail.screenshots",
          message: "Screenshots",
        })}
      </h2>
      {hrefs.length > 1 ? (
        <PreviewCarousel urls={hrefs} onError={onError} />
      ) : (
        <SinglePreview href={hrefs[0]} onError={onError} />
      )}
    </section>
  );
}

function ShareButton({ url, title }) {
  const [copied, copy] = useCopyToClipboard();
  const onClick = async () => {
    const fullUrl = typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : url;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: fullUrl });
      } catch {
        // User cancelled or share failed. Leave it, do not fall back to the clipboard.
        // (clipboard.writeText would throw without a fresh user gesture)
      }
      return;
    }
    await copy(fullUrl);
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={styles.iconButton}
      aria-label={translate({ id: "apps.detail.share", message: "Share" })}
    >
      {copied ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 12l5 5 9-9"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 16V4M12 4l-4 4M12 4l4 4M5 14v5a2 2 0 002 2h10a2 2 0 002-2v-5"
          />
        </svg>
      )}
    </button>
  );
}

export default function AppDetail({ app }) {
  const categoryDef = Categories[app.category];
  const stats = isTrackable(app) ? getAppStats(app) : null;
  const showActivity = stats && stats.txCount > 0;
  const relatedApps = getRelatedApps(app);
  const previewUrls = useMemo(() => {
    if (app.previewUrls && app.previewUrls.length > 0) return app.previewUrls;
    return app.previewUrl ? [app.previewUrl] : [];
  }, [app.previewUrls, app.previewUrl]);

  const pageTitle = `${app.title} on Cardano`;
  const pageDescription = app.description;

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <OpenGraphInfo
        pageName="apps"
        image={app.ogImage}
        title={pageTitle}
        description={pageDescription}
      />
      <Head>
        <script type="application/ld+json">{buildJsonLd(app)}</script>
      </Head>
      <main className={clsx("container", styles.detail)}>
        <nav className={styles.breadcrumb} aria-label="breadcrumb">
          <Link to="/apps">
            {translate({ id: "apps.detail.crumbApps", message: "Apps" })}
          </Link>
          {categoryDef && (
            <>
              <span className={styles.crumbSep} aria-hidden>/</span>
              <Link to={`/apps?tags=${app.category}`}>{categoryDef.label}</Link>
            </>
          )}
          <span className={styles.crumbSep} aria-hidden>/</span>
          <span className={styles.crumbCurrent}>{app.title}</span>
        </nav>

        {app.maintainerPick && (
          <div className={styles.pickBadgeRow}>
            <span className={styles.pickBadge}>
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden focusable="false">
                <path
                  fill="currentColor"
                  d="M12 2.5l2.9 6.5 7.1.8-5.3 4.9 1.5 7-6.2-3.6L5.8 21.7l1.5-7L2 9.8l7.1-.8z"
                />
              </svg>
              {translate({
                id: "apps.detail.maintainerPick",
                message: "Maintainer pick",
              })}
            </span>
          </div>
        )}

        <header className={styles.header}>
          <LogoTile src={resolveIconSrc(app)} name={app.title} lazy={false} className={styles.icon} />
          <div className={styles.headerText}>
            <h1 className={styles.title}>{app.title}</h1>
            {app.tagline && <p className={styles.tagline}>{app.tagline}</p>}
          </div>
        </header>

        <div className={styles.tagRow}>
          <TagPill tag={app.category} def={categoryDef} />
          {app.properties.map((p) => (
            <TagPill key={p} tag={p} def={Properties[p]} />
          ))}
        </div>

        <p className={styles.description}>{app.description}</p>

        {app.spotlight && (
          <Link
            href={safeUrl(app.spotlight.url)}
            className={styles.spotlight}
            aria-label={translate({
              id: "apps.detail.spotlight.aria",
              message: "Open Developer Spotlight on developers.cardano.org",
            })}
          >
            <span className={styles.spotlightLabel}>
              {translate({
                id: "apps.detail.spotlight.label",
                message: "Developer Spotlight",
              })}
            </span>
            <span className={styles.spotlightTitle}>
              {app.spotlight.title}
            </span>
            <span className={styles.spotlightMeta}>
              {new Date(app.spotlight.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}{" "}
              · developers.cardano.org
            </span>
          </Link>
        )}

        <div className={styles.actions}>
          <Link href={safeUrl(app.website)} className={clsx("button button--primary", styles.visitButton)}>
            {translate(
              { id: "apps.detail.visit", message: "Visit {title}" },
              { title: app.title }
            )}
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden focusable="false">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 17L17 7M9 7h8v8"
              />
            </svg>
          </Link>
          {app.x && (
            <Link
              href={`https://x.com/${app.x}`}
              className={styles.iconButton}
              aria-label={translate(
                {
                  id: "apps.detail.viewOnX.aria",
                  message: "View {title} on X (Twitter)",
                },
                { title: app.title }
              )}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
                <path
                  fill="currentColor"
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                />
              </svg>
            </Link>
          )}
          {app.source && (
            <Link
              href={safeUrl(app.source)}
              className={styles.iconButton}
              aria-label={translate({
                id: "apps.detail.viewSource",
                message: "View source",
              })}
            >
              <GitHubIcon />
            </Link>
          )}
          <ShareButton url={app.website} title={app.title} />
        </div>

        <PreviewSection urls={previewUrls} />

        {showActivity && (
          <section className={styles.activity}>
            <h2 className={styles.sectionHeading}>
              {translate({ id: "apps.detail.activity", message: "Activity" })}
              <span className={styles.activityDot} aria-hidden />
            </h2>
            <p className={styles.activityCopy}>
              {translate(
                {
                  id: "apps.detail.activityBody",
                  message:
                    "{count} on-chain transactions in the last 30 days (snapshot {date}).",
                },
                {
                  count: formatTxCount(stats.txCount),
                  date: STATS_GENERATED_AT ?? "n/a",
                }
              )}
            </p>
          </section>
        )}

        {relatedApps.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.sectionHeading}>
              {translate({
                id: "apps.detail.related",
                message: "More in this category",
              })}
            </h2>
            <Grid as="ul" className={styles.relatedGrid}>
              {relatedApps.map((related) => (
                <li key={related.slug}>
                  <AppTile app={related} />
                </li>
              ))}
            </Grid>
            <Link
              className={styles.relatedMore}
              to={`/apps?tags=${app.category}`}
            >
              {translate(
                {
                  id: "apps.detail.relatedMore",
                  message: "View all {category} apps",
                },
                { category: categoryDef?.label ?? app.category }
              )}
            </Link>
          </section>
        )}

        <EditOnGitHubCallout
          title={translate({
            id: "apps.detail.improveHeading",
            message: "Spotted something off?",
          })}
          description={translate({
            id: "apps.detail.improveCopy",
            message:
              "This catalog is open source. Submit a pull request to update or correct this entry.",
          })}
          href={APPS_JS_GITHUB_URL}
          buttonLabel={translate(
            {
              id: "apps.detail.improveButton",
              message: "Edit {title} on GitHub",
            },
            { title: app.title }
          )}
        />
      </main>
    </Layout>
  );
}
