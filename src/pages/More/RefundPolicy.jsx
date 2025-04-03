import React from "react";

const RefundPolicy = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-800 to-blue-900 text-gray-300 min-h-screen !p-8 mt-4">
      <div className="max-w-4xl !mx-auto bg-[#151a27]/60 !p-6 rounded-2xl shadow shadow-lg border border-gray-700">
        <h1 className="text-3xl font-bold text-[#3cef43] text-center !mb-6">
          Refund and Cancellation Policy
        </h1>
        <p className="text-gray-400 text-center !mb-6">
          We prioritize transparency and compliance with RBI-mandated guidelines
          regarding refunds and cancellations. Please review our policy before
          making a purchase.
        </p>
        
        <h2 className="text-2xl font-semibold text-[#6aff41] !mb-4">Refund Policy</h2>
        <ul className="list-disc list-inside !space-y-2">
          <li>Refund requests must be made within <span className="text-[#3cef43]">7 days</span> of purchase.</li>
          <li>Applicable only for first-time purchases of a course/webinar/service.</li>
          <li>Minimum <span className="text-[#3cef43]">50% completion</span> of the course/webinar/service is required.</li>
          <li>No refunds for downloadable resources, tools, or bonus materials.</li>
          <li>Discounted, bundled, or promotional purchases are non-refundable.</li>
        </ul>
        
        <h3 className="text-xl font-semibold text-[#6aff41] !mt-6">Refund Request Process</h3>
        <ol className="list-decimal list-inside !space-y-2">
          <li>Email <span className="text-[#3cef43]">support@dilsetrader.in</span> with the subject line "Refund Request – [Course/Service Name]".</li>
          <li>Provide order details (Transaction ID, email, mobile number, receipt).</li>
          <li>Clearly state the reason for the refund request.</li>
        </ol>
        
        <h3 className="text-xl font-semibold text-[#6aff41] !mt-6">Non-Refundable Circumstances</h3>
        <ul className="list-disc list-inside !space-y-2">
          <li>Refund requests made after <span className="text-[#3cef43]">7 days</span> of the transaction.</li>
          <li>Failure to complete at least <span className="text-[#3cef43]">50%</span> of the course/webinar/service.</li>
          <li>Requests citing financial problems or time constraints.</li>
        </ul>
        
        <h2 className="text-2xl font-semibold text-[#6aff41] !mt-8">Cancellation Policy</h2>
        <p className="!mb-4">Once a course/webinar/service is purchased, it <span className="text-[#3cef43]">cannot be canceled</span>, unless eligible for a refund.</p>
        
        <h3 className="text-xl font-semibold text-[#6aff41]">Subscription or Recurring Payments</h3>
        <ul className="list-disc list-inside !space-y-2">
          <li>Subscriptions can be canceled anytime before the next billing cycle.</li>
          <li>Email <span className="text-[#3cef43]">support@dilsetrader.in</span> with "Subscription Cancellation Request" at least <span className="text-[#3cef43]">48 hours before renewal</span>.</li>
          <li>No refunds for partial usage of a subscription.</li>
        </ul>
        
        <h3 className="text-xl font-semibold text-[#6aff41] !mt-6">Compliance Statement</h3>
        <p className="text-gray-400">
          We adhere to <span className="text-[#3cef43]">Reserve Bank of India (RBI) regulations</span> regarding digital payments
          and refunds. All refund and cancellation requests undergo proper verification to ensure compliance.
        </p>
        
        <p className="text-center !mt-6 text-gray-400">
          For further assistance, contact <span className="text-[#3cef43]">support@dilsetrader.in</span>
        </p>
      </div>
    </div>
  );
};

export default RefundPolicy;
