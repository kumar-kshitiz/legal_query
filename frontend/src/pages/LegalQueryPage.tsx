import React, { useState } from 'react';
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';

const input =
  "w-full px-4 py-2 bg-[#0F172A] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-gray-400";

export default function LegalQueryPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    category: '',
    subject: '',
    details: '',
    urgency: '',
    tags: '',
    anonymous: false,
    agreeGuidance: false,
    agreeTerms: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-legal text-white font-['Poppins']">
      <Navbar />
      <div className="pt-[80px]" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center -translate-y-20">
        <div>
          <h1 className="text-4xl lg:text-[80px] font-bold mb-10 leading-tight text-center lg:text-left whitespace-nowrap">Need Legal Guidance?</h1>
          <p className="text-gray-300 mb-10 text-sm sm:text-base text-center lg:text-left">
            Legal doubts shouldn’t keep you up at night. Tell us your concern, and we’ll help you make informed, empowered decisions — quickly and confidentially.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <button className="bg-[#A4A9AD] text-white px-12 py-2 rounded-full font-semibold hover:bg-gray-700 text-sm sm:text-base">Learn More</button>
            <button className="border border-white px-8 py-2 rounded-full font-semibold hover:bg-white hover:text-black text-sm sm:text-base">Explore Services</button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end translate-y-20 lg:translate-x-6">
          <img
            src="Query.png"
            alt="Legal Query Illustration"
            className="w-[75%] md:w-[80%] lg:w-[70%] xl:w-[65%]"
          />
        </div>
      </section>

      {/* Form Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-10 -translate-y-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 items-start justify-center">
          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-[#10192A] p-6 rounded-xl w-full max-w-2xl space-y-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-1">Submit your Legal Query</h2>
              <p className="text-gray-400 text-sm">Please complete the form below to help us understand your legal concern in detail.</p>
            </div>

            <label className="flex items-center text-sm text-gray-400 gap-2">
              <input type="checkbox" name="anonymous" checked={formData.anonymous} onChange={handleChange} />
              Post this query anonymously
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Full Name</label>
                <input name="fullName" type="text" value={formData.fullName} onChange={handleChange} className={input} />
              </div>
              <div>
                <label className="text-sm">Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} className={input} />
              </div>
              <div>
                <label className="text-sm">Phone (Optional)</label>
                <input name="phone" type="tel" value={formData.phone} onChange={handleChange} className={input} />
              </div>
              <div>
                <label className="text-sm">Location</label>
                <input name="location" type="text" value={formData.location} onChange={handleChange} className={input} />
              </div>
            </div>

            <div>
              <label className="text-sm">Issue Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className={input}>
                <option value="">Select a Category</option>
                <option value="Property">Property</option>
                <option value="Marriage">Marriage</option>
                <option value="Employment">Employment</option>
                <option value="Criminal">Criminal</option>
              </select>
            </div>

            <div>
              <label className="text-sm">Subject / Title</label>
              <input name="subject" type="text" placeholder="Briefly describe your problem" value={formData.subject} onChange={handleChange} className={input} />
            </div>

            <div>
              <label className="text-sm">Details</label>
              <textarea name="details" placeholder="Describe your query in detail" value={formData.details} onChange={handleChange} className={`${input} h-28`} />
            </div>

            <div>
              <label className="text-sm">Urgency Level</label>
              <select name="urgency" value={formData.urgency} onChange={handleChange} className={input}>
                <option value="">Select Urgency</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>

            <div>
              <label className="text-sm">Tags (Optional)</label>
              <input name="tags" type="text" placeholder="e.g., Property, Marriage, Divorce, Employment" value={formData.tags} onChange={handleChange} className={input} />
            </div>

            <div className="text-sm text-gray-300 space-y-2">
              <label className="flex items-start gap-2">
                <input name="agreeGuidance" type="checkbox" checked={formData.agreeGuidance} onChange={handleChange} />
                <span>I understand this is for general guidance only and not formal legal advice.</span>
              </label>
              <label className="flex items-start gap-2">
                <input name="agreeTerms" type="checkbox" checked={formData.agreeTerms} onChange={handleChange} />
                <span>I agree to the terms and conditions and privacy policy.</span>
              </label>
            </div>

            <div className="p-[2px] rounded-xl bg-gradient-to-r from-[#FFBA49] to-[#99702C]">
              <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFBA49] to-[#99702C] text-white font-semibold hover:bg-[#1e293b]">
                Post Query
              </button>
            </div>
          </form>

          {/* Sidebar */}
          <aside className="w-full lg:w-[300px] space-y-6">
            <div className="bg-[#10192A] p-4 rounded-xl">
              <h3 className="font-bold text-lg mb-3">Response Time</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li><span className="text-gray-500">General Queries</span> <span className="font-normal text-white float-right">24–48 hrs</span></li>
                <li><span className="text-gray-500">Urgent Issues</span> <span className="font-normal text-white float-right">4–8 hrs</span></li>
                <li><span className="text-gray-500">Critical/Emergency</span> <span className="font-normal text-white float-right">Within 1 hr</span></li>
              </ul>
            </div>

            <div className="bg-[#10192A] p-4 rounded-xl">
              <h3 className="font-bold text-lg mb-3">Popular Queries</h3>
              <div className="max-h-48 overflow-y-auto pr-2 space-y-4 text-sm text-gray-300" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}>
                <style>{`div::-webkit-scrollbar { display: none; }`}</style>
                {[
                  { question: "How to register a property in India?", tag: "Property Law" },
                  { question: "Marriage registration process?", tag: "Family Law" },
                  { question: "Employment rights clarification", tag: "Labour Law" },
                  { question: "Divorce documentation in India", tag: "Family Law" },
                  { question: "Consumer complaint procedure", tag: "Consumer Law" },
                ].map((item, idx) => (
                  <div key={idx}>
                    <p className="hover:text-white">{item.question}</p>
                    <p className="text-xs text-gray-500">{item.tag}</p>
                    <hr className="border-gray-600 mt-2" />
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full bg-[#474747] text-white py-2 rounded hover:bg-gray-700 font-semibold text-sm">
                View All Queries
              </button>
            </div>
          </aside>
        </div>
      </section>
      <Footer />
    </div>
  );
}
