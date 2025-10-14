import React, { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import { Button } from '../components/ui/Button';
import { useNavigate } from "react-router-dom";
import { fetchFAQs, type FAQ } from '../lib/faq.api';

export default function CivilDisputePage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Fetch FAQs from API
  useEffect(() => {
    const fetchCivilFAQs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch FAQs with category filter for "Common Legal issues"
        const data = await fetchFAQs({
          category: "Common Legal issues",
          status: "published"
        });
        
        setFaqs(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while loading FAQs');
        console.error('Error fetching FAQs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCivilFAQs();
  }, []);

  const handleExploreServices = () => {
    navigate("/", { state: { scrollTo: "assistance" } });
  };

  const scrollToCivil = () => {
    const section = document.getElementById('About_Civil');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRetry = () => {
    window.location.reload();
  };

  // Render loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-legal text-white">
        <Navbar />
        <div className="pt-[60px] flex justify-center items-center min-h-[50vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-white">Loading FAQs...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="min-h-screen bg-legal text-white">
        <Navbar />
        <div className="pt-[60px] flex justify-center items-center min-h-[50vh]">
          <div className="text-center">
            <p className="text-red-400 mb-4">Error loading FAQs: {error}</p>
            <Button
              variant="Explore"
              onClick={handleRetry}
            >
              Try Again
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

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
            Frequently Asked Questions
          </h2>
          
          {faqs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-[#F2F2F2]">No FAQs available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className="divide-y divide-[#D3D3D3]">
              {faqs.map((faq, idx) => (
                <div key={faq._id} className="py-4">
                  <button
                    onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                    className="w-full flex justify-between items-center text-left font-semibold text-white text-sm sm:text-base md:text-lg hover:bg-[#ffffff10] transition-colors rounded-lg p-2"
                  >
                    <span>{idx + 1}. {faq.question}</span>
                    <span className="ml-4 flex-shrink-0">{openFAQ === idx ? "▲" : "▼"}</span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openFAQ === idx ? "max-h-96 mt-2" : "max-h-0"
                    }`}
                  >
                    <p className="text-[#F2F2F2] text-sm sm:text-base leading-relaxed p-2">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Legal Info Section */}
      <section id="About_Civil" className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 pb-16 font-['Poppins']">
        <div className="max-w-5xl mx-auto bg-[#0000007A] backdrop-blur-[29.7 px] p-6 rounded-xl text-white leading-relaxed space-y-4">
          <p>
           Legal issues related to personal or civil matters can often feel overwhelming, especially when you are not sure where to begin. Be it problems with a landlord, confusion over property division, disagreements within a family, or concerns around marriage and divorce. These situations affect day-to-day life and peace of mind. People often hesitate to seek help either because they don't know what their rights are or because the legal process seems too complicated and distant. That's where this platform steps in. We help to break down the legal complexities and offer you a space to ask questions freely and without judgment.
          </p>
          <p>
            Through this section, you can get help with a range of civil and personal concerns such as inheritance, maintenance, domestic issues, consumer complaints, and more. You don't need to know legal terms or procedures just explain your issue in your own words. Our team will go through your query and give you clear, practical guidance on what steps you can take next. Whether it's just understanding your rights or figuring out if you need to go further, this platform is here to support you in taking that first step with confidence.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}