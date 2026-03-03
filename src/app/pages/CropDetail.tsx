import { useParams, Link } from 'react-router';
import { Crop } from '../types';
import cropsData from '../data/crops-expanded.json';
import { ArrowLeft, Droplet, Calendar, Sprout, Leaf, Beaker } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function CropDetail() {
  const { id } = useParams<{ id: string }>();
  const crops = cropsData as Crop[];
  const crop = crops.find((c) => c.id === id);

  if (!crop) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Crop Not Found</h2>
            <p className="text-gray-600 mb-6">The crop you're looking for doesn't exist.</p>
            <Link
              to="/crops"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#2E7D32] text-white rounded-lg hover:bg-[#1b5e20] transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Crops
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const seasonColors = {
    Rabi: 'bg-orange-100 text-orange-800',
    Kharif: 'bg-green-100 text-green-800',
    Zaid: 'bg-purple-100 text-purple-800',
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/crops"
          className="inline-flex items-center gap-2 text-[#2E7D32] hover:text-[#1b5e20] mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to all crops
        </Link>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-96 bg-gray-200">
            <ImageWithFallback
              src={crop.image}
              alt={crop.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 right-6">
              <span className={`px-4 py-2 rounded-full font-medium ${seasonColors[crop.season]}`}>
                {crop.season} Season
              </span>
            </div>
          </div>

          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{crop.name}</h1>
              <p className="text-xl text-gray-500">{crop.nameHindi}</p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-gray-700 text-lg leading-relaxed">{crop.description}</p>
            </div>

            {/* Quick Info Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <InfoCard
                icon={<Droplet className="h-6 w-6" />}
                title="Water Requirement"
                value={crop.waterRequirement}
                color="blue"
              />
              <InfoCard
                icon={<Calendar className="h-6 w-6" />}
                title="Duration"
                value={crop.duration}
                color="green"
              />
              <InfoCard
                icon={<Sprout className="h-6 w-6" />}
                title="Expected Yield"
                value={crop.expectedYield}
                color="amber"
              />
            </div>

            {/* Soil Types */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-6 w-6 text-[#2E7D32]" />
                <h2 className="text-2xl font-bold text-gray-900">Suitable Soil Types</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {crop.soilType.map((soil) => (
                  <span
                    key={soil}
                    className="px-4 py-2 bg-green-50 text-[#2E7D32] border border-green-200 rounded-lg font-medium"
                  >
                    {soil}
                  </span>
                ))}
              </div>
            </div>

            {/* Fertilizer Tips */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Beaker className="h-6 w-6 text-[#2E7D32]" />
                <h2 className="text-2xl font-bold text-gray-900">Fertilizer Recommendations</h2>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <ul className="space-y-3">
                  {crop.fertilizerTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="bg-[#2E7D32] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: 'blue' | 'green' | 'amber';
}

function InfoCard({ icon, title, value, color }: InfoCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
  };

  return (
    <div className={`${colorClasses[color]} border rounded-xl p-6`}>
      <div className="mb-3">{icon}</div>
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className="text-xl font-bold text-gray-900">{value}</p>
    </div>
  );
}