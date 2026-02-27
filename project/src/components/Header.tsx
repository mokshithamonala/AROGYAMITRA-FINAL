import React from 'react';
import { Heart, MapPin, Globe, User } from 'lucide-react';

interface HeaderProps {
  language: 'en' | 'hi';
  onLanguageChange: (lang: 'en' | 'hi') => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const text = {
    en: {
      title: 'ArogyaMitra',
      subtitle: 'Rural Healthcare Portal',
      location: 'Amravati, Andhra Pradesh',
      login: 'Login / Sign Up'
    },
    hi: {
      title: 'आरोग्यमित्र',
      subtitle: 'ग्रामीण स्वास्थ्य पोर्टल',
      location: 'अमरावती, आंध्र प्रदेश',
      login: 'लॉगिन / साइन अप'
    }
  };

  return (
    <header className="bg-teal-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-400 p-2 rounded-full">
              <Heart className="h-6 w-6 text-teal-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{text[language].title}</h1>
              <p className="text-sm text-teal-100">{text[language].subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="h-4 w-4" />
              <span>{text[language].location}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as 'en' | 'hi')}
                className="bg-teal-700 text-white text-sm border-none rounded px-2 py-1 focus:ring-2 focus:ring-teal-300"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
              </select>
            </div>
            
            <button className="bg-yellow-400 text-teal-600 px-4 py-2 rounded-lg font-medium hover:bg-yellow-300 transition-colors flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span className="text-sm">{text[language].login}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};