# EmailJS Setup Guide

## Quick Setup for Email Sending

### Step 1: Create EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Create Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider:
   - **Gmail**: Most common choice
   - **Outlook**: Microsoft email
   - **Yahoo**: Yahoo email
   - **Custom SMTP**: For other providers
4. Connect your email account (follow the authentication steps)
5. Copy the **Service ID** (it looks like: `service_xxxxxxx`)

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Fill in the template:
   - **Template Name**: "Meeting Summary"
   - **Subject**: `{{subject}}`
   - **Content**:
   ```
   To: {{to_email}}
   From: {{from_name}}
   
   {{message}}
   
   ---
   This email was sent from Notes Summarizer
   ```
4. **Important**: In the template settings, make sure:
   - "To Email" field is set to use the `{{to_email}}` variable
   - "From Email" is set to your verified email address
   - "From Name" can be set to "Notes Summarizer"
5. Save the template
6. Copy the **Template ID** (it looks like: `template_xxxxxxx`)

### Step 4: Get Public Key
1. Go to "Account" → "API Keys"
2. Copy your **Public Key** (it looks like: `user_xxxxxxxxxxxxxxxxxxxxxx`)

### Step 5: Update Environment Variables
Create or update your `.env.local` file in the project root:

```env
# OpenAI API Configuration
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here

# EmailJS Configuration
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxx
REACT_APP_EMAILJS_PUBLIC_KEY=user_xxxxxxxxxxxxxxxxxxxxxx

# Optional: Customize AI model
REACT_APP_OPENAI_MODEL=gpt-3.5-turbo
```

### Step 6: Restart Development Server
After updating the `.env.local` file:
```bash
npm start
```

## Testing Email Functionality

1. Generate a summary in the app
2. Click "Share via Email"
3. Enter recipient email addresses (comma-separated)
4. Click "Send"
5. Check the recipient's inbox

## Troubleshooting

### Common Issues:

1. **"Configuration not found"**
   - Check that all three EmailJS environment variables are set
   - Restart the development server after updating `.env.local`

2. **"Service not connected"**
   - Go to EmailJS dashboard → Email Services
   - Reconnect your email service
   - Make sure the service is active

3. **"Template not found"**
   - Verify the template ID in EmailJS dashboard
   - Make sure the template is published

4. **"Email not sent"**
   - Check EmailJS dashboard → Activity for error details
   - Verify your email service connection
   - Check if you've exceeded the free tier limit (200 emails/month)

5. **"Email sent to wrong address"**
   - Make sure your EmailJS template has "To Email" field configured to use `{{to_email}}`
   - Check that the template is using the correct variable mapping
   - Verify that your email service is properly connected

### EmailJS Free Tier Limits:
- 200 emails per month
- 2 email services
- 5 email templates

## Security Notes

- EmailJS public keys are safe to use in client-side code
- Your email credentials are stored securely by EmailJS
- No sensitive information is exposed in the browser
