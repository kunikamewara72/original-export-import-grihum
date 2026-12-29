"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";

const fields: Record<string, [string, string][]> = {
  trade: [["name", "Full name"], ["company", "Company"], ["country", "Country"], ["email", "Email address"], ["phone", "Phone"], ["product", "Product / category"], ["quantity", "Quantity & unit"], ["specification", "Specification or grade"], ["destination", "Destination market"], ["requirements", "Additional requirements"]],
  contact: [["name", "Full name"], ["company", "Company / organisation"], ["email", "Email address"], ["phone", "Phone"], ["requirements", "How can we help?"]],
};

export function InquiryForm({ kind = "contact" }: { kind?: keyof typeof fields }) {
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [emailUrl, setEmailUrl] = useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setState("");
    setWhatsappUrl("");
    setEmailUrl("");
    const data = Object.fromEntries(new FormData(form));
    const details = Object.entries(data)
      .filter(([key, value]) => key !== "website" && typeof value === "string" && value.trim())
      .map(([key, value]) => `${key}: ${String(value).trim()}`)
      .join("\n");
    const message = `Hello Grihum Earthy Studio, I would like to make a ${kind} enquiry.\n\n${details}`;
    const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918740072737").replace(/\D/g, "");
    const subject = encodeURIComponent(`Website ${kind} enquiry — ${String(data.name || "")}`);
    const body = encodeURIComponent(message);
    const setDirectOptions = () => {
      setWhatsappUrl(`https://wa.me/${number}?text=${body}`);
      setEmailUrl(`mailto:info@grihumearthystudio.com?subject=${subject}&body=${body}`);
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: kind, ...data }),
      });
      const result = await response.json();
      if (!response.ok) {
        setState(result.error || "Could not send your enquiry.");
        setDirectOptions();
        return;
      }
      setState("success");
      form.reset();
    } catch (error) {
      setState(error instanceof Error ? error.message : "Something went wrong.");
      setDirectOptions();
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="inquiry-form" onSubmit={submit}>
      {fields[kind].map(([name, label]) => (
        <label key={name} className={name === "requirements" ? "field-wide" : ""}>
          {label}
          {name === "requirements" ? (
            <textarea name={name} rows={4} required />
          ) : (
            <input name={name} type={name === "email" ? "email" : "text"} required={name === "name" || name === "email"} />
          )}
        </label>
      ))}
      <label className="consent field-wide">
        <input type="checkbox" required /> I agree to the processing of my information for this enquiry. See our <a href="/privacy">privacy notice</a>.
      </label>
      <div className="form-submit field-wide">
        <button className="button button-gold" disabled={busy}>
          {busy ? <LoaderCircle className="spin" size={16} /> : <>Send enquiry <ArrowUpRight size={16} /></>}
        </button>
        {state && (
          <span className={state === "success" ? "form-success" : "form-error"}>
            {state === "success" && <CheckCircle2 size={16} />}{state !== "success" && state}
            {state === "success" && " Thank you. Your enquiry has been received."}
          </span>
        )}
        {whatsappUrl && <a className="button button-ghost form-whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">Continue to WhatsApp <ArrowUpRight size={16} /></a>}
        {emailUrl && <a className="button button-ghost form-whatsapp-link" href={emailUrl}>Send by email <ArrowUpRight size={16} /></a>}
      </div>
      <input className="hp-field" name="website" tabIndex={-1} autoComplete="off" />
    </form>
  );
}
