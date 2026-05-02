import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import { Shield, Mail, Phone, MapPin, ArrowUpRight, Linkedin, Twitter, Youtube } from "lucide-react";

const logoUrl = "/global.png";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const solutions = [
    { label: "CCTV & Surveillance", href: "/services" },
    { label: "Fire Alarm Systems",  href: "/services" },
    { label: "Access Control",      href: "/services" },
    { label: "Networking",          href: "/services" },
    { label: "Smart Systems",       href: "/services" },
  ];

  const company = [
    { label: t.nav.about,    href: "/about" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.clients,  href: "/clients" },
    { label: t.nav.blog,     href: "/blog" },
    { label: t.nav.contact,  href: "/contact" },
  ];

  return (
    <footer
      className="relative border-t overflow-hidden"
      style={{ borderColor: "var(--gis-border)", background: "var(--gis-surface)" }}
    >
      {/* Cyan glow blob */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-3xl"
        style={{ background: "var(--brand-primary)" }}
        aria-hidden="true"
      />

      {/* Top grid accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--brand-primary) 1px, transparent 1px),
            linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <img
                src={logoUrl}
                alt="GIS Logo"
                className="h-16 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[var(--gis-text-muted)] max-w-sm mb-6">
              {t.footer.description}
            </p>
            {/* Contact info */}
            <div className="flex flex-col gap-3">
              {[
                { icon: Phone,  text: "+966 11 XXX XXXX" },
                { icon: Mail,   text: "info@gis-group.com" },
                { icon: MapPin, text: "Riyadh, Kingdom of Saudi Arabia" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-xs text-[var(--gis-text-muted)]">
                  <Icon className="h-3.5 w-3.5 flex-shrink-0 text-[var(--brand-primary)]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Linkedin, label: "LinkedIn",  href: "#" },
                { icon: Twitter,  label: "Twitter",   href: "#" },
                { icon: Youtube,  label: "YouTube",   href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--gis-border)] text-[var(--gis-text-muted)] transition-all duration-300 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] hover:shadow-[0_0_12px_rgba(211,168,6,0.25)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div className="md:col-span-3 md:col-start-6">
            <h3 className="font-bold mb-6 uppercase tracking-widest text-xs text-[var(--gis-text)]">
              Solutions
            </h3>
            <ul className="space-y-3">
              {solutions.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--gis-text-muted)] transition-colors hover:text-[var(--brand-primary)]"
                  >
                    <span className="h-px w-3 bg-[var(--gis-border)] transition-all duration-300 group-hover:w-5 group-hover:bg-[var(--brand-primary)]" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-3">
            <h3 className="font-bold mb-6 uppercase tracking-widest text-xs text-[var(--gis-text)]">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--gis-text-muted)] transition-colors hover:text-[var(--brand-primary)]"
                  >
                    <span className="h-px w-3 bg-[var(--gis-border)] transition-all duration-300 group-hover:w-5 group-hover:bg-[var(--brand-primary)]" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t mb-8"
          style={{ borderColor: "var(--gis-border)" }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
            <p className="text-xs text-[var(--gis-text-subtle)]">
              © {year} Global Integrated Systems. {t.footer.rights}
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="text-[var(--gis-text-subtle)] hover:text-[var(--brand-primary)] transition-colors text-xs"
            >
              Admin
            </Link>
            <span className="text-[var(--gis-text-subtle)] text-xs">
              ISO 9001 Certified
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
