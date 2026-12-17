'use client';
import { email } from './content';

// Opens the visitor's email app. Swap for a form service (Formspree, Resend, etc.) before launch.
export default function Contact() {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('phone') || ''}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Enquiry from the website')}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form className="form" onSubmit={send}>
      <label><span>Your name</span><input name="name" required autoComplete="name" /></label>
      <label><span>Phone (optional)</span><input name="phone" type="tel" autoComplete="tel" /></label>
      <label><span>Where are you today?</span><textarea name="message" rows="3" required /></label>
      <button className="btn light" type="submit">Send enquiry <span className="arr">→</span></button>
    </form>
  );
}
