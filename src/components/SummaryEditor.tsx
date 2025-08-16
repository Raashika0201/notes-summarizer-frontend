import React from 'react';
import { Edit3, Save, RotateCcw } from 'lucide-react';

interface SummaryEditorProps {
  summary: string;
  onSummaryChange: (summary: string) => void;
  onReset: () => void;
  isEditing: boolean;
  onToggleEdit: () => void;
}

const SummaryEditor: React.FC<SummaryEditorProps> = ({
  summary,
  onSummaryChange,
  onReset,
  isEditing,
  onToggleEdit
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Edit3 className="w-5 h-5 mr-2 text-primary-500" />
          Summary
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={onToggleEdit}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              isEditing
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
            }`}
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4 inline mr-1" />
                Save
              </>
            ) : (
              <>
                <Edit3 className="w-4 h-4 inline mr-1" />
                Edit
              </>
            )}
          </button>
          {isEditing && (
            <button
              onClick={onReset}
              className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4 inline mr-1" />
              Reset
            </button>
          )}
        </div>
      </div>
      
      {isEditing ? (
        <textarea
          value={summary}
          onChange={(e) => onSummaryChange(e.target.value)}
          className="w-full h-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
          placeholder="Edit your summary here..."
        />
      ) : (
        <div className="bg-gray-50 rounded-md p-4 h-64 overflow-y-auto">
          <pre className="whitespace-pre-wrap text-gray-900 font-sans text-sm leading-relaxed">
            {summary || 'No summary generated yet.'}
          </pre>
        </div>
      )}
    </div>
  );
};

export default SummaryEditor;
