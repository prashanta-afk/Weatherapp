import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-card">
        <p className="contact-eyebrow">Get in touch</p>
        <h1>Contact Us</h1>
        <p className="contact-note">
          This demo form is temporary: messages are not sent or saved.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit">Submit message</button>
        </form>

        {submitted && (
          <p className="contact-status" role="status">
            Form submitted for this visit only. No message was sent or saved.
          </p>
        )}
      </section>
    </main>
  );
}
