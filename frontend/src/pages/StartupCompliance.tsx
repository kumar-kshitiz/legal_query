import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from '../components/ui/Button';
import { useNavigate } from "react-router-dom";

export default function StartupCompliancePage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleExploreServices = () => {
    navigate("/", { state: { scrollTo: "assistance" } });
  };

  const scrollToStartup = () => {
    const section = document.getElementById('About_Startup');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      q: "What is the first legal step for starting a business in India?",
      a: "Choose a business structure (e.g., Private Limited Company, LLP, or Sole Proprietorship) and register with the Registrar of Companies (RoC) under the Companies Act, 2013 or the Limited Liability Partnership Act, 2008. Submit documents like the Memorandum of Association (MoA), Articles of Association (AoA), and proof of identity to obtain a Certificate of Incorporation along with other relevant documents.",
    },
    {
      q: "What is Startup India?",
      a: "Startup India is a government initiative to support startups through tax benefits, easier compliance, funding opportunities, and networking support.",
    },
    {
      q: "How do I register my startup under Startup India?",
      a: "You can register through the Startup India website by creating a profile, uploading required documents, and applying for recognition.",
    },
    {
      q: "What are the key eligibility criteria for Startup India recognition?",
      a: "Your company must be less than 10 years old, have an annual turnover below INR 100 crore, and work towards innovation, development, or improvement of products/services.",
    },
    {
      q: "Is it mandatory to register a startup with Startup India?",
      a: "No, registration is not mandatory, but it provides benefits like tax exemptions, funding support, and easier compliance.",
    },
  ];

  return (
    <div className="min-h-screen bg-legal text-white">
      <Navbar />
      <div className="pt-[60px]" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-10">
        {/* Left Side - Text */}
        <div className="text-center lg:text-left">
          <h1 className="text-[#242F46] text-3xl sm:text-5xl lg:text-[70px]  font-bold mb-6 leading-tight font-['Segoe UI'] whitespace-nowrap">
            Startup Compliance <br /> Made Simple
          </h1>
          <p className="text-[#5A6F81]
             text-sm sm:text-base md:text-lg lg:text-[22px]
             mb-10 font-['Kumbh-Sans'] leading-relaxed
             whitespace-normal lg:whitespace-nowrap md:whitespace-nowrap">
            Starting up is exciting — but legal compliance can be confusing.
            <br className="hidden sm:block" />
            We're here to simplify the legal side of your startup journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 font-['Segoe_UI'] mb-10">
            <Button variant="Sec_LearnMore" className="px-12 py-2 text-sm sm:text-base" onClick={scrollToStartup}>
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
            src="Startup.png"
            alt="Startup Compliance Illustration"
            className="max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[650px] xl:max-w-[750px] w-full h-auto lg:ml-10 xl:ml-25"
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

      {/* Info Section */}
      <section id="About_Startup" className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 pb-16 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7px] p-6 rounded-xl text-white leading-relaxed space-y-4">
          <p>
            Startups in India have seen rapid growth over the past decade,
            thanks to increased innovation, digital adoption, and government
            initiatives like the Startup India scheme. However, starting and
            running a business involves more than just a good idea. It requires
            careful attention to legal compliance. From choosing the right
            structure, like a private limited company, LLP, or partnership, to
            meeting eligibility criteria for recognition, startups must follow
            various laws under the Companies Act, Income Tax Act, GST laws, and
            labor regulations. Other key steps include registering the business,
            securing licenses, protecting intellectual property, and filing
            regular tax and company law returns.
          </p>
          <p>
            Many new entrepreneurs find these legal requirements confusing and
            challenging to manage, especially while focusing on building their
            core business. This platform is here to help simplify that process.
            If you have a legal query related to your startup such as company
            registration, funding agreements, tax issues, or compliance filings,
            you can submit it here and get clear, timely guidance. Our goal is
            to support startups with the right legal direction, so they can stay
            compliant and focus on growing their venture with confidence.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
