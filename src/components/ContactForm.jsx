import { useState } from "react";
import { LINKS } from "../content";

/*
  Sends to the webhook in VITE_CONTACT_WEBHOOK when it is set.
  Without it (or if the webhook fails), the message opens in the visitor's
  email app, pre-filled and addressed to Lauren, so nothing is ever lost.
*/
const WEBHOOK = import.meta.env.VITE_CONTACT_WEBHOOK;

function mailtoHref({ name, email, message }) {
  const subject = `Project enquiry from ${name || "your website"}`;
  const body = `${message}\n\n${name}\n${email}`;
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!WEBHOOK) {
      window.location.href = mailtoHref(form);
      setState("mail");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "laurens-potfolio" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setState("error");
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" required autoComplete="name" value={form.name} onChange={set("name")} />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} />
      </div>
      <div className="field">
        <label htmlFor="cf-msg">What keeps slipping through the cracks?</label>
        <textarea
          id="cf-msg"
          required
          rows={5}
          placeholder="For example: we lose bookings when nobody picks up the phone after 6pm."
          value={form.message}
          onChange={set("message")}
        />
      </div>
      <button className="btn btn-solid" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {state === "sent" && <span className="ok">Thanks, your message reached me. I usually reply within a day.</span>}
        {state === "mail" && <span className="ok">Your email app should have opened with the message ready to send.</span>}
        {state === "error" && (
          <span className="bad">
            That didn't go through. <a href={mailtoHref(form)}>Send it by email instead</a> and nothing is lost.
          </span>
        )}
      </p>
    </form>
  );
}
