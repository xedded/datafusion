'use client';

import { visualizationTemplates } from '@/lib/templates';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
  disabled: boolean;
}

export default function TemplateSelector({ selectedTemplate, onTemplateSelect, disabled }: TemplateSelectorProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Visualization Template</h2>
      <p className="text-sm text-gray-600 mb-4">
        {disabled ? 'Select at least 2 APIs first' : 'Choose how to visualize your data'}
      </p>

      <div className="space-y-3">
        {visualizationTemplates.map((template) => (
          <div
            key={template.id}
            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
              disabled
                ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-50'
                : selectedTemplate === template.id
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => !disabled && onTemplateSelect(template.id)}
          >
            <h3 className="font-medium text-gray-800">{template.name}</h3>
            <p className="text-sm text-gray-600">{template.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}