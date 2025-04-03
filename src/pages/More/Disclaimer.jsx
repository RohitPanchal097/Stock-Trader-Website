import React from 'react';

const Disclaimer = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-800 to-blue-900 text-gray-300 !min-h-screen flex flex-col items-center !py-10 !px-6">
      {/* Header Section */}
      <div className="w-full max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-white">Gokul Chhabra</h1>
        <p className="text-gray-400 !mt-1">
          SEBI Registered Research Analyst{' '}
          <span className="text-[#6aff41]">INH000014827</span>
        </p>
      </div>

      {/* Disclaimer Box */}
      <div className="w-full !max-w-4xl bg-[#151a27]/80 !p-8 rounded-2xl shadow-lg border border-gray-700 !mt-6">
        <h1 className="text-3xl font-bold text-[#3cef43] text-center !mb-4 uppercase tracking-wider">
          Disclaimer
        </h1>
        <p className="text-gray-400 text-center !mb-6 italic">
          Please read the following carefully before proceeding.
        </p>

        {/* Disclaimer Content */}
        <ol className="list-decimal list-inside !space-y-4 text-lg text-gray-300">
          <li>Investments in the securities market are subject to market risks. Read all related documents carefully before investing.</li>
          <li>Registration granted by SEBI and certification from NISM do not guarantee performance or assure returns to investors.</li>
          <li>The fee is paid for research recommendations and is <span className="text-red-400 font-semibold">non-refundable</span>.</li>
          <li>We do not provide guaranteed profits, fixed returns, or operate on a profit-sharing model.</li>
          <li>Images used are for illustrative purposes only.</li>
          <li>We are not responsible for any financial losses incurred.</li>
          <li>Please consult an investment advisor before trading. Trade only as per your risk profile.</li>
          <li>Trading in options is highly volatile. By using our services, you acknowledge the associated risks.</li>
          <li>Testimonials shared by clients are personal opinions and do not guarantee future performance.</li>
          <li>All recommendations are confidential and for paid members only. Unauthorized distribution is legally actionable.</li>
          <li>Recommendations should not be the sole basis for investment decisions. Always seek professional advice before trading.</li>
          <li>For queries, email <a href="mailto:support@dilsetrader.in" className="text-[#6aff41] underline">support@dilsetrader.in</a> with your registered phone number.</li>
          <li>Reports based on technical and derivative analysis study price charts and market movements rather than company fundamentals.</li>
          <li>The research analyst, entity, or associates do not hold financial interests in the subject company.</li>
          <li>The research analyst or associates do not own 1% or more securities of the subject company.</li>
          <li>The research analyst or associates do not have any material conflict of interest at the time of publication.</li>
          <li>No compensation has been received from the subject company in the past 12 months.</li>
          <li>The research analyst or associates have not co-managed a public offering for the subject company in the past 12 months.</li>
          <li>No compensation has been received for investment banking, brokerage, or merchant banking services.</li>
          <li>No compensation has been received for non-banking services in the past 12 months.</li>
          <li>No benefits have been received from third parties related to this research report.</li>
          <li>The research analyst has not been engaged in market-making activities for the subject company.</li>
          <li>The research analyst has never served as an officer, director, or employee of the subject company.</li>
          <li>The research analyst does not have any material conflict of interest at the time of publishing this research.</li>
        </ol>

        {/* Contact Section */}
        <div className="!mt-8 text-center">
          <p className="text-lg">For any queries, contact us at:</p>
          <p className="text-[#6aff41] font-semibold !mt-2">
            <a href="mailto:support@dilsetrader.in" className="underline">
              support@dilsetrader.in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
