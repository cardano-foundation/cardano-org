import React from 'react';
import Layout from '@theme/Layout';
import BoundaryBox from '@site/src/components/Layout/BoundaryBox';
import SiteHero from '@site/src/components/Layout/SiteHero';

import progressData from '@site/src/data/translation-progress.json';
import contributorsData from '@site/src/data/top-translators.json';

function ProgressBar({ percentage }) {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#e0e0e0',
      borderRadius: '4px',
      overflow: 'hidden',
      height: '24px',
    }}>
      <div style={{
        width: `${percentage}%`,
        // Darker fills keep the white percentage label above 4.5:1
        backgroundColor: percentage === 100 ? '#2e7d32' : percentage < 15 ? '#6b6b6b' : '#1565c0',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: percentage > 8 ? 'center' : 'flex-end',
        paddingRight: percentage <= 8 ? '6px' : 0,
        color: 'white',
        fontWeight: 'bold',
        fontSize: 'var(--site-fs-small)',
        transition: 'width var(--site-duration-slow) ease',
        minWidth: percentage > 0 ? '32px' : 0,
      }}>
        {percentage}%
      </div>
    </div>
  );
}

function LocaleCard({ language }) {
  const fmt = (n) => new Intl.NumberFormat('en-US').format(n);
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: 'var(--site-radius-md)',
      padding: '20px',
      marginBottom: '20px',
      backgroundColor: 'var(--ifm-card-background-color)',
    }}>
      <h3 style={{ marginTop: 0, marginBottom: 'var(--site-space-xs)' }}>{language.name} ({language.id})</h3>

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
      <div style={{
        border: '1px solid #ddd',
        borderRadius: 'var(--site-radius-md)',
        overflow: 'hidden',
        backgroundColor: 'var(--ifm-card-background-color)',
      }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          margin: 0,
        }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--ifm-code-background)' }}>
              <th style={{ padding: 'var(--site-space-xs) var(--site-space-sm)', textAlign: 'left', borderBottom: '1px solid #ddd' }}>#</th>
              <th style={{ padding: 'var(--site-space-xs) var(--site-space-sm)', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Contributor</th>
              <th style={{ padding: 'var(--site-space-xs) var(--site-space-sm)', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Languages</th>
              <th style={{ padding: 'var(--site-space-xs) var(--site-space-sm)', textAlign: 'right', borderBottom: '1px solid #ddd' }}>Words</th>
            </tr>
          </thead>
          <tbody>
            {contributors.map((c) => (
              <tr key={c.rank} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px var(--site-space-sm)', fontWeight: 'bold', color: 'var(--ifm-color-emphasis-700)' }}>{c.rank}</td>
                <td style={{ padding: '10px var(--site-space-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--site-space-2xs)' }}>
                    {c.avatarUrl && (
                      <img
                        src={c.avatarUrl}
                        alt=""
                        style={{ width: 24, height: 24, borderRadius: '50%' }}
                      />
                    )}
                    {c.user}
                  </div>
                </td>
                <td style={{ padding: '10px var(--site-space-sm)', fontSize: '13px', color: 'var(--ifm-color-emphasis-700)' }}>
                  {c.languages.join(', ')}
                </td>
                <td style={{ padding: '10px var(--site-space-sm)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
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
        <div style={{ padding: '40px 0' }}>
          {hasData ? (
            <>
              <div style={{
                backgroundColor: 'var(--ifm-card-background-color)',
                border: '1px solid #ddd',
                borderRadius: 'var(--site-radius-md)',
                padding: '20px',
                marginBottom: 'var(--site-space-lg)',
              }}>
                <h3 style={{ marginTop: 0 }}>Overall Progress</h3>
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
                <p style={{ fontSize: '13px', color: '#999', marginTop: 'var(--site-space-sm)' }}>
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
            <div style={{
              backgroundColor: 'var(--ifm-card-background-color)',
              border: '1px solid #ddd',
              borderRadius: 'var(--site-radius-md)',
              padding: '20px',
              marginBottom: 'var(--site-space-lg)',
              textAlign: 'center',
            }}>
              <p style={{ marginBottom: 0, color: 'var(--ifm-color-emphasis-700)' }}>
                Translation progress data is not yet available. Check back soon or visit{' '}
                <a href="https://crowdin.com/project/cardano-org" target="_blank" rel="noopener noreferrer">
                  our Crowdin project
                </a>{' '}
                directly.
              </p>
            </div>
          )}

          <div style={{ marginTop: '40px', padding: 'var(--site-space-md)', backgroundColor: 'var(--ifm-card-background-color)', border: '1px solid #ddd', borderRadius: 'var(--site-radius-md)' }}>
            <h2 style={{ marginTop: 0 }}>Want to help translate?</h2>
            <p>
              We welcome translation contributions from the community! Translating cardano.org helps
              make Cardano accessible to people around the world.
            </p>

            <div style={{
              marginBottom: 'var(--site-space-md)',
              padding: 'var(--site-space-sm)',
              backgroundColor: 'var(--ifm-color-info-contrast-background)',
              borderRadius: '4px',
              border: '1px solid var(--ifm-color-info-dark)',
            }}>
              <strong>Coordinate with other translators:</strong>{' '}
              Join the discussion and track progress in{' '}
              <a href="https://github.com/cardano-foundation/cardano-org/issues/442" target="_blank" rel="noopener noreferrer">
                Issue #442
              </a>.
            </div>

            <h3>How to contribute</h3>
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

           

            <h3>Tips for translators</h3>
            <ul style={{ lineHeight: '1.8' }}>
              <li>Keep the same tone and style as the original English text.</li>
              <li>Don't translate brand names, technical terms, or code examples.</li>
              <li>Preserve any placeholders like <code>{'{'}count{'}'}</code> or HTML tags.</li>
              <li>When in doubt, check how other blockchain projects translate similar terms.</li>
            </ul>

            <h3>Adding a new language</h3>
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

            <div style={{
              marginTop: 'var(--site-space-md)',
              padding: 'var(--site-space-sm)',
              backgroundColor: 'var(--ifm-code-background)',
              borderRadius: '4px',
              borderLeft: '4px solid var(--ifm-color-primary)',
            }}>
              <strong>Questions?</strong> Feel free to reach out on GitHub
              or open a GitHub issue. We appreciate every contribution!
            </div>
          </div>
        </div>
      </BoundaryBox>
    </Layout>
  );
}
