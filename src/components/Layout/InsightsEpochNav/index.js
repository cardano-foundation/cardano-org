import React, { useMemo, useState, useEffect, useRef } from 'react';
import './nav.css';
import { translate } from '@docusaurus/Translate';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const update = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return isMobile;
}

function clamp(n, min, max) {
  if (Number.isNaN(n)) return NaN;
  return Math.min(Math.max(n, min), max);
}

/**
 * Epoch navigation with prev and next buttons and a jump-to-epoch input.
 *
 * @param {object} props
 * @param {number} props.displayedEpoch Epoch currently shown.
 * @param {number} [props.currentEpochNo] Latest epoch. While unknown, next is disabled and the max falls back to the displayed epoch.
 * @param {number} props.minEpoch Lowest selectable epoch.
 * @param {function(number): void} props.onGoEpoch Called with the epoch to show.
 */
export default function InsightsEpochNav({
  displayedEpoch,
  currentEpochNo,
  minEpoch,
  onGoEpoch,
}) {
  const isMobile = useIsMobile();

  const maxEpoch = currentEpochNo ?? displayedEpoch;
  const canGoPrev = displayedEpoch > minEpoch;
  const canGoNext = currentEpochNo != null && displayedEpoch < currentEpochNo;

  const [isJumpMode, setIsJumpMode] = useState(false);
  const [input, setInput] = useState(String(displayedEpoch));
  const inputRef = useRef(null);

  useEffect(() => {
    // Keep the editable input in sync when the displayed epoch prop changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInput(String(displayedEpoch));
  }, [displayedEpoch]);

  useEffect(() => {
    if (isJumpMode && inputRef.current) setTimeout(() => inputRef.current?.focus(), 50);
  }, [isJumpMode]);

  useEffect(() => {
    const el = inputRef.current; if (!el) return;
    const onWheel = (e) => e.preventDefault();
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [isJumpMode]);

  const { parsed, isValid, clamped, hint } = useMemo(() => {
    const n = Number(input);
    if (Number.isNaN(n)) return { parsed: NaN, clamped: NaN, isValid: false, hint: translate({ id: 'insightsEpochNav.enterNumber', message: 'Enter a number' }) };
    const min = Number(minEpoch);
    const max = Number(maxEpoch);
    const inRange = n >= min && n <= max;
    return { parsed: n, clamped: clamp(n, min, max), isValid: inRange, hint: inRange ? '' : translate({ id: 'insightsEpochNav.allowed', message: 'Allowed: {min} to {max}' }, { min, max }) };
  }, [input, minEpoch, maxEpoch]);

  const go = () => {
    if (!isValid) return;
    setIsJumpMode(false);
    if (clamped !== displayedEpoch) onGoEpoch(clamped);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); go(); }
    if (e.key === 'Escape') { setIsJumpMode(false); }
  };

  return (
    <nav className={`epochNav ${isJumpMode ? 'is-jump' : ''}`}>
      {/* Main row */}
      <div className="epochNavMain">
        <div className="epochNavLeft">
          <button
            type="button"
            onClick={() => onGoEpoch(displayedEpoch - 1)}
            className="button button--sm button--outline button--primary"
            disabled={!canGoPrev}
            aria-label={translate({ id: 'insightsEpochNav.goTo', message: 'Go to epoch {epoch}' }, { epoch: displayedEpoch - 1 })}
            title={canGoPrev ? translate({ id: 'insightsEpochNav.epochNumber', message: 'Epoch {epoch}' }, { epoch: displayedEpoch - 1 }) : translate({ id: 'insightsEpochNav.minEpoch', message: 'Min epoch is {epoch}' }, { epoch: minEpoch })}
          >
            {translate({ id: 'insightsEpochNav.prev', message: 'Prev', description: 'Button that shows the previous epoch' })}
          </button>

          <div className="epochNavLabel" aria-live="polite">
            <span className="epochNavLabelText">{translate({ id: 'insightsEpochNav.label', message: 'Epoch' })}</span>
            <strong>{displayedEpoch}</strong>
          </div>

          <button
            type="button"
            onClick={() => onGoEpoch(displayedEpoch + 1)}
            className="button button--sm button--outline button--primary"
            disabled={!canGoNext}
            aria-label={translate({ id: 'insightsEpochNav.goTo', message: 'Go to epoch {epoch}' }, { epoch: displayedEpoch + 1 })}
            title={canGoNext ? translate({ id: 'insightsEpochNav.epochNumber', message: 'Epoch {epoch}' }, { epoch: displayedEpoch + 1 }) : (currentEpochNo == null ? translate({ id: 'insightsEpochNav.fetching', message: 'Fetching latest epoch…' }) : translate({ id: 'insightsEpochNav.maxEpoch', message: 'Max epoch is {epoch}' }, { epoch: currentEpochNo }))}
          >
            {translate({ id: 'insightsEpochNav.next', message: 'Next', description: 'Button that shows the next epoch' })}
          </button>
        </div>

        {/* Desktop: show input+Go on the right; Mobile: show Jump… button */}
        {!isMobile ? (
          <div className="epochJump epochJump--desktop">
            <div className="epochJumpRow">
              <input
                ref={inputRef}
                type="number"
                inputMode="numeric"
                pattern="[0-9]*"
                min={minEpoch}
                max={maxEpoch}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                className="epochJumpInput"
                aria-label={translate({ id: 'insightsEpochNav.jumpTo', message: 'Jump to epoch' })}
                title={hint || translate({ id: 'insightsEpochNav.jumpTo', message: 'Jump to epoch' })}
              />
              <button
                type="button"
                onClick={go}
                className="button button--sm epochJumpGo"
                disabled={!isValid}
                title={isValid ? translate({ id: 'insightsEpochNav.goTo', message: 'Go to epoch {epoch}' }, { epoch: parsed }) : hint}
              >
                {translate({ id: 'insightsEpochNav.go', message: 'Go', description: 'Button that shows the epoch typed into the input' })}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="epochJumpLink"
            onClick={() => setIsJumpMode(true)}
            title={translate({ id: 'insightsEpochNav.jumpToSpecific', message: 'Jump to a specific epoch' })}
          >
            {translate({ id: 'insightsEpochNav.jump', message: 'Jump…', description: 'Mobile button that opens the jump to epoch input' })}
          </button>
        )}
      </div>

      {/* Mobile jump mode: only input + Go + Cancel */}
      {isMobile && isJumpMode && (
        <div className="epochJump epochJump--mobile">
          <div className="epochJumpRow">
            <input
              ref={inputRef}
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              min={minEpoch}
              max={maxEpoch}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="epochJumpInput"
              aria-label={translate({ id: 'insightsEpochNav.jumpTo', message: 'Jump to epoch' })}
              title={hint || translate({ id: 'insightsEpochNav.jumpTo', message: 'Jump to epoch' })}
            />
            <button
              type="button"
              onClick={go}
              className="button button--sm epochJumpGo"
              disabled={!isValid}
              title={isValid ? translate({ id: 'insightsEpochNav.goTo', message: 'Go to epoch {epoch}' }, { epoch: parsed }) : hint}
            >
              {translate({ id: 'insightsEpochNav.go', message: 'Go', description: 'Button that shows the epoch typed into the input' })}
            </button>
            <button
              type="button"
              onClick={() => setIsJumpMode(false)}
              className="button button--sm button--outline button--primary epochJumpCancel"
              title={translate({ id: 'insightsEpochNav.cancel', message: 'Cancel' })}
            >
              {translate({ id: 'insightsEpochNav.cancel', message: 'Cancel' })}
            </button>
          </div>
          {!isValid && <span className="epochJumpHint is-invalid">{hint}</span>}
        </div>
      )}
    </nav>
  );
}