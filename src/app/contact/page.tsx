import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin, Shield } from "lucide-react";

import { ContactDetailsForm } from "@/components/contact/ContactDetailsForm";
import { siteImages } from "@/lib/site-images";
import { keywordsFor } from "@/lib/keywords";
import { buildMetadata, OFFICES, ORGANIZATION, phoneDisplay, phoneTel } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbSchema,
  graph,
  localBusinessSchemas,
  webPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | Security Printing in Hyderabad & Vijayawada",
  description:
    "Call or email our Hyderabad and Vijayawada offices for quotes, samples, and site visits. Four ISO-certified security printing. Phone: +91 98490 68920.",
  path: "/contact",
  keywords: keywordsFor("/contact"),
});

const whyPoints = [
  {
    title: "Quick response",
    body: "We reply promptly with clear timelines and next steps.",
    icon: Clock,
  },
  {
    title: "Your details stay confidential",
    body: "Your job details are kept confidential and shared only with the team working on them.",
    icon: Shield,
  },
  {
    title: "Free site visit for large orders",
    body: "For large requirements, our team can visit you to discuss security and delivery planning.",
    icon: MapPin,
  },
] as const;

export default function ContactPage() {
  return (
    <div className="bg-background">
      <JsonLd
        data={graph(
          webPageSchema({
            name: "Contact V.S. Hitech Security Forms",
            description:
              "Hyderabad and Vijayawada offices — phone, email, and GST details for quotes, samples, and site visits.",
            path: "/contact",
            type: "ContactPage",
          }),
          breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
          localBusinessSchemas(),
        )}
      />
      <section className="relative w-full overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={siteImages.heroFacility.src}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
            aria-hidden
          />
        </div>
        <div className="absolute inset-0 bg-primary/80" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-center text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-white/90">
            Call or email our Hyderabad, Vijayawada, or Bangalore office. We are
            happy to help with quotes, samples, and site visits.
          </p>
        </div>
      </section>

      {/* SECTION 1 — Office cards */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="flex flex-col rounded-xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-bold text-primary sm:text-xl">
              Hyderabad office &amp; works
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground">
              <div>
                <p className="font-semibold text-primary">Address</p>
                <p className="mt-1 leading-relaxed">
                  Plot No. 74, Road No. 7, ALEAP Industrial Estate, opp. JNTU
                  Kukatpally, Pragati Nagar, Nizampet (P.O.), Hyderabad – 500 090
                </p>
              </div>
              <div>
                <p className="font-semibold text-primary">Phone</p>
                <p className="mt-1">
                  {OFFICES[0].phones.map((phone, index) => (
                    <span key={phone}>
                      {index > 0 ? " / " : null}
                      <a
                        href={phoneTel(phone)}
                        className="text-accent hover:underline"
                      >
                        {phoneDisplay(phone)}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
              <div>
                <p className="font-semibold text-primary">Email</p>
                <p className="mt-1 space-y-1">
                  {ORGANIZATION.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block break-all text-accent hover:underline"
                    >
                      {email}
                    </a>
                  ))}
                </p>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-4 text-xs sm:text-sm">
                <span>
                  <span className="font-semibold text-primary">GST:</span>{" "}
                  36AADCV2323F1ZN
                </span>
              </div>
            </div>
          </article>

          <article className="flex flex-col rounded-xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-bold text-primary sm:text-xl">
              Vijayawada office &amp; works
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground">
              <div>
                <p className="font-semibold text-primary">Address</p>
                <p className="mt-1 leading-relaxed">
                  Plot No. 11, ALEAP Industrial Estate, Surampally Village,
                  Nunna, Krishna District, Vijayawada – 521 212
                </p>
              </div>
              <div>
                <p className="font-semibold text-primary">Phone</p>
                <p className="mt-1">
                  {OFFICES[1].phones.map((phone, index) => (
                    <span key={phone}>
                      {index > 0 ? " / " : null}
                      <a
                        href={phoneTel(phone)}
                        className="text-accent hover:underline"
                      >
                        {phoneDisplay(phone)}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-4 text-xs sm:text-sm">
                <span>
                  <span className="font-semibold text-primary">GST:</span>{" "}
                  37AADCV2323F1ZL
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 2 — Contact form */}
      <section className="border-t border-border bg-muted/30 py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <ContactDetailsForm
              toEmails={[...ORGANIZATION.emails]}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3 — Why work with us */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl">
          Why work with us
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {whyPoints.map(({ title, body, icon: Icon }) => (
            <div
              key={title}
              className="rounded-xl border border-primary/10 bg-white p-6 text-center shadow-sm sm:p-7"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-primary">
                <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="mt-4 text-base font-semibold text-primary">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
