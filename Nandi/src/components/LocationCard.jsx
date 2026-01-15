/**
 * Location Card Component
 * Displays location information in a card format
 */
import { difficultyColors } from '../data/mockData';
import { MapPin, AlertCircle, Eye } from 'lucide-react';

export default function LocationCard({ location, onViewAR, onBook }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-4 animate-fade-in">
      {/* Location Image */}
      <div className="relative h-48 bg-gradient-to-br from-nature-400 to-nature-600">
        <img
          src={location.image}
          alt={location.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              difficultyColors[location.difficulty]
            }`}
          >
            {location.difficulty}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900">{location.name}</h3>
          <MapPin className="text-nature-500 flex-shrink-0 ml-2" size={20} />
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {location.description}
        </p>

        {/* Safety Tips */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded mb-4">
          <div className="flex items-start">
            <AlertCircle className="text-amber-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
            <p className="text-amber-800 text-xs font-medium">
              {location.safetyTips}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewAR(location)}
            className="flex-1 bg-waterfall-500 hover:bg-waterfall-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Eye size={18} />
            View in AR
          </button>
          <button
            onClick={() => onBook(location)}
            className="flex-1 bg-nature-500 hover:bg-nature-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Book Experience
          </button>
        </div>
      </div>
    </div>
  );
}
