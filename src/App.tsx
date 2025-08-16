import React, { useState } from 'react';
import { Sparkles, Upload, FileText, Share2 } from 'lucide-react';
import FileUpload from './components/FileUpload';
import TextInput from './components/TextInput';
import SummaryEditor from './components/SummaryEditor';
import EmailShare from './components/EmailShare';
import { AIService } from './services/aiService';

function App() {
  const [originalText, setOriginalText] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [editedSummary, setEditedSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showEmailShare, setShowEmailShare] = useState(false);
  const [error, setError] = useState('');

  const handleTextExtracted = (text: string) => {
    setOriginalText(text);
    setError('');
  };

  const handleFileUpload = (file: File) => {
    console.log('File uploaded:', file.name);
  };

  const handleGenerateSummary = async () => {
    if (!originalText.trim()) {
      setError('Please upload or enter some text to summarize');
      return;
    }

    if (!customPrompt.trim()) {
      setError('Please provide custom instructions for summarization');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const result = await AIService.generateSummary(originalText, customPrompt);
      
      if (result.success) {
        setGeneratedSummary(result.summary);
        setEditedSummary(result.summary);
      } else {
        setError(result.error || 'Failed to generate summary');
      }
    } catch (error) {
      setError('An error occurred while generating the summary');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSummaryChange = (summary: string) => {
    setEditedSummary(summary);
  };

  const handleResetSummary = () => {
    setEditedSummary(generatedSummary);
  };

  const handleShareEmail = () => {
    if (!editedSummary.trim()) {
      setError('Please generate and edit a summary before sharing');
      return;
    }
    setShowEmailShare(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-primary-500 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Notes Summarizer</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Upload your meeting transcripts or notes, provide custom instructions, and let AI generate structured summaries that you can edit and share.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6">
            {/* File Upload */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-primary-500" />
                Upload Transcript
              </h2>
              <FileUpload onTextExtracted={handleTextExtracted} onFileUpload={handleFileUpload} />
            </div>

            {/* Manual Text Input */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary-500" />
                Or Enter Text Manually
              </h2>
              <TextInput
                label="Meeting Transcript"
                value={originalText}
                onChange={setOriginalText}
                placeholder="Paste your meeting transcript, notes, or any text you want to summarize..."
                rows={8}
              />
            </div>

            {/* Custom Instructions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Custom Instructions</h2>
              <TextInput
                label="How would you like the summary formatted?"
                value={customPrompt}
                onChange={setCustomPrompt}
                placeholder="e.g., 'Summarize in bullet points for executives' or 'Highlight only action items'"
                rows={3}
                required
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateSummary}
              disabled={isGenerating || !originalText.trim() || !customPrompt.trim()}
              className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generating Summary...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Summary
                </>
              )}
            </button>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}
          </div>

          {/* Right Column - Output */}
          <div className="space-y-6">
            {/* Summary Editor */}
            <SummaryEditor
              summary={editedSummary}
              onSummaryChange={handleSummaryChange}
              onReset={handleResetSummary}
              isEditing={isEditing}
              onToggleEdit={() => setIsEditing(!isEditing)}
            />

            {/* Share Button */}
            {editedSummary && (
              <button
                onClick={handleShareEmail}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Share via Email
              </button>
            )}
          </div>
        </div>

        {/* Email Share Modal */}
        <EmailShare
          summary={editedSummary}
          customPrompt={customPrompt}
          isVisible={showEmailShare}
          onClose={() => setShowEmailShare(false)}
        />
      </div>
    </div>
  );
}

export default App;
