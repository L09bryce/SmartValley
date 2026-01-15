/**
 * Home Page Component
 * Welcome screen with featured locations and quick access
 */
import { Map, Camera, Calendar, ArrowRight } from 'lucide-react';
import LocationCard from '../components/LocationCard';
import { locations } from '../data/mockData';

export default function Home({ onNavigate, onViewLocation }) {
  // Get featured locations (first 3)
  const featuredLocations = locations.slice(0, 3);

  const quickActions = [
    {
      id: 'map',
      icon: Map,
      title: 'Explore Map',
      description: 'Discover all locations',
      color: 'bg-nature-500',
    },
    {
      id: 'ar',
      icon: Camera,
      title: 'AR Mode',
      description: 'View in augmented reality',
      color: 'bg-waterfall-500',
    },
    {
      id: 'bookings',
      icon: Calendar,
      title: 'Book Now',
      description: 'Reserve experiences',
      color: 'bg-tea-500',
    },
  ];

  return (
    <div className="min-h-screen pb-20 safe-area-top">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-nature-500 to-nature-700 text-white px-6 pt-12 pb-8">
        <h1 className="text-3xl font-bold mb-2">
          Nandi County
        </h1>
        <h2 className="text-2xl font-semibold mb-4">
          Smart Tourism Guide
        </h2>
        <p className="text-nature-100 text-sm">
          Discover breathtaking hills, waterfalls, and rich cultural heritage
        </p>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onNavigate(action.id)}
                className={`${action.color} rounded-xl p-4 text-white hover:shadow-lg transition-all transform hover:scale-105`}
              >
                <Icon size={28} className="mb-2 mx-auto" />
                <div className="text-xs font-semibold mb-1">{action.title}</div>
                <div className="text-xs opacity-90">{action.description}</div>
              </button>
            );
          })}
        </div>

        {/* Featured Locations */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">
              Featured Locations
            </h3>
            <button
              onClick={() => onNavigate('map')}
              className="text-nature-600 font-semibold text-sm flex items-center gap-1"
            >
              See All
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="space-y-4">
            {featuredLocations.map((location) => (
              <LocationCard
                key={location.id}
                location={location}
                onViewAR={(loc) => {
                  onNavigate('ar');
                  onViewLocation(loc);
                }}
                onBook={(loc) => {
                  onNavigate('bookings');
                  onViewLocation(loc);
                }}
              />
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-tea-50 border border-tea-200 rounded-xl p-4 mt-6">
          <h4 className="font-bold text-gray-900 mb-2">
            🌿 Travel Tips
          </h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Start early for the best weather</li>
            <li>• Bring water and snacks</li>
            <li>• Respect local culture and nature</li>
            <li>• Book guides for challenging trails</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
