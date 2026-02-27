import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield, Calendar, Clock, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

interface VaccinationsProps {
  onBack: () => void;
}

interface Vaccination {
  id: string;
  name: string;
  description: string;
  ageGroup: string;
  doses: number;
  interval: string;
  dueDate?: string;
  isUpcoming?: boolean;
}

interface VaccinationCenter {
  id: string;
  name: string;
  address: string;
  distance: string;
  availableVaccines: string[];
}

export const Vaccinations: React.FC<VaccinationsProps> = ({ onBack }) => {
  const [upcomingVaccinations, setUpcomingVaccinations] = useState<Vaccination[]>([]);
  const [availableVaccines, setAvailableVaccines] = useState<Vaccination[]>([]);
  const [vaccinationCenters, setVaccinationCenters] = useState<VaccinationCenter[]>([]);
  const [selectedVaccine, setSelectedVaccine] = useState<string | null>(null);
  const [selectedCenter, setSelectedCenter] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    // Mock data for upcoming vaccinations
    setUpcomingVaccinations([
      {
        id: '1',
        name: 'COVID-19 Vaccine',
        description: 'Protection against COVID-19',
        ageGroup: '18+ years',
        doses: 2,
        interval: '28 days',
        dueDate: '2024-03-15',
        isUpcoming: true
      }
    ]);

    // Mock data for available vaccines
    setAvailableVaccines([
      {
        id: '2',
        name: 'COVID-19 Vaccine',
        description: 'Protection against COVID-19',
        ageGroup: '18+ years',
        doses: 2,
        interval: '28 days'
      },
      {
        id: '3',
        name: 'Hepatitis B',
        description: 'Protection against Hepatitis B virus',
        ageGroup: 'All ages',
        doses: 3,
        interval: '1-6 months'
      },
      {
        id: '4',
        name: 'Tetanus',
        description: 'Protection against tetanus infection',
        ageGroup: 'All ages',
        doses: 1,
        interval: '10 years booster'
      },
      {
        id: '5',
        name: 'Influenza',
        description: 'Annual flu protection',
        ageGroup: '6+ months',
        doses: 1,
        interval: 'Annual'
      }
    ]);

    // Mock data for vaccination centers
    setVaccinationCenters([
      {
        id: '1',
        name: 'Government General Hospital',
        address: 'MG Road, Vijayawada, Andhra Pradesh',
        distance: '2.5 km away',
        availableVaccines: ['COVID-19 Vaccine', 'Hepatitis B', 'Tetanus', 'Influenza']
      },
      {
        id: '2',
        name: 'Primary Health Center - Gannavaram',
        address: 'Gannavaram, Krishna District, AP',
        distance: '8.2 km away',
        availableVaccines: ['COVID-19 Vaccine', 'Tetanus', 'Influenza']
      },
      {
        id: '3',
        name: 'Community Health Center',
        address: 'Machilipatnam Road, Vijayawada',
        distance: '5.1 km away',
        availableVaccines: ['COVID-19 Vaccine', 'Hepatitis B', 'Tetanus']
      }
    ]);
  }, []);

  const scheduleVaccination = (vaccineId: string) => {
    setSelectedVaccine(vaccineId);
    setShowBookingModal(true);
  };

  const confirmBooking = () => {
    if (selectedVaccine && selectedCenter && selectedDate && selectedTime) {
      alert('Vaccination appointment booked successfully!');
      setShowBookingModal(false);
      // Reset form
      setSelectedVaccine(null);
      setSelectedCenter(null);
      setSelectedDate('');
      setSelectedTime('');
    }
  };

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-teal-600 hover:text-teal-700 transition-colors mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
        </button>
        <div className="flex items-center">
          <Shield className="h-6 w-6 text-teal-600 mr-2" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Vaccinations</h1>
            <p className="text-gray-600">Track and schedule your vaccinations</p>
          </div>
        </div>
      </div>

      {/* Upcoming Vaccinations */}
      {upcomingVaccinations.length > 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4 mb-8">
          <div className="flex items-center mb-3">
            <Calendar className="h-5 w-5 text-yellow-600 mr-2" />
            <h2 className="text-lg font-semibold text-yellow-800">Upcoming Vaccinations</h2>
          </div>
          
          {upcomingVaccinations.map(vaccine => (
            <div key={vaccine.id} className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">{vaccine.name}</h3>
                  <p className="text-gray-600 text-sm">{vaccine.description}</p>
                  <p className="text-yellow-700 font-medium text-sm mt-1">
                    Due: {new Date(vaccine.dueDate!).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => scheduleVaccination(vaccine.id)}
                  className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Available Vaccines */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Available Vaccines</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {availableVaccines.map(vaccine => (
            <div key={vaccine.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{vaccine.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{vaccine.description}</p>
                  
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center">
                      <span className="font-medium w-20">Age Group:</span>
                      <span>{vaccine.ageGroup}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium w-20">Doses:</span>
                      <span>{vaccine.doses}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium w-20">Interval:</span>
                      <span>{vaccine.interval}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => scheduleVaccination(vaccine.id)}
                className="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition-colors"
              >
                Schedule Vaccination
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Vaccination Centers */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Vaccination Centers</h2>
        <div className="space-y-4">
          {vaccinationCenters.map(center => (
            <div key={center.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{center.name}</h3>
                  <div className="flex items-center text-gray-600 mt-1 mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{center.address}</span>
                    <span className="ml-4 text-teal-600 font-medium text-sm">{center.distance}</span>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Available Vaccines:</h4>
                    <div className="flex flex-wrap gap-2">
                      {center.availableVaccines.map(vaccine => (
                        <span
                          key={vaccine}
                          className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                        >
                          {vaccine}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                    Get Directions
                  </button>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm">
                    Call Center
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Schedule Vaccination</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Selected Vaccine
                </label>
                <div className="bg-gray-100 p-3 rounded-lg">
                  {selectedVaccine && availableVaccines.find(v => v.id === selectedVaccine)?.name}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Vaccination Center
                </label>
                <select
                  value={selectedCenter || ''}
                  onChange={(e) => setSelectedCenter(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select a center</option>
                  {vaccinationCenters.map(center => (
                    <option key={center.id} value={center.id}>{center.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Time
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowBookingModal(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                disabled={!selectedCenter || !selectedDate || !selectedTime}
                className="flex-1 bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};