import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  const name = f.name.trim();
  const subject = f.subject.trim();
  const message = f.message.trim();
  if (name.length < 2) e.name = "Please enter your name (at least 2 characters).";
  else if (name.length > 80) e.name = "Name must be 80 characters or fewer.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (subject.length < 3) e.subject = "Please add a subject (at least 3 characters).";
  else if (subject.length > 120) e.subject = "Subject must be 120 characters or fewer.";
  if (message.length < 10) e.message = "Please write a message of at least 10 characters.";
  else if (message.length > 2000) e.message = "Message must be 2000 characters or fewer.";
  return e;
}

const contactItems: { icon: LucideIcon; label: string; value: string; href?: string; external?: boolean }[] = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/bhargav-d-kacha", href: profile.linkedin, external: true },
  { icon: Github, label: "GitHub", value: "github.com/bhargav-d-kacha", href: profile.github, external: true },
];

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validate(fields);
    setErrors(result);
    const firstInvalid = (Object.keys(result) as (keyof Fields)[])[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setOpened(true);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's Connect"
          description="Have an interesting project, a technical challenge, or an opportunity to discuss? I'd be happy to connect."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <ul className="flex flex-col divide-y divide-border rounded-xl border border-border">
              {contactItems.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label} className="flex items-center gap-4 p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="link-underline self-start break-all text-[15px] font-medium text-navy hover:text-primary"
                      >
                        {value}
                        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                      </a>
                    ) : (
                      <span className="text-[15px] font-medium text-navy">{value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <form
              noValidate
              onSubmit={onSubmit}
              aria-describedby="contact-form-note"
              className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" value={fields.name} error={errors.name} onChange={update("name")} autoComplete="name" />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={fields.email}
                  error={errors.email}
                  onChange={update("email")}
                  autoComplete="email"
                />
              </div>
              <Field id="subject" label="Subject" value={fields.subject} error={errors.subject} onChange={update("subject")} />
              <Field
                id="message"
                label="Message"
                multiline
                value={fields.message}
                error={errors.message}
                onChange={update("message")}
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p id="contact-form-note" className="text-sm leading-relaxed text-muted-foreground sm:max-w-xs">
                  Sending opens your email app with this message addressed to me.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent-foreground hover:shadow-lift"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Send Message
                </button>
              </div>

              <div aria-live="polite">
                {opened ? (
                  <p className="rounded-lg border border-border bg-background p-4 text-sm leading-relaxed text-foreground">
                    Your email app should now be open with the message ready to send. If nothing opened, email me
                    directly at{" "}
                    <a href={`mailto:${profile.email}`} className="font-medium text-primary underline underline-offset-2">
                      {profile.email}
                    </a>
                    .
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  id: keyof Fields;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
};

function Field({ id, label, value, error, onChange, type = "text", multiline, autoComplete }: FieldProps) {
  const inputId = `contact-${id}`;
  const errorId = `${inputId}-error`;
  const className = `w-full rounded-lg border bg-input-background px-3.5 py-2.5 text-[15px] text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${
    error ? "border-destructive" : "border-input"
  }`;
  const shared = {
    id: inputId,
    name: id,
    value,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className,
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-navy">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={6} maxLength={2000} onChange={(e) => onChange(e.target.value)} className={`${className} resize-y`} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
