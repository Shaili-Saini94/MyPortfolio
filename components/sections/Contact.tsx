"use client";

import { AnimatePresence, animate, motion, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
import { Check, Copy, ExternalLink, GripHorizontal, Nfc, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { DevMark } from "@/components/art/DevMark";
import { clamp } from "@/lib/motion";
import { Heading } from "@/components/ui/Heading";
import { ResumeLink } from "@/components/ui/ResumeLink";

const endpoint = profile.contactEndpoint;
const first = profile.name.split(" ")[0];
const ease = [0.2, 0.8, 0.2, 1] as const;
/** The phones count as touching within this many pixels. */
const TOUCH = 12;

/** Ready-made messages for visitors who don't want to write their own. */
const starters = [
  { label: "A job role", text: `Hi ${first}, I have an Android role I'd like to talk to you about.` },
  { label: "A project", text: `Hi ${first}, I have a project I'd like your help with.` },
  { label: "Just hello", text: `Hi ${first}, I came across your portfolio and wanted to say hello.` },
];

/** What the form still needs, by field name. */
const needs: Record<string, string> = { name: "your name", email: "a valid email", message: "a message" };

type Status = { kind: "idle" | "busy" | "sent" | "drafted" | "failed"; draft?: string; message?: string };

const replies = { idle: "Ready to tap", busy: "Receiving", sent: "Message received", drafted: "Waiting in your email app", failed: "Nothing arrived" };

/**
 * Two phones that work like an NFC tap. Drag yours onto mine, or press the button, and the message is sent.
 * If something is missing, the phone says what and offers ready-made messages.
 * The phones sit side by side on wide screens and one above the other on small ones.
 */
export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState("");
  const [missing, setMissing] = useState("");
  const [taps, setTaps] = useState(0);
  const [gap, setGap] = useState({ x: 0, y: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const yours = useRef<HTMLDivElement>(null);
  const mine = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const touched = useRef(false);
  const still = useReducedMotion();
  const drag = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  /** How far your phone travels to meet mine: sideways, or up when they are stacked. */
  useEffect(() => {
    const measure = () => {
      const a = yours.current!, b = mine.current!;
      const side = b.offsetLeft - (a.offsetLeft + a.offsetWidth);
      setGap(side > 0 ? { x: side, y: 0 } : { x: 0, y: Math.min(0, b.offsetTop + b.offsetHeight - a.offsetTop) });
    };
    const watch = new ResizeObserver(measure);
    [stage.current!, yours.current!, mine.current!].forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);

  /** Remaining distance between the phones, also used to brighten the waves between them. */
  function distance() {
    const left = gap.x ? gap.x - x.get() : y.get() - gap.y;
    const full = Math.abs(gap.x || gap.y) || 1;
    stage.current?.style.setProperty("--near", clamp(1 - left / full).toFixed(2));
    return left;
  }

  async function bump() {
    if (!still) {
      const onUpdate = distance;
      await Promise.all([animate(x, gap.x, { duration: 0.35, ease, onUpdate }), animate(y, gap.y, { duration: 0.35, ease })]);
    }
    setTaps((count) => count + 1);
    if (!still) {
      animate(x, 0, { duration: 0.6, delay: 0.15, ease, onUpdate: distance });
      animate(y, 0, { duration: 0.6, delay: 0.15, ease, onUpdate: distance });
    }
  }

  function onDrag() {
    if (distance() > TOUCH || touched.current) return;
    touched.current = true;
    setTaps((count) => count + 1);
    if (status.kind !== "busy" && complete()) deliver();
  }

  function onDragEnd() {
    touched.current = false;
  }

  function unfilled() {
    return [...form.current!.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")].filter((field) => !field.checkValidity() || !field.value.trim());
  }

  /** True when the message can go. Otherwise it says on the phone what is missing. */
  function complete() {
    const names = unfilled().map((field) => needs[field.name]);
    setMissing(names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names.join(""));
    if (names.length) setStatus({ kind: "idle" });
    return !names.length;
  }

  /** Puts a ready-made message in the box. Anything the visitor wrote stays below it. */
  function start(text: string) {
    const box = form.current!.elements.namedItem("message") as HTMLTextAreaElement;
    const own = starters.reduce((value, starter) => value.replace(starter.text, ""), box.value).trim();
    box.value = own ? `${text}\n\n${own}` : text;
    if (missing) complete();
  }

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
    if (status.kind === "busy") return;
    if (!complete()) return unfilled()[0].focus();
    await bump();
    await deliver();
  }

  async function deliver() {
    const values = Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
    const { message } = values;
    const subject = `Message from ${values.name}`;
    const draft = `${message}\n\n${values.name}\n${values.email}`;

    if (!endpoint) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`;
      setStatus({ kind: "drafted", draft, message });
      return;
    }
    setStatus({ kind: "busy" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        // Google's scripts only accept posts from other sites as plain text.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(30000),
      });
      // The script always answers 200; its reply says whether the email went out.
      if (!response.ok || !(await response.json()).ok) throw new Error("not sent");
      form.current?.reset();
      setStatus({ kind: "sent", message });
    } catch {
      setStatus({ kind: "failed", draft });
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <Heading id="contact-title" art="chat" line="#ff8a6b" lede="Have a role, a product or a hard Android problem in mind? Fill in the phone, then drag it onto mine or press the button. Your message lands in my inbox.">
            Let's tap phones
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

        <div className="tap" ref={stage}>
          <motion.div
            ref={yours}
            className="phone phone-yours"
            style={{ x, y }}
            drag
            dragListener={false}
            dragControls={drag}
            dragConstraints={{ left: gap.x ? -24 : -16, right: gap.x || 16, top: gap.y || -40, bottom: 32 }}
            dragElastic={0.04}
            dragMomentum={false}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 260, bounceDamping: 32 }}
            onDrag={onDrag}
            onDragEnd={onDragEnd}
            onUpdate={distance}
          >
            <div className="phone-grip" onPointerDown={(event) => drag.start(event)}>
              <GripHorizontal size={20} aria-hidden="true" />Your phone. Drag it to mine
            </div>
            <div className="phone-screen">
              <form ref={form} onSubmit={submit} onInput={() => missing && complete()} noValidate data-missing={missing ? "" : undefined}>
                <div role="status" className="form-status">
                  {missing && <p className="form-missing">Please add {missing} first.{missing.includes("a message") && " There are ready-made messages below."}</p>}
                </div>
                <label htmlFor="cf-name">Your name<input id="cf-name" name="name" autoComplete="name" required /></label>
                <label htmlFor="cf-email">Your email<input id="cf-email" name="email" type="email" autoComplete="email" required /></label>
                <label htmlFor="cf-message">Message<textarea id="cf-message" name="message" rows={4} required /></label>
                <div className="starters" role="group" aria-label="Ready-made messages">
                  {starters.map((starter) => <button key={starter.label} type="button" onClick={() => start(starter.text)}>{starter.label}</button>)}
                </div>
                <input name="extra" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
                <button className="button" type="submit" disabled={status.kind === "busy"}>
                  <Send size={18} aria-hidden="true" />
                  {status.kind === "busy" ? "Sending message" : "Tap to send"}
                </button>
                <div role="status" className="form-status">
                  {status.kind === "idle" && !missing && <p className="form-note">Goes straight to my inbox. I'll reply to your email.</p>}
                  {status.kind === "sent" && <p>Message sent. I'll reply to the address you gave.</p>}
                  {status.kind === "drafted" && <p>Your email app should open with this message ready to send. If it didn't, copy the message and email it to {profile.email}.</p>}
                  {status.kind === "failed" && <p>The message didn't go through. Try again, or copy it and email {profile.email}.</p>}
                  {status.draft && (
                    <button type="button" className="button quiet small" onClick={() => copy(status.draft!, "draft")}>
                      {copied === "draft" ? "Copied" : "Copy message"}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </motion.div>

          <div className="tap-waves" aria-hidden="true"><i /><i /><i /></div>

          <div ref={mine} className="phone phone-mine" aria-hidden="true">
            {taps > 0 && <span key={taps} className="tap-ring" />}
            <div className="phone-screen">
              <span className="tap-avatar"><DevMark /></span>
              <strong>{first}'s phone</strong>
              <p className="tap-state"><Nfc size={18} />{missing ? "Nothing to read yet" : replies[status.kind]}</p>
              <AnimatePresence>
                {status.message && (
                  <motion.p className="tap-bubble" initial={{ opacity: 0, x: -40, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }}>
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
