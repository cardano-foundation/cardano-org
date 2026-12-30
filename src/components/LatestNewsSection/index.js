import React from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";
import recentNews from "@site/src/data/recentNews.json";
import NewsCard from "@site/src/components/Layout/NewsCard";
import styles from "./styles.module.css";

// Display labels for the canonical tags defined in blog/tags.yml. Posts store
// their tags in priority order, so tags[0] is the primary category. Built per
// render so the labels follow the active locale.
function getCategoryLabels() {
  return {
    development: translate({ id: "latestNews.category.development", message: "Development" }),
    research: translate({ id: "latestNews.category.research", message: "Research" }),
    governance: translate({ id: "latestNews.category.governance", message: "Governance" }),
    community: translate({ id: "latestNews.category.community", message: "Community" }),
    ecosystem: translate({ id: "latestNews.category.ecosystem", message: "Ecosystem" }),
    education: translate({ id: "latestNews.category.education", message: "Education" }),
    events: translate({ id: "latestNews.category.events", message: "Events" }),
  };
}

// On-brand category tiles (the site's Open Graph images) used as the thumbnail
// when a post has no banner of its own.
const CATEGORY_IMAGES = {
  development: "/img/og/developers.jpg",
  research: "/img/og/research.jpg",
  governance: "/img/og/governance.jpg",
  community: "/img/og/ambassadors.jpg",
  ecosystem: "/img/og/cardano-news.jpg",
  education: "/img/og/get-started.jpg",
  events: "/img/og/events.jpg",
};

const DEFAULT_IMAGE = "/img/og/default.jpg";

// Phones show the first four cards.
const MOBILE_COUNT = 4;

/**
 * The latest posts from src/data/recentNews.json as Card / News Article
 * cards in a three-column grid, with a "View all news" button below.
 *
 * @param {object} props
 * @param {number} [props.count=3] Number of posts. Phones show at most four.
 * @param {boolean} [props.showViewAll=true] Shows the "View all news" button. Turn it off when the page links to the news elsewhere.
 */
export default function LatestNewsSection({ count = 3, showViewAll = true }) {
  const { i18n } = useDocusaurusContext();
  const dateLocale = i18n.localeConfigs[i18n.currentLocale]?.htmlLang || i18n.currentLocale;
  const categoryLabels = getCategoryLabels();
  const posts = recentNews.slice(0, count);

  function formatDate(dateStr) {
    const [year, month, day] = dateStr.split("-");
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString(dateLocale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <section className={styles.newsSection}>
      <ul className={styles.cardsGrid}>
        {posts.map((post, index) => {
          const tags = (post.tags || []).filter((tag) => categoryLabels[tag]);
          const category = tags[0];
          return (
            <li key={post.permalink} className={index >= MOBILE_COUNT ? styles.desktopOnly : undefined}>
              <NewsCard
                to={post.permalink}
                image={post.image || CATEGORY_IMAGES[category] || DEFAULT_IMAGE}
                source={post.authors?.[0]?.name}
                date={formatDate(post.date)}
                title={post.title}
                excerpt={post.description}
                category={categoryLabels[category]}
                tags={tags.slice(0, 2).map((tag) => categoryLabels[tag])}
              />
            </li>
          );
        })}
      </ul>

      {showViewAll && (
        <div className={styles.ctaWrapper}>
          <Link to="/news" className="button button--primary button--lg">
            {translate({ id: "latestNews.viewAll", message: "View all news" })}
          </Link>
        </div>
      )}
    </section>
  );
}
