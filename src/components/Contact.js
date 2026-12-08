import { useState } from 'react';

function Contact() {
  const [submissionStatus, setSubmissionStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setSubmissionStatus(
        'The contact form is not configured yet. Your message was not sent.',
      );
      return;
    }

    const formData = new FormData(form);
    const name =
      `${formData.get('firstName')} ${formData.get('lastName')}`.trim();
    formData.set('name', name);
    formData.append('access_key', accessKey);
    setIsSubmitting(true);
    setSubmissionStatus('Sending your message...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Web3Forms rejected the submission.');
      }

      form.reset();
      setSubmissionStatus('Your message has been sent.');
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setSubmissionStatus(
        'Your message could not be sent. Please try again later.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="container">
      <section className="contact-content">
        <h1>Contact</h1>
        <p>Let's connect! Use the form below to send me a message.</p>
        <form
          className="contact-form"
          aria-label="Contact form"
          aria-busy={isSubmitting}
          onSubmit={handleSubmit}
        >
          <div className="contact-field full-width">
            <label htmlFor="subject">
              Subject{' '}
              <span className="required-marker" aria-hidden="true">
                *
              </span>
            </label>
            <input id="subject" name="subject" type="text" required />
          </div>
          <div className="contact-field">
            <label htmlFor="first-name">
              First name{' '}
              <span className="required-marker" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="first-name"
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
            />
          </div>
          <div className="contact-field">
            <label htmlFor="last-name">
              Last name{' '}
              <span className="required-marker" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="last-name"
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
            />
          </div>
          <div className="contact-field full-width">
            <label htmlFor="email">
              Email address{' '}
              <span className="required-marker" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
          <div className="contact-field full-width">
            <label htmlFor="message">
              Message{' '}
              <span className="required-marker" aria-hidden="true">
                *
              </span>
            </label>
            <textarea id="message" name="message" rows="6" required />
          </div>
          <button className="form-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send message'}
          </button>
        </form>
        <p className="form-status" role="status">
          {submissionStatus}
        </p>
      </section>
    </main>
  );
}

export default Contact;
