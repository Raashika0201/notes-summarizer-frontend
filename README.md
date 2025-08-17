# AI-Powered Meeting Notes Summarizer

A modern web application that uses AI to generate structured summaries from meeting transcripts and notes. Users can upload text files, provide custom instructions, edit the generated summaries, and share them via email.

## 🌐 Live Demo

Try the application live: [https://notes-summarizer-xi.vercel.app/](https://notes-summarizer-xi.vercel.app/)

## Features

- **File Upload**: Drag and drop or select text files (.txt) to upload meeting transcripts
- **Manual Text Input**: Paste text directly into the application
- **Custom Instructions**: Provide specific prompts for how you want the summary formatted
- **AI-Powered Summarization**: Generate structured summaries based on your custom instructions
- **Editable Summaries**: Edit and refine the generated summaries before sharing
- **Email Sharing**: Send summaries directly to recipients via email
- **Modern UI**: Beautiful, responsive design built with React and Tailwind CSS

## How It Works

1. **Upload or Enter Text**: Upload a text file or paste your meeting transcript directly
2. **Custom Instructions**: Specify how you want the summary formatted (e.g., "Summarize in bullet points for executives" or "Highlight only action items")
3. **Generate Summary**: Click "Generate Summary" to create an AI-powered summary
4. **Edit Summary**: Review and edit the generated summary as needed
5. **Share**: Send the final summary via email to your team members

## Setup Instructions

This application uses real AI and email services. You'll need to set up API keys:

### 1. OpenAI API Key
- Get your API key from [OpenAI Platform](https://platform.openai.com/)
- Set `REACT_APP_OPENAI_API_KEY` in your environment variables

### 2. SendGrid API Key
- Get your API key from [SendGrid](https://sendgrid.com/)
- Verify your sender email address
- Set `REACT_APP_SENDGRID_API_KEY` and `REACT_APP_FROM_EMAIL` in your environment variables

See `ENVIRONMENT_SETUP.md` for detailed setup instructions.

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd notes-summarizer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Create React App

## Project Structure

```
src/
├── components/          # React components
│   ├── FileUpload.tsx   # File upload with drag & drop
│   ├── TextInput.tsx    # Reusable text input component
│   ├── SummaryEditor.tsx # Summary editing interface
│   └── EmailShare.tsx   # Email sharing modal
├── services/           # Business logic services
│   ├── aiService.ts    # AI integration (mock)
│   └── emailService.ts # Email functionality (mock)
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## Services Integration

The application now uses real AI and email services:

### AI Service (OpenAI)
- Uses OpenAI's GPT models for intelligent summarization
- Configurable model selection via environment variables
- Handles API errors gracefully with user-friendly messages

### Email Service (SendGrid)
- Sends real emails via SendGrid API
- Supports multiple recipients
- Includes proper error handling and validation

### Environment Variables
All API keys and configuration are managed through environment variables for security.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
