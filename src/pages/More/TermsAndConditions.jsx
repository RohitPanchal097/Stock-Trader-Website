import React from "react";
import styles from "./TermsAndConditions.module.css";
import { Container } from "react-bootstrap";

const TermsAndConditions = () => {
  return (
    <div className={styles.termsContainer}>
      <Container fluid>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Terms and Conditions</h1>
            <div className={styles.ornament}></div>
            <p className={styles.subtitle}>
              Please read these terms carefully before using our services
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Member Information and Privacy</h2>
          <div className={styles.content}>
            <p>
              At Dil Se Trader, we believe in fostering a collaborative learning
              environment within our groups. The personal information of every
              member is securely stored under the Dil Se Trader server, and we
              prioritize the confidentiality of our members' data, ensuring that
              it is not shared with any external parties.
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Member Conduct and Responsibilities</h2>
          <div className={styles.content}>
            <p>
              Any complaints from members regarding unsolicited contact from
              other members for purposes that may harm the reputation of Dil Se
              Trader will be treated seriously. Such matters may be taken to the
              court of law for resolution. Negative influences within the group
              or attempts to damage the reputation of Dil Se Trader, whether
              within or outside the group, will result in the forfeiture of all
              premium benefits.
            </p>
            <p>
              Members influencing negativity among other batch members,
              hindering the learning process, will also lose premium benefits.
              Upon the completion of the course schedule, every Dil Se Trader
              webinar member holds the right to opt-out of the services at any
              time by communicating the decision to support@dilsetrader.in.
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Private Groups and Confidentiality</h2>
          <div className={styles.content}>
            <p>
              Any additional groups or channels created by Dil Se Trader apart
              from the public channel are considered private and accessible only
              to premium members. Information within these private groups should
              remain confidential, and any breach will result in the loss of
              premium benefits.
            </p>
            <p>
              We commit to maintaining batch groups for three months, after
              which an overview will be conducted. If any negativity is
              identified during this period, the group may be dissolved without
              prior notice. Dil Se Trader reserves the right to dissolve batch
              groups at any time if a breach in our policies is identified.
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Data Security</h2>
          <div className={styles.content}>
            <p>
              We employ robust security measures to protect the information
              provided to us. Our site uses state-of-the-art encryption for the
              transfer of confidential information. Web server and database
              security are ensured through firewalls in a secure data center
              with offsite backup and fire protection.
            </p>
            <p>
              It's important to note that while we strive to protect your
              Personally Identifiable Information, the inherent limitations of
              the internet mean that 100% security cannot be guaranteed. We
              acknowledge these limitations and advise caution.
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>External Links and Children's Policy</h2>
          <div className={styles.content}>
            <p>
              Our site may contain links to external websites not under our
              control. This privacy policy does not extend to these linked
              websites, and users should review the privacy policies of each.
              The inclusion of links does not imply endorsement or affiliation
              with third-party websites.
            </p>
            <p>
              Our Site(s) and Service are not directed towards individuals under
              18. If a parent or guardian discovers that their child has
              provided us with personally identifiable information without
              consent, they should contact us at support@dilsetrader.in. We do
              not knowingly collect information from children under 18 without
              parental consent.
            </p>
          </div>
        </div>

        <div className={styles.contactInfo}>
          <h2 className={styles.contactTitle}>Contact Us</h2>
          <div className={styles.ornament}></div>
          <p className={styles.contactText}>
            For any inquiries or questions regarding these terms and conditions,
            please contact our privacy officer at support@dilsetrader.in
          </p>
        </div>
      </Container>
    </div>
  );
};

export default TermsAndConditions;
