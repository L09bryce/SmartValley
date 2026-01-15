import { useState } from 'react';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import ARMode from './pages/ARMode';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';

/**
 * Main App Component
 * Handles navigation between different sections of the app
 */
function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Handle navigation to different tabs
  const handleNavigate = (tab) => {
    setActiveTab(tab);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle location selection (for AR and Bookings)
  const handleViewLocation = (tab, location = null) => {
    if (location) {
      setSelectedLocation(location);
    }
    if (tab) {
      setActiveTab(tab);
    }
  };

  // Render current page based on active tab
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Home
            onNavigate={handleNavigate}
            onViewLocation={handleViewLocation}
          />
        );
      case 'map':
        return <MapPage onViewLocation={handleViewLocation} />;
      case 'ar':
        return (
          <ARMode
            selectedLocation={selectedLocation}
            onNavigate={(tab, location) => {
              if (location) setSelectedLocation(location);
              handleNavigate(tab);
            }}
          />
        );
      case 'bookings':
        return (
          <Bookings
            selectedLocation={selectedLocation}
            onNavigate={handleNavigate}
          />
        );
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;
      default:
        return (
          <Home
            onNavigate={handleNavigate}
            onViewLocation={handleViewLocation}
          />
        );
    }
  };

  return (
    <div className="App min-h-screen bg-nature-50">
      {/* Main Content */}
      <main className="pb-20">{renderPage()}</main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
