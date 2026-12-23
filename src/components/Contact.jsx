import { useState } from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { ArrowUpRight, Send } from "lucide-react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const clearForm = () => {
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete each field before sending.");
      setSuccess("");
      return;
    }
    setLoading(true);
    setError("");

    try {
      await emailjs.send(
        "service_royzwbn",
        "template_ol6ud99",
        { title: "New Contact Message", name, email, message },
        "Yw7lI5Kq82jCEnqct",
      );
      setSuccess("Thanks for reaching out. Your message has been sent.");
      clearForm();
    } catch {
      setError("Your message could not be sent. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-main">
      <header className="page-heading">
        <p className="eyebrow page-eyebrow">Drop me a line</p>
        <h1>Let’s talk</h1>
        <p>If you found a bug, have a web project, or just want to say hello, send me a note.</p>
      </header>
      <div className="contact-grid">
        <aside className="contact-aside">
          <h2>What&apos;s on your mind?</h2>
          <p>Tell me what you&apos;re working on and I&apos;ll get back to you. You can also find me on social media.</p>
          <div className="social-links">
            <a href="https://www.facebook.com/suraj.thapa.9861015025" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook"><FaFacebook size={18} /><ArrowUpRight size={12} /></a>
            <a href="https://www.instagram.com/suraj__thapa10/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram"><FaInstagram size={18} /><ArrowUpRight size={12} /></a>
          </div>
        </aside>
        <form className="contact-form" onSubmit={handleSubmit}>
          {success && <p className="form-status success" role="status">{success}</p>}
          {error && <p className="form-status error" role="alert">{error}</p>}
          <div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required /></div>
          <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
          <div className="form-field"><label htmlFor="message">Your message</label><textarea id="message" name="message" value={message} onChange={(event) => setMessage(event.target.value)} required /></div>
          <button className="button button-primary form-submit" type="submit" disabled={loading}>{loading ? "Sending…" : "Send message"}<Send size={15} aria-hidden="true" /></button>
        </form>
      </div>
    </main>
  );
};

export default Contact;
