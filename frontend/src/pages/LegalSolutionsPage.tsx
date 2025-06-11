import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function LegalSolutionsPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-[#20A39E] via-[#0A1632] via-55% to-[#33405B]">
        <Navbar />

        <section className="container mx-auto px-4 py-20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 px-6  text-left">
              <h1 className=" text-gray-200 text-4xl md:text-5xl font-bold mb-4">Bringing Legal Clarity to Everyone</h1>
              <p className="text-gray-200 mb-8">
                Professional legal guidance, startup compliance support, and accessible justice for all. Get expert help navigating India's legal landscape with confidence..
              </p>
              <div className=" text-gray-100 flex space-x-9">
                <Button>Explore Services</Button>
                <Button variant="outline">Ask a Query</Button>
              </div>
            </div>
            <div className="md:w-1/2 px-6 ">
              <img 
                src="Home1.png" 
                alt="Legal solutions illustration" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </section>

<section className="py-16 px-4 text-left">
  <h2 className="text-gray-200 px-12 text-5xl font-bold mb-12">Our Assistance</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
    {[
      { title: 'Startup Compliance', desc: 'Get complete support for legal registrations, documentation, and compliance to launch your startup.' },
      { title: 'Legal Aid & Access', desc: 'We provide free or affordable legal assistance to ensure everyone has access to justice.' },
      { title: 'Dispute Resolution', desc: 'Resolve disputes quickly and efficiently through our mediation and arbitration services—no courtroom needed.' },
    ].map((item, index) => (
      <div 
        key={index}
        className="transition-transform duration-300 hover:scale-[1.03]"
      >
        <Card className="bg-gradient-to-b from-[#084162] via-47% via-[#397cbf3a] via-27% to-[#33405B]">
          <CardContent className="p-6">
            <h3 className="text-gray-200 text-2xl font-bold mb-2">{item.title}</h3>
            <p className="mb-4 text-gray-200">{item.desc}</p>
            <Button variant="outline" className="w-full border-white bg-[#D9D9D9]/20 backdrop-blur-118 rounded-lg">
              {item.title.includes('Startup') ? 'Get Startup Help' :
              item.title.includes('Aid') ? 'Request Legal Aid' :
              'Resolve a Dispute'}
            </Button>
          </CardContent>
        </Card>
      </div>
    ))}
  </div>
</section>

        <section className="container mx-auto px-4 py-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 px-6 text-left">
              <h2 className="text-gray-200 text-4xl font-bold mb-6">About Our Platform</h2>
              <p className="text-gray-200 mb-8">
                Our platform provides accessible legal resources, guidance, and support for individuals, startups, and vulnerable populations, while also serving as a practical learning environment for law students.
              </p>
              <Button variant="secondary">Learn More</Button>
            </div>
            <div className="md:w-1/2 px-6 ">
              <img 
                src="Home2.png" 
                alt="About our legal platform" 
                className="w-full hs-auto rounded-lg shadow-xl object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}