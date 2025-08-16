import { EmailData } from '../types';
import emailjs from '@emailjs/browser';

// EmailJS service for client-side email sending
export class EmailService {
  private static getEmailJSConfig() {
    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
    
    if (!serviceId || !templateId || !publicKey) {
      throw new Error('EmailJS configuration not found. Please set REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, and REACT_APP_EMAILJS_PUBLIC_KEY in your environment variables.');
    }
    
    return { serviceId, templateId, publicKey };
  }

  public static async sendEmail(emailData: EmailData): Promise<{ success: boolean; error?: string }> {
    try {
      // Validate email data
      if (!emailData.recipients || emailData.recipients.length === 0) {
        throw new Error('Please provide at least one recipient email address');
      }

      if (!emailData.subject.trim()) {
        throw new Error('Please provide a subject for the email');
      }

      if (!emailData.message.trim()) {
        throw new Error('Please provide a message for the email');
      }

      // Validate email addresses
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const invalidEmails = emailData.recipients.filter(email => !emailRegex.test(email));
      
      if (invalidEmails.length > 0) {
        throw new Error(`Invalid email addresses: ${invalidEmails.join(', ')}`);
      }

      const { serviceId, templateId, publicKey } = this.getEmailJSConfig();

      // Initialize EmailJS
      emailjs.init(publicKey);

      // Send email using EmailJS with proper recipient handling
      const templateParams = {
        to_email: emailData.recipients.join(', '),
        to_name: 'Recipient',
        subject: emailData.subject,
        message: emailData.message,
        reply_to: emailData.recipients[0], // Set reply-to as first recipient
      };

      const result = await emailjs.send(serviceId, templateId, templateParams);

      if (result.status === 200) {
        return { success: true };
      } else {
        throw new Error('EmailJS service returned an error');
      }
    } catch (error) {
      console.error('EmailJS API call failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred'
      };
    }
  }

  public static generateEmailContent(summary: string, customPrompt: string): { subject: string; message: string } {
    // Use a date format without slashes to avoid HTML encoding issues
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    const subject = `Meeting Summary - ${formattedDate}`;
    
    const message = `Hello,

Please find below the meeting summary generated based on your custom instructions.

Custom Instructions: "${customPrompt}"

Summary:
${summary}

Best regards,
Notes Summarizer Team`;

    return { subject, message };
  }
}
