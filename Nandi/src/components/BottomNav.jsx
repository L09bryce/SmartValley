import { Home, Map, Camera, Calendar, User } from 'lucide-react';

/**
 * Bottom Navigation Bar Component
 * Mobile-first navigation for easy access to main features
 */
export default function BottomNav({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'map', icon: Map, label: 'Explore' },
    { id: 'ar', icon: Camera, label: 'AR Mode' },
    { id: 'bookings', icon: Calendar, label: 'Bookings' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-bottom">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full min-w-0 transition-colors ${
                isActive
                  ? 'text-nature-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              aria-label={item.label}
            >
              <Icon
                size={24}
                className={`mb-1 ${isActive ? 'stroke-2' : 'stroke-[1.5]'}`}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-nature-600' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
