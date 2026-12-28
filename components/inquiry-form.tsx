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

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setState("");
    setWhatsappUrl("");
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: kind, ...data }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not send your enquiry.");

      if (result.delivery === "whatsapp" && result.whatsappUrl) {
        setWhatsappUrl(result.whatsappUrl);
        setState("Your enquiry is ready. Continue to WhatsApp and tap Send to deliver it.");
      } else {
        setState("success");
        form.reset();
      }
    } catch (error) {
      setState(error instanceof Error ? error.message : "Something went wrong.");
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
          <span className={state === "success" || whatsappUrl ? "form-success" : "form-error"}>
            {state === "success" && <CheckCircle2 size={16} />}{state !== "success" && !whatsappUrl && state}
            {state === "success" && " Thank you. Your enquiry has been received."}
            {whatsappUrl && state}
          </span>
        )}
        {whatsappUrl && <a className="button button-ghost form-whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">Continue to WhatsApp <ArrowUpRight size={16} /></a>}
      </div>
      <input className="hp-field" name="website" tabIndex={-1} autoComplete="off" />
    </form>
  );
}
