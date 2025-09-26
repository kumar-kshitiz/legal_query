import React from 'react';
import { FaEnvelope, FaLinkedinIn } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '../components/ui/Card';

// Development team with individual email and LinkedIn
const developmentTeam = [
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
];

// Legal team with individual email and LinkedIn
const legalTeam = [
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
  { name: 'Kshitiz Kumar', role: 'Developer', email: '', linkedin: 'https://www.linkedin.com'},
];

export default function AboutPage() {
  return (
    <div className="min-h-screen text-white font-['Segoe_UI']">
      <div className="bg-gradient-to-b from-[#35425D] to-[#FFFFFF]">
      <Navbar />
      <div className="w-[90%] max-w-7xl mx-auto">
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl sm:text-6xl font-bold mb-12">ABOUT THIS WEBSITE</h1>


        {/* Development Team */}
        <div className="mb-16 bg-gradient-to-r from-[#2075A3] to-[#0C2C3D] rounded-xl p-8">
         <h2 className="text-2xl sm:text-5xl font-semibold mb-8">Development Team</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-center">
            {developmentTeam.map((member, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="w-24 h-24 bg-gray-300 rounded-full" />
                <h3 className="text-lg font-medium">{member.name}</h3>
                <p className="text-sm opacity-70">{member.role}</p>
                <div className="flex gap-4 text-sm opacity-70">
                  <a href={`mailto:${member.email}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <FaEnvelope size={18} />
                  </a>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <FaLinkedinIn size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Team */}
        <div className="mb-16 bg-gradient-to-r from-[#20A36F] to-[#0C3D38] rounded-xl p-8">
          <h2 className="text-2xl sm:text-5xl font-semibold mb-8">Legal Team</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-center">
            {legalTeam.map((member, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="w-24 h-24 bg-gray-300 rounded-full" />
                <h3 className="text-lg font-medium">{member.name}</h3>
                <p className="text-sm opacity-70">{member.role}</p>
                <div className="flex gap-4 text-sm opacity-70">
                  <a href={`mailto:${member.email}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <FaEnvelope size={18} />
                  </a>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <FaLinkedinIn size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-16 bg-[#0000007A] backdrop-blur-[29.7px] rounded-xl p-8">
          <div className="max-w-6xl mx-auto text-left space-y-5 font-['Poppins']">
            <p>This virtual legal assistance platform is an initiative developed by the Legal Aid Committee of Maharashtra National Law University, Nagpur, in collaboration with Indian Institute of Information Technology, Nagpur. The objective of this platform is to effectively address legal queries and strengthen access to justice for all, especially for those who may not have access to traditional legal aid services.</p>
            <p>We believe that legal assistance should not be limited to physical interactions. By integrating advanced technological tools and legal expertise, this digital platform seeks to make legal aid more inclusive, accessible, and user-friendly. The platform offers a seamless interface where individuals can raise legal queries and receive prompt, reliable, and confidential responses from trained legal volunteers under expert supervision. This ensures that people get the support they need in a timely and secure manner.</p>
            <p>While we continue to offer offline legal support, this initiative allows us to reach individuals in remote, underserved, and tribal areas who may be unable to approach us directly but still require timely legal guidance. Our assistance spans key areas such as Startup Compliance, Dispute Resolution, Civil & Personal Issues, and other miscellaneous legal concerns. Whether someone is seeking information about their rights, guidance on a legal process, or help with a specific issue, this platform is designed to offer clarity, support, and a meaningful step toward justice, virtually, just a few clicks away.</p>
          </div>
        </div>
      </section>
      </div>
      </div>
      <Footer />
    </div>
  );
}
