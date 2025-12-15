import React, { useEffect, useState } from 'react';

const MetadataBrowser: React.FC = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchServices = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetching Database Services as an example
      const response = await fetch('http://localhost:3001/api/metadata/v1/services/databaseServices');
      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }
      const data = await response.json();
      setServices(data.data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Metadata Services</h2>
      <button 
        onClick={fetchServices}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Refresh
      </button>

      {loading && <p className="text-gray-500">Loading services...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading && !error && services.length === 0 && (
        <p className="text-gray-500">No services found.</p>
      )}

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service.id} className="border border-gray-200 rounded p-4 hover:shadow-lg transition">
            <h3 className="font-bold text-lg text-indigo-600">{service.name}</h3>
            <p className="text-sm text-gray-600 truncate">{service.description || 'No description'}</p>
            <div className="mt-2 text-xs text-gray-400">
              Type: {service.serviceType}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetadataBrowser;
