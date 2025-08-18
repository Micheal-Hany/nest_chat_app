export interface EmailOptions {
  to: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: Attachment[];
}

export interface Attachment {
  filename: string;
  content: Buffer | string;
  contentType?: string;
}

export interface TemplateEmailOptions extends Omit<EmailOptions, 'html' | 'text'> {
  template: string;
  context: Record<string, any>;
}

export abstract class MailerService {
  abstract sendEmail(options: EmailOptions): Promise<void>;
  abstract sendTemplateEmail(options: TemplateEmailOptions): Promise<void>;
  abstract verifyConnection(): Promise<boolean>;
}

// Example implementation can be created per project
// e.g., NodemailerMailerService, SendGridMailerService, etc.