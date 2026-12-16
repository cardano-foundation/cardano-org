import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

/**
 * Search input for filtering a list on the page, with an optional button next
 * to it (for example a sort toggle). Controlled: the page keeps the value.
 * Not the site search, which lives in the navbar.
 *
 * @param {object} props
 * @param {string} props.label Accessible name of the input, already translated.
 * @param {string} [props.value] Current value.
 * @param {Function} [props.onChange] Change handler, receives the input event.
 * @param {string} [props.placeholder] Placeholder text, already translated.
 * @param {string} [props.id] id of the input.
 * @param {string} [props.name] name of the input.
 * @param {React.ReactNode} [props.buttonLabel] Label of the optional button, already translated. The button shows only with a label.
 * @param {Function} [props.onButtonClick] Click handler of the button.
 * @param {string} [props.buttonVariant="light"] Button style: "light" (outlined, page surface) or "dark" (navy fill).
 * @param {string} [props.className] Extra class on the outer element.
 */
export default function SearchField({
  label,
  value,
  onChange,
  placeholder,
  id,
  name,
  buttonLabel,
  onButtonClick,
  buttonVariant = "light",
  className,
}) {
  return (
    <div className={clsx(styles.row, className)}>
      <div className={styles.field}>
        {/* Desktop glyph */}
        <svg
          className={clsx(styles.glyph, styles.glyphDesktop)}
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <g transform="rotate(-45 15 15)">
            <circle cx="15" cy="12.2" r="7.13" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 25.85V19.33" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        {/* Mobile glyph */}
        <svg
          className={clsx(styles.glyph, styles.glyphMobile)}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M15 9.16667C15 12.3883 12.3883 15 9.16667 15C5.94501 15 3.33333 12.3883 3.33333 9.16667C3.33333 5.94501 5.94501 3.33333 9.16667 3.33333C12.3883 3.33333 15 5.94501 15 9.16667Z"
            strokeWidth="1.25"
          />
          <path d="M16.6667 16.6667L13.3333 13.3333" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <input
          className={styles.input}
          type="search"
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-label={label}
          autoComplete="off"
          spellCheck="false"
        />
      </div>
      {buttonLabel && (
        <button
          type="button"
          className={clsx(styles.button, buttonVariant === "dark" ? styles.buttonDark : styles.buttonLight)}
          onClick={onButtonClick}
        >
          <svg
            className={styles.buttonIcon}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M18.0117 18.2299L21.666 14.5765L22.7266 15.6371L17.7939 20.5717L17.2637 21.1029L11.7979 15.6371L12.8584 14.5765L16.5117 18.2299V6.0072H18.0117V18.2299ZM7.92676 3.10779L12.8594 8.04236L11.7988 9.10291L8.14453 5.44861V17.6722H6.64453V5.44861L2.99121 9.10291L1.93066 8.04236L6.86523 3.10779L7.39648 2.57751L7.92676 3.10779Z" />
          </svg>
          {buttonLabel}
        </button>
      )}
    </div>
  );
}
