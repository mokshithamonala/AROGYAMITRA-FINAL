import React, { useState } from 'react';
import { ArrowLeft, TestTube2, Calendar, Clock, Download, Eye, Search } from 'lucide-react';

interface LabTestsProps {
  onBack: () => void;
}

interface LabTest {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  preparationRequired: boolean;
  sampleType: string;
  reportTime: string;
}

interface TestResult {
  id: string;
  testName: string;
  date: string;
  status: 'completed' | 'in-progress' | 'sample-collected';
  reportUrl?: string;
}

export const LabTests: React.FC<LabTestsProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'book' | 'results'>('book');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<string[]>([]);

  const labTests: LabTest[] = [
    {
      id: '1',
      name: 'Complete Blood Count (CBC)',
      category: 'Blood Tests',
      price: 250,
      description: 'Comprehensive blood test to check overall health',
      preparationRequired: false,
      sampleType: 'Blood',
      reportTime: '24 hours'
    },
    {
      id: '2',
      name: 'Blood Sugar (Fasting)',
      category: 'Diabetes',
      price: 180,
      description: 'Measures blood glucose levels after fasting',
      preparationRequired: true,
      sampleType: 'Blood',
      reportTime: '6 hours'
    },
    {
      id: '3',
      name: 'Lipid Profile',
      category: 'Cardiac',
      price: 450,
      description: 'Cholesterol and triglyceride levels',
      preparationRequired: true,
      sampleType: 'Blood',
      reportTime: '24 hours'
    },
    {
      id: '4',
      name: 'Thyroid Function Test',
      category: 'Hormones',
      price: 380,
      description: 'T3, T4, and TSH levels',
      preparationRequired: false,
      sampleType: 'Blood',
      reportTime: '48 hours'
    },
    {
      id: '5',
      name: 'Urine Routine',
      category: 'Urine Tests',
      price: 150,
      description: 'Basic urine analysis',
      preparationRequired: false,
      sampleType: 'Urine',
      reportTime: '6 hours'
    },
    {
      id: '6',
      name: 'Vitamin D',
      category: 'Vitamins',
      price: 750,
      description: 'Vitamin D3 levels in blood',
      preparationRequired: false,
      sampleType: 'Blood',
      reportTime: '72 hours'
    }
  ];

  const testResults: TestResult[] = [
    {
      id: '1',
      testName: 'Complete Blood Count (CBC)',
      date: '2024-01-15',
      status: 'completed',
      reportUrl: '#'
    },
    {
      id: '2',
      testName: 'Blood Sugar (Fasting)',
      date: '2024-01-10',
      status: 'completed',
      reportUrl: '#'
    },
    {
      id: '3',
      testName: 'Lipid Profile',
      date: '2024-01-20',
      status: 'in-progress'
    }
  ];

  const categories = ['All', 'Blood Tests', 'Diabetes', 'Cardiac', 'Hormones', 'Urine Tests', 'Vitamins'];

  const filteredTests = labTests.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || test.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (testId: string) => {
    if (!cart.includes(testId)) {
      setCart([...cart, testId]);
    }
  };

  const removeFromCart = (testId: string) => {
    setCart(cart.filter(id => id !== testId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, testId) => {
      const test = labTests.find(t => t.id === testId);
      return total + (test?.price || 0);
    }, 0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in-progress': return 'bg-yellow-100 text-yellow-700';
      case 'sample-collected': return 'bg-blue-100 text-blue-700';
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
          <TestTube2 className="h-6 w-6 text-teal-600 mr-2" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Lab Tests</h1>
            <p className="text-gray-600">Book lab tests and view results online</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6 max-w-md">
        <button
          onClick={() => setActiveTab('book')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'book'
              ? 'bg-white text-teal-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Book Tests
        </button>
        <button
          onClick={() => setActiveTab('results')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'results'
              ? 'bg-white text-teal-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Test Results
        </button>
      </div>

      {activeTab === 'book' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Tests List */}
          <div className="lg:col-span-3">
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search lab tests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tests Grid */}
            <div className="space-y-4">
              {filteredTests.map(test => (
                <div key={test.id} className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{test.name}</h3>
                      <span className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium mb-2">
                        {test.category}
                      </span>
                      <p className="text-gray-600 text-sm mb-3">{test.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Sample Type:</span> {test.sampleType}
                        </div>
                        <div>
                          <span className="font-medium">Report Time:</span> {test.reportTime}
                        </div>
                        <div>
                          <span className="font-medium">Preparation:</span> {test.preparationRequired ? 'Required' : 'Not Required'}
                        </div>
                        <div className="text-teal-600 font-bold text-lg">
                          ₹{test.price}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => addToCart(test.id)}
                    disabled={cart.includes(test.id)}
                    className={`w-full py-2 rounded-lg font-medium transition-colors ${
                      cart.includes(test.id)
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-teal-500 text-white hover:bg-teal-600'
                    }`}
                  >
                    {cart.includes(test.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-4 sticky top-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Your Cart</h3>
              
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No tests selected</p>
              ) : (
                <div className="space-y-3">
                  {cart.map(testId => {
                    const test = labTests.find(t => t.id === testId);
                    if (!test) return null;
                    
                    return (
                      <div key={testId} className="flex justify-between items-center text-sm">
                        <div className="flex-1">
                          <p className="font-medium">{test.name}</p>
                          <p className="text-teal-600 font-bold">₹{test.price}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(testId)}
                          className="text-red-600 hover:text-red-700 ml-2"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                  
                  <hr className="my-4" />
                  
                  <div className="flex justify-between font-bold">
                    <span>Total:</span>
                    <span className="text-teal-600">₹{getTotalPrice()}</span>
                  </div>
                  
                  <button className="w-full bg-teal-500 text-white py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors mt-4">
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'results' && (
        <div className="space-y-4">
          {testResults.map(result => (
            <div key={result.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{result.testName}</h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        {new Date(result.date).toLocaleDateString()}
                      </span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(result.status)}`}>
                      {result.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  {result.status === 'completed' && result.reportUrl && (
                    <>
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2">
                        <Eye className="h-4 w-4" />
                        <span>View</span>
                      </button>
                      <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2">
                        <Download className="h-4 w-4" />
                        <span>Download</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {testResults.length === 0 && (
            <div className="text-center py-12">
              <TestTube2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No test results found</h3>
              <p className="text-gray-600">Your test results will appear here once available</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};