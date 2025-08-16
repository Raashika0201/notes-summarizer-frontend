import React, { useState } from 'react';
import { Mail, Send, X } from 'lucide-react';
import { EmailService } from '../services/emailService';

interface EmailShareProps {
  summary: string;
  customPrompt: string;
  isVisible: boolean;
  onClose: () => void;
}

const EmailShare: React.FC<EmailShareProps> = ({
  summary,
  customPrompt,
  isVisible,
  onClose
}) => {
  const [recipients, setRecipients] = useState('');
  const [subject, setSubject] = useState(() => {
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    return `Meeting Summary - ${formattedDate}`;
  });
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  React.useEffect(() => {
    if (isVisible && summary) {
      setMessage(`Hello,\n\nPlease find below the meeting summary:\n\n${summary}\n\nBest regards,\nNotes Summarizer Team`);
    }
  }, [isVisible, summary]);

  const handleSend = async () => {
    if (!recipients.trim()) {
      alert('Please enter recipient email addresses');
      return;
    }

    setIsSending(true);
    
    try {
      // Parse recipients (split by comma and trim whitespace)
      const recipientList = recipients.split(',').map(email => email.trim()).filter(email => email);
      
      const emailData = {
        recipients: recipientList,
        subject: subject,
        message: message
      };

      const result = await EmailService.sendEmail(emailData);
      
      if (result.success) {
        alert('Email sent successfully!');
        onClose();
      } else {
        alert(`Failed to send email: ${result.error}`);
      }
    } catch (error) {
      console.error('Email sending error:', error);
      alert('Failed to send email. Please check your configuration and try again.');
    } finally {
      setIsSending(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold flex items-center">
            <Mail className="w-5 h-5 mr-2 text-primary-500" />
            Share via Email
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipients (comma-separated)
            </label>
            <input
              type="text"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              placeholder="email1@example.com, email2@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button onClick={onClose} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md">
              Cancel
            </button>
            <button
              onClick={handleSend}
              disabled={isSending}
              className="px-4 py-2 bg-primary-600 text-white rounded-md disabled:opacity-50 flex items-center"
            >
              {isSending ? 'Sending...' : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailShare;
