/**
 * Bookings Page Component
 * Handles booking flows for tours, homestays, rentals, etc.
 */
import { useState } from 'react';
import { Calendar, Clock, User, CheckCircle, ArrowLeft } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { bookingServices } from '../data/mockData';

export default function Bookings({ selectedLocation, onNavigate }) {
  const [step, setStep] = useState('services'); // services, date, confirm, success
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingDetails, setBookingDetails] = useState(null);

  const timeSlots = ['09:00', '11:00', '14:00', '16:00'];

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setStep('date');
  };

  const handleDateSelect = () => {
    if (selectedDate && selectedTime) {
      setStep('confirm');
    }
  };

  const handleConfirmBooking = () => {
    const booking = {
      id: Date.now(),
      service: selectedService,
      location: selectedLocation?.name || 'Nandi County',
      date: selectedDate,
      time: selectedTime,
      total: selectedService.price,
      status: 'confirmed',
    };
    setBookingDetails(booking);
    setStep('success');
  };

  // Booking Success Screen
  if (step === 'success' && bookingDetails) {
    return (
      <div className="min-h-screen pb-20 safe-area-top bg-gradient-to-br from-nature-50 to-tea-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Booking Confirmed!
            </h2>
            <p className="text-gray-600">
              Your experience is reserved successfully
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Service</p>
                <p className="font-semibold text-gray-900">
                  {bookingDetails.service.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Location</p>
                <p className="font-semibold text-gray-900">
                  {bookingDetails.location}
                </p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(bookingDetails.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Time</p>
                  <p className="font-semibold text-gray-900">
                    {bookingDetails.time}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total</span>
                  <span className="text-xl font-bold text-nature-600">
                    KES {bookingDetails.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setStep('services');
              setSelectedService(null);
              setSelectedDate('');
              setSelectedTime('');
              setBookingDetails(null);
            }}
            className="w-full bg-nature-500 hover:bg-nature-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  // Booking Confirmation Screen
  if (step === 'confirm' && selectedService) {
    return (
      <div className="min-h-screen pb-20 safe-area-top bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setStep('date')}
              className="text-gray-600"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Confirm Booking</h1>
          </div>
        </div>

        <div className="px-6 py-6">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Booking Summary
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Service</p>
                <p className="font-semibold text-gray-900">
                  {selectedService.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Location</p>
                <p className="font-semibold text-gray-900">
                  {selectedLocation?.name || 'Nandi County'}
                </p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(selectedDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Time</p>
                  <p className="font-semibold text-gray-900">{selectedTime}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Amount</span>
                  <span className="text-2xl font-bold text-nature-600">
                    KES {selectedService.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirmBooking}
            className="w-full bg-nature-500 hover:bg-nature-600 text-white font-semibold py-4 px-4 rounded-lg transition-colors text-lg"
          >
            Confirm & Pay
          </button>
        </div>
      </div>
    );
  }

  // Date Selection Screen
  if (step === 'date' && selectedService) {
    return (
      <div className="min-h-screen pb-20 safe-area-top bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setStep('services')}
              className="text-gray-600"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-900">
              Select Date & Time
            </h1>
          </div>
        </div>

        <div className="px-6 py-6">
          {/* Date Picker */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="text-nature-500" size={24} />
              <h2 className="text-lg font-bold text-gray-900">Select Date</h2>
            </div>
            <input
              type="date"
              min={today}
              max={maxDate}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nature-500 focus:outline-none text-lg"
            />
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-nature-500" size={24} />
                <h2 className="text-lg font-bold text-gray-900">Select Time</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedTime === time
                        ? 'border-nature-500 bg-nature-50 text-nature-700 font-semibold'
                        : 'border-gray-200 hover:border-nature-300 text-gray-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedDate && selectedTime && (
            <button
              onClick={handleDateSelect}
              className="w-full bg-nature-500 hover:bg-nature-600 text-white font-semibold py-4 px-4 rounded-lg transition-colors text-lg"
            >
              Continue
            </button>
          )}
        </div>
      </div>
    );
  }

  // Service Selection Screen (Default)
  return (
    <div className="min-h-screen pb-20 safe-area-top bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">Book Experience</h1>
        <p className="text-sm text-gray-600">
          Choose a service to book
        </p>
      </div>

      <div className="px-6 py-6">
        {selectedLocation && (
          <div className="bg-nature-50 border border-nature-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <User className="text-nature-600" size={18} />
              <span className="text-sm font-semibold text-nature-900">
                Booking for: {selectedLocation.name}
              </span>
            </div>
            <p className="text-xs text-nature-700">
              {selectedLocation.description}
            </p>
          </div>
        )}

        <div className="space-y-4">
          {bookingServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={handleServiceSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
