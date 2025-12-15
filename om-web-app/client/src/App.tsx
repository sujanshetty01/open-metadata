import React, { useState } from 'react';
import Header from './components/Header';
import MetadataBrowser from './components/MetadataBrowser';
import IngestionControl from './components/IngestionControl';

function App() {
  const [activeTab, setActiveTab] = useState<'browser' | 'ingest'>('browser');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-6 flex border-b border-gray-200">
          <button
            className={`py-2 px-4 font-medium transition-colors border-b-2 ${
              activeTab === 'browser' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('browser')}
          >
            Metadata Browser
          </button>
          <button
            className={`py-2 px-4 font-medium transition-colors border-b-2 ${
              activeTab === 'ingest' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('ingest')}
          >
            Ingestion Controller
          </button>
        </div>

        <div className="transition-opacity duration-300">
          {activeTab === 'browser' ? <MetadataBrowser /> : <IngestionControl />}
        </div>
      </main>
      
      <footer className="bg-gray-800 text-gray-400 py-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} OpenMetadata Integration App</p>
      </footer>
    </div>
  );
}

export default App;
