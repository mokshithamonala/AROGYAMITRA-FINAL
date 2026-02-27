import React, { useState } from 'react';
import { Phone, AlertTriangle } from 'lucide-react';

export const EmergencyContact: React.FC = () => {
  const [showEmergency, setShowEmergency] = useState(false);

  const emergencyNumbers = [
    { service: 'Ambulance (National)', number: '108', description: '24/7 Emergency Medical Service' },
    { service: 'Police Emergency', number: '100', description: 'Police Emergency Response' },
    { service: 'Fire Service', number: '101', description: 'Fire Emergency Service' },
    { service: 'Women Helpline', number: '1091', description: '24x7 Women in Distress' },
    { service: 'Child Helpline', number: '1098', description: 'Child Emergency Service' },
    { service: 'Disaster Helpline', number: '108', description: 'Natural Disaster Emergency' }
  ];

  const callEmergency = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <>
      {/* Emergency Button */}
      <button
        onClick={() => setShowEmergency(true)}
        className="fixed bottom-6 left-6 bg-red-500 text-white p-4 rounded-full shadow-lg hover:bg-red-600 transition-all duration-300 hover:scale-110 z-50 animate-pulse"
      >
        <Phone className="h-6 w-6" />
      </button>

      {/* Emergency Modal */}
      {showEmergency && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-500 mr-2" />
              <h3 className="text-lg font-bold text-gray-900">Emergency Contacts</h3>
            </div>
            
            <div className="space-y-3">
              {emergencyNumbers.map((emergency, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{emergency.service}</h4>
                    <p className="text-sm text-gray-600">{emergency.description}</p>
                  </div>
                  <button
                    onClick={() => callEmergency(emergency.number)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-2 ml-4"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="font-bold">{emergency.number}</span>
                  </button>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> For life-threatening emergencies, call 108 immediately. 
                These services are free and available 24/7 across India.
              </p>
            </div>
            
            <button
              onClick={() => setShowEmergency(false)}
              className="w-full mt-4 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};