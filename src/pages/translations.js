import React from 'react';
import Layout from '@theme/Layout';
import BoundaryBox from '@site/src/components/Layout/BoundaryBox';
import SiteHero from '@site/src/components/Layout/SiteHero';

import progressData from '@site/src/data/translation-progress.json';
import contributorsData from '@site/src/data/top-translators.json';
import styles from './translations.module.css';

// The h3 titles sit in cards, so they take the smallest headline size.
const cardTitle = {
  fontSize: 'var(--site-fs-h5)',
  lineHeight: 'var(--site-type-h5-lh)',
  letterSpacing: 0,
};

function ProgressBar({ percentage }) {
  return (
    <div className={styles.track}>
      <div className={styles.fill} style={{ width: `${percentage}%` }}>
        {percentage}%
      </div>
    </div>
  );
}

function LocaleCard({ language }) {
  const fmt = (n) => new Intl.NumberFormat('en-US').format(n);
  return (
    <div className={styles.panel}>
      <h3 style={{ ...cardTitle, marginTop: 0, marginBottom: 'var(--site-space-xs)' }}>{language.name} ({language.id})</h3>

      <ProgressBar percentage={language.translationProgress} />

      <div style={{ marginTop: 'var(--site-space-2xs)', fontSize: '13px', color: 'var(--ifm-color-emphasis-700)' }}>
        {fmt(language.words.translated)} / {fmt(language.words.total)} words
        {' · '}
        {fmt(language.phrases.translated)} / {fmt(language.phrases.total)} phrases
        {language.approvalProgress > 0 && (
          <>{' · '}{language.approvalProgress}% approved</>
        )}
      </div>
    </div>
  );
}

