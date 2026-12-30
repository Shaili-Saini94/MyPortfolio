"use client";

import { Check, Copy, ExternalLink, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { Heading } from "@/components/ui/Heading";
import { ResumeLink } from "@/components/ui/ResumeLink";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

type Status = { kind: "idle" | "busy" | "sent" | "drafted" | "failed"; draft?: string };

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState("");

  async function copy(text: string, what: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(""), 2200);
    } catch {
      setCopied("");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const draft = `${values.message}\n\n${values.name}\n${values.email}`;

    if (!endpoint) {
      const subject = encodeURIComponent(values.subject || `Message from ${values.name}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(draft)}`;
      setStatus({ kind: "drafted", draft });
      return;
    }
    setStatus({ kind: "busy" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "failed", draft });
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <Heading id="contact-title" lede="Have a role, a product or a hard Android problem in mind? Tell me about it.">
            Let's talk
          </Heading>
          <p className="email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" onClick={() => copy(profile.email, "email")} aria-label="Copy email address">
              {copied === "email" ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
            </button>
          </p>
          <div className="actions">
            <a className="button quiet" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ExternalLink size={16} aria-hidden="true" /></a>
            <a className="button quiet" href={profile.github} target="_blank" rel="noreferrer">GitHub<ExternalLink size={16} aria-hidden="true" /></a>
            <ResumeLink />
          </div>
        </div>
        <form onSubmit={submit}>
          <div className="pair">
            <label htmlFor="cf-name">Your name<input id="cf-name" name="name" autoComplete="name" required /></label>
            <label htmlFor="cf-email">Your email<input id="cf-email" name="email" type="email" autoComplete="email" required /></label>
          </div>
          <label htmlFor="cf-subject">Subject<input id="cf-subject" name="subject" /></label>
          <label htmlFor="cf-message">Message<textarea id="cf-message" name="message" rows={5} required /></label>
          <button className="button" type="submit" disabled={status.kind === "busy"}>
            <Send size={18} aria-hidden="true" />
            {endpoint ? (status.kind === "busy" ? "Sending message" : "Send message") : "Write email"}
          </button>
          <div role="status" className="form-status">
            {status.kind === "sent" && <p>Message sent. I'll reply to the address you gave.</p>}
            {status.kind === "drafted" && <p>Your email app should open with this message ready to send. If it didn't, copy the message and email it to {profile.email}.</p>}
            {status.kind === "failed" && <p>The message didn't go through. Try again, or copy it and email {profile.email}.</p>}
            {status.draft && (
              <button type="button" className="button quiet" onClick={() => copy(status.draft!, "draft")}>
                {copied === "draft" ? "Copied" : "Copy message"}
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
