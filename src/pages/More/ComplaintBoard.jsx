import React from 'react';
import style from './ComplaintBoard.module.css';
import styles from '../../components/common/CommonTable.module.css';
import { Container } from 'react-bootstrap';
import CommonTable from '../../components/common/CommonTable';

const ComplaintBoard = () => {
  const complaintStatusColumns = [
    'SR. No.',
    'Received from',
    'Pending at the end of last month',
    'Received',
    'Resolved',
    'Total Pending',
    'Pending Complaints > 3 Months',
    'Average Resolution Time (in days)'
  ];

  const complaintStatusData = [
    {
      'SR. No.': '1',
      'Received from': 'Directly From Investors',
      'Pending at the end of last month': '0',
      'Received': '0',
      'Resolved': '0',
      'Total Pending': '0',
      'Pending Complaints > 3 Months': '0',
      'Average Resolution Time (in days)': '0'
    },
    {
      'SR. No.': '2',
      'Received from': 'SEBI Scores',
      'Pending at the end of last month': '0',
      'Received': '0',
      'Resolved': '0',
      'Total Pending': '0',
      'Pending Complaints > 3 Months': '0',
      'Average Resolution Time (in days)': '0'
    },
    {
      'SR. No.': '3',
      'Received from': 'Other Sources (if any)',
      'Pending at the end of last month': '0',
      'Received': '0',
      'Resolved': '0',
      'Total Pending': '0',
      'Pending Complaints > 3 Months': '0',
      'Average Resolution Time (in days)': '0'
    },
    {
      'SR. No.': '',
      'Received from': 'Grand Total',
      'Pending at the end of last month': '0',
      'Received': '0',
      'Resolved': '0',
      'Total Pending': '0',
      'Pending Complaints > 3 Months': '0',
      'Average Resolution Time (in days)': '0'
    }
  ];

  const trendColumns = [
    'SR. No.',
    'Year',
    'Carried Forward From Previous Year',
    'Received',
    'Resolved',
    'Total Pending'
  ];

  const trendData = [
    {
      'SR. No.': '1',
      'Year': '2022-2023',
      'Carried Forward From Previous Year': '00',
      'Received': '00',
      'Resolved': '00',
      'Total Pending': '00'
    },
    {
      'SR. No.': '2',
      'Year': '2023-2024',
      'Carried Forward From Previous Year': '00',
      'Received': '01',
      'Resolved': '01',
      'Total Pending': '00'
    },
    {
      'SR. No.': '3',
      'Year': '2024-2025',
      'Carried Forward From Previous Year': '00',
      'Received': '00',
      'Resolved': '00',
      'Total Pending': '00'
    },
    {
      'SR. No.': '',
      'Year': 'Grand Total',
      'Carried Forward From Previous Year': '00',
      'Received': '01',
      'Resolved': '01',
      'Total Pending': '00'
    }
  ];

  return (
    <div className={style.complaintContainer}>
      <Container fluid>
        <div className={style.header}>
          <div className={style.headerContent}>
            <h1 className={style.title}>Complaint Board</h1>
            <div className={style.ornament}></div>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.content}>
            <CommonTable 
              columns={complaintStatusColumns}
              data={complaintStatusData}
            />
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Trend of annual disposal of complaints</h2>
          <div className={styles.content}>
            <CommonTable 
              columns={trendColumns}
              data={trendData}
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ComplaintBoard;