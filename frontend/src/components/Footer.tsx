import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const quickLinks = [
    { label: 'Ask a Query', path: '/ask-query' },
    { label: 'Startup Help', path: '/startup' },
    { label: 'Legal Aid', path: '/dispute' },
    { label: 'Dispute Resolution', path: '/dispute' },
    { label: 'Common Legal Issue', path: '/civil' },
    { label: 'Miscellaneous', path: '/miscellaneous ' },
    { label: 'Legal Initiatives', path: '/initiatives' },
    { label: 'About Us', path: '/about' },
  ];

  const legalResources = [
    { label: 'Privacy Policy', path: '/' },
    { label: 'Terms of Service', path: '/' },
    { label: 'Disclaimer', path: '/' },
    { label: 'Cookie Policy', path: '/' },
    { label: 'Accessibility', path: '/' },
  ];

  return (
    <footer className="bg-[#212122] text-white font-['Poppins'] py-12 px-6">
      <div className="max-w-7xl mx-auto opacity-90 space-y-8">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-center md:text-left text-sm md:text-base max-w-md whitespace-nowrap">
            Bringing legal clarity to everyone through accessible, professional legal guidance…..
          </p>
          <div className="flex gap-6">
            {[FaLinkedin, FaFacebook, FaInstagram, FaTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="hover:scale-110 transition-transform duration-300 ease-in-out"
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-1">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="hover:text-[#4FC1FF] cursor-pointer transition-all duration-300 ease-in-out"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Resources */}
          <div>
            <h4 className="font-semibold mb-4">Legal Resources</h4>
            <ul className="space-y-1">
              {legalResources.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="hover:text-[#4FC1FF] cursor-pointer transition-all duration-300 ease-in-out"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <p className="space-y-2">
              mail@example.com<br />
              +91-1234567890<br />
              © Legal Solutions, India
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
