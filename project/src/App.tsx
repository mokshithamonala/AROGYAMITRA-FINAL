import React, { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { DiseaseDetection } from './pages/DiseaseDetection';
import { HealthcareCenters } from './pages/HealthcareCenters';
import { Vaccinations } from './pages/Vaccinations';
import { VillageHealthWorkers } from './pages/VillageHealthWorkers';
import { LabTests } from './pages/LabTests';
import { HealthRecords } from './pages/HealthRecords';
import { ChatAssistant } from './components/ChatAssistant';
import { EmergencyContact } from './components/EmergencyContact';

export type PageType = 'home' | 'disease-detection' | 'healthcare-centers' | 'vaccinations' | 'village-workers' | 'lab-tests' | 'health-records';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  const renderPage = () => {
    switch (currentPage) {
      case 'disease-detection':
        return <DiseaseDetection onBack={() => setCurrentPage('home')} />;
      case 'healthcare-centers':
        return <HealthcareCenters onBack={() => setCurrentPage('home')} />;
      case 'vaccinations':
        return <Vaccinations onBack={() => setCurrentPage('home')} />;
      case 'village-workers':
        return <VillageHealthWorkers onBack={() => setCurrentPage('home')} />;
      case 'lab-tests':
        return <LabTests onBack={() => setCurrentPage('home')} />;
      case 'health-records':
        return <HealthRecords onBack={() => setCurrentPage('home')} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header language={language} onLanguageChange={setLanguage} />
      {renderPage()}
      <ChatAssistant />
      <EmergencyContact />
    </div>
  );
}

export default App;