import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Search, Phone, Navigation, Clock, Star, Filter, Map } from 'lucide-react';

interface HealthcareCentersProps {
  onBack: () => void;
}

interface HealthcareCenter {
  id: string;
  name: string;
  type: string;
  address: string;
  distance: string;
  rating: number;
  isOpen: boolean;
  openHours: string;
  phone: string;
  services: string[];
  emergency: boolean;
  coordinates: { lat: number; lng: number };
}

export const HealthcareCenters: React.FC<HealthcareCentersProps> = ({ onBack }) => {
  const [centers, setCenters] = useState<HealthcareCenter[]>([]);
  const [filteredCenters, setFilteredCenters] = useState<HealthcareCenter[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [showMap, setShowMap] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number; lng: number} | null>(null);

  useEffect(() => {
    // Simulate loading healthcare centers
    const mockCenters: HealthcareCenter[] = [
      {
        id: '1',
        name: 'Government General Hospital',
        type: 'Hospital',
        address: 'MG Road, Vijayawada, Andhra Pradesh',
        distance: '2.5 km away',
        rating: 4.2,
        isOpen: true,
        openHours: '24/7',
        phone: '+91-866-2578910',
        services: ['Emergency', 'General Medicine', 'Surgery', 'Pediatrics'],
        emergency: true,
        coordinates: { lat: 16.5062, lng: 80.6480 }
      },
      {
        id: '2',
        name: 'Primary Health Center - Gannavaram',
        type: 'PHC',
        address: 'Gannavaram, Krishna District, AP',
        distance: '8.2 km away',
        rating: 3.8,
        isOpen: true,
        openHours: '9:00 AM - 5:00 PM',
        phone: '+91-866-2571234',
        services: ['General Medicine', 'Vaccination', 'Maternal Care'],
        emergency: false,
        coordinates: { lat: 16.5370, lng: 80.8037 }
      },
      {
        id: '3',
        name: 'Community Health Center',
        type: 'CHC',
        address: 'Machilipatnam Road, Vijayawada',
        distance: '5.1 km away',
        rating: 4.0,
        isOpen: true,
        openHours: '8:00 AM - 8:00 PM',
        phone: '+91-866-2575678',
        services: ['General Medicine', 'Laboratory', 'X-Ray', 'Dental'],
        emergency: true,
        coordinates: { lat: 16.4950, lng: 80.6380 }
      },
      {
        id: '4',
        name: 'Rural Hospital Mylavaram',
        type: 'Rural Hospital',
        address: 'Mylavaram, Krishna District, AP',
        distance: '12.3 km away',
        rating: 3.5,
        isOpen: true,
        openHours: '9:00 AM - 6:00 PM',
        phone: '+91-866-2589012',
        services: ['General Medicine', 'Gynecology', 'Pediatrics'],
        emergency: false,
        coordinates: { lat: 16.5147, lng: 80.8511 }
      }
    ];

    setCenters(mockCenters);
    setFilteredCenters(mockCenters);

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.log('Location access denied')
      );
    }
  }, []);

  useEffect(() => {
    let filtered = centers;
    
    if (searchTerm) {
      filtered = filtered.filter(center =>
        center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.services.some(service => 
          service.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    if (selectedType !== 'All Types') {
      filtered = filtered.filter(center => center.type === selectedType);
    }
    
    setFilteredCenters(filtered);
  }, [searchTerm, selectedType, centers]);

  const getDirections = (center: HealthcareCenter) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${center.coordinates.lat},${center.coordinates.lng}&travelmode=driving`;
    window.open(url, '_blank');
  };

  const callCenter = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const types = ['All Types', 'Hospital', 'PHC', 'CHC', 'Rural Hospital'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="flex items-center text-teal-600 hover:text-teal-700 transition-colors mr-4"
          >
            <ArrowLeft className="h-5 w-5 mr-1" />
          </button>
          <div className="flex items-center">
            <MapPin className="h-6 w-6 text-teal-600 mr-2" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Healthcare Centers</h1>
              <p className="text-gray-600">Find nearby healthcare facilities</p>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => setShowMap(!showMap)}
          className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors flex items-center space-x-2"
        >
          <Map className="h-4 w-4" />
          <span>{showMap ? 'List View' : 'Map View'}</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search healthcare centers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredCenters.map(center => (
          <div key={center.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{center.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        center.emergency ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {center.emergency ? '24/7 Emergency' : center.type}
                      </span>
                      {center.type === 'Hospital' && (
                        <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                          Hospital
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex lg:flex-col items-center lg:items-end space-x-2 lg:space-x-0">
                    <button
                      onClick={() => callCenter(center.phone)}
                      className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-1 mb-2"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call Now</span>
                    </button>
                    
                    <button
                      onClick={() => getDirections(center)}
                      className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors flex items-center space-x-1"
                    >
                      <Navigation className="h-4 w-4" />
                      <span>Directions</span>
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-gray-600 mb-3">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{center.address}</span>
                  </div>
                  <span className="text-teal-600 font-medium text-sm">{center.distance}</span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{center.openHours}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span>{center.rating} rating</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Available Services:</h4>
                  <div className="flex flex-wrap gap-2">
                    {center.services.map(service => (
                      <span
                        key={service}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCenters.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No healthcare centers found</h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};