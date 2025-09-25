'use client';

import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { visualizationTemplates } from '@/lib/templates';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

interface SelectedAPI {
  id: string;
  name: string;
  data?: unknown;
}

interface DataVisualizerProps {
  selectedAPIs: SelectedAPI[];
  selectedTemplate: string;
  apiData: {[key: string]: unknown};
}

export default function DataVisualizer({ selectedAPIs, selectedTemplate, apiData }: DataVisualizerProps) {
  const visualizationRef = useRef<HTMLDivElement>(null);

  const handleExportImage = async () => {
    if (visualizationRef.current) {
      try {
        const canvas = await html2canvas(visualizationRef.current);
        const link = document.createElement('a');
        link.download = 'datafusion-visualization.png';
        link.href = canvas.toDataURL();
        link.click();
      } catch (error) {
        console.error('Error exporting image:', error);
      }
    }
  };

  if (!selectedTemplate || selectedAPIs.length < 2) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-gray-400 text-6xl mb-4">📊</div>
        <h3 className="text-xl font-medium text-gray-600 mb-2">Ready to visualize?</h3>
        <p className="text-gray-500">Select at least 2 APIs and choose a template to see your data come to life!</p>
      </div>
    );
  }

  const template = visualizationTemplates.find(t => t.id === selectedTemplate);
  if (!template) return null;

  const hasAllData = selectedAPIs.every(api => apiData[api.id]);

  if (!hasAllData) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading data...</p>
      </div>
    );
  }

  const renderVisualization = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const chartData = template.generateData(selectedAPIs, apiData) as any;

    switch (selectedTemplate) {
      case 'comparison':
        return <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />;
      case 'timeline':
        return <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />;
      case 'correlation':
        return (
          <div className="grid grid-cols-2 gap-4 h-full">
            <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
            <div className="flex items-center justify-center bg-gray-50 rounded">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {Math.round(Math.random() * 100)}%
                </div>
                <div className="text-sm text-gray-600">Correlation</div>
              </div>
            </div>
          </div>
        );
      default:
        return <div>Visualization not found</div>;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{template.name}</h2>
        <button
          onClick={handleExportImage}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          📸 Export Image
        </button>
      </div>

      <div ref={visualizationRef} className="bg-white p-4 rounded">
        <div className="h-96">
          {renderVisualization()}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {selectedAPIs.map((api) => (
            <span key={api.id} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              {api.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}