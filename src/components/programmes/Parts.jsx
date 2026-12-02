import { Mail, Phone } from "lucide-react";
import { CONTACT, PAYMENT_LINE } from "@/content/programmes";

export function RegisterButton({ href, children = "Register here" }) {
  return <a className="btn btn--red pg-register" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}

export function ContactLinks() {
  return (
    <ul className="pg-contact">
      <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
      <li><Phone size={18} aria-hidden="true" /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
    </ul>
  );
}

// Register button, QR code to the same form, and her payment line.
export function ApplyPanel({ title, href, qr, label }) {
  return (
    <div className="pg-apply">
      <div className="pg-apply-copy">
        <h3>{title}</h3>
        <p><b>{PAYMENT_LINE[0]}</b></p>
        <p>Write to or call:</p>
        <ContactLinks />
        <RegisterButton href={href}>{label}</RegisterButton>
      </div>
      <figure className="pg-qr">
        <img src={qr} width="220" height="220" alt={`QR code that opens the form: ${title}`} />
        <figcaption>Scan to open the registration form</figcaption>
      </figure>
    </div>
  );
}
