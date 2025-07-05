import React, { useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';

const scrollToAssistance = () => {
  const section = document.getElementById('assistance');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};

export default function LegalSolutionsPage() {
  const scrollRef = useRef(null);
  const navigate = useNavigate();


  const scrollLeft = () => {
    if (scrollRef.current) {
      ({
        behavior: 'smooth',
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      ({
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#20A39E] via-[#0A1632] to-[#33405B]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 py-20 font-['Segoe_UI']">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-left">
            <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              Bringing Legal Clarity to Everyone
            </h1>
            <p className="text-white opacity-50 text-base md:text-lg mb-8">
              Professional legal guidance, startup compliance support, and accessible justice for all. Get expert help navigating India's legal landscape with confidence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="solid" className=" w-44 h-14 text-base" onClick={scrollToAssistance}>
                Explore Services
              </Button>
              <Button variant="outline" className="w-44 h-14 text-base " onClick={() => navigate('/ask-query')}>
                Ask a Query
              </Button>

            </div>
          </div>
          <div className="flex-1">
            <img
              src="Home1.png"
              alt="Legal solutions illustration"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      <section id="assistance" className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-white text-3xl md:text-4xl font-bold mb-12 font-['Segoe_UI']">
          Our Assistance
        </h2>
        <div className="relative">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white text-[#0A1632] p-3 rounded-full shadow-lg hidden md:flex items-center justify-center hover:scale-107"
          >
            <FaArrowLeft className="w-6 h-6 " />
          </button>

          <div
            ref={scrollRef}
            className="overflow-x-auto scroll-smooth snap-x snap-mandatory flex gap-6 w-full pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[
              {
                title: 'Startup Compliance',
                desc: 'Get complete support for legal registrations, documentation, and compliance to launch your startup smoothly.',
                button: 'Get Startup Help',
              },
              {
                title: 'Legal Aid & Access',
                desc: 'We provide free or affordable legal assistance to ensure everyone has access to justice.',
                button: 'Request Legal Aid',
              },
              {
                title: 'Dispute Resolution',
                desc: 'Resolve disputes quickly and efficiently through our mediation and arbitration services—no courtroom needed.',
                button: 'Resolve a Dispute',
              },
              {
                title: 'Common Legal Issues',
                desc: 'We help you tackle everyday legal matters like rental agreements, contracts, consumer issues, and more.',
                button: 'Solve Legal Issues',
              },
              {
                title: 'IPR Protection',
                desc: 'Protect your intellectual property with our expert guidance on copyright, trademarks, and patents.',
                button: 'Protect Your IP',
              },
              {
                title: 'Expert Consultation',
                desc: 'Book a session with our legal experts for clear, practical advice tailored to your needs.',
                button: 'Book a Session',
              },
            ].map((item, index) => (
              <div key={index} className="shrink-0 snap-start">
                <Card className="bg-gradient-to-b from-[#005F9675] to-[#A4A9AD45] w-80 md:w-96 h-auto">
                  <CardContent className="p-6 font-['Poppins'] font-bold">
                    <h3 className="text-white text-xl md:text-2xl lg:text-3xl mb-4 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-white opacity-75 text-sm md:text-base mb-6">
                      {item.desc}
                    </p>
                    <Button variant="secondary" className="w-full text-sm md:text-base">
                      {item.button}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white text-[#0A1632] p-3 rounded-full shadow-lg hidden md:flex items-center justify-center hover:scale-107"
          >
            <FaArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 text-left font-['Segoe_UI']">
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-6">
              About Our Platform
            </h2>
            <p className="text-white opacity-50 text-base md:text-lg mb-8">
              Our platform provides accessible legal resources, guidance, and support for individuals, startups, and vulnerable populations, while also serving as a practical learning environment for law students.
            </p>
            <Button variant="third" className="w-40 h-12 text-sm md:text-base">
              Learn More
            </Button>
          </div>
          <div className="flex-1">
            <img
              src="Home2.png"
              alt="About our legal platform"
              className="w-full h-auto rounded-lg shadow-xl object-cover"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
