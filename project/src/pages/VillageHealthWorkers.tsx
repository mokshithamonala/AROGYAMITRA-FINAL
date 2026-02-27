import React, { useState, useEffect } from 'react';
import { ArrowLeft, Users, Phone, MapPin, Star, Filter, Search } from 'lucide-react';

interface VillageHealthWorkersProps {
  onBack: () => void;
}

interface HealthWorker {
  id: string;
  name: string;
  type: 'ASHA' | 'ANM' | 'CHO' | 'Medical Officer';
  village: string;
  phone: string;
  experience: string;
  specialization: string[];
  rating: number;
  availability: string;
  distance: string;
}

export const VillageHealthWorkers: React.FC<VillageHealthWorkersProps> = ({ onBack }) => {
  const [workers, setWorkers] = useState<HealthWorker[]>([]);
  const [filteredWorkers, setFilteredWorkers] = useState<HealthWorker[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');

  useEffect(() => {
    const mockWorkers: HealthWorker[] = [
      {
        id: '1',
        name: 'Sunitha Devi',
        type: 'ASHA',
        village: 'Gannavaram',
        phone: '+91-9876543210',
        experience: '8 years',
        specialization: ['Maternal Health', 'Child Care', 'Immunization'],
        rating: 4.8,
        availability: 'Available Now',
        distance: '2.3 km away'
      },
      {
        id: '2',
        name: 'Dr. Ramesh Kumar',
        type: 'Medical Officer',
        village: 'Vijayawada Rural',
        phone: '+91-9876543211',
        experience: '12 years',
        specialization: ['General Medicine', 'Emergency Care', 'Diabetes Management'],
        rating: 4.9,
        availability: 'Available from 2 PM',
        distance: '5.1 km away'
      },
      {
        id: '3',
        name: 'Lakshmi Priya',
        type: 'ANM',
        village: 'Mylavaram',
        phone: '+91-9876543212',
        experience: '6 years',
        specialization: ['Nursing Care', 'Vaccination', 'Family Planning'],
        rating: 4.6,
        availability: 'Available Now',
        distance: '3.7 km away'
      },
      {
        id: '4',
        name: 'Rajesh Babu',
        type: 'CHO',
        village: 'Gudivada',
        phone: '+91-9876543213',
        experience: '10 years',
        specialization: ['Community Health', 'Health Education', 'Disease Prevention'],
        rating: 4.7,
        availability: 'Available from 10 AM',
        distance: '7.2 km away'
      },
      {
        id: '5',
        name: 'Kalyani Sharma',
        type: 'ASHA',
        village: 'Nandigama',
        phone: '+91-9876543214',
        experience: '5 years',
        specialization: ['Women Health', 'Nutrition', 'Health Awareness'],
        rating: 4.5,
        availability: 'Available Now',
        distance: '4.8 km away'
      }
    ];

    setWorkers(mockWorkers);
    setFilteredWorkers(mockWorkers);
  }, []);

  useEffect(() => {
    let filtered = workers;
    
    if (searchTerm) {
      filtered = filtered.filter(worker =>
        worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.specialization.some(spec => 
          spec.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    if (selectedType !== 'All Types') {
      filtered = filtered.filter(worker => worker.type === selectedType);
    }
    
    setFilteredWorkers(filtered);
  }, [searchTerm, selectedType, workers]);

  const callWorker = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const workerTypes = ['All Types', 'ASHA', 'ANM', 'CHO', 'Medical Officer'];

  const getWorkerTypeColor = (type: string) => {
    switch (type) {
      case 'ASHA': return 'bg-pink-100 text-pink-700';
      case 'ANM': return 'bg-blue-100 text-blue-700';
      case 'CHO': return 'bg-green-100 text-green-700';
      case 'Medical Officer': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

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
          <Users className="h-6 w-6 text-teal-600 mr-2" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Village Health Workers</h1>
            <p className="text-gray-600">Connect with local health workers and ASHAs</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, village, or specialization..."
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
              {workerTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Health Workers List */}
      <div className="space-y-4">
        {filteredWorkers.map(worker => (
          <div key={worker.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{worker.name}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getWorkerTypeColor(worker.type)}`}>
                        {worker.type}
                      </span>
                      <div className="flex items-center text-sm text-gray-600">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span>{worker.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <button
                      onClick={() => callWorker(worker.phone)}
                      className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call</span>
                    </button>
                    
                    <div className={`px-3 py-1 rounded-full text-sm ${
                      worker.availability.includes('Available Now') 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {worker.availability}
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{worker.village}</span>
                  </div>
                  <div>
                    <span className="font-medium">Experience: </span>
                    <span>{worker.experience}</span>
                  </div>
                  <div className="text-teal-600 font-medium">
                    {worker.distance}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Specializations:</h4>
                  <div className="flex flex-wrap gap-2">
                    {worker.specialization.map(spec => (
                      <span
                        key={spec}
                        className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredWorkers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No health workers found</h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}

      {/* Information Section */}
      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <h2 className="text-lg font-bold text-blue-900 mb-3">About Village Health Workers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-blue-800">
          <div>
            <h3 className="font-semibold mb-2">ASHA (Accredited Social Health Activist)</h3>
            <p>Community health workers who provide basic healthcare services and connect communities to healthcare facilities.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">ANM (Auxiliary Nurse Midwife)</h3>
            <p>Healthcare professionals providing nursing care, immunization services, and maternal health support.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">CHO (Community Health Officer)</h3>
            <p>Mid-level healthcare providers offering comprehensive primary healthcare services at community level.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Medical Officer</h3>
            <p>Qualified doctors providing medical consultation, treatment, and emergency healthcare services.</p>
          </div>
        </div>
      </div>
    </div>
  );
};