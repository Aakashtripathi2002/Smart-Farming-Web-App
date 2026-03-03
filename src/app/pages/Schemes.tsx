import { SchemeCard } from '../components/SchemeCard';
import { schemes } from '../data/schemes';
import { Award, Info } from 'lucide-react';

export function Schemes() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Award className="h-8 w-8 text-[#2E7D32]" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Government Schemes
            </h1>
          </div>
          <p className="text-gray-600">
            Explore various agricultural schemes and subsidies for farmers
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 text-[#2E7D32] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-[#2E7D32] mb-2">
                How to Apply for These Schemes
              </h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Visit your nearest Jan Seva Kendra or CSC center</li>
                <li>• Keep your Aadhaar card, land documents, and bank account details ready</li>
                <li>• Many schemes offer online application through official government portals</li>
                <li>• Contact your local agriculture department for assistance</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {schemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>

        {/* Additional Resources */}
        <div className="mt-12 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Additional Resources
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <ResourceCard
              title="PM-KISAN Portal"
              description="Check payment status and register for PM-KISAN scheme"
              link="pmkisan.gov.in"
            />
            <ResourceCard
              title="PMFBY Portal"
              description="Apply for crop insurance and check claim status"
              link="pmfby.gov.in"
            />
            <ResourceCard
              title="KCC Application"
              description="Apply for Kisan Credit Card through your bank"
              link="Contact nearest bank branch"
            />
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-gradient-to-r from-[#2E7D32] to-[#1b5e20] rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
          <p className="text-green-100 mb-6">
            Our support team is here to help you understand and apply for these schemes.
            Contact us for personalized assistance.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#2E7D32] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}

interface ResourceCardProps {
  title: string;
  description: string;
  link: string;
}

function ResourceCard({ title, description, link }: ResourceCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <p className="text-sm text-[#2E7D32] font-medium">{link}</p>
    </div>
  );
}
