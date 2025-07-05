import React from 'react';
import { FaLinkedin, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black/70 text-white font-['Poppins'] py-12 px-6">
      <div className="max-w-7xl mx-auto opacity-90 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-center md:text-left text-sm md:text-base max-w-md">
            Bringing legal clarity to everyone through accessible, professional legal guidance…..
          </p>
          <div className="flex gap-6">
            {[FaLinkedin, FaFacebook, FaInstagram, FaTwitter].map((Icon, i) => (
              <a key={i} href="#" className="hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-1">
              {['Startup Help', 'Legal Issues', 'Legal Aid', 'Dispute Resolution', 'Resolution', 'Ask a Query', 'About Us'].map((item) => (
                <li key={item} className="hover:text-teal-300 cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal Resources</h4>
            <ul className="space-y-1">
              {['Privacy Policy', 'Terms of Service', 'Disclaimer', 'Cookie Policy', 'Accessibility'].map((item) => (
                <li key={item} className="hover:text-teal-300 cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <p>mail@example.com<br />+91-1234567890<br />© Legal Solutions, India</p>
          </div>
        </div>

          <div className="pt-6 text-center text-s text-gray-400 flex flex-col items-center">
            <div className="flex items-center justify-center w-full px-4">
              <hr className="flex-grow" />
              <span className="px-4 whitespace-nowrap">
                Conditions of Use & Sale&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Privacy Notice&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Interest-Based Ads
              </span>
              <hr className="flex-grow" />
            </div>
            <div className="mt-2">
              ©2025, legalsolutions.com, Inc. or its affiliates
            </div>
          </div>

      </div>
    </footer>
  );
}