import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">OpenMetadata Integration</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#" className="hover:text-blue-200 transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-blue-200 transition-colors">Settings</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
