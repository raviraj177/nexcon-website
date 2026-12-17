'use client';
import { email } from './content';

// Opens the visitor's email app. Swap for a form service before launch.
export default function Contact() {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('message')}\n\n${f.get('name')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Enquiry from the website')}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>How can we help?<textarea name="message" rows="4" required /></label>
      <button className="btn light" type="submit">Write to us <b>→</b></button>
    </form>
  );
}
