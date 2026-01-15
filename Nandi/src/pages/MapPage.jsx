/**
 * Interactive Map Page Component
 * Displays map with location pins and cards
 */
import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import LocationCard from '../components/LocationCard';
import { locations } from '../data/mockData';

export default function MapPage({ onViewLocation }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // Center coordinates for Nandi County
  const mapCenter = { lat: 0.1833, lng: 35.0500 };

  // Request user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  // Simple map view using Google Maps embed (placeholder)
  // In production, integrate with Google Maps JavaScript API or Mapbox
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${mapCenter.lat},${mapCenter.lng}&zoom=11`;

  return (
    <div className="min-h-screen pb-20 safe-area-top">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">Explore Map</h1>
        <p className="text-sm text-gray-600">Tap on locations to learn more</p>
      </div>

      {/* Map Container */}
      <div className="relative h-96 bg-nature-100">
        {/* Map Placeholder - Replace with actual map integration */}
        <div className="absolute inset-0 bg-gradient-to-br from-nature-200 to-nature-400 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <MapPin size={48} className="mx-auto mb-3 opacity-75" />
            <p className="text-lg font-semibold mb-2">Interactive Map</p>
            <p className="text-sm opacity-90">
              {userLocation
                ? 'GPS enabled - Your location detected'
                : 'Enable GPS for better experience'}
            </p>
          </div>
        </div>

        {/* Location Pins Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => setSelectedLocation(location)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto hover:scale-125 transition-transform"
              style={{
                left: `${50 + (location.coordinates.lng - mapCenter.lng) * 1000}%`,
                top: `${50 - (location.coordinates.lat - mapCenter.lat) * 1000}%`,
              }}
            >
              <MapPin
                size={32}
                className={`${
                  selectedLocation?.id === location.id
                    ? 'text-waterfall-500 fill-waterfall-500'
                    : 'text-nature-600 fill-white'
                } drop-shadow-lg`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Location Cards List */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          All Locations
        </h2>
        <div className="space-y-4">
          {locations.map((location) => (
            <LocationCard
              key={location.id}
              location={location}
              onViewAR={(loc) => {
                onViewLocation('ar', loc);
              }}
              onBook={(loc) => {
                onViewLocation('bookings', loc);
              }}
            />
          ))}
        </div>
      </div>

      {/* Selected Location Modal (Mobile-friendly) */}
      {selectedLocation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto animate-slide-up">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h3 className="text-lg font-bold">{selectedLocation.name}</h3>
              <button
                onClick={() => setSelectedLocation(null)}
                className="text-gray-500 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <LocationCard
                location={selectedLocation}
                onViewAR={(loc) => {
                  setSelectedLocation(null);
                  onViewLocation('ar', loc);
                }}
                onBook={(loc) => {
                  setSelectedLocation(null);
                  onViewLocation('bookings', loc);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
