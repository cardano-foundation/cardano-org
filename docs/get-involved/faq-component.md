---
sidebar_position: 8
title: Create a FAQ Section
description: Use the FAQSection component on cardano.org, a large FAQ title next to an accordion. Data sources, JSON file structure, and props.
---

## Create a FAQ Section

You can use the component `<FAQSection>` to create your own FAQ sections by passing a JSON file. This example is based on the [Hello World Page](/docs/get-involved/create-react-page#add-more-components) from the previous tutorial.

## Prepare the JSON file

Create a JSON file with your questions and answers and place it in the `src/data/` directory. For this example, we'll use a pineapple on pizza FAQ.

:::note
After creating your JSON file, you'll need to add a static import for it in the `FAQSection` component at `src/components/FAQSection/index.js`. See the [Register your JSON file](#register-your-json-file) section below.
:::

```js title="src/data/pineappleFAQ.json"
[
  {
    "question": "Is pineapple on pizza a popular choice?",
    "answer": [
      "Pineapple on pizza, often referred to as Hawaiian pizza, has a divided fan base. Some people love the sweet and savory combination, while others are staunchly opposed to it. Despite the controversy, it remains a popular choice in many pizzerias around the world."
    ]
  },
  {
    "question": "Who invented pineapple on pizza?",
    "answer": [
      "Pineapple on pizza was invented by Sam Panopoulos in 1962 in Canada. He decided to add canned pineapple to pizza as an experiment, and it surprisingly became a hit with customers."
    ]
  },
  {
    "question": "What are the arguments for and against pineapple on pizza?",
    "answer": [
      "Arguments for pineapple on pizza include:",
      "- The sweet and savory flavor combination is appealing to many.",
      "- It adds a unique taste and texture to the pizza.",
      "- Pineapple provides a refreshing contrast to the richness of the cheese and other toppings.",
      "Arguments against pineapple on pizza include:",
      "- Traditional pizza purists believe fruit does not belong on pizza.",
      "- The texture of cooked pineapple can be off-putting to some.",
      "- The flavor combination may be too unconventional for some tastes."
    ]
  }
]

```

## Register your JSON file

Before you can use your new FAQ data, you need to add it to the `FAQSection` component. Open `src/components/FAQSection/index.js` and add an import for your JSON file:

```js title="src/components/FAQSection/index.js"
import React from "react";
import Divider from "@site/src/components/Layout/Divider";
import Accordion from "@site/src/components/Layout/Accordion";
import pineappleFAQ from "@site/src/data/pineappleFAQ.json";

const faqData = {
  pineappleFAQ,
};
```

This registers your JSON file so it can be referenced by name when using the component.

:::tip Translated pages
Strings in a JSON file never reach Crowdin, so they stay English on `/de/`, `/ja/` and the other locales. For an FAQ on a translated page, write the data as a function that returns the same shape with literal `translate({ id, message })` calls, like `src/data/whatIsCardanoFAQ.js` or `src/data/operationFAQ.js`, add the new ids to `i18n/en/code.json`, and pass the result with `<FAQSection data={getMyFAQ()} />`.
:::

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `jsonFileName` | `string` | none | Key of a registered JSON file in `faqData`. There is no default, and an unregistered name renders an empty block (just the title), so always pass one of the registered keys or use `data`. |
| `data` | `array` | none | The question array inline, for example `<FAQSection data={myFaqArray} />`. When `data` is given it takes precedence over `jsonFileName`. |
| `title` | `string` | "FAQ" | Title of the block. The default is translated (`faqSection.title`). |
| `id` | `string` | `"faq"` | Anchor id of the block, so the FAQ can be linked as `/page#faq`. Change it when a page has two FAQ blocks. |
| `headingLevel` | `number` | `2` | Heading level of the title, 1 to 6. The questions render one level below it. The look stays the same. |
| `className` | `string` | - | Extra class on the `<section>`. |

:::note Built-in title
`FAQSection` follows the Figma "Block / FAQ": a large "FAQ" title (an `<h2>`, Headline 1 look) on the left and the questions in an 845px column on the right. Below 996px the title sits above the questions. The section carries the `#faq` anchor, so do not add a `Divider` or another heading in front of it. The block has a top padding (48px, 32px below 996px) so the title clears the content above it. The page sets any further spacing, for example with a [Spacer Box](./components/spacer-box.md).

The questions render with the [Accordion](./components/accordion.md) component: rows separated by hairlines, each question an `<h3>` with a plus or close icon, and several answers can be open at once.
:::

## Add the FAQ component

Based on the Hello World example from the basic tutorial, we have imported the FAQ component here and provided the JSON file name as a parameter. Please see the highlighted changes below:

```jsx {8,43} title="src/pages/pineapple-on-pizza.js"
import Layout from "@theme/Layout";
import SiteHero from "@site/src/components/Layout/SiteHero";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import Divider from "@site/src/components/Layout/Divider";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import BackgroundWrapper from "@site/src/components/Layout/BackgroundWrapper";
import FAQSection from "@site/src/components/FAQSection";

function HomepageHeader() {
  return (
    <SiteHero
      title="FAQ Component"
      description="This is just an example how easy it is to use components."
      bannerType="dots"
    />
  );
}

export default function Home() {

  return (
    <Layout
    title="Cardano - making the world work better for all"
    description="An open platform designed to empower billions without economic identity by offering decentralized applications for managing identity, value, and governance."
    >
      <HomepageHeader />
      <main>
        <BackgroundWrapper backgroundType="zoom">
          <BoundaryBox>
            <Divider text="Hello" />
            <TitleWithText 
              title="Hello World"
              description={[
                "some line of text",
                "Another line of text."
              ]}
              titleType="black"
              headingDot={true}
            />

          <FAQSection jsonFileName="pineappleFAQ" />
          <SpacerBox size="medium" />
          </BoundaryBox>
        </BackgroundWrapper>
      </main>
    </Layout>
  );
}

```

## Result

Your pineapple on pizza FAQ component at [http://localhost:3000/pineapple-on-pizza](http://localhost:3000/pineapple-on-pizza) will now appear as follows:

import FAQSection from "@site/src/components/FAQSection";

<FAQSection jsonFileName="pineappleFAQ" />