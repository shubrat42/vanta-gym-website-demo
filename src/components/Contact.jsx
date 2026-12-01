import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import Action from './Action';
import { ArrowUpRight } from './Icons';

const EMPTY = { name: '', email: '', gym: '', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact({ inquiry }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);

  useEffect(() => {
    if (!inquiry) return;
    setStatus('idle');
    setErrors({});
    setValues((current) => ({
      ...current,
      message: `I'd like more information about the ${inquiry.name}.`,
    }));
  }, [inquiry]);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL.test(values.email.trim())) next.email = 'Enter a valid email address.';
    if (values.message.trim().length < 10) next.message = 'Tell us a little more (10+ characters).';
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      formRef.current?.querySelector(`[name="${firstError}"]`)?.focus();
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    setStatus('sending');

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error('Request failed');
        setStatus('sent');
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    const subject = encodeURIComponent(`Gym enquiry — ${values.gym.trim() || values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message}\n\nName: ${values.name}\nEmail: ${values.email}\nGym: ${values.gym || '—'}`,
    );
    window.location.href = `mailto:hello@vantafit.com?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__intro">
            <Reveal as="p" className="eyebrow eyebrow--ink">
              <span className="eyebrow-dot" aria-hidden="true" />
              Get in touch
            </Reveal>
            <Reveal as="h2" className="contact__title" id="contact-title" delay={60}>
              Let&rsquo;s build the room everyone talks about.
            </Reveal>
            <Reveal as="p" className="contact__copy" delay={120}>
              Tell us about your space, your members and your timeline. We&rsquo;ll come back
              with a straight answer and a plan you can actually build from.
            </Reveal>

            <Reveal as="dl" className="contact__details" delay={180}>
              <div className="contact__detail">
                <dt>Email</dt>
                <dd>
                  <a href="mailto:hello@vantafit.com">hello@vantafit.com</a>
                </dd>
              </div>
              <div className="contact__detail">
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+15125550148">+1 (512) 555-0148</a>
                </dd>
              </div>
              <div className="contact__detail">
                <dt>Showroom</dt>
                <dd>
                  1420 Foundry Ave, Suite 300
                  <br />
                  Austin, TX 78754
                </dd>
              </div>
            </Reveal>
          </div>

          <Reveal className="contact__card" delay={100}>
            {status === 'sent' ? (
              <div className="form-success" role="status">
                <span className="form-success__mark" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <h3>Message received.</h3>
                <p>Thanks, {values.name.trim().split(' ')[0]}. Our team will reply within one business day.</p>
                <button
                  type="button"
                  className="text-link text-link--dark"
                  onClick={() => {
                    setValues(EMPTY);
                    setStatus('idle');
                  }}
                >
                  Send another message
                  <ArrowUpRight size={13} />
                </button>
              </div>
            ) : (
              <form className="form" ref={formRef} onSubmit={onSubmit} noValidate>
                <div className="form__head">
                  <h3>Request a consultation</h3>
                  <span className="form__note">Replies within one business day</span>
                </div>

                <div className="form__row">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Rivera"
                      value={values.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                    />
                    {errors.name && (
                      <p className="field__error" id="error-name">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@yourgym.com"
                      value={values.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                    />
                    {errors.email && (
                      <p className="field__error" id="error-email">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-gym">Gym or project</label>
                  <input
                    id="contact-gym"
                    name="gym"
                    type="text"
                    autoComplete="organization"
                    placeholder="Facility name, or 'new build'"
                    value={values.gym}
                    onChange={update('gym')}
                  />
                </div>

                <div className={`field ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor="contact-message">What are you working on?</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    placeholder="Space, size, timeline, equipment you have in mind…"
                    value={values.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message && (
                    <p className="field__error" id="error-message">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="form__alert" role="alert">
                    Something went wrong. Email us directly at{' '}
                    <a href="mailto:hello@vantafit.com">hello@vantafit.com</a>.
                  </p>
                )}

                {status === 'mailto' && (
                  <p className="form__alert form__alert--ok" role="status">
                    Your email draft is ready. If nothing opened, write to{' '}
                    <a href="mailto:hello@vantafit.com">hello@vantafit.com</a>.
                  </p>
                )}

                <Action
                  type="submit"
                  variant="dark"
                  className="form__submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Preparing…' : 'Send enquiry'}
                </Action>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
