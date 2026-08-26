import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-4">Travel Unbound</h2>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              India's most trusted experiential travel experts. Discover hand-crafted journeys across India and the globe.
            </p>
            <div className="flex flex-col space-y-2 text-sm text-gray-400">
              <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@travelunbound.com</span>
              <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98765 43210</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Plan Your Trip</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">Our Offices</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium text-white flex items-center gap-1 mb-2"><MapPin className="w-4 h-4 text-blue-500" /> Bangalore HQ</h4>
                <p className="text-sm text-gray-400 leading-relaxed">123 MG Road, Bengaluru, Karnataka 560001, India</p>
              </div>
              <div>
                <h4 className="font-medium text-white flex items-center gap-1 mb-2"><MapPin className="w-4 h-4 text-blue-500" /> Kochi, Kerala</h4>
                <p className="text-sm text-gray-400 leading-relaxed">45 Marine Drive, Ernakulam, Kochi 682031, India</p>
              </div>
              <div>
                <h4 className="font-medium text-white flex items-center gap-1 mb-2"><MapPin className="w-4 h-4 text-blue-500" /> Nairobi, Kenya</h4>
                <p className="text-sm text-gray-400 leading-relaxed">789 Safari Link Rd, Westlands, Nairobi, Kenya</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Travel Unbound. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
