# Fix EmailJS Template Configuration

## Problem: Emails Sent to Wrong Address

If emails are being sent to your own email address instead of the recipients you specify, this is a common EmailJS template configuration issue.

## Problem: Template Variables Showing as Plain Text

If you're seeing `{{to_email}}`, `{{name}}`, `{{time}}`, etc. in your emails instead of the actual values, your template is not properly configured.

## Solution: Fix Your EmailJS Template

### Step 1: Access Your Template
1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Navigate to "Email Templates"
3. Click on your "Meeting Summary" template to edit it

### Step 2: Configure Template Settings
In the template editor, you need to configure the **"To Email"** field properly:

1. **Find the "To Email" field** in your template settings
2. **Set it to use the variable**: `{{to_email}}`
3. **Make sure it's NOT hardcoded** to your email address

### Step 3: Template Content
**Replace your current template content** with this simple format:

```
{{message}}
```

**OR** if you want a more structured format:

```
Hello,

{{message}}

Best regards,
Notes Summarizer Team
```

### Step 4: Template Variables
Make sure your template has these variables configured:

| Variable | Description | Example |
|----------|-------------|---------|
| `{{to_email}}` | Recipient email address(es) | `user@example.com` |
| `{{to_name}}` | Recipient name | `Recipient` |
| `{{subject}}` | Email subject | `Meeting Summary - August 16, 2025` |
| `{{message}}` | Email content | The actual summary text |
| `{{from_name}}` | Sender name | `Notes Summarizer` |

### Step 5: Test the Template
1. Save your template
2. Go to "Test" tab in the template editor
3. Fill in test values:
   - `to_email`: `test@example.com`
   - `subject`: `Test Subject`
   - `message`: `Test message`
4. Click "Send Test Email"
5. Verify the email goes to `test@example.com`

## Common Mistakes to Avoid

### ❌ Wrong Configuration
- Setting "To Email" to your own email address
- Not using the `{{to_email}}` variable
- Hardcoding recipient addresses
- Using complex template layouts with variables that aren't being passed

### ✅ Correct Configuration
- Using `{{to_email}}` variable in "To Email" field
- Letting the application pass recipient addresses dynamically
- Proper variable mapping
- Simple template content that only uses variables you're actually passing

## Alternative: Use EmailJS Send Method

If template configuration is still problematic, you can also use EmailJS's direct send method. Update your `emailService.ts`:

```typescript
// Alternative approach using direct send
const result = await emailjs.sendForm(serviceId, templateId, formElement, publicKey);
```

## Verification Steps

1. **Check EmailJS Dashboard** → Activity → See if emails are being sent to correct addresses
2. **Test with different email addresses** to confirm the fix
3. **Check spam folders** of recipients
4. **Verify email service connection** is still active

## Still Having Issues?

If the problem persists:
1. Delete and recreate the EmailJS template
2. Reconnect your email service
3. Check EmailJS documentation for latest template configuration
4. Contact EmailJS support if needed
