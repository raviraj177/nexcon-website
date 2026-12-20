'use client';
import { email } from './content';

// Opens the visitor's email app with the message filled in.
// Swap for a form service (Formspree, Web3Forms, etc.) before launch so enquiries arrive without it.
export default function Contact({ dark = true }) {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get('first')} ${f.get('last')}`.trim();
    const body = `${f.get('message')}\n\n${name}\n${f.get('phone')}\n${f.get('email')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Enquiry from ' + name)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form className={`form ${dark ? '' : 'on-light'}`} onSubmit={send}>
      <div className="two">
        <label><span>First name</span><input id="first" name="first" required autoComplete="given-name" /></label>
        <label><span>Last name</span><input id="last" name="last" required autoComplete="family-name" /></label>
      </div>
      <div className="two">
        <label><span>Phone</span><input id="phone" name="phone" type="tel" required autoComplete="tel" /></label>
        <label><span>Email</span><input id="email" name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label><span>Question or message</span><textarea id="message" name="message" rows="3" required /></label>
      <button className={`btn ${dark ? 'light' : 'solid'}`} type="submit">Send enquiry <span className="arr">→</span></button>
    </form>
  );
}
