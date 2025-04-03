import React from 'react';
import styles from './InvestorCharter.module.css';
import { Container } from 'react-bootstrap';
import CommonTable from '../../components/common/CommonTable';

function InvestorCharter() {
  const escalationColumns = [
    'Designation',
    'Name',
    'Address',
    'Contact No.',
    'Email Id',
    'Working Hours'
  ];

  const escalationData = [
    {
      'Designation': 'Customer Care',
      'Name': 'Gokul Chhabra',
      'Address': 'Sainpur, Uttar Pradesh, 247001',
      'Contact No.': '9997771334',
      'Email Id': 'support@dilsetrader.in',
      'Working Hours': '9AM to 6PM'
    },
    {
      'Designation': 'Head of Customer Care',
      'Name': 'Gokul Chhabra',
      'Address': 'Sainpur, Uttar Pradesh, 247001',
      'Contact No.': '9997771334',
      'Email Id': 'support@dilsetrader.in',
      'Working Hours': '9AM to 6PM'
    },
    {
      'Designation': 'Compliance Officer',
      'Name': 'Gokul Chhabra',
      'Address': 'Sainpur, Uttar Pradesh, 247001',
      'Contact No.': '9997771334',
      'Email Id': 'support@dilsetrader.in',
      'Working Hours': '9AM to 6PM'
    },
    {
      'Designation': 'CEO',
      'Name': 'Gokul Chhabra',
      'Address': 'Sainpur, Uttar Pradesh, 247001',
      'Contact No.': '9997771334',
      'Email Id': 'support@dilsetrader.in',
      'Working Hours': '9AM to 6PM'
    }
  ];

  return (
    <div className={styles.charterContainer}>
      <Container fluid>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Investor Charter</h1>
            <div className={styles.ornament}></div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>A. Vision and Mission Statement for Investors</h2>
          <div className={styles.content}>
            <div className={styles.visionBox}>
              <h3 className={styles.subSectionTitle}>Vision</h3>
              <p>Invest with knowledge & safety.</p>
            </div>
            <div className={styles.missionBox}>
              <h3 className={styles.subSectionTitle}>Mission</h3>
              <p>Empowering investors to make informed financial decisions by investing in the right investment products based on their goals, managing and monitoring them effectively, accessing research reports and achieving financial wellness.</p>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>B. Details of Business Transacted by the Research Analyst</h2>
          <div className={styles.content}>
            <ul className={styles.featureList}>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Publishing research reports based on thorough research and analysis.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Providing an independent, unbiased view on securities.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Offering unbiased recommendations with full disclosure of financial interests in recommended securities.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Delivering research recommendations based on publicly available information and market observations.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Conducting annual audits to maintain compliance and transparency.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>C. Details of Services Provided to Investors (No Indicative Timelines)</h2>
          <div className={styles.content}>
            <ul className={styles.featureList}>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Client onboarding process.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Disclosure of relevant information to clients.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Fair and non-discriminatory distribution of research reports and recommendations.</span>
              </li>
              <li>
                <span className={styles.checkmark}>✓</span>
                <span>Ensuring confidentiality of research reports until they are publicly disclosed.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>D. Grievance Redressal Mechanism and How to Access It</h2>
          <div className={styles.content}>
            <p>In case of any grievance or complaint, investors should first contact Dil Se Trader Research. We will ensure that the grievance is resolved within 30 days.</p>
            
            <p>If the complaint is not satisfactorily resolved, investors may lodge a complaint with SEBI through the SCORES portal, a centralized web-based complaint redressal system. SEBI follows up with the concerned intermediary for resolution. The status of the complaint can also be tracked on SCORES.</p>
            
            <div className={styles.physicalAddress}>
              <p>For physical complaints, investors may write to:</p>
              <p>Office of Investor Assistance and Education,<br />
              Securities and Exchange Board of India,<br />
              SEBI Bhavan, Plot No. C4-A, 'G' Block,<br />
              Bandra-Kurla Complex, Bandra (E),<br />
              Mumbai – 400 051.</p>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>E. Expectations from Investors (Responsibilities of Investors)</h2>
          <div className={styles.content}>
            <div className={styles.dosDonts}>
              <div className={styles.dos}>
                <h3>Do's</h3>
                <ul>
                  <li>Always deal with SEBI-registered Research Analysts.</li>
                  <li>Verify the Research Analyst's valid registration certificate and SEBI registration number.</li>
                  <li>Cross-check SEBI's list of registered Research Analysts.</li>
                  <li>Read all disclosures in research reports before making investment decisions.</li>
                  <li>Make all payments to the Research Analyst through banking channels and retain duly signed receipts with transaction details.</li>
                  <li>Before investing in securities or public offers, review the research recommendations provided.</li>
                  <li>Ask questions and clarify doubts with your Research Analyst before acting on any recommendations.</li>
                  <li>Report to SEBI if any Research Analyst offers assured or guaranteed returns.</li>
                </ul>
              </div>
              <div className={styles.donts}>
                <h3>Don'ts</h3>
                <ul>
                  <li>Do not provide funds to the Research Analyst for investment.</li>
                  <li>Avoid falling prey to misleading advertisements or market rumors.</li>
                  <li>Do not get influenced by limited-time discounts, incentives, gifts, or other promotional offers by Research Analysts.</li>
                  <li>Never share your trading and demat account login credentials or passwords with any Research Analyst.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Escalation Matrix</h2>
          <div className={styles.content}>
            <CommonTable 
              columns={escalationColumns}
              data={escalationData}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}

export default InvestorCharter;