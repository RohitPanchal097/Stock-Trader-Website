import { div } from 'framer-motion/client';
import React from 'react';
import styles from './InvestorCharter.module.css';
import { Container } from 'react-bootstrap';

function CustomerGrievances() {


  return (

    <div className={styles.charterContainer}>
      <Container fluid>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}> Customer Grievances</h1>
            <div className={styles.ornament}></div>
          </div>
        </div>

{/* container-1  */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>A. Contact Information</h2>
          <div className={styles.content}>
            <div className={styles.visionBox}>
              <h3 className={styles.subSectionTitle}>In case of any complaints or queries, you may contact Dil Se Trader at:</h3>
              <div className="flex py-2"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                 </svg>
                <a href="mailto:support@dilsetrader.in" className="text-gray-200 hover:underline">support@dilsetrader.in</a>
                </div>
                <div className="flex  py-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="!h-5 w-5 !mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2!h-1C9.716 21 3 14.284 3 6V5z" />
               </svg>
               <span> +91 9997771334</span>
                </div>
                
            </div>
            
          </div>
        </div>
{/* container-2  */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>B. SEBI Grievance Redressaln</h2>
          <div className={styles.content}>
            <div className={styles.visionBox}>
              <h3 className={styles.subSectionTitle}> If you are not satisfied with our response, you can lodge your grievances with SEBI:</h3>
              <div className="flex  py-2"><svg xmlns="http://www.w3.org/2000/svg" className="!h-5 !w-5 !mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
               <a href="https://scores.sebi.gov.in/scores/ComplaintRegistration.html" className="text-gray-200 hover:underline mb-4">SEBI Complaints Redress System (SCORES)</a>
                </div>
                <div className="">
                <p className="!mb-2 text-gray-400">
               For any queries, feedback, or assistance, please contact SEBI’s Toll-Free Helpline:
             </p>
             <p className="!mb-2 text-gray-400 !mb-4">
               1800 22 7575 / 1800 266 7575
             </p>
             <p className="!mt-2 text-gray-400">
               SCORES can be accessed through mobile applications:
             </p>
             <p className="flex items-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="!h-5 !w-5 !mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m-8 4v10" />
               </svg>
               <a href="https://scores.sebi.gov.in/scores/DownloadMobileApps.html" className="text-gray-200 hover:underline">Download SEBI SCORES App</a>
             </p>
                </div>
                
            </div>
            
          </div>
        </div>
{/* container-3  */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>C. Online Dispute Resolution</h2>
          <div className={styles.content}>
            <div className={styles.visionBox}>
              <h3 className={styles.subSectionTitle}>In case of any complaints or queries, you may contact Dil Se Trader at:</h3>
              <div className="space-y-4">
            <p className="text-gray-400  py-2">
              The ODR Portal is also available if you are unsatisfied with the response. Please refer to SEBI Circular No. SEBI/HO/OIAE/OIAE_AD-1/P/Cir/2023/131 dated July 31, 2023, on “Online Resolution of Disputes in the Indian Securities Market.”
            </p>
            <p className="!mb-2 text-gray-400  py-2">
              The common Online Dispute Resolution Portal (ODR Portal), which offers conciliation and online arbitration for resolving disputes in the Indian Securities Market, can be accessed via the following link:
            </p>
            <p className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="!h-5 !w-5 !mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m-6 0v6m4-2l-5 5" />
              </svg>
              <a href="https://smartodr.in/" className="text-blue-600 hover:underline">ODR Portal</a>
            </p>
          </div>
                
            </div>
            
          </div>
        </div>

        </Container>
    </div>
    



      
  );
}

export default CustomerGrievances;
