import { AIResponse } from '../types';

// Real AI service using OpenAI API
export class AIService {
  private static getOpenAIKey(): string {
    const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OpenAI API key not found. Please set REACT_APP_OPENAI_API_KEY in your environment variables.');
    }
    return apiKey;
  }

  private static async callOpenAI(text: string, prompt: string): Promise<string> {
    const apiKey = this.getOpenAIKey();
    const model = process.env.REACT_APP_OPENAI_MODEL || 'gpt-3.5-turbo';

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: 'You are a professional meeting summarizer. Create clear, structured summaries based on the user\'s specific instructions.'
            },
            {
              role: 'user',
              content: `Please summarize the following meeting transcript according to these instructions: "${prompt}"\n\nMeeting Transcript:\n${text}`
            }
          ],
          max_tokens: 1000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`OpenAI API error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No summary generated';
    } catch (error) {
      console.error('OpenAI API call failed:', error);
      throw error;
    }
  }

  public static async generateSummary(text: string, customPrompt: string): Promise<AIResponse> {
    try {
      if (!text.trim()) {
        throw new Error('Please provide some text to summarize');
      }

      if (!customPrompt.trim()) {
        throw new Error('Please provide a custom prompt for summarization');
      }

      const summary = await this.callOpenAI(text, customPrompt);
      
      return {
        summary,
        success: true
      };
    } catch (error) {
      return {
        summary: '',
        success: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred'
      };
    }
  }
}