function TopContributors({ contributors }) {
  if (!contributors || contributors.length === 0) return null;

  return (
    <div style={{ marginTop: '40px' }}>
      <h2>Top Contributors</h2>
      <p style={{ color: 'var(--ifm-color-emphasis-700)', marginBottom: '20px' }}>
        Recognising our most active translators by words translated.
      </p>
      <div className={styles.tablePanel}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Contributor</th>
              <th className={styles.languages}>Languages</th>
              <th className={styles.words}>Words</th>
            </tr>
          </thead>
          <tbody>
            {contributors.map((c) => (
              <tr key={c.rank}>
                <td className={styles.rank}>{c.rank}</td>
                <td>
                  <div className={styles.contributor}>
                    {c.avatarUrl && (
                      <img
                        src={c.avatarUrl}
                        alt=""
                        className={styles.avatar}
                      />
                    )}
                    <div>
                      {c.user}
                      <span className={styles.languagesInline}>{c.languages.join(', ')}</span>
                    </div>
                  </div>
                </td>
                <td className={styles.languages}>{c.languages.join(', ')}</td>
                <td className={styles.words}>
                  {new Intl.NumberFormat('en-US').format(c.translated)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function TranslationsPage() {
  const { languages, lastUpdated } = progressData;
  const hasData = languages.length > 0;

  let overallPercentage = 0;
  let overallTranslated = 0;
  let overallTotal = 0;

  if (hasData) {
    overallTranslated = languages.reduce((sum, l) => sum + l.phrases.translated, 0);
    overallTotal = languages.reduce((sum, l) => sum + l.phrases.total, 0);
    overallPercentage = overallTotal > 0 ? Math.round((overallTranslated / overallTotal) * 100) : 0;
  }

  return (
    <Layout
      title="Cardano in Your Language, Translation Community"
      description="Join the community of translators and help make Cardano accessible worldwide."
    >
      <SiteHero
        title="Help Translate Cardano.org"
        description="Join the community of translators and help make Cardano accessible worldwide."
        bannerType="starburst"
      />
      <BoundaryBox>
        <div style={{ padding: 'clamp(var(--site-space-xl), 5.5vw, var(--site-space-2xl)) 0 var(--site-space-lg)' }}>
          {hasData ? (
            <>
              <div className={styles.panel}>
                <h3 style={{ ...cardTitle, marginTop: 0 }}>Overall Progress</h3>
                <ProgressBar percentage={overallPercentage} />
                <p style={{ marginTop: 'var(--site-space-xs)', marginBottom: 0, color: 'var(--ifm-color-emphasis-700)' }}>
                  {overallTranslated} of {overallTotal} phrases translated across {languages.length} language{languages.length !== 1 && 's'}
                </p>
              </div>

              <h2>Languages</h2>
              {languages.map((language) => (
                <LocaleCard key={language.id} language={language} />
              ))}

              <TopContributors contributors={contributorsData.contributors} />

              {lastUpdated && (
                <p style={{ fontSize: '13px', color: 'var(--ifm-color-emphasis-600)', marginTop: 'var(--site-space-sm)' }}>
                  Last updated: {new Date(lastUpdated).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZoneName: 'short',
                  })}
                  {' · '}
                  Data from{' '}
                  <a href="https://crowdin.com/project/cardano-org" target="_blank" rel="noopener noreferrer">
                    Crowdin
                  </a>
                </p>
              )}
            </>
          ) : (
            <div className={styles.panel} style={{ textAlign: 'center' }}>
              <p style={{ marginBottom: 0, color: 'var(--ifm-color-emphasis-700)' }}>
                Translation progress data is not yet available. Check back soon or visit{' '}
                <a href="https://crowdin.com/project/cardano-org" target="_blank" rel="noopener noreferrer">
                  our Crowdin project
                </a>{' '}
                directly.
              </p>
            </div>
          )}

          <div className={styles.panel} style={{ marginTop: '40px' }}>
            <h2 style={{ marginTop: 0 }}>Want to help translate?</h2>
            <p>
              We welcome translation contributions from the community! Translating cardano.org helps
              make Cardano accessible to people around the world.
            </p>

            <div className={styles.note} style={{ marginBottom: 'var(--site-space-md)' }}>
              <strong>Coordinate with other translators:</strong>{' '}
              Join the discussion and track progress in{' '}
              <a href="https://github.com/cardano-foundation/cardano-org/issues/442" target="_blank" rel="noopener noreferrer">
                Issue #442
              </a>.
            </div>

            <h3 style={cardTitle}>How to contribute</h3>
            <p>
              The easiest way to contribute translations is through our Crowdin project.
              No technical knowledge required!
            </p>
            <ol style={{ lineHeight: '1.8' }}>
              <li>
                <strong>Sign up on Crowdin</strong>: Create a free account at{' '}
                <a href="https://crowdin.com" target="_blank" rel="noopener noreferrer">
                  crowdin.com
                </a>.
              </li>
              <li>
                <strong>Join our project</strong>: Visit the{' '}
                <a href="https://crowdin.com/project/cardano-org" target="_blank" rel="noopener noreferrer">
                  cardano-org Crowdin project
                </a>{' '}
                and request access to your language.
              </li>
              <li>
                <strong>Start translating</strong>: Use Crowdin's user-friendly editor to translate
                strings. Your translations will be reviewed and merged automatically.
              </li>
            </ol>

           

            <h3 style={cardTitle}>Tips for translators</h3>
            <ul style={{ lineHeight: '1.8' }}>
              <li>Keep the same tone and style as the original English text.</li>
              <li>Don't translate brand names, technical terms, or code examples.</li>
              <li>Preserve any placeholders like <code>{'{'}count{'}'}</code> or HTML tags.</li>
              <li>When in doubt, check how other blockchain projects translate similar terms.</li>
            </ul>

            <h3 style={cardTitle}>Adding a new language</h3>
            <p>
              Want to add a language that's not listed yet? Request it on{' '}
              <a href="https://crowdin.com/project/cardano-org/discussions" target="_blank" rel="noopener noreferrer">
                Crowdin Discussions
              </a>{' '}
              or open an{' '}
              <a href="https://github.com/cardano-foundation/cardano-org/issues/new" target="_blank" rel="noopener noreferrer">
                issue on GitHub
              </a>.
              We'll help you get started!
            </p>

            <div className={styles.note} style={{ marginTop: 'var(--site-space-md)' }}>
              <strong>Questions?</strong> Feel free to reach out on GitHub
              or open a GitHub issue. We appreciate every contribution!
            </div>
          </div>
        </div>
      </BoundaryBox>
    </Layout>
  );
}
