// Mock data for Nandi County tourism locations
export const locations = [
  {
    id: 1,
    name: 'Kibiru Hills',
    type: 'hills',
    description: 'Majestic hills offering panoramic views of Nandi County',
    difficulty: 'Medium',
    coordinates: { lat: 0.1833, lng: 35.0500 },
    safetyTips: 'Wear comfortable hiking shoes. Bring water and start early.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
  },
  {
    id: 2,
    name: 'Kipchoge Waterfalls',
    type: 'waterfall',
    description: 'Beautiful cascading waterfalls surrounded by lush greenery',
    difficulty: 'Easy',
    coordinates: { lat: 0.1667, lng: 35.0333 },
    safetyTips: 'Be careful on slippery rocks. Don\'t swim alone.',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400',
  },
  {
    id: 3,
    name: 'Kapsabet Tea Plantations',
    type: 'cultural',
    description: 'Vast tea estates showcasing traditional tea farming',
    difficulty: 'Easy',
    coordinates: { lat: 0.2039, lng: 35.1050 },
    safetyTips: 'Follow guided tours. Respect the plantation workers.',
    image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400',
  },
  {
    id: 4,
    name: 'Nandi Bear Trail',
    type: 'trail',
    description: 'Challenging hiking trail through dense forest',
    difficulty: 'Hard',
    coordinates: { lat: 0.1500, lng: 35.0167 },
    safetyTips: 'Requires guide. Bring first aid kit. Inform someone of your plans.',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400',
  },
  {
    id: 5,
    name: 'Koitalel Samoei Monument',
    type: 'cultural',
    description: 'Historical monument honoring the Nandi resistance leader',
    difficulty: 'Easy',
    coordinates: { lat: 0.1950, lng: 35.0700 },
    safetyTips: 'Respect the cultural site. Photography allowed.',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=400',
  },
  {
    id: 6,
    name: 'Kapkawa Hills',
    type: 'hills',
    description: 'Scenic hills perfect for sunrise viewing',
    difficulty: 'Medium',
    coordinates: { lat: 0.1750, lng: 35.0600 },
    safetyTips: 'Best visited at dawn. Dress warmly.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
  },
];

// Booking services
export const bookingServices = [
  {
    id: 1,
    name: 'Local Tour Guide',
    icon: '👨‍🏫',
    description: 'Experienced local guides for safe exploration',
    price: 3000,
    duration: 'Half day',
  },
  {
    id: 2,
    name: 'Homestay',
    icon: '🏠',
    description: 'Authentic local accommodation experience',
    price: 2500,
    duration: 'Per night',
  },
  {
    id: 3,
    name: 'Bike Rental',
    icon: '🚴',
    description: 'Mountain bikes for trail exploration',
    price: 1500,
    duration: 'Per day',
  },
  {
    id: 4,
    name: 'Ziplining Adventure',
    icon: '🪂',
    description: 'Thrilling zipline experience over the valleys',
    price: 5000,
    duration: '2 hours',
  },
];

// Difficulty colors
export const difficultyColors = {
  Easy: 'bg-green-100 text-green-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  Hard: 'bg-red-100 text-red-800',
};
