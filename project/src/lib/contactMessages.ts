import emailjs from '@emailjs/browser';

export interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactMessageErrors = Partial<Record<keyof ContactMessageInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recipientEmail = 'ashurasalkhamis@gmail.com';

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const emailJsTemplateParams = (input: ContactMessageInput) => ({
  from_name: input.name,
  from_email: input.email,
  subject: input.subject,
  message: input.message,
  to_email: recipientEmail,
});

function getEmailJsConfig() {
  const config = {
    serviceId: emailJsConfig.serviceId?.trim(),
    templateId: emailJsConfig.templateId?.trim(),
    publicKey: emailJsConfig.publicKey?.trim(),
  };
  const missingConfig = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingConfig.length > 0) {
    throw new Error(`EmailJS is not configured. Missing: ${missingConfig.join(', ')}`);
  }

  return config as {
    serviceId: string;
    templateId: string;
    publicKey: string;
  };
}

export function validateContactMessage(input: ContactMessageInput): ContactMessageErrors {
  const errors: ContactMessageErrors = {};

  if (!input.name) errors.name = 'Please enter your name.';
  else if (input.name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!input.email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(input.email) || input.email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.subject) errors.subject = 'Please enter a subject.';
  else if (input.subject.length > 150) errors.subject = 'Subject must be 150 characters or fewer.';

  if (!input.message) errors.message = 'Please write a message.';
  else if (input.message.length > 5000) errors.message = 'Message must be 5000 characters or fewer.';

  return errors;
}

export async function submitContactMessage(input: ContactMessageInput): Promise<void> {
  const config = getEmailJsConfig();

  try {
    await emailjs.send(config.serviceId, config.templateId, emailJsTemplateParams(input), {
      publicKey: config.publicKey,
    });
  } catch (error) {
    const emailJsError = error as { status?: number; text?: string; message?: string };
    console.error('EmailJS contact submission failed', {
      status: emailJsError.status,
      text: emailJsError.text,
      message: emailJsError.message,
    });
    throw error;
  }
}
