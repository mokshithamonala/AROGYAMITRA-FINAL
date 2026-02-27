import React, { useState } from 'react';
import { ArrowLeft, Stethoscope, Search, AlertCircle, CheckCircle } from 'lucide-react';

interface DiseaseDetectionProps {
  onBack: () => void;
}

interface Symptom {
  id: string;
  name: string;
  category: string;
}

export const DiseaseDetection: React.FC<DiseaseDetectionProps> = ({ onBack }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const symptoms: Symptom[] = [
    // General
    { id: 'fever', name: 'Fever', category: 'General' },
    { id: 'headache', name: 'Headache', category: 'General' },
    { id: 'bodyache', name: 'Body Ache', category: 'General' },
    { id: 'fatigue', name: 'Fatigue', category: 'General' },
    { id: 'weakness', name: 'Weakness', category: 'General' },
    { id: 'dizziness', name: 'Dizziness', category: 'General' },
    
    // Respiratory
    { id: 'cough', name: 'Cough', category: 'Respiratory' },
    { id: 'sore-throat', name: 'Sore Throat', category: 'Respiratory' },
    { id: 'chest-pain', name: 'Chest Pain', category: 'Respiratory' },
    { id: 'shortness-breath', name: 'Shortness of Breath', category: 'Respiratory' },
    { id: 'runny-nose', name: 'Runny Nose', category: 'Respiratory' },
    
    // Digestive
    { id: 'nausea', name: 'Nausea', category: 'Digestive' },
    { id: 'vomiting', name: 'Vomiting', category: 'Digestive' },
    { id: 'stomach-pain', name: 'Stomach Pain', category: 'Digestive' },
    { id: 'diarrhea', name: 'Diarrhea', category: 'Digestive' },
    { id: 'loss-appetite', name: 'Loss of Appetite', category: 'Digestive' },

    // Skin
    { id: 'rash', name: 'Skin Rash', category: 'Skin' },
    { id: 'itching', name: 'Itching', category: 'Skin' },
    { id: 'swelling', name: 'Swelling', category: 'Skin' }
  ];

  const categories = ['General', 'Respiratory', 'Digestive', 'Skin'];

  const filteredSymptoms = symptoms.filter(symptom =>
    symptom.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const analyzeSymptoms = async () => {
    if (selectedSymptoms.length === 0) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const selectedSymptomNames = selectedSymptoms.map(id => 
        symptoms.find(s => s.id === id)?.name
      ).join(', ');
      
      let analysis = '';
      if (selectedSymptoms.includes('fever') && selectedSymptoms.includes('headache')) {
        analysis = 'Based on your symptoms (fever and headache), you might have a viral infection or flu. Please consult a healthcare professional for proper diagnosis and treatment.';
      } else if (selectedSymptoms.includes('cough') && selectedSymptoms.includes('sore-throat')) {
        analysis = 'Your respiratory symptoms suggest a possible upper respiratory tract infection. Rest, stay hydrated, and consider visiting a healthcare center if symptoms persist.';
      } else if (selectedSymptoms.includes('nausea') && selectedSymptoms.includes('vomiting')) {
        analysis = 'Your digestive symptoms could indicate gastroenteritis or food poisoning. Stay hydrated and seek medical attention if symptoms worsen.';
      } else {
        analysis = `Based on your selected symptoms (${selectedSymptomNames}), we recommend consulting with a healthcare professional for proper evaluation and treatment. Please visit your nearest healthcare center or contact a village health worker.`;
      }
      
      setAnalysisResult(analysis);
      setIsAnalyzing(false);
    }, 2000);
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
          <Stethoscope className="h-6 w-6 text-teal-600 mr-2" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Disease Detection</h1>
            <p className="text-gray-600">Select your symptoms for AI-powered analysis</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Symptoms Selection */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Your Symptoms</h2>
          
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          {/* Symptoms by Category */}
          <div className="max-h-96 overflow-y-auto">
            {categories.map(category => {
              const categorySymptoms = filteredSymptoms.filter(s => s.category === category);
              if (categorySymptoms.length === 0) return null;
              
              return (
                <div key={category} className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-3">{category}</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {categorySymptoms.map(symptom => (
                      <label key={symptom.id} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedSymptoms.includes(symptom.id)}
                          onChange={() => toggleSymptom(symptom.id)}
                          className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                        />
                        <span className="ml-2 text-gray-700">{symptom.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Analyze Button */}
          <button
            onClick={analyzeSymptoms}
            disabled={selectedSymptoms.length === 0 || isAnalyzing}
            className="w-full bg-teal-500 text-white py-3 rounded-lg font-medium hover:bg-teal-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isAnalyzing ? 'Analyzing Symptoms...' : 'Analyze Symptoms'}
          </button>
        </div>

        {/* Analysis Results */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Analysis Results</h2>
          
          {!analysisResult && !isAnalyzing && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <AlertCircle className="h-16 w-16 mb-4" />
              <p className="text-center">Select symptoms and click analyze to see results</p>
            </div>
          )}
          
          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mb-4"></div>
              <p className="text-gray-600">Analyzing your symptoms...</p>
            </div>
          )}
          
          {analysisResult && (
            <div className="space-y-4">
              <div className="flex items-center text-green-600 mb-2">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span className="font-medium">Analysis Complete</span>
              </div>
              
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <p className="text-gray-800 leading-relaxed">{analysisResult}</p>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Disclaimer:</strong> This analysis is for informational purposes only and should not replace professional medical advice. Please consult with a qualified healthcare provider for proper diagnosis and treatment.
                </p>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button className="flex-1 bg-teal-500 text-white py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">
                  Find Nearby Healthcare Center
                </button>
                <button className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                  Talk to Health Assistant
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};