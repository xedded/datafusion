'use client';

import { useState } from 'react';
import APISelector from './APISelector';
import TemplateSelector from './TemplateSelector';
import DataVisualizer from './DataVisualizer';

interface SelectedAPI {
  id: string;
  name: string;
  data?: unknown;
}

export default function DataFusionApp() {
  const [selectedAPIs, setSelectedAPIs] = useState<SelectedAPI[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [apiData, setApiData] = useState<{[key: string]: unknown}>({});

  const handleAPISelect = (api: SelectedAPI) => {
    if (selectedAPIs.length < 3 && !selectedAPIs.find(a => a.id === api.id)) {
      setSelectedAPIs([...selectedAPIs, api]);
    }
  };

  const handleAPIRemove = (apiId: string) => {
    setSelectedAPIs(selectedAPIs.filter(api => api.id !== apiId));
    const newApiData = { ...apiData };
    delete newApiData[apiId];
    setApiData(newApiData);
  };

  const handleDataUpdate = (apiId: string, data: unknown) => {
    setApiData(prev => ({ ...prev, [apiId]: data }));
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">DataFusion</h1>
        <p className="text-gray-600">Mix and visualize data from different APIs</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <APISelector
            selectedAPIs={selectedAPIs}
            onAPISelect={handleAPISelect}
            onAPIRemove={handleAPIRemove}
            onDataUpdate={handleDataUpdate}
          />

          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateSelect={setSelectedTemplate}
            disabled={selectedAPIs.length < 2}
          />
        </div>

        <div className="lg:col-span-2">
          <DataVisualizer
            selectedAPIs={selectedAPIs}
            selectedTemplate={selectedTemplate}
            apiData={apiData}
          />
        </div>
      </div>
    </div>
  );
}