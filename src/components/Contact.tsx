
import { useState } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Download
} from "lucide-react";

import { sendCallback } from "../services/api";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!name.trim() || !email.trim() || !consent) {
      setStatus(
        "Please enter your name and email, and give contact consent."
      );
      return;
    }

    setBusy(true);
    setStatus("");

    try {
      setStatus(
        await sendCallback({ name, email, message, consent })
      );

      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not send request."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className="section-wrap contact-section section"
      id="contact"
    >
      <p className="eyebrow">LET'S CONNECT</p>

      <h2>
        Have an idea, role or
        <br />
        <span>interesting problem?</span>
      </h2>

      <p>
        Share your details if you'd like to discuss an
        opportunity or request a callback.
      </p>

      <div className="callback-form">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Your name"
        />

        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Your email address"
        />

        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="What would you like to discuss?"
          rows={3}
        />

        <label className="consent-row">
          <input
            type="checkbox"
            checked={consent}
            onChange={e => setConsent(e.target.checked)}
          />
          I agree that Jaya may contact me about this request.
        </label>

        <button
          className="primary-btn"
          onClick={submit}
          disabled={busy}
        >
          {busy ? "Sending..." : "Request a callback"}
          <ArrowRight size={17} />
        </button>

        {status && (
          <p className="callback-status">{status}</p>
        )}
      </div>

      <div className="contact-actions">
        <a
          className="primary-btn"
          href="/Jaya_AI_Software_Developer26.pdf"
          download="Jaya_AI_Software_Developer26.pdf"
        >
          <Download size={17} />
          Download CV
        </a>

        <a
          className="secondary-btn"
          href="mailto:jaya.ai.tech@gmail.com"
        >
          <Mail size={17} />
          Email
        </a>

        <a
          className="secondary-btn"
          href="https://www.linkedin.com/in/jaya-a99470310/"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={17} />
          LinkedIn
        </a>

        <a
          className="secondary-btn"
          href="https://github.com/jayabackenddev"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={17} />
          GitHub
        </a>
      </div>
    </section>
  );
}
