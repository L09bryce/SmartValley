/**
 * Profile Page Component
 * User profile and settings
 */
import { User, Calendar, MapPin, Settings, Heart, HelpCircle } from 'lucide-react';

export default function Profile({ onNavigate }) {
  // Mock user data
  const user = {
    name: 'Tourist',
    email: 'tourist@example.com',
    avatar: '👤',
  };

  const myBookings = [
    // Mock booking data - in real app, fetch from API
    {
      id: 1,
      service: 'Local Tour Guide',
      location: 'Kibiru Hills',
      date: '2024-01-20',
      time: '09:00',
    },
  ];

  return (
    <div className="min-h-screen pb-20 safe-area-top bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-nature-500 to-nature-700 text-white px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-3xl">
            {user.avatar}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-nature-100 text-sm">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* My Bookings */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Calendar className="text-nature-500" size={20} />
              <h2 className="text-lg font-bold text-gray-900">My Bookings</h2>
            </div>
          </div>
          {myBookings.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {myBookings.map((booking) => (
                <div key={booking.id} className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {booking.service}
                      </h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                        <MapPin size={14} />
                        {booking.location}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                      Confirmed
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    {new Date(booking.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}{' '}
                    at {booking.time}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <Calendar className="mx-auto mb-2 text-gray-400" size={32} />
              <p className="text-sm">No bookings yet</p>
              <button
                onClick={() => onNavigate('bookings')}
                className="mt-3 text-nature-600 font-semibold text-sm"
              >
                Book an experience
              </button>
            </div>
          )}
        </div>

        {/* Favorite Locations */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Heart className="text-red-500" size={20} />
              <h2 className="text-lg font-bold text-gray-900">Favorites</h2>
            </div>
          </div>
          <div className="p-6 text-center text-gray-500">
            <Heart className="mx-auto mb-2 text-gray-300" size={32} />
            <p className="text-sm">No favorite locations yet</p>
            <button
              onClick={() => onNavigate('map')}
              className="mt-3 text-nature-600 font-semibold text-sm"
            >
              Explore locations
            </button>
          </div>
        </div>

        {/* Settings & Help */}
        <div className="space-y-3">
          <button
            onClick={() => alert('Settings coming soon!')}
            className="w-full bg-white rounded-xl shadow-sm p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
          >
            <Settings className="text-gray-600" size={20} />
            <span className="flex-1 text-left font-medium text-gray-900">
              Settings
            </span>
            <span className="text-gray-400">›</span>
          </button>

          <button
            onClick={() => alert('Help center coming soon!')}
            className="w-full bg-white rounded-xl shadow-sm p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
          >
            <HelpCircle className="text-gray-600" size={20} />
            <span className="flex-1 text-left font-medium text-gray-900">
              Help & Support
            </span>
            <span className="text-gray-400">›</span>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center text-gray-500 text-xs pt-4">
          <p>Nandi County Smart Tourism Guide</p>
          <p className="mt-1">Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
