export interface SummaryData {
  id: string;
  originalText: string;
  customPrompt: string;
  generatedSummary: string;
  editedSummary: string;
  createdAt: Date;
}

export interface EmailData {
  recipients: string[];
  subject: string;
  message: string;
}

export interface AIResponse {
  summary: string;
  success: boolean;
  error?: string;
}
