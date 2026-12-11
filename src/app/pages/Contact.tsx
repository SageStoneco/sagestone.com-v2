import { LifeBuoy, Mail, Phone } from "lucide-react";
import { Container, Section, Eyebrow } from "../components/ui-brand/primitives";
import { ContactForm } from "../components/growth/ContactForm";
import { GuaranteeNote } from "../components/growth/PricingCards";

export function Contact() {
  return (
    <Section className="pt-40 pb-28 md:pt-48">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: intro + details */}
          <div>
            <Eyebrow className="mb-7">Book a Call</Eyebrow>
            <h1 className="text-[2.9rem] leading-[1.0] tracking-[-0.03em] text-charcoal dark:text-chalk md:text-[4rem]">
              Let's talk about the support you need.
            </h1>
            <p className="mt-6 max-w-md text-[1.1rem] leading-relaxed text-slate-olive dark:text-muted-foreground">
              Share a little about your business, then pick a time for a focused
              discovery call. No pressure, no scripts — just a clear conversation
              about how SageStone can help.
            </p>

            <div className="mt-10 flex flex-col divide-y divide-border border-t border-border">
              {[
                { label: "Response time", text: "Within one business day." },
                { label: "Discovery call", text: "A focused 30-minute conversation." },
                { label: "Confidentiality", text: "Your details are kept private." },
              ].map((item) => (
                <div key={item.label} className="grid grid-cols-[10rem_1fr] items-baseline gap-4 py-5">
                  <span className="text-[0.72rem] uppercase tracking-[0.18em] text-slate-olive dark:text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-[1rem] text-charcoal dark:text-chalk">{item.text}</span>
                </div>
              ))}
            </div>

            <GuaranteeNote className="mt-8" />

            <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8 text-[0.98rem] text-slate-olive dark:text-muted-foreground">
              <a href="mailto:hello@sagestoneinc.com" className="flex items-center gap-3 transition-colors hover:text-sage">
                <Mail className="h-4 w-4 text-sage" /> hello@sagestoneinc.com
              </a>
              <a href="tel:+12149452234" className="flex items-center gap-3 transition-colors hover:text-sage">
                <Phone className="h-4 w-4 text-sage" /> +1 (214) 945-2234
              </a>
            </div>

            <div id="existing-clients" className="mt-10 rounded-2xl border border-border bg-card p-6">
              <p className="flex items-center gap-2 text-[0.98rem] font-medium text-charcoal dark:text-chalk">
                <LifeBuoy className="h-4 w-4 text-sage" aria-hidden="true" /> Already a SageStone client?
              </p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-olive dark:text-muted-foreground">
                For help with an existing engagement, a change in scope, or anything about your
                assistant, email{" "}
                <a href="mailto:hello@sagestoneinc.com?subject=Client%20support" className="text-sage-ink underline decoration-sage/40 underline-offset-4">
                  hello@sagestoneinc.com
                </a>{" "}
                with "Client support" in the subject. We reply within one business day.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-border bg-card p-8 shadow-[0_18px_40px_-28px_rgba(34,38,34,0.4)] md:p-10">
            {submitted ? (
              <div role="status" aria-live="polite" className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sage/15 text-sage">
                  <Check className="h-8 w-8" aria-hidden="true" />
                </span>
                <h2 ref={successRef} tabIndex={-1} className="mt-6 text-[1.8rem] text-charcoal outline-none dark:text-chalk">Thank you.</h2>
                <p className="mt-3 max-w-sm text-[1.02rem] leading-relaxed text-slate-olive dark:text-muted-foreground">
                  We've received your details and emailed you a confirmation. We'll be
                  in touch within one business day to arrange your discovery call.
                </p>
                <Button className="mt-8" variant="secondary" onClick={() => setSubmitted(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <p className="text-[0.82rem] text-slate-olive dark:text-muted-foreground">
                  All fields are required unless marked optional.
                </p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" error={errors.name} errorId="contact-name-error">
                    <input {...fieldProps("name")} required aria-required="true" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Jane Doe" />
                  </Field>
                  <Field label="Work email" error={errors.email} errorId="contact-email-error">
                    <input {...fieldProps("email")} required aria-required="true" type="email" name="email" autoComplete="email" inputMode="email" maxLength={254} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="jane@company.com" />
                  </Field>
                </div>
                <Field label="Company" optional>
                  <input name="organization" autoComplete="organization" maxLength={120} value={form.company} onChange={(e) => update("company", e.target.value)} className={inputBase} placeholder="Company name" />
                </Field>
                <Field label="Mobile phone" optional={!form.smsConsent} error={errors.phone} errorId="contact-phone-error">
                  <input {...fieldProps("phone")} required={form.smsConsent} type="tel" name="phone" autoComplete="tel" inputMode="tel" maxLength={25} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 (555) 000-0000" />
                </Field>
                <Field label="What do you need support with?" error={errors.service} errorId="contact-service-error">
                  <select {...fieldProps("service")} required aria-required="true" name="service" value={form.service} onChange={(e) => update("service", e.target.value)} className={`${fieldProps("service").className} ${form.service === "" ? "text-slate-olive dark:text-muted-foreground" : ""}`}>
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </Field>
                <Field label="Tell us a little more" error={errors.message} errorId="contact-message-error">
                  <textarea {...fieldProps("message")} required aria-required="true" rows={4} name="message" maxLength={MESSAGE_MAX} value={form.message} onChange={(e) => update("message", e.target.value)} className={`${fieldProps("message").className} resize-none`} placeholder="A sentence or two about your business and what you're hoping to solve." />
                </Field>
                <div className="mt-1 flex items-start gap-3 rounded-xl border border-border bg-input-background/60 p-4">
                  <input
                    id="sms-consent"
                    name="smsConsent"
                    type="checkbox"
                    checked={form.smsConsent}
                    onChange={(e) => updateSmsConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-sage/40"
                  />
                  <label
                    htmlFor="sms-consent"
                    className="cursor-pointer text-[0.85rem] font-normal leading-relaxed text-slate-olive dark:text-muted-foreground"
                  >
                    I agree to receive SMS/text messages from Sage Stone (SageStone Inc.) at the mobile number I provided about my inquiry, scheduling, service updates, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to opt out and HELP for help. Consent is not a condition of purchase. See our {" "}
                    <Link
                      to="/privacy"
                      className="text-sage-ink underline decoration-sage/40 underline-offset-4 transition-colors hover:text-sage dark:text-sage dark:hover:text-sage-deep"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and {" "}
                    <Link
                      to="/sms-terms"
                      className="text-sage-ink underline decoration-sage/40 underline-offset-4 transition-colors hover:text-sage dark:text-sage dark:hover:text-sage-deep"
                    >
                      SMS Terms & Conditions
                    </Link>
                    .
                  </label>
                </div>
                {/* Honeypot: hidden from real users to reduce spam submissions. */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />
                {error && (
                  <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-[0.9rem] leading-relaxed text-destructive">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" className="mt-2 w-full" disabled={sending}>
                  {sending ? "Sending…" : "Book a Discovery Call"}
                </Button>
                <p className="text-center text-[0.82rem] text-slate-olive dark:text-muted-foreground">
                  By submitting, you agree to be contacted about your inquiry. Consent to text messages is optional and is not a condition of any purchase.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
