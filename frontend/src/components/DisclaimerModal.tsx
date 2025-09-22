import React, { useState } from "react";

type DisclaimerModalProps = {
  onAccept: () => void;
};

export default function DisclaimerModal({ onAccept }: DisclaimerModalProps) {
  const [checked, setChecked] = useState(false);

  const handleAccept = () => {
    if (checked) {
      onAccept();
    } else {
      alert("Please check the box before continuing.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-['kumbh_sans']">
      <div className="bg-[#4F5A71] text-white rounded-lg shadow-2xl w-full max-w-3xl sm:max-w-4xl md:max-w-5xl border border-gray-600 overflow-y-auto max-h-[90vh] scrollbar-hide">
        {/* White Header Bar */}
        <div className="bg-white text-gray-900 px-2 rounded-t-lg border-b border-gray-300 ">
          <h1 className="text-[14px] sm:text-sm font-semibold">Disclaimer</h1>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">
          <h2 className="text-xl sm:text-3xl font-semibold mb-4">
            Terms of Use & Disclaimer
          </h2>
          <ul className="list-disc list-outside pl-5 space-y-2 text-xs sm:text-sm md:text-base leading-relaxed">
            <li>
              Advisory Nature: All responses provided on this website are for
              informational and educational purposes only and should not be
              considered as professional legal advice.
            </li>
            <li>
              No Lawyer–Client Relationship: Using this website does not create
              any attorney–client or consultant–client relationship.
            </li>
            <li>
              Independent Verification: Users are advised to consult a qualified
              professional or authority before taking any action based on the
              information provided here.
            </li>
            <li>
              No Liability: The website and its contributors are not liable for
              any direct, indirect, incidental, or consequential damages arising
              from the use of the information.
            </li>
            <li>
              Accuracy Not Guaranteed: While efforts are made to keep the
              information accurate and updated, we do not guarantee
              completeness, reliability, or applicability in every case.
            </li>
            <li>
              User Responsibility: Any reliance placed on responses is strictly
              at the user’s own risk.
            </li>
            <li>
              Third–Party Links: If the website contains references or links to
              external sources, we are not responsible for their content or
              accuracy.
            </li>
          </ul>


          {/* Checkbox */}
          <div className="mt-6 flex items-start sm:items-center">
            <input
              type="checkbox"
              id="understand"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="mr-2 mt-1 sm:mt-0"
            />
            <label htmlFor="understand" className="text-xs sm:text-sm md:text-base">
              I understand this is just advice, not official legal guidance — and I’m okay to continue.
            </label>
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <button
                onClick={handleAccept}
                className="mt-6 bg-[#242F46B8] hover:bg-[#1A2235] text-white font-bold px-4 sm:px-6 py-2 rounded shadow-md transition text-xs sm:text-sm md:text-base"
              >
                Agree & Continue
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
