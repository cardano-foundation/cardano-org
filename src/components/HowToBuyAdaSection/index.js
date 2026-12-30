import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import styles from "./styles.module.css";
import Translate, {translate} from '@docusaurus/Translate';

export default function HowToBuyAdaSection() {
  return (
    <section className={styles.container}>
      <div className={styles.backgroundImageContainer}>
        <BoundaryBox>
          <div className="row">
            <div className={clsx("col col--6", styles.leftColumn)}>
              <h2 className="headingDot heading-look-h1">{translate({id: 'howToBuyAda.title', message: "How do I buy or sell ada?"})}</h2>
            </div>
            <div className={clsx("col col--6", styles.rightColumn)}>
              <p>
                <Translate
                  id="howToBuyAda.description1"
                  values={{
                    whereToGetAdaLink: (
                      <Link to="/where-to-get-ada">
                        <Translate id="howToBuyAda.whereToGetAdaLink">where to get ada?</Translate>
                      </Link>
                    ),
                  }}
                >
                  {'There are many ways to obtain ada to use the Cardano blockchain. Find out on {whereToGetAdaLink}'}
                </Translate>
              </p>
              <p>
                <Translate id="howToBuyAda.description2">
                  As an ada holder, it is important to keep your funds secure, and that means you need to keep your private keys private. It is highly recommended to avoid keeping your cryptocurrency in an exchange longer than necessary, and instead to use a cryptocurrency wallet.
                </Translate>
              </p>
            </div>
          </div>
        </BoundaryBox>
      </div>
    </section>
  );
}
