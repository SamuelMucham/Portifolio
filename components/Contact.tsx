"use client";

import { useState } from "react";
import { CONTACTS } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="contact-grid">
      {CONTACTS.map((c) => (
        <article key={c.id} className="contact-card">
          <span className="card-icon" aria-hidden="true">
            {c.icon}
          </span>
          <h3>{c.label}</h3>
          <p className="contact-value">{c.value}</p>
          <div className="contact-actions">
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => copy(c.id, c.value)}
              aria-live="polite"
            >
              {copied === c.id ? "✓ Copiado" : "Copiar"}
            </button>
            <a
              className="btn btn-small"
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              Abrir
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
