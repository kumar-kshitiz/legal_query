import React, { useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';

export default function LegalSolutionsPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToAssistance = () => {
    const section = document.getElementById('assistance');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -320,
        behavior: 'smooth',
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 320,
        behavior: 'smooth',
      });
    }
  };

  // Scroll when arriving from another page with state or hash
  useEffect(() => {
    const scrollTarget = location.state?.scrollTo || location.hash.replace('#', '');
    if (scrollTarget === 'assistance') {
      const section = document.getElementById('assistance');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  // Assistance items data
  const assistanceItems = [
    {
      title: 'Startup Compliance',
      desc: 'Get complete support for legal registrations, documentation, and compliance to launch your startup.',
      button: 'Get Startup Help',
      path: '/startup',
    },
    {
      title: 'Legal Aid & Access',
      desc: 'We provide free or affordable legal assistance to ensure everyone has access to justice.',
      button: 'Request Legal Aid',
      path: '/dispute',
    },
    {
      title: 'Dispute Resolution',
      desc: 'Resolve disputes quickly & efficiently through our mediation & arbitration services—no courtroom needed.',
      button: 'Resolve a Dispute',
      path: '/dispute'
    },
    {
      title: 'Common Legal Issues',
      desc: 'We help you tackle everyday legal matters like rental agreements, contracts, consumer issues & more.',
      button: 'Solve Legal Issues',
      path: '/civil',
    },
    {
      title: 'Some Miscellaneous',
      desc: 'Stay informed about government schemes & legal initiatives to address miscellaneous legal concerns.',
      button: 'Learn More',
      path: '/miscellaneous'
    },
    {
      title: 'Legal Initiatives',
      desc: 'Know more about government schemes and legal initiatives that empower and support citizens.',
      button: 'Learn More',
      path: '/initiatives'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4FC1FF] via-[#FFFFFF] to-[#33405B]">
      <Navbar />
      <div className=" max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-20 font-['Segoe_UI']">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-left">
              <h1 className="text-[#242F46] font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-10">
                Bringing Legal Clarity to Everyone
              </h1>
              <p className="text-[#242F46] opacity-50 text-base md:text-lg mb-12">
                Professional legal guidance, startup compliance support, and accessible justice for all. Get expert help navigating India's legal landscape with confidence.
              </p>
              <div className="flex flex-nowrap gap-4">
                <Button variant="solid" className="w-40 sm:w-44 h-14 text-base flex-shrink-0" onClick={() => navigate('/ask-query')}
                >
                  Ask a Query
                </Button>
                <Button variant="outline" className="w-40 sm:w-44 h-14 text-base flex-shrink-0" onClick={scrollToAssistance}
                >
                  Explore Services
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

        {/* Our Assistance Section */}
        <section id="assistance" className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="text-[#000000] text-3xl md:text-5xl font-bold mb-12 font-['Segoe_UI']">
            Our Assistance
          </h2>
          <div className="relative">
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#FFFFFFD9] text-[#0A1632] p-3 rounded-full shadow-lg hidden md:flex items-center justify-center hover:scale-107"
            >
              <FaArrowLeft className="w-6 h-6" />
            </button>

            <div
              ref={scrollRef}
              className="overflow-x-auto scroll-smooth snap-x snap-mandatory flex gap-6 w-full pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {assistanceItems.map((item, index) => (
                <div key={index} className="shrink-0 snap-start">
                  <Card className="w-80 md:w-96 h-auto rounded-[27px] bg-gradient-to-b from-[rgba(0,157,247,0.60)] to-[rgba(0,33,52,0.79)] shadow-[0_4px_15.7px_rgba(0,0,0,0.25)]">
                    <CardContent className="p-6 font-['Kumbh_Sans'] font-semibold">
                      <h3 className="text-white text-xl md:text-2xl lg:text-5xl mb-4 leading-none">
                        {item.title}
                      </h3>
                      <p className="text-white opacity-75 text-sm md:text-base mb-6">
                        {item.desc}
                      </p>
                      <Button variant="secondary" className="w-full text-white text-sm md:text-base"  onClick={() => item.path && navigate(item.path)}>
                        {item.button}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#FFFFFFD9] text-[#0A1632] p-3 rounded-full shadow-lg hidden md:flex items-center justify-center hover:scale-107"
            >
              <FaArrowRight className="w-6 h-6" />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section className="max-w-7xl mx-auto px-4 py-12 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start md:items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-4 md:gap-12 font-['Segoe_UI'] text-left">
              <h2 className="text-black md:text-white text-2xl sm:text-3xl md:text-5xl font-bold" style={{ textShadow: "0 4px 14.2px rgba(0, 0, 0, 0.25)" }}
              >About Our Platform
              </h2>

              <p className="text-black md:text-white md:opacity-70 text-base sm:text-lg md:text-[20px] leading-relaxed">
                Our platform provides accessible legal resources, guidance, and support
                for individuals, startups, and vulnerable populations, while also
                serving as a practical learning environment for law students.
              </p>

              <div className="flex items-center gap-2 md:gap-3">
                <Button variant="third" className="w-32 sm:w-36 md:w-40 h-10 md:h-12 text-sm md:text-base" style={{ textShadow: "0 4px 14.2px rgba(0, 0, 0, 0.25)" }} onClick={() => navigate("/about")}
                >Learn More
                </Button>
                <span className="text-lg md:text-xl text-black md:text-white">→</span>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex items-center justify-center mt-6 md:mt-0">
              <img
                src="Home2.png"
                alt="About our legal platform"
                className="w-full max-w-sm sm:max-w-md md:max-w-full h-auto rounded-lg shadow-xl object-cover"
              />
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </div>
  );
}
