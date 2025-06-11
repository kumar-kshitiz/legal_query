import React from 'react';
import { FaLinkedin, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div>
          <p>Bringing legal clarity to everyone through accessible, professional legal guidance…..</p>
        <div className="flex justify-end space-x-4 mb-8">
          <a href="#" className="text-white hover:text-teal-400 transition-colors">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-white hover:text-teal-400 transition-colors">
            <FaFacebook className="w-5 h-5" />
          </a>
          <a href="#" className="text-white hover:text-teal-400 transition-colors">
            <FaInstagram className="w-5 h-5" />
          </a>
          <a href="#" className="text-white hover:text-teal-400 transition-colors">
            <FaTwitter className="w-5 h-5" />
          </a>
        </div></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer transition-colors">Startup Help</li>
              <li className="hover:text-white cursor-pointer transition-colors">Legal Issues</li>
              <li className="hover:text-white cursor-pointer transition-colors">Legal Aid</li>
              <li className="hover:text-white cursor-pointer transition-colors">Dispute Resolution</li>
              <li className="hover:text-white cursor-pointer transition-colors">Resolution</li>
              <li className="hover:text-white cursor-pointer transition-colors">Ask a Query</li>
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal Resources</h4>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Disclaimer</li>
              <li className="hover:text-white cursor-pointer transition-colors">Cookie Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Accessibility</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <p className="mb-4">mail@example.com<br />+91-1234567890<br />© Legal Solutions, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}