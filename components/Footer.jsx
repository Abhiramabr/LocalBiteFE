import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 md:py-12 px-4">
      <div className="container mx-auto">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          
          
          <div>
            <h3 className="text-green-600 font-bold text-xl mb-4">Local Bites</h3>
            <p className="text-gray-600 text-sm">
              Discover the best local meals from trusted vendors in your area.
            </p>
          </div>

          
          <div>
            <h4 className="text-gray-800 font-semibold mb-4 text-lg">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">About Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">How it Works</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">Pricing</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">Vendor Hub</a></li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-gray-800 font-semibold mb-4 text-lg">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">Help Center</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">Contact Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">FAQs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-500 transition">Terms of Service</a></li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-gray-800 font-semibold mb-4 text-lg">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-100 hover:bg-orange-500 text-gray-700 hover:text-white p-3 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <FontAwesomeIcon icon={faFacebook} className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="bg-gray-100 hover:bg-orange-500 text-gray-700 hover:text-white p-3 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <FontAwesomeIcon icon={faTwitter} className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="bg-gray-100 hover:bg-orange-500 text-gray-700 hover:text-white p-3 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="bg-gray-100 hover:bg-orange-500 text-gray-700 hover:text-white p-3 rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
              </a>
            </div>
            
            <p className="text-sm text-gray-600 mt-4">
              Stay updated with new features and releases.
            </p>
          </div>
        </div>

        
        <div className="border-t border-gray-200 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Local Bites. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;