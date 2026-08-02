"use client";

import { FormEvent, useState } from "react";
import { Check, Mail, Send, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/site-shell";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <SiteShell>
      <div className="page-container">
        <header className="route-header">
          <div>
            <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Open a conversation</p>
            <h1>Let’s make something useful.</h1>
            <p>Use the form as a ready-to-connect contact surface. It stays local until a real delivery endpoint is configured.</p>
          </div>
        </header>

        <div className="contact-layout">
          <section className="contact-panel">
            <div className="contact-panel-icon" aria-hidden="true"><Mail size={21} /></div>
            <h2>Have a project in mind?</h2>
            <p>Share a little context and the next step will be clear when this form is connected to your preferred inbox or form provider.</p>
            <div className="contact-note"><Check size={15} aria-hidden="true" /> No message is sent from this demo yet.</div>
          </section>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input required name="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input required type="email" name="email" placeholder="you@example.com" />
            </label>
            <label>
              What are you building?
              <textarea required name="message" rows={5} placeholder="A short note about the project..." />
            </label>
            <button type="submit" className="action-button primary-action">
              {submitted ? <Check size={16} aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
              {submitted ? "Saved locally" : "Prepare message"}
            </button>
            {submitted ? <p className="form-success" role="status">Your draft is ready. Connect a delivery endpoint in the next release.</p> : null}
          </form>
        </div>
      </div>
    </SiteShell>
  );
}
