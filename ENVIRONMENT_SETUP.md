# Environment Setup Guide

## Required API Keys

### 1. OpenAI API Key

1. **Get OpenAI API Key:**
   - Go to [OpenAI Platform](https://platform.openai.com/)
   - Sign up or log in to your account
   - Navigate to "API Keys" section
   - Click "Create new secret key"
   - Copy the generated API key

2. **Set Environment Variable:**
   Create a file named `.env.local` in your project root and add:
   ```
   REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
   ```

### 2. EmailJS Configuration

1. **Get EmailJS Account:**
   - Go to [EmailJS](https://www.emailjs.com/)
   - Sign up for a free account
   - Verify your email address

2. **Create Email Service:**
   - In EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Choose your email provider (Gmail, Outlook, etc.)
   - Connect your email account
   - Copy the Service ID

3. **Create Email Template:**
   - Go to "Email Templates"
   - Click "Create New Template"
   - Use this template content:
   ```
   To: {{to_email}}
   Subject: {{subject}}
   
   {{message}}
   ```
   - Save the template and copy the Template ID

4. **Get Public Key:**
   - Go to "Account" → "API Keys"
   - Copy your Public Key

5. **Set Environment Variables:**
   Add to your `.env.local` file:
   ```
   REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
   REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
   REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```

## Complete .env.local File

Create a file named `.env.local` in your project root with the following content:

```env
# OpenAI API Configuration
REACT_APP_OPENAI_API_KEY=sk-your-openai-api-key-here

# EmailJS Configuration
REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here

# Optional: Customize AI model (default: gpt-3.5-turbo)
REACT_APP_OPENAI_MODEL=gpt-3.5-turbo
```

## Important Notes

1. **Never commit your .env.local file** - it's already in .gitignore
2. **Restart your development server** after adding environment variables
3. **API Key Security:**
   - Keep your API keys secure
   - Don't share them publicly
   - Monitor your API usage to avoid unexpected charges

## Testing Your Setup

1. **Test OpenAI:**
   - Upload a text file or paste text
   - Enter a custom prompt
   - Click "Generate Summary"
   - You should see a real AI-generated summary

2. **Test EmailJS:**
   - Generate a summary
   - Click "Share via Email"
   - Enter recipient email addresses
   - Click "Send"
   - Check the recipient's inbox

## Troubleshooting

### OpenAI Issues:
- **"API key not found"**: Check your .env.local file and restart the server
- **"Rate limit exceeded"**: Wait a moment and try again
- **"Invalid API key"**: Verify your OpenAI API key is correct

### EmailJS Issues:
- **"Configuration not found"**: Check your .env.local file and restart the server
- **"Service not connected"**: Verify your email service connection in EmailJS
- **"Template not found"**: Check your template ID in EmailJS dashboard
- **"Email not sent"**: Check EmailJS logs for detailed error messages

## Alternative Email Services

If you prefer not to use EmailJS, you can modify the EmailService to use:

- **SendGrid**: Requires backend proxy due to CORS restrictions
- **Mailgun**: Popular email service with good free tier
- **AWS SES**: Amazon's email service
- **Gmail SMTP**: For personal use (requires app passwords)

## Cost Considerations

- **OpenAI**: Pay per token used (very affordable for summaries)
- **EmailJS**: Free tier includes 200 emails/month
- Monitor your usage to avoid unexpected charges
