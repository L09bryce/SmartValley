/**
 * AR Mode Page Component
 * Simulates AR experience with camera view and overlays
 */
import { useState, useEffect } from 'react';
import { X, AlertTriangle, Info, BookOpen } from 'lucide-react';
import { difficultyColors } from '../data/mockData';
import { locations } from '../data/mockData';

export default function ARMode({ selectedLocation, onNavigate }) {
  const [arSupported, setArSupported] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(
    selectedLocation || locations[0]
  );
  const [showInfo, setShowInfo] = useState(true);
  const [showCamera, setShowCamera] = useState(true);

  // Check for AR support
  useEffect(() => {
    // Check for WebXR or camera API support
    const hasWebXR = 'xr' in navigator;
    const hasMediaDevices = 'mediaDevices' in navigator;
    setArSupported(hasWebXR || hasMediaDevices);
  }, []);

  // Simulate location detection (in real app, use GPS + AR)
  const handleLocationSelect = (location) => {
    setCurrentLocation(location);
    setShowInfo(true);
  };

  return (
    <div className="min-h-screen pb-20 bg-black safe-area-top relative overflow-hidden">
      {/* Camera View Simulation */}
      {showCamera && (
        <div className="absolute inset-0 bg-gradient-to-br from-nature-600 via-tea-600 to-waterfall-600 opacity-80">
          {/* Simulated camera view with nature background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center px-6">
              <div className="text-6xl mb-4">📷</div>
              <p className="text-lg font-semibold">AR Camera View</p>
              <p className="text-sm opacity-75 mt-2">
                Point your device at a location
              </p>
            </div>
          </div>
        </div>
      )}

      {/* AR Overlay Information */}
      {showInfo && currentLocation && (
        <div className="absolute top-4 left-4 right-4 z-10 animate-fade-in">
          <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  {currentLocation.name}
                </h2>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    difficultyColors[currentLocation.difficulty]
                  }`}
                >
                  {currentLocation.difficulty}
                </span>
              </div>
              <button
                onClick={() => setShowInfo(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-sm mb-3">
              {currentLocation.description}
            </p>

            {/* Safety Warning */}
            <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded mb-3">
              <div className="flex items-start">
                <AlertTriangle className="text-amber-600 mr-2 flex-shrink-0" size={18} />
                <p className="text-amber-800 text-xs font-medium">
                  {currentLocation.safetyTips}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  // Navigate to bookings with current location
                  if (onNavigate) {
                    onNavigate('bookings', currentLocation);
                  }
                }}
                className="flex-1 bg-nature-500 hover:bg-nature-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen size={16} />
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Controls Panel */}
      <div className="absolute bottom-24 left-0 right-0 px-4 z-10">
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Select Location</h3>
            {!arSupported && (
              <span className="text-xs text-amber-600 flex items-center gap-1">
                <Info size={14} />
                AR Preview Mode
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => handleLocationSelect(location)}
                className={`text-left p-2 rounded-lg text-xs transition-colors ${
                  currentLocation.id === location.id
                    ? 'bg-nature-100 border-2 border-nature-500'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                <div className="font-semibold text-gray-900 mb-1">
                  {location.name}
                </div>
                <div className="text-gray-600">{location.type}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Toggle Camera Button */}
      <button
        onClick={() => setShowCamera(!showCamera)}
        className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-3 rounded-full z-20"
      >
        {showCamera ? '📷' : '👁️'}
      </button>

      {/* AR Not Supported Fallback */}
      {!arSupported && (
        <div className="absolute bottom-32 left-4 right-4 bg-blue-50 border border-blue-200 rounded-xl p-4 z-10">
          <div className="flex items-start gap-3">
            <Info className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm text-blue-900">
              <p className="font-semibold mb-1">AR Preview Mode</p>
              <p className="text-xs">
                Your device doesn't support AR yet. This is a preview simulation.
                Full AR experience coming soon!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
