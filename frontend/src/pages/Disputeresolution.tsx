import React, { useState } from 'react';
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import { Button } from '../components/ui/Button';
import { useNavigate } from "react-router-dom";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "Can I go for ADR if my case is already pending in court?",
    answer:
      "Yes. Courts in India often encourage parties to explore Alternative Dispute Resolution (ADR) methods like mediation, conciliation, or arbitration even after a case is filed. If a settlement is reached, the court records it and the dispute is resolved without a full trial.",
  },
  {
    question: "How can I solve my dispute if I don't want to go to court?",
    answer:
      "You can choose ADR methods like mediation, conciliation, arbitration, or Lok Adalats for quick and cost-effective resolution.",
  },
  {
    question: "What is Alternative Dispute Resolution(ADR) and how does it differ from going to court?",
    answer:
      "ADR includes mediation, arbitration, etc. It is faster, cheaper, private, and less formal than lengthy court litigation.",
  },
  {
    question: "How does the mediation process work?",
    answer:
      "A neutral mediator helps both parties talk, negotiate, and find a settlement. If they agree, it’s written and may be binding.",
  },
  {
    question: "What happens if we can't reach an agreement in mediation?",
    answer:
      "If mediation fails, parties can try arbitration or go to court. Mediation talks stay confidential and aren’t used in trial.",
  },
];

export default function DisputeResolutionPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const navigate = useNavigate();
  
    const handleExploreServices = () => {
      navigate("/", { state: { scrollTo: "assistance" } });
    };

    const scrollToDispute = () => {
    const section = document.getElementById('About_Dispute');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-legal text-white">
      <Navbar />
      <div className="pt-[60px]" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-10">
        <div className="text-center lg:text-left">
          <h1 className="text-[#242F46] text-3xl sm:text-5xl lg:text-[70px] font-bold mb-6 leading-tight font-['Segoe UI'] whitespace-normal lg:whitespace-nowrap">
            Facing a Legal <br className="hidden lg:block" /> Conflict?
          </h1>

          <p className="text-[#5A6F81] text-sm sm:text-base md:text-lg lg:text-[22px] mb-10 font-['Kumbh-Sans'] leading-relaxed whitespace-normal lg:whitespace-nowrap">
            Get clarity on your legal conflicts. From property disputes to 
            <br className="hidden lg:block" /> workplace issues — we’ll guide you toward the right resolution path.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 font-['Segoe_UI'] mb-10">
            <Button variant="Sec_LearnMore" className="px-12 py-2 text-sm sm:text-base" onClick={scrollToDispute}>
              Learn More
            </Button>
            <Button variant="Explore" className="px-6 py-2 text-sm sm:text-base" onClick={handleExploreServices}>
              Explore Services
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-start">
          <img
            src="pana.png"
            alt="Legal solutions illustration"
            className="max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[650px] xl:max-w-[750px] w-full h-auto lg:ml-20 xl-ml-35 -mt-15"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-10 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7px] rounded-xl p-6 md:p-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white">
            FAQs
          </h2>
          <div className="divide-y divide-[#D3D3D3]">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full flex justify-between items-center text-left font-semibold text-white text-sm sm:text-base md:text-lg"
                >
                  <span>{idx + 1}. {faq.question}</span>
                  <span className="ml-4">{openFAQ === idx ? "▲" : "▼"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFAQ === idx ? "max-h-40 mt-2" : "max-h-0"}`}>
                  <p className="text-[#F2F2F2] text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Info Section */}
      <section id="About_Dispute"className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 pb-16 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7px] p-6 rounded-xl text-white leading-relaxed space-y-4">
          <p>
            Disputes are a common part of personal, professional, and commercial life. Whether it’s a disagreement over a contract, a landlord-tenant issue, family-related conflict, or a workplace matter, resolving disputes legally can often feel overwhelming. In India, the formal justice system includes civil courts, tribunals, and other legal forums, but the process can be time-consuming and expensive. To ease the burden, alternative methods like mediation, conciliation, and arbitration are increasingly being promoted for quicker, cost-effective resolutions.
          </p>
          <p>  
            This platform offers guidance to help you understand your rights, options, and the legal path best suited for resolving your issue. If you are facing a dispute, whether related to property, money, employment, or any other civil matter. You can submit your query here. We will help you understand whether legal action, negotiation, or alternative resolution methods are appropriate in your case. Our aim is to make dispute resolution less intimidating and more accessible, especially for those who may not know where to begin.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
