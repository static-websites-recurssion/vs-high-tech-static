import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { isoCodes } from "@/lib/iso-certifications";
import { OFFICES, ORGANIZATION, phoneDisplay, phoneTel } from "@/lib/seo";

const quickLinks = [
  { href: "/products/question-papers", label: "Products" },
  { href: "/sectors/education", label: "Sectors" },
  { href: "/technology/security-features", label: "Technology" },
  { href: "/knowledge/faq", label: "Knowledge Centre" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

const usefulLinks = [
  { href: "/certifications", label: "Certifications" },
  { href: "/knowledge/faq", label: "FAQ" },
  { href: "/knowledge/downloads", label: "Downloads" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid min-w-0 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src="/images/home/logo-mark.png"
                  alt="V.S. Hitech logo"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>
              <p className="min-w-0 break-words text-lg font-semibold text-white">
                V.S. Hitech Security Forms Pvt. Ltd.
              </p>
            </div>
            <p className="mt-3 break-words text-sm text-white/85">
              Confidential security printing for government departments,
              universities, boards, and large companies — three plants and four
              ISO certifications.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {isoCodes.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center rounded-full border border-gold/60 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-gold"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Quick links
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className="text-white/90 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Useful links
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {usefulLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className="text-white/90 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-1">
            <div className="flex min-w-0 gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Hyderabad
                </p>
                <p className="mt-1 break-words text-sm text-white/90">
                  Plot No. 74, Road No. 7, ALEAP Industrial Estate, opp. JNTU
                  Kukatpally, Hyderabad – 500 090
                </p>
              </div>
            </div>
            <div className="flex min-w-0 gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Vijayawada
                </p>
                <p className="mt-1 break-words text-sm text-white/90">
                  Plot No. 11, ALEAP Industrial Estate, Surampally Village,
                  Nunna, Vijayawada – 521 212
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            <div className="space-y-3">
              {OFFICES.map((office) => (
                <div key={office.id} className="flex gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden
                  />
                  <p className="text-sm text-white/90">
                    <span className="font-medium text-white">
                      {office.locality}:{" "}
                    </span>
                    {office.phones.map((phone, index) => (
                      <span key={phone}>
                        {index > 0 ? " / " : null}
                        <a
                          href={phoneTel(phone)}
                          className="transition-colors hover:text-white"
                        >
                          {phoneDisplay(phone)}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex min-w-0 gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div className="min-w-0 space-y-1">
                {ORGANIZATION.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block break-all text-sm text-white/90 transition-colors hover:text-white"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <p className="pt-2 text-sm">
              <Link
                href="/contact"
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                Contact us
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs leading-relaxed text-white/70">
          <span className="inline-block max-w-full break-words">
            © 2026 V.S. Hitech Security Forms Pvt. Ltd. | All rights reserved |
            Designed with pride in Hyderabad
          </span>
        </div>
      </div>
    </footer>
  );
}
