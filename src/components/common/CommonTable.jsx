import React from 'react';
import styles from '../../pages/More/InvestorCharter.module.css';

const CommonTable = ({ data, columns }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.escalationTable}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column, colIndex) => (
                <td key={colIndex} data-label={column}>
                  {row[column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommonTable; 