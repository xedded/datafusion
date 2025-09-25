'use client';

import { useState } from 'react';
import { availableAPIs } from '@/lib/apis';

interface SelectedAPI {
  id: string;
  name: string;
  data?: unknown;
}

interface APISelectorProps {
  selectedAPIs: SelectedAPI[];
  onAPISelect: (api: SelectedAPI) => void;
  onAPIRemove: (apiId: string) => void;
  onDataUpdate: (apiId: string, data: unknown) => void;
}

export default function APISelector({ selectedAPIs, onAPISelect, onAPIRemove, onDataUpdate }: APISelectorProps) {
  const [loading, setLoading] = useState<{[key: string]: boolean}>({});

  const handleAPIClick = async (api: typeof availableAPIs[0]) => {
    if (selectedAPIs.find(a => a.id === api.id)) return;

    setLoading(prev => ({ ...prev, [api.id]: true }));

    try {
      const data = await api.fetchData();
      const selectedAPI = { id: api.id, name: api.name, data };
      onAPISelect(selectedAPI);
      onDataUpdate(api.id, data);
    } catch (error) {
      console.error(`Error fetching data from ${api.name}:`, error);
    } finally {
      setLoading(prev => ({ ...prev, [api.id]: false }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Select APIs</h2>
      <p className="text-sm text-gray-600 mb-4">Choose 2-3 APIs to combine ({selectedAPIs.length}/3)</p>

      <div className="space-y-3">
        {availableAPIs.map((api) => {
          const isSelected = selectedAPIs.find(a => a.id === api.id);
          const isLoading = loading[api.id];

          return (
            <div
              key={api.id}
              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => !isLoading && handleAPIClick(api)}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-gray-800">{api.name}</h3>
                  <p className="text-sm text-gray-600">{api.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {isLoading && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                  )}
                  {isSelected && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAPIRemove(api.id);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}