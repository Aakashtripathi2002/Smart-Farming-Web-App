import { Scheme } from '../types';
import { CheckCircle, Users, ExternalLink } from 'lucide-react';

interface SchemeCardProps {
  scheme: Scheme;
}

export function SchemeCard({ scheme }: SchemeCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-t-4 border-[#2E7D32]">
      {/* Header */}
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-green-100 text-[#2E7D32] rounded-full text-xs font-medium mb-3">
          {scheme.category}
        </span>
        <h3 className="text-xl font-bold text-gray-900 mb-1">{scheme.name}</h3>
        <p className="text-sm text-gray-500">{scheme.nameHindi}</p>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
        {scheme.description}
      </p>

      {/* Benefits */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          Benefits
        </h4>
        <ul className="space-y-2">
          {scheme.benefits.map((benefit, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Eligibility */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Users className="h-5 w-5 text-blue-600" />
          Eligibility
        </h4>
        <ul className="space-y-2">
          {scheme.eligibility.map((criteria, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span>{criteria}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Apply Button */}
      <button className="w-full bg-[#2E7D32] text-white py-3 rounded-lg hover:bg-[#1b5e20] transition-colors flex items-center justify-center gap-2 font-medium">
        Learn More & Apply
        <ExternalLink className="h-4 w-4" />
      </button>
    </div>
  );
}
