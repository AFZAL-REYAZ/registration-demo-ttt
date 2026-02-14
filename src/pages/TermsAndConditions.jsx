import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Terms & Conditions for Olympiad Registration and Payment
        </h1>

        <div className="space-y-6 text-gray-700 leading-relaxed text-sm md:text-base">

          <Section
            title="1. Acceptance of Terms"
            content={[
              "By registering and making the payment, the candidate and/or parent or guardian confirms that they have read, understood, and agreed to all the terms and conditions mentioned herein."
            ]}
          />

          <Section
            title="2. Eligibility"
            content={[
              "The Olympiad is open to students as per the eligibility criteria specified on the official website or brochure.",
              "It is the responsibility of the applicant to ensure eligibility before registration.",
              "No refund will be provided if the candidate is later found ineligible."
            ]}
          />

          <Section
            title="3. Registration Details"
            content={[
              "All details entered during registration must be accurate, complete, and correct.",
              "The organizing body will not be responsible for issues arising due to incorrect information such as name, class, category, email ID, phone number, contact details, country of residence or any other information.",
              "Requests for correction after successful payment may not be entertained."
            ]}
          />

          <Section
            title="4. Payment and Fees"
            content={[
              "The registration fee, once paid, is non-refundable and non-transferable under any circumstances.",
              "Fees include applicable taxes, gateway charges, or international transaction charges where relevant.",
              "The organizing body is not responsible for any additional charges levied by banks, payment gateways, or foreign exchange providers."
            ]}
          />

          <Section
            title="5. Failed or Duplicate Payments"
            content={[
              "In case of a failed transaction where the amount is debited but registration is not confirmed, the candidate must contact the payment gateway or their bank.",
              "The organizing body shall not be responsible for such transaction failures.",
              "If duplicate payments are made, refund (if any) will be processed after verification and deduction of applicable charges.",
              "Refund processing time cannot be guaranteed."
            ]}
          />

          <Section
            title="6. Exam Schedule and Format"
            content={[
              "The Olympiad schedule, format, syllabus, and rules will be communicated through official channels only.",
              "The organizing body reserves the right to modify exam details due to unforeseen circumstances.",
              "Such changes shall not entitle the candidate to any refund."
            ]}
          />

          <Section
            title="7. Use of Technology"
            content={[
              "Candidates must ensure access to stable internet and compatible device for online exams.",
              "The organizing body shall not be responsible for technical issues due to device malfunction, internet failure, power outages, or regional restrictions."
            ]}
          />

          <Section
            title="8. Unfair Means and Disqualification"
            content={[
              "Any form of cheating, impersonation, or unfair means will result in immediate disqualification.",
              "The decision of the organizing body shall be final and binding.",
              "Disqualification will not entitle the candidate to a refund."
            ]}
          />

          <Section
            title="9. Results and Evaluation"
            content={[
              "Results declared by the organizing body shall be final.",
              "No requests for re-evaluation or modification will be entertained unless explicitly stated."
            ]}
          />

          <Section
            title="10. Certificates, Awards, and Recognition"
            content={[
              "Certificates, rankings, awards, or prizes will be issued as per defined rules.",
              "The organizing body reserves the right to change award distribution without prior notice."
            ]}
          />

          <Section
            title="11. Data Privacy and Communication"
            content={[
              "Personal data is shared voluntarily for registration purposes.",
              "By registering, candidates agree to receive communication via email, SMS, WhatsApp, or other channels.",
              "Data may be shared with third parties for exam operations or legal compliance."
            ]}
          />

          <Section
            title="12. International Participants"
            content={[
              "International participants must ensure compliance with local laws.",
              "Any legal restriction in candidate's country is not responsibility of the organizing body."
            ]}
          />

          <Section
            title="13. Limitation of Liability"
            content={[
              "The organizing body shall not be liable for indirect or consequential damages.",
              "Maximum liability shall be limited to the registration fee paid."
            ]}
          />

          <Section
            title="14. Governing Law and Jurisdiction"
            content={[
              "These terms shall be governed by the laws of India.",
              "Disputes shall be subject to exclusive jurisdiction of courts in Delhi, India."
            ]}
          />

          <Section
            title="15. Final Authority"
            content={[
              "The organizing body reserves the right to amend terms at any time.",
              "The decision of the organizing body shall be final in all matters."
            ]}
          />

        </div>

        {/* Checkbox Statement */}
        <div className="mt-10 p-6 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="font-semibold text-gray-800">
            Declaration:
          </p>
          <p className="text-sm mt-2">
            I have read, understood, and agree to the Terms & Conditions of the Olympiad and confirm that all details provided are accurate and correct.
          </p>
        </div>

      </div>
    </div>
  );
};

const Section = ({ title, content }) => (
  <div>
    <h2 className="font-semibold text-lg text-gray-800 mb-2">
      {title}
    </h2>
    <ul className="list-disc ml-6 space-y-2">
      {content.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
);

export default TermsAndConditions;
