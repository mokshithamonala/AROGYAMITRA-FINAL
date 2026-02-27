import React, { useState } from 'react';
import { ArrowLeft, FileText, Plus, Download, Share2, Eye, Lock, Calendar } from 'lucide-react';

interface HealthRecordsProps {
  onBack: () => void;
}

interface HealthRecord {
  id: string;
  title: string;
  type: 'prescription' | 'lab-report' | 'consultation' | 'vaccination' | 'medical-certificate';
  date: string;
  doctor: string;
  hospital: string;
  fileUrl?: string;
  isPrivate: boolean;
}

export const HealthRecords: React.FC<HealthRecordsProps> = ({ onBack }) => {
  const [records, setRecords] = useState<HealthRecord[]>([
    {
      id: '1',
      title: 'Blood Test Results',
      type: 'lab-report',
      date: '2024-01-15',
      doctor: 'Dr. Ramesh Kumar',
      hospital: 'Government General Hospital',
      fileUrl: '#',
      isPrivate: false
    },
    {
      id: '2',
      title: 'Diabetes Consultation',
      type: 'consultation',
      date: '2024-01-10',
      doctor: 'Dr. Priya Sharma',
      hospital: 'Primary Health Center',
      fileUrl: '#',
      isPrivate: true
    },
    {
      id: '3',
      title: 'COVID-19 Vaccination Certificate',
      type: 'vaccination',
      date: '2024-01-05',
      doctor: 'Dr. Suresh Babu',
      hospital: 'Community Health Center',
      fileUrl: '#',
      isPrivate: false
    },
    {
      id: '4',
      title: 'Hypertension Prescription',
      type: 'prescription',
      date: '2023-12-28',
      doctor: 'Dr. Lakshmi Devi',
      hospital: 'Rural Hospital',
      fileUrl: '#',
      isPrivate: true
    }
  ]);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedType, setSelectedType] = useState<string>('all');

  const recordTypes = [
    { value: 'all', label: 'All Records' },
    { value: 'prescription', label: 'Prescriptions' },
    { value: 'lab-report', label: 'Lab Reports' },
    { value: 'consultation', label: 'Consultations' },
    { value: 'vaccination', label: 'Vaccinations' },
    { value: 'medical-certificate', label: 'Medical Certificates' }
  ];

  const getRecordIcon = (type: string) => {
    switch (type) {
      case 'prescription': return '💊';
      case 'lab-report': return '🧪';
      case 'consultation': return '👨‍⚕️';
      case 'vaccination': return '💉';
      case 'medical-certificate': return '📜';
      default: return '📄';
    }
  };

  const getRecordColor = (type: string) => {
    switch (type) {
      case 'prescription': return 'bg-green-100 text-green-700';
      case 'lab-report': return 'bg-blue-100 text-blue-700';
      case 'consultation': return 'bg-purple-100 text-purple-700';
      case 'vaccination': return 'bg-yellow-100 text-yellow-700';
      case 'medical-certificate': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredRecords = selectedType === 'all' 
    ? records 
    : records.filter(record => record.type === selectedType);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
            <FileText className="h-6 w-6 text-teal-600 mr-2" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Health Records</h1>
              <p className="text-gray-600">Securely store and manage your health records</p>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Record</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {recordTypes.map(type => (
            <button
              key={type.value}
              onClick={() => setSelectedType(type.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedType === type.value
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecords.map(record => (
          <div key={record.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getRecordIcon(record.type)}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg">{record.title}</h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRecordColor(record.type)}`}>
                    {record.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                </div>
              </div>
              
              {record.isPrivate && (
                <Lock className="h-4 w-4 text-gray-400" />
              )}
            </div>
            
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{new Date(record.date).toLocaleDateString()}</span>
              </div>
              <div>
                <span className="font-medium">Doctor:</span> {record.doctor}
              </div>
              <div>
                <span className="font-medium">Hospital:</span> {record.hospital}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button className="flex-1 bg-blue-500 text-white py-2 px-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-1 text-sm">
                <Eye className="h-4 w-4" />
                <span>View</span>
              </button>
              
              <button className="bg-green-500 text-white py-2 px-3 rounded-lg hover:bg-green-600 transition-colors">
                <Download className="h-4 w-4" />
              </button>
              
              <button className="bg-gray-500 text-white py-2 px-3 rounded-lg hover:bg-gray-600 transition-colors">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No health records found</h3>
          <p className="text-gray-600">Upload your first health record to get started</p>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Add Health Record</h3>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Record Title
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                  placeholder="Enter record title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Record Type
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500">
                  <option value="">Select type</option>
                  <option value="prescription">Prescription</option>
                  <option value="lab-report">Lab Report</option>
                  <option value="consultation">Consultation</option>
                  <option value="vaccination">Vaccination</option>
                  <option value="medical-certificate">Medical Certificate</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Doctor Name
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                  placeholder="Enter doctor name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hospital/Clinic
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                  placeholder="Enter hospital or clinic name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload File
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                />
                <label className="ml-2 text-sm text-gray-700">
                  Mark as private (only you can view)
                </label>
              </div>
            </form>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle upload logic here
                  setShowUploadModal(false);
                }}
                className="flex-1 bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition-colors"
              >
                Upload Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};