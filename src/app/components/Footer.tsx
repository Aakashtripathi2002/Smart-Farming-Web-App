import { Sprout, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-[#2E7D32] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white rounded-lg p-2">
                <Sprout className="h-6 w-6 text-[#2E7D32]" />
              </div>
              <span className="text-xl font-bold">KrishiMitra</span>
            </div>
            <p className="text-green-100 text-sm">
              Your Smart Farming Companion - Empowering Indian farmers with technology and knowledge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-green-100">
              <li>
                <Link to="/crops" className="hover:text-white transition-colors">
                  Crop Information
                </Link>
              </li>
              <li>
                <Link to="/market" className="hover:text-white transition-colors">
                  Market Prices
                </Link>
              </li>
              <li>
                <Link to="/weather" className="hover:text-white transition-colors">
                  Weather
                </Link>
              </li>
              <li>
                <Link to="/schemes" className="hover:text-white transition-colors">
                  Government Schemes
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-green-100">
              <li>
                <Link to="/recommendation" className="hover:text-white transition-colors">
                  Crop Recommendation
                </Link>
              </li>
              <li>
                <Link to="/weather" className="hover:text-white transition-colors">
                  Weather Forecast
                </Link>
              </li>
              <li>
                <Link to="/market" className="hover:text-white transition-colors">
                  Market Information
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-green-100">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm">support@krishimitra.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">1800-XXX-XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Madhya Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-600 mt-8 pt-8 text-center text-green-100 text-sm">
          <p>&copy; {new Date().getFullYear()} KrishiMitra. All rights reserved.</p>
          <p className="mt-1">Made with ❤️ for Indian Farmers</p>
        </div>
      </div>
    </footer>
  );
}
