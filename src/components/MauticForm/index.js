import React, { useEffect } from "react";
import { translate } from "@docusaurus/Translate";
import styles from "./styles.module.css";

// reCAPTCHA v3 tokens expire after two minutes, but Mautic fetches one only
// when the form loads. Refresh it well before it expires.
const RECAPTCHA_REFRESH_MS = 90 * 1000;

// Mautic renders `<form id="mauticform_<name>">` and defines a global
// `onLoad_<name>()` that fetches a fresh token into the hidden field.
function refreshRecaptchaTokens(container) {
  if (!container || !window.grecaptcha) return;
  container.querySelectorAll('form[id^="mauticform_"]').forEach((form) => {
    const refresh = window[`onLoad_${form.id.replace(/^mauticform_/, "")}`];
    if (typeof refresh === "function") refresh();
  });
}

/**
 * Embedded Mautic form from hey.cardano.org, rendered by Mautic's script.
 *
 * @param {object} props
 * @param {number|string} props.id Mautic form id.
 * @param {Object<string, string>} [props.prefill] Values for empty fields once
 *   the form renders, keyed by Mautic field alias (`mauticform[<alias>]`), for
 *   example `{ email_address: "name@example.com" }`.
 */
function MauticForm({ id, prefill }) {
  const containerId = `mautic-form-container-${id}`;
  const prefillKey = JSON.stringify(prefill ?? {});

  // Mautic renders the form after its script loads, so wait for the fields.
  useEffect(() => {
    const values = Object.entries(JSON.parse(prefillKey)).filter(([, value]) => value);
    const container = document.getElementById(containerId);
    if (!container || values.length === 0) return undefined;
    const fill = () => {
      const fields = values.map(([alias]) => container.querySelector(`[name="mauticform[${alias}]"]`));
      if (fields.some((field) => !field)) return false;
      fields.forEach((field, index) => {
        if (!field.value) field.value = values[index][1];
      });
      return true;
    };
    if (fill()) return undefined;
    const observer = new MutationObserver(() => {
      if (fill()) observer.disconnect();
    });
    observer.observe(container, { subtree: true, childList: true });
    return () => observer.disconnect();
  }, [containerId, prefillKey]);

  useEffect(() => {
    const existing = document.querySelector(`script[src*="form/generate.js?id=${id}"]`);
    if (!existing) {
      const script = document.createElement("script");
      script.src = `https://hey.cardano.org/form/generate.js?id=${id}`;
      script.type = "text/javascript";
      script.async = true;
      document.getElementById(containerId)?.appendChild(script);
    }
  }, [id, containerId]);

  // Give Mautic's submit button the site's button classes once it renders.
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return undefined;
    const styleButtons = () => {
      container.querySelectorAll(".mauticform-button").forEach((button) => {
        button.classList.add("button", "button--primary");
      });
    };
    styleButtons();
    const observer = new MutationObserver(styleButtons);
    observer.observe(container, { subtree: true, childList: true });
    return () => observer.disconnect();
  }, [containerId]);

  useEffect(() => {
    const refresh = () => refreshRecaptchaTokens(document.getElementById(containerId));
    // Timers pause while a laptop sleeps, so also refresh when the tab comes back.
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    const timer = setInterval(refresh, RECAPTCHA_REFRESH_MS);
    document.addEventListener("visibilitychange", onVisible);

    // Mautic shows a terse "reCAPTCHA wasn't successful." and keeps the used
    // token, so a second submit fails too. Replace the message and fetch a new
    // token, so that submitting again works without a reload.
    const message = translate({
      id: "mauticForm.recaptchaError",
      message: "We couldn't confirm you're human. Please click Submit again. If it still fails, reload the page and try once more.",
    });
    const container = document.getElementById(containerId);
    const observer = new MutationObserver(() => {
      container.querySelectorAll('input[type="hidden"][name*="recaptcha"]').forEach((input) => {
        const error = input.closest(".mauticform-row")?.querySelector(".mauticform-errormsg");
        if (!error || error.style.display === "none") return;
        const text = error.textContent.trim();
        if (text && text !== message) {
          error.textContent = message;
          refresh();
        }
      });
    });
    if (container) {
      observer.observe(container, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["style"] });
    }

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      observer.disconnect();
    };
  }, [containerId]);

  return <div id={containerId} className={styles.form} style={{ marginTop: "var(--site-space-lg)" }} />;
}

export default MauticForm;
