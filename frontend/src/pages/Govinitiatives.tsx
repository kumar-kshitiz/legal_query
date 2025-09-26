import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from '../components/ui/Button';
import { useNavigate } from "react-router-dom";

export default function GovinitiativesPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleExploreServices = () => {
    navigate("/", { state: { scrollTo: "assistance" } });
  };

  const scrollToInitiatives = () => {
    const section = document.getElementById('About_Initiatives');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      q: "What are the main government schemes for legal assistance and where can I access them?",
      a: (
        <>
        The Government of India, through various ministries and agencies, has launched multiple schemes to provide free or affordable legal services to eligible individuals. Here are the key schemes: Central Legal Portals for All Schemes:
        <br />- National Legal Services Authority (NALSA): <a href= "https://nalsa.gov.in">https://nalsa.gov.in</a>
        <br />- Department of Justice– Access to Justice Division: <a href="https://doj.gov.in">https://doj.gov.in</a>
        <br />- Tele-Law: <a href = "https://www.tele-law.in">https://www.tele-law.in</a>
        <br />- Pro Bono Legal Portal: <a href = "https://probono-doj.gov.in">https://probono-doj.gov.in</a>
        <br />These portals provide scheme details, application forms, helplines, and contact directories.
        </>
      )
    },
    {
      q: " What is free legal aid and who is eligible for it in India?",
      a: "Free legal aid in India provides professional legal support to individuals who cannot afford it, ensuring access to justice for all. It is available to marginalized groups, including women, children, the elderly, disabled, and economically weaker sections.",
    },
    {
      q: " What is the Tele-Law scheme and how can I use it?",
      a: "The Tele-Law scheme is an initiative by the Indian government that connects citizens with legal experts via video conferencing, providing free legal advice and guidance. You can use it by visiting your nearest Common Service Centre (CSC), registering for a consultation, and getting legal assistance remotely from qualified lawyers.",
    },
    {
      q: "What is Nyaya Bandhu (Pro Bono Legal Services) initiative?",
      a: "The Nyaya Bandhu initiative is a pro bono legal services program in India where trained law students assist eligible individuals in understanding their legal rights, filing cases, and navigating the justice system under the guidance of practicing lawyers. It aims to make legal aid more accessible, especially for marginalized and economically weaker sections.",
    },
    {
      q: "What legal help is available for women under government schemes?",
      a: "Under government schemes, women can access free legal aid, counseling, and assistance in filing complaints or cases related to domestic violence, harassment, or discrimination. Programs like Nari Adalat, Sakhi Centres, and NALSA schemes ensure women receive legal guidance, representation, and support throughout the justice process.",
    },
    {
      q: "Are legal services provided for senior citizens in India?",
      a: "Yes, in India, senior citizens are entitled to free legal aid and assistance under schemes like NALSA, helping them address issues such as property disputes, pension rights, elder abuse, and guardianship, ensuring they can access justice without financial burden.",
    },
    {
      q: "What is the procedure to apply for free legal aid?",
      a: "To apply for free legal aid in India, you need to approach a Legal Services Authority office (at district, state, or national level) or a Common Service Centre (CSC), submit an application along with proof of eligibility (income certificate, disability certificate, etc.), and the authority will assign a qualified lawyer to provide free legal advice and representation.",
    },
  ];

  return (
    <div className="min-h-screen bg-legal text-white">
      <Navbar />
      <div className="pt-[60px]" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Side - Text */}
        <div className="text-center lg:text-left">
          <h1 className="text-[#242F46] text-3xl sm:text-5xl lg:text-[70px]  font-bold mb-6 leading-tight font-['Segoe UI'] whitespace-nowrap">
            Government <br /> Schemes & Legal <br />  Initiatives
          </h1>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 font-['Segoe_UI'] mb-10">
            <Button variant="Sec_LearnMore" className="px-12 py-2 text-sm sm:text-base" onClick={scrollToInitiatives}>
              Learn More
            </Button>
            <Button variant="Explore" className="px-6 py-2 text-sm sm:text-base" onClick={handleExploreServices}>
              Explore Services
            </Button>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center lg:justify-start">
          <img
            src="lawyer.png"
            alt="Startup Compliance Illustration"
            className="max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[650px] xl:max-w-[750px] w-full h-auto lg:ml-10 xl:ml-25"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="About_Initiatives" className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-10 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7px] rounded-xl p-6 md:p-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-white">
            FAQs
          </h2>

          <div className="divide-y divide-[#D3D3D3]">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                {/* Question */}
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full flex justify-between items-center text-left font-semibold text-white text-sm sm:text-base md:text-lg"
                >
                  <span>
                    {idx + 1}. {faq.q}
                  </span>
                  <span className="ml-4">
                    {openFAQ === idx ? "▲" : "▼"}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openFAQ === idx ? "max-h-40 mt-2" : "max-h-0"
                  }`}
                >
                  <p className="text-[#F2F2F2] text-sm sm:text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}