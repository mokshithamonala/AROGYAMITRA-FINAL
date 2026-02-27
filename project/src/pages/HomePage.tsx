import React from 'react';
import { Stethoscope, MapPin, Shield, Users, TestTube2, FileText, ArrowRight } from 'lucide-react';
import type { PageType } from '../App';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const services = [
    {
      id: 'disease-detection',
      title: 'Detect Disease',
      description: 'Get instant health analysis based on your symptoms',
      icon: Stethoscope,
      color: 'bg-teal-500',
      page: 'disease-detection' as PageType
    },
    {
      id: 'healthcare-centers',
      title: 'Local Healthcare Centers',
      description: 'Find nearby hospitals, clinics, and healthcare facilities',
      icon: MapPin,
      color: 'bg-teal-500',
      page: 'healthcare-centers' as PageType
    },
    {
      id: 'vaccinations',
      title: 'Vaccinations',
      description: 'Track vaccinations and find vaccination centers',
      icon: Shield,
      color: 'bg-yellow-500',
      page: 'vaccinations' as PageType
    },
    {
      id: 'village-workers',
      title: 'Find Village Health Workers',
      description: 'Connect with local health workers and ASHAs',
      icon: Users,
      color: 'bg-teal-500',
      page: 'village-workers' as PageType
    },
    {
      id: 'lab-tests',
      title: 'Lab Tests',
      description: 'Book lab tests and view results online',
      icon: TestTube2,
      color: 'bg-teal-500',
      page: 'lab-tests' as PageType
    },
    {
      id: 'health-records',
      title: 'Health Records',
      description: 'Securely store and manage your health records',
      icon: FileText,
      color: 'bg-teal-400',
      page: 'health-records' as PageType
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teal-800 mb-4">Healthcare Services</h1>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Government of Andhra Pradesh is committed to providing quality healthcare services to all rural 
          communities. Our mission is to ensure accessible, affordable, and comprehensive healthcare for 
          every citizen.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {services.map((service) => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => onNavigate(service.page)}
              className={`${service.color} text-white p-6 rounded-xl shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl group`}
            >
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <IconComponent className="h-12 w-12 text-white mb-3" />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-sm opacity-90 mb-4">{service.description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm font-medium">Learn More</span>
                  <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Health Assistant Section */}
      <div className="bg-white border-l-4 border-teal-500 rounded-lg shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-teal-800 mb-2">Need Any Health Care Services?</h2>
            <p className="text-gray-600">Get personalized assistance for your healthcare needs</p>
          </div>
          <div className="ml-6">
            <img
              src="https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300"
              alt="Healthcare Professional"
              className="w-24 h-24 rounded-full object-cover shadow-lg"
            />
          </div>
        </div>
        <button className="mt-4 bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors font-medium">
          Get Help Now
        </button>
      </div>

      {/* Footer Section */}
      <div className="bg-teal-500 text-white rounded-lg p-8 text-center">
        <div className="mb-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-teal-500 font-bold text-lg">Rural<br />healthcare</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2">Government of Andhra Pradesh</h2>
        <p className="text-teal-100 max-w-2xl mx-auto">
          Committed to providing accessible, quality healthcare services to every rural community
        </p>
      </div>
    </div>
  );
};