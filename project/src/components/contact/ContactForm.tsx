import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/buttonStyles';
import {
  submitContactMessage,
  validateContactMessage,
  type ContactMessageErrors,
  type ContactMessageInput,
} from '@/lib/contactMessages';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const emptyForm: ContactMessageInput = { name: '', email: '', subject: '', message: '' };

const inputClass =
  'w-full rounded-xl border bg-neutral-950 px-4 py-3 text-neutral-100 placeholder:text-neutral-600 transition-colors duration-200 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30';

export default function ContactForm() {
  const [values, setValues] = useState<ContactMessageInput>(emptyForm);
  const [errors, setErrors] = useState<ContactMessageErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submissionError, setSubmissionError] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== 'submitting') {
      setStatus('idle');
      setSubmissionError('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const cleaned: ContactMessageInput = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    const validationErrors = validateContactMessage(cleaned);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setSubmissionError('');
    try {
      await submitContactMessage(cleaned);
      setValues(emptyForm);
      setStatus('success');
    } catch (error) {
      console.error('Formspree contact submission failed', error);
      setSubmissionError('We could not send your message. Please try again.');
      setStatus('error');
    }
  };

  const fieldClass = (field: keyof ContactMessageInput) =>
    `${inputClass} ${errors[field] ? 'border-red-500/70' : 'border-neutral-800'}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name} htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={fieldClass('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
        </Field>
        <Field label="Email" error={errors.email} htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={fieldClass('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
        </Field>
      </div>

      <Field label="Subject" error={errors.subject} htmlFor="subject">
        <input
          id="subject"
          name="subject"
          type="text"
          required
          maxLength={150}
          value={values.subject}
          onChange={handleChange}
          placeholder="What would you like to discuss?"
          className={fieldClass('subject')}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
        />
      </Field>

      <Field label="Message" error={errors.message} htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={5000}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell me a little about your idea or opportunity."
          className={`${fieldClass('message')} resize-y`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
      </Field>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={buttonClass('primary', 'w-full sm:w-auto')}
        >
          {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </button>

        {status === 'success' && (
          <p role="status" className="flex items-center gap-2 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Thank you. Your message has been sent.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="flex items-center gap-2 text-sm text-red-300">
            <AlertCircle className="h-4 w-4" />
            {submissionError}
          </p>
        )}
      </div>
    </form>
  );
}

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}

function Field({ label, htmlFor, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
