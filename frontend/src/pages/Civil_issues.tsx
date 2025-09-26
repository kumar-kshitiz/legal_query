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
    question: "What types of issues fall under civil and personal matters?",
    answer:
      "Civil and personal legal matters typically include disputes related to property issues (ownership, partition, inheritance), family and matrimonial disputes (divorce, custody, maintenance), domestic violence, contract breaches, recovery of personal loans, wills and succession, landlord-tenant conflicts, and consumer grievances.",
  },
  {
    question: "I am a victim of domestic violence. Where can I seek help?",
    answer:
      "You can approach the police, women’s helplines, NGOs, or family courts for protection and legal remedies.",
  },
  {
    question: "Can I claim maintenance from my spouse or parents?",
    answer:
      "Yes, under Indian law, spouses and children can claim maintenance from family members in certain situations.",
  },
  {
    question: "What is the process for obtaining child custody?",
    answer:
      "Child custody is determined by the court based on the welfare of the child, considering financial stability and emotional well-being.",
  },
  {
    question: "Can I file a case against someone who is not repaying a personal loan?",
    answer:
      "Yes, you can file a civil suit for recovery of money or initiate proceedings under relevant sections of the law.",
  },
];

export default function CivilDisputePage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const navigate = useNavigate();

    const handleExploreServices = () => {
    navigate("/", { state: { scrollTo: "assistance" } });
  };

  const scrollToCivil = () => {
    const section = document.getElementById('About_Civil');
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
        {/* Text Content */}
        <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
          <h1 className="text-[#242F46] text-3xl sm:text-5xl lg:text-[70px] font-bold mb-6 leading-tight font-['Segoe UI'] whitespace-normal lg:whitespace-nowrap">
            Your Rights in Civil <br className="hidden lg:block" /> Disputes Start Here
          </h1>

          <p className="text-[#5A6F81] text-sm sm:text-base md:text-lg lg:text-[22px] mb-10 font-['Kumbh-Sans'] leading-relaxed whitespace-normal lg:whitespace-nowrap">
            Not all legal problems are corporate. Get clarity on personal conflicts 
            <br className="hidden lg:block" /> like property, harassment, or family disputes.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 font-['Segoe_UI'] mb-10">
            <Button
              variant="Sec_LearnMore"
              className="px-12 py-2 text-sm sm:text-base"
              onClick={scrollToCivil}
            >
              Learn More
            </Button>
            <Button
              variant="Explore"
              className="px-6 py-2 text-sm sm:text-base"
              onClick={handleExploreServices}
            >
              Explore Services
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center lg:justify-start">
          <img
            src="pana.png"
            alt="Legal solutions illustration"
            className="max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[650px] xl:max-w-[750px] w-full h-auto lg:ml-20 xl:ml-30 lg:-mt-15"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-10 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7 px] rounded-xl p-6 md:p-10">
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
      <section id="About_Civil" className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 pb-16 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7 px] p-6 rounded-xl text-white leading-relaxed space-y-4">
          <p>
           Legal issues related to personal or civil matters can often feel overwhelming, especially when you are not sure where to begin. Be it problems with a landlord, confusion over property division, disagreements within a family, or concerns around marriage and divorce. These situations affect day-to-day life and peace of mind. People often hesitate to seek help either because they don’t know what their rights are or because the legal process seems too complicated and distant. That’s where this platform steps in. We help to break down the legal complexities and offer you a space to ask questions freely and without judgment.
          </p>
          <p>
            Through this section, you can get help with a range of civil and personal concerns such as inheritance, maintenance, domestic issues, consumer complaints, and more. You don’t need to know legal terms or procedures just explain your issue in your own words. Our team will go through your query and give you clear, practical guidance on what steps you can take next. Whether it’s just understanding your rights or figuring out if you need to go further, this platform is here to support you in taking that first step with confidence.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
