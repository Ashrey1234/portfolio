export interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactMessageErrors = Partial<Record<keyof ContactMessageInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgovkjd';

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
  const formData = new FormData();
  formData.set('name', input.name);
  formData.set('email', input.email);
  formData.set('subject', input.subject);
  formData.set('message', input.message);

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Formspree submission failed with status ${response.status}.`);
  }
}
