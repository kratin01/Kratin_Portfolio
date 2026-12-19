import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, LoaderCircle, Send } from "lucide-react";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";
import { email } from "../data/contact";
import social from "../data/social.json";
import PixelMail from "./PixelMail";
import "./lower.css";

const links = [
  ...social[0].links,
  { name: "WhatsApp", url: "https://wa.me/918750281658" },
];

function EmailLink() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      toast.error("Select the email address to copy it manually.");
    }
  }

  return (
    <div className="contact-email">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        {copied ? <Check size={18} /> : <Copy size={17} />}
        <span role="status">{copied && "Copied"}</span>
      </button>
    </div>
  );
}

function MessageForm() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_USER_ID
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" aria-label="Contact Kratin" aria-busy={sending}
      onInput={() => { if (status !== "idle") setStatus("idle"); }}>
      <div className="contact-fields">
        <label>
          Name
          <input name="name" placeholder="Your name" autoComplete="name" required
            pattern=".*\S.*" readOnly={sending} />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required
            readOnly={sending} />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" placeholder="What’s on your mind?" rows={3} required
          readOnly={sending}
          onChange={event => event.target.setCustomValidity(
            event.target.value.trim() ? "" : "Please write a message."
          )} />
      </label>
      <div className="send-row">
        <button type="submit" disabled={sending} className="button">
          {sending ? "Sending…" : "Send message"}
          {sending
            ? <LoaderCircle size={17} className="motion-safe:animate-spin" aria-hidden="true" />
            : <Send size={16} aria-hidden="true" />}
        </button>
        <p role="status">
          {status === "sent" && "Message sent. Thanks!"}
          {status === "error" && <>Couldn’t send. Try again or <a href={`mailto:${email}`}>email me</a>.</>}
        </p>
      </div>
    </form>
  );
}

export default function ContactSection() {
  return (
    <>
      <section id="contact" className="wrap section-block" aria-labelledby="contact-title">
        <div className="contact-layout">
          <div className="contact-intro">
            <PixelMail />
            <h2 id="contact-title" className="section-title">
              Get in <em>touch</em><span className="accent">.</span>
            </h2>
            <p>Have a project in mind, a question about my code, or just want to say hi?</p>
            <EmailLink />
            <div className="contact-links">
              {links.map(({ name, url }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                  {name} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <MessageForm />
        </div>
      </section>
      <footer className="wrap portfolio-footer">
        <p>© {new Date().getFullYear()} Kratin Aggarwal</p>
        <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
