import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient, { getErrorMessage, getFieldErrors } from '../../api/axiosClient';

const EMPTY = { name: '', email: '', mobile: '', subject: '', message: '', website: '' };

/**
 * Theme-agnostic contact form. Each theme passes its own class names:
 *   classes: { form, grid, field, label, input, textarea, button, error, success, fieldError }
 *   labels:  optional overrides for text (e.g. uppercase brutalist labels)
 */
const ContactForm = ({ classes = {}, labels = {}, showMobile = true }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const t = {
    name: 'Name',
    email: 'Email',
    mobile: 'Phone (optional)',
    subject: 'Subject (optional)',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    ...labels,
  };

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setFieldErrors({});
    try {
      await axiosClient.post('/messages', form);
      setForm(EMPTY);
      navigate('/thank-you');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not send your message.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSending(false);
    }
  };

  const field = (key, label, props = {}, Tag = 'input') => (
    <div className={classes.field}>
      <label htmlFor={`contact-${key}`} className={classes.label}>
        {label}
      </label>
      <Tag
        id={`contact-${key}`}
        name={key}
        value={form[key]}
        onChange={update(key)}
        className={Tag === 'textarea' ? classes.textarea || classes.input : classes.input}
        aria-invalid={Boolean(fieldErrors[key])}
        {...props}
      />
      {fieldErrors[key] && <p className={classes.fieldError || 'mt-1 text-sm text-red-500'}>{fieldErrors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} className={classes.form} noValidate={false}>
      {error && (
        <div role="alert" className={classes.error || 'p-3 mb-4 rounded bg-red-500/10 text-red-500'}>
          {error}
        </div>
      )}
      <div className={classes.grid}>
        {field('name', t.name, { type: 'text', required: true, maxLength: 100, autoComplete: 'name' })}
        {field('email', t.email, { type: 'email', required: true, maxLength: 200, autoComplete: 'email' })}
      </div>
      <div className={classes.grid}>
        {showMobile && field('mobile', t.mobile, { type: 'tel', maxLength: 30, autoComplete: 'tel' })}
        {field('subject', t.subject, { type: 'text', maxLength: 200 })}
      </div>
      {field('message', t.message, { rows: 5, required: true, minLength: 5, maxLength: 5000 }, 'textarea')}

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
      </div>

      <button type="submit" disabled={sending} className={classes.button}>
        {sending ? t.sending : t.send}
      </button>
    </form>
  );
};

export default ContactForm;
