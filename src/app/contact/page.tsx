"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-card border border-[--border-subtle] rounded-xl px-4 py-3 text-sm text-txt-primary placeholder:text-txt-muted focus:outline-none focus:border-[--border-accent] transition-colors";

  return (
    <section className="pt-24 sm:pt-32 px-5 sm:px-10 pb-16 max-w-lg mx-auto">
      <div className="text-[11px] font-semibold text-accent uppercase tracking-[1.5px] mb-2.5">
        Contact
      </div>
      <h1 className="font-serif text-[32px] font-medium leading-tight tracking-tight mb-2">
        Get in touch
      </h1>
      <p className="text-sm text-txt-secondary leading-relaxed mb-8">
        Tell me about your AI system and what quality challenges you&apos;re facing. I&apos;ll get back to you within 24 hours.
      </p>

      {status === "sent" ? (
        <div className="bg-green/10 border border-green/30 rounded-[14px] p-6 text-center">
          <div className="text-2xl mb-2">✓</div>
          <h3 className="font-semibold text-lg mb-1">Message received</h3>
          <p className="text-sm text-txt-secondary">
            I&apos;ll review your message and get back to you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-txt-secondary mb-1.5">Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-txt-secondary mb-1.5">Email *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-txt-secondary mb-1.5">Company</label>
            <input
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="Company name (optional)"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-txt-secondary mb-1.5">
              What are you working on? *
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your AI system, what quality challenges you're facing, and what kind of help you're looking for..."
              className={inputClass + " resize-none"}
            />
          </div>

          {status === "error" && (
            <div className="text-sm text-red-400 bg-red-400/10 rounded-xl px-4 py-3">
              Something went wrong. Please try again or email directly at simon@quokaai.com
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 px-7 py-3.5 bg-accent text-deep font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </section>
  );
}
