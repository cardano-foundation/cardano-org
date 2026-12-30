import React from "react";
import clsx from "clsx";
import { translate } from "@docusaurus/Translate";
import Accordion from "@site/src/components/Layout/Accordion";
import { getHeading } from "@site/src/utils/heading";
import pineappleFAQ from "@site/src/data/pineappleFAQ.json";
import styles from "./styles.module.css";

//
// This component:
// shows the Figma "Block / FAQ" (607:3253): a large "FAQ" title on the left
// and an accordion on the right, filled from a data array or a registered
// json file. On small screens the title sits above the list.
// In the answers you can use markdown for urls, bold text and bullet points
// with "- this notation".

const faqData = {
  pineappleFAQ,
};

/**
 * FAQ block: a large title on the left and an expandable list of questions and answers on the right.
 *
 * @param {object} props
 * @param {string} [props.jsonFileName] Key of a registered FAQ json file, used when `data` is missing.
 * @param {Array<{question: string, answer: string[]}>} [props.data] FAQ entries. Takes priority over `jsonFileName`.
 * @param {string} [props.title] Title of the block. Defaults to the translated "FAQ".
 * @param {string} [props.id="faq"] Anchor id of the block, so it can be linked as /page#faq.
 * @param {number} [props.headingLevel=2] Heading level of the title. The look stays the same.
 * @param {string} [props.className] Extra class on the section.
 */
export default function FAQSection({ jsonFileName, data, title, id = "faq", headingLevel, className }) {
  const faqList = data || faqData[jsonFileName] || [];
  const { Tag } = getHeading(headingLevel, 2);
  const heading = title ?? translate({ id: "faqSection.title", message: "FAQ" });
  // Questions sit one level below the block title.
  const questionLevel = Tag === "div" ? 0 : Math.min(Number(Tag.slice(1)) + 1, 6);

  return (
    <section id={id} className={clsx(styles.faq, className)}>
      <Tag className={styles.title}>{heading}</Tag>
      <Accordion items={faqList} allowMultiple headingLevel={questionLevel} />
    </section>
  );
}
