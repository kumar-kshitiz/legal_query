import React, { useState } from 'react';
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import PopularQueries from "../components/PopularQuery";
import { Button } from '../components/ui/Button';
import { useNavigate } from "react-router-dom";

const INPUT_STYLES = "w-full px-4 py-2 bg-[#D9D9D900] border border-[#63666C] rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-gray-400 font-['Poppins']";

export default function LegalQueryPage() {
  const navigate = useNavigate();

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

  const handleExploreServices = () => {
    navigate("/", { state: { scrollTo: "assistance" } });
  };

    const scrollToQuery = () => {
    const section = document.getElementById('About_Query');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' && 'checked' in e.target
        ? (e.target as HTMLInputElement).checked
        : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-legal text-white">
      <Navbar />
      <div className="pt-[80px]" />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center lg:-translate-y-16">
        {/* Text */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left mx-auto lg:mx-0">
          <h1 className="text-[#242F46] text-3xl sm:text-5xl lg:text-[70px] font-bold mb-6 leading-tight font-['Segoe UI'] whitespace-normal lg:whitespace-nowrap">
            Need Legal Guidance?
          </h1>
          <p className="text-[#5A6F81] text-sm sm:text-base md:text-lg lg:text-[22px] mb-6 sm:mb-8 font-['Kumbh-Sans'] leading-relaxed whitespace-normal lg:whitespace-nowrap">
            Legal doubts shouldn't keep you up at night. Tell us your concern, and 
            <span className="hidden lg:inline"><br /></span>
            we'll help you make informed, empowered decisions — quickly and 
            <span className="hidden lg:inline"><br /></span>
            confidentially.
          </p>
          <div className="flex flex-row justify-center lg:justify-start gap-3 sm:gap-4">
            <Button variant="LearnMore" className="px-10 sm:px-12 py-2 text-sm sm:text-base" onClick={scrollToQuery}>
              Learn More
            </Button>
            <Button variant="Explore" className="px-6 py-2 text-sm sm:text-base" onClick={handleExploreServices}>
              Explore Services
            </Button>
          </div>

        </div>

        {/* Image */}
        <div className="flex justify-center lg:justify-end mx-auto lg:mx-0 mt-6 sm:mt-0 lg:translate-x-2 lg:translate-y-20">
          <img
            src="Query.png"
            alt="Legal Query Illustration"
            className="w-[70%] sm:w-[80%] lg:w-[70%] xl:w-[65%]"
          />
        </div>
      </section>

      
      {/* Form Section */}
      <section id="About_Query" className="px-4 sm:px-6 md:px-12 lg:px-24 xl:px-32 py-10 -translate-y-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 items-start justify-center">
          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-[#000000B8] backdrop-blur-[29.7px] p-6 rounded-xl w-full max-w-2xl space-y-4">
            <div className="font-['Kumbh-Sans']">
              <h2 className="text-2xl md:text-3xl font-bold mb-1">Submit your Legal Query</h2>
              <p className="text-gray-400 text-sm">Please complete the form below to help us understand your legal concern in detail.</p>
            </div>

            <label className="flex items-center text-sm text-gray-400 gap-2 font-['Poppins']">
              <input type="checkbox" name="anonymous" checked={formData.anonymous} onChange={handleChange} />
              Post this query anonymously
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-['Poppins']">
              <div>
                <label className="text-sm">Full Name</label>
                <input name="fullName" type="text" value={formData.fullName} onChange={handleChange} className={INPUT_STYLES} />
              </div>
              <div>
                <label className="text-sm">Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} className={INPUT_STYLES} />
              </div>
              <div>
                <label className="text-sm">Phone (Optional)</label>
                <input name="phone" type="tel" value={formData.phone} onChange={handleChange} className={INPUT_STYLES} />
              </div>
              <div>
                <label className="text-sm">Location</label>
                <input name="location" type="text" value={formData.location} onChange={handleChange} className={INPUT_STYLES} />
              </div>
            </div>

            <div>
              <label className="text-sm">Issue Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className={INPUT_STYLES}>
                  <option value="" className = "text-black" >Select a Category</option>
                  <option value="Property" className = "text-black">Property</option>
                  <option value="Marriage" className = "text-black">Marriage</option>
                  <option value="Employment" className = "text-black">Employment</option>
                  <option value="Criminal" className = "text-black">Criminal</option>
                </select>
            </div>

            <div>
              <label className="text-sm">Subject / Title</label>
              <input name="subject" type="text" placeholder="Briefly describe your problem" value={formData.subject} onChange={handleChange} className={INPUT_STYLES} />
            </div>

            <div>
              <label className="text-sm">Details</label>
              <textarea name="details" placeholder="Describe your query in detail" value={formData.details} onChange={handleChange} className={`${INPUT_STYLES} h-28`} />
            </div>

            <div>
              <label className="text-sm">Urgency Level</label>
              <select name="urgency" value={formData.urgency} onChange={handleChange} className={INPUT_STYLES}>
                <option value="" className = "text-black">Select Urgency</option>
                <option value="Low" className = "text-black">Low</option>
                <option value="Medium" className = "text-black">Medium</option>
                <option value="High" className = "text-black">High</option>
                <option value="Emergency" className = "text-black">Emergency</option>
              </select>
            </div>

            <div>
              <label className="text-sm">Tags (Optional)</label>
              <input name="tags" type="text" placeholder="e.g., Property, Marriage, Divorce, Employment" value={formData.tags} onChange={handleChange} className={INPUT_STYLES} />
            </div>

            <div className="text-sm text-gray-300 space-y-2 font-['Poppins']">
              <label className="flex items-start gap-2">
                <input name="agreeGuidance" type="checkbox" checked={formData.agreeGuidance} onChange={handleChange} />
                <span>I understand this is for general guidance only and not formal legal advice.</span>
              </label>
              <label className="flex items-start gap-2">
                <input name="agreeTerms" type="checkbox" checked={formData.agreeTerms} onChange={handleChange} />
                <span>I agree to the terms and conditions and privacy policy.</span>
              </label>
            </div>

            <div className="p-[2px]">
              <Button variant = "Post_query" type="submit" className="w-full py-3 flex-shrink-0">
                Post Query
              </Button>

            </div>
          </form>

          {/* Sidebar */}
          <aside className="w-full lg:w-[300px] space-y-6">
            <PopularQueries />
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}