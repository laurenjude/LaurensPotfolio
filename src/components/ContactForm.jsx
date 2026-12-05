import { useState } from "react";
import { LINKS } from "../content";

/*
  Messages go straight to Lauren's inbox through FormSubmit (formsubmit.co),
  a free form-to-email service: no server, no n8n, nothing to keep running.
  VITE_CONTACT_ENDPOINT can point it elsewhere later (for example the private
  FormSubmit alias, so the address isn't in the page source).
  If sending ever fails, the visitor gets a pre-filled email instead, so no
  message is lost.
*/
const ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${LINKS.email}`;

function mailtoHref({ name, email, message }) {
  const subject = `Project enquiry from ${name || "your website"}`;
  const body = `${message}\n\n${name}\n${email}`;
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [honey, setHoney] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (honey) return; // a bot filled the hidden field
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _replyto: form.email,
          _subject: `New enquiry from ${form.name} via laurens-potfolio`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || String(res.status));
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
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-company">Leave this empty</label>
        <input id="cf-company" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
      </div>
      <button className="btn btn-solid" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {state === "sent" && <span className="ok">Thanks, your message reached me. I usually reply within a day.</span>}
        {state === "error" && (
          <span className="bad">
            That didn't go through. <a href={mailtoHref(form)}>Send it by email instead</a> and nothing is lost.
          </span>
        )}
      </p>
    </form>
  );
}
