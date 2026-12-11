import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Button, Container, Section, SectionHeader, Eyebrow } from "../components/ui-brand/primitives";
import { FAQAccordion, CTABand } from "../components/ui-brand/components";
import { HandOffLedger } from "../components/ui-brand/HandOffLedger";
import { HandOffPicker } from "../components/ui-brand/HandOffPicker";
import { services, processSteps, faqs, images, caseStudies } from "../content/site";
import { FOUNDER } from "../content/founder";
import { PricingCards } from "../components/growth/PricingCards";

const serif = { fontFamily: "var(--font-display)", fontWeight: 600 } as const;

const reasons = [
  {
    title: "Embedded, not outsourced",
    body: "Your assistant learns your tools, tone, and rhythms until they feel like part of the team.",
  },
  {
    title: "You approve the match",
    body: "We match on workflows, tools, and working style. You review the fit before anyone begins.",
  },
  {
    title: "Oversight stays with us",
    body: "We document the process and keep checking the work, so quality doesn't become your job.",
  },
];

const kuha = caseStudies.find((s) => s.slug === "kuha")!;

export function Home() {
  return (
    <>
      {/* ---------- Hero (text has no entrance animation: it must paint before JS) ----------
          Always Pine, in both themes. Header.tsx switches to light-on-dark over it. */}
      <section className="dark relative bg-pine text-chalk">
        <Container className="relative z-10">
          <div className="flex flex-col justify-center pt-32 pb-14 lg:min-h-[min(100svh,54rem)] lg:w-[52%] lg:pr-6 lg:pt-28 lg:pb-20">
            <h1 className="text-balance text-[2.85rem] leading-[1.02] tracking-[-0.03em] text-chalk sm:text-[4rem] xl:text-[4.9rem]">
              Hand off the details to someone you trust.
            </h1>
            <p className="mt-7 max-w-lg text-[1.1rem] leading-relaxed text-chalk/80 sm:text-[1.2rem]">
              Dedicated Filipino virtual assistants, customer support, and executive
              assistants for growing U.S. businesses. They work inside your tools, with
              SageStone overseeing the quality.
            </p>
            <div className="mt-9 flex flex-col items-stretch gap-4 whitespace-nowrap sm:flex-row sm:items-center sm:gap-7 lg:flex-col lg:items-start lg:gap-4 xl:flex-row xl:items-center xl:gap-7">
              <Button to="/contact" size="lg" variant="onDark">
                Book a Discovery Call
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href="#hand-off"
                className="py-2 text-center font-medium text-chalk underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:decoration-chalk"
              >
                See what you could hand off
              </a>
            </div>
            <p className="mt-8 max-w-md text-[0.95rem] leading-relaxed text-chalk/70">
              The call takes 30 minutes. Most engagements begin onboarding within
              24 to 72 hours of it.
            </p>
          </div>
        </Container>

        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[45%]">
          <div className="overflow-clip lg:h-full">
          <ImageWithFallback
            src={images.heroFounder}
            srcSet="/founder-hero-640.webp 640w, /founder-hero.webp 1023w"
            sizes="(min-width: 1024px) 45vw, 100vw"
            alt={`${FOUNDER.name}, founder of SageStone, at a desk`}
            loading="eager"
            {...({ fetchpriority: "high" } as Record<string, string>)}
            width={1023}
            height={1537}
            className="hero-photo aspect-[4/5] w-full object-cover object-[50%_20%] sm:aspect-[4/3] lg:aspect-auto lg:h-full"
          />
          </div>
          {/* Settles the photo into the Pine ground: top edge on phones, left edge on desktop */}
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-pine to-transparent to-25% lg:bg-linear-to-r lg:to-35%" />
          {/* Keeps the nav legible over the light part of the photo */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-44 bg-linear-to-b from-pine via-pine/75 to-transparent lg:block" />
          <HandOffLedger className="hero-ledger absolute -bottom-24 left-6 w-[min(19rem,calc(100%-3rem))] lg:-bottom-14 lg:left-6 xl:-left-16" />
        </div>
      </section>

      {/* ---------- Hand-off picker (replaces the static industries grid) ---------- */}
      <Section id="hand-off" className="scroll-mt-8 pt-44 md:pt-44 lg:pt-40">
        <Container>
          <SectionHeader
            title="What could you stop doing?"
            description="Choose the business closest to yours."
          />
          <div className="mt-10">
            <HandOffPicker />
          </div>
        </Container>
      </Section>

      {/* ---------- Services ---------- */}
      <Section className="bg-sage-ink text-chalk dark:bg-card">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <h2 className="text-balance text-[2.5rem] leading-[1.04] tracking-[-0.025em] text-chalk md:text-[3.5rem]">
              Six kinds of support, one steady team
            </h2>
            <div className="grid border-b border-chalk/25 md:grid-cols-2 md:gap-x-12">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="draw-rule group relative block rounded-sm border-t border-chalk/25 py-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-chalk"
                >
                  <h3 className="flex items-start justify-between gap-4 text-[1.4rem] leading-tight text-chalk">
                    {service.title}
                    <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-chalk">{service.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- Proof ---------- */}
      <Section className="bg-cloud dark:bg-card">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
            <div className="relative pb-12 pr-[22%] lg:pb-16">
              <ImageWithFallback
                src="/case-studies/kuha/kuha-qr-table-sign.webp"
                alt="Kuha QR code sign on a wedding reception table beside a white flower arrangement"
                width={800}
                height={1422}
                className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_72%]"
              />
              <ImageWithFallback
                src="/case-studies/kuha/kuha-guest-album.webp"
                alt="Kuha guest album on a phone, with Add Photos and Gallery options"
                width={1080}
                height={1920}
                className="slide-over absolute bottom-0 right-0 w-[42%] rounded-[1.4rem] border-[6px] border-cloud object-cover dark:border-card"
              />
            </div>
            <div>
              <Eyebrow className="mb-6">Case study: Kuha</Eyebrow>
              <h2 className="text-[2.15rem] leading-[1.08] tracking-[-0.02em] text-charcoal dark:text-chalk md:text-[2.75rem]">
                A product launch run without a marketing team.
              </h2>
              <p className="mt-6 text-[1.1rem] leading-relaxed text-slate-olive dark:text-muted-foreground">
                {kuha.solution}
              </p>
              <dl className="mt-8 flex gap-10 border-t border-border pt-7">
                {[
                  { value: "500+", label: "events powered" },
                  { value: "50,000+", label: "guest photos collected" },
                ].map((r) => (
                  <div key={r.label} className="flex flex-col-reverse gap-2">
                    <dt className="text-[0.95rem] text-slate-olive dark:text-muted-foreground">{r.label}</dt>
                    <dd className="text-[2.25rem] leading-none text-charcoal dark:text-chalk" style={serif}>{r.value}</dd>
                  </div>
                ))}
              </dl>
              <Button to={kuha.to} variant="secondary" className="mt-9">
                Read the case study
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- How it works + why it holds ---------- */}
      <Section className="bg-soft-stone dark:bg-background">
        <Container>
          <SectionHeader title="From first call to steady support in four steps" />
          <ol className="step-rail mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="relative border-t border-charcoal/20 pt-8 dark:border-border">
                <span aria-hidden="true" className="block text-[4rem] leading-none tracking-[-0.04em] text-sage-ink" style={serif}>
                  {Number(step.number)}
                </span>
                <h3 className="mt-5 text-[1.4rem] leading-tight text-charcoal dark:text-chalk">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-olive dark:text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
          <dl className="mt-16 grid gap-x-10 gap-y-8 border-t border-charcoal/20 pt-10 dark:border-border md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title}>
                <dt className="text-[1.2rem] leading-tight text-charcoal dark:text-chalk" style={serif}>{r.title}</dt>
                <dd className="mt-2.5 leading-relaxed text-slate-olive dark:text-muted-foreground">{r.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* ---------- Pricing preview ---------- */}
      <Section>
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              title="Simple engagement models"
              description="Part-time, full-time, or a small team. Every engagement includes matching, documented onboarding and ongoing SageStone oversight."
            />
            <Link to="/pricing" className="group inline-flex shrink-0 items-center gap-2 font-medium text-sage-ink">
              Pricing details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14">
            <PricingCards compact />
          </div>
        </Container>
      </Section>

      {/* ---------- FAQ preview ---------- */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
            <SectionHeader title="Before you book" description="How matching, quality, and confidentiality work." />
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </Section>

      <CTABand
        title="Tell us what you'd hand off first."
        description="In 30 minutes we'll talk through your goals, your workflows, and the support that would help most. We reply within one business day."
      />
    </>
  );
}
