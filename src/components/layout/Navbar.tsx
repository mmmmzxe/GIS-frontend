import { Link, useLocation } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";
import { useTheme } from "@/features/branding/providers/ThemeProvider";
import { Menu, X, Globe, Shield, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useContactPopup } from "@/components/layout/ContactPopup";

const defaultLogoUrl = "/global.png";
const MOBILE_MENU_ID = "mobile-navigation-menu";

export default function Navbar() {
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { branding } = useTheme();
  const popup = useContactPopup();
  const logoUrl = branding.logoUrl ?? defaultLogoUrl;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsOpen(false); setLangOpen(false); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const navLinks = [
    { href: "/",        label: t.nav.home },
    { href: "/about",   label: t.nav.about },
    { href: "/services",label: t.nav.services },
    { href: "/projects",label: t.nav.projects },
    { href: "/clients", label: t.nav.clients },
    { href: "/blog",    label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
  ];

  const isHome = location === "/";
  const transparent = isHome && !scrolled;

  const languages = [
    { code: "en" as const, label: "English", native: "EN" },
    { code: "ar" as const, label: "العربية", native: "AR" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent ? "bg-transparent border-transparent" : "border-b backdrop-blur-lg"
      }`}
      style={
        transparent
          ? {}
          : {
              background: "color-mix(in srgb, var(--gis-bg) 92%, transparent)",
              borderColor: "rgba(211,168,6,0.15)",
              boxShadow: "0 1px 40px rgba(211,168,6,0.06)",
            }
      }
    >
      <div className="max-w-[1600px] mx-auto flex h-20 items-center justify-between px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
          <img
            src={logoUrl}
            alt="GIS Logo"
            className="h-20 w-auto object-contain transition-all duration-300 scale-125 origin-left"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide transition-colors relative group"
                style={{
                  color: active
                    ? "var(--brand-primary)"
                    : transparent
                      ? "var(--gis-nav-hero-text)"
                      : "var(--gis-text-muted)",
                }}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-[var(--brand-primary)] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Language Dropdown */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              type="button"
              aria-label="Switch language"
              aria-expanded={langOpen}
              className="flex items-center gap-1.5 text-sm font-medium transition-all px-3 py-1.5 rounded-sm border hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)]/40"
              style={{ color: "var(--gis-text-muted)", borderColor: "var(--gis-border)" }}
            >
              <Globe className="h-4 w-4" />
              <span className="uppercase tracking-widest text-xs font-bold">{language === "en" ? "EN" : "AR"}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full mt-2 right-0 w-40 rounded-sm border overflow-hidden shadow-2xl z-50"
                  style={{
                    background: "var(--gis-surface)",
                    borderColor: "rgba(211,168,6,0.2)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(211,168,6,0.08)",
                  }}
                >
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent opacity-60" />
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                      className="flex items-center justify-between w-full px-4 py-3 text-sm transition-colors hover:bg-[var(--brand-primary)]/10"
                      style={{
                        color: language === lang.code ? "var(--brand-primary)" : "var(--gis-text-muted)",
                        fontWeight: language === lang.code ? 700 : 400,
                      }}
                    >
                      <span>{lang.label}</span>
                      <span className="text-xs font-bold tracking-widest opacity-60">{lang.native}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA Button */}
          <motion.button
            onClick={popup.open}
            type="button"
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            className="relative overflow-hidden inline-flex items-center gap-2 px-7 py-3 text-sm font-black rounded-sm tracking-widest transition-all duration-500 shadow-[0_0_20px_rgba(211,168,6,0.2)] group"
            style={{ background: "var(--brand-primary)", color: "var(--gis-bg)" }}
          >
            <motion.span
              variants={{ initial: { x: "-100%" }, hover: { x: "100%" } }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent z-0"
            />
            <motion.span
              variants={{ initial: { opacity: 0 }, hover: { opacity: 1 } }}
              className="absolute inset-0 bg-[var(--brand-secondary)] z-[-1]"
            />
            <motion.div
              variants={{ hover: { scale: 1.1 } }}
              className="relative z-10 flex items-center gap-2"
            >
              <Shield className="h-4 w-4 transition-transform group-hover:rotate-12" />
              <span className="uppercase">{t.hero.contact}</span>
            </motion.div>
            <motion.div
              variants={{ hover: { opacity: 1, scale: 1.05 } }}
              initial={{ opacity: 0, scale: 1 }}
              className="absolute inset-0 border border-[var(--brand-primary)] opacity-0 z-10 pointer-events-none"
            />
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={() => setLangOpen(!langOpen)}
            type="button"
            aria-label="Switch language"
            className="transition-colors hover:text-[var(--brand-primary)]"
            style={{ color: "var(--gis-text-muted)" }}
          >
            <Globe className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            aria-expanded={isOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="transition-colors p-1 hover:text-[var(--brand-primary)]"
            style={{ color: "var(--gis-text-muted)" }}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={MOBILE_MENU_ID}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden border-t overflow-hidden"
            style={{ background: "var(--gis-bg)", borderColor: "rgba(211,168,6,0.15)" }}
          >
            <nav className="flex flex-col px-8 py-6 gap-5">
              {/* Mobile Language Switcher */}
              <div className="flex gap-2 pb-4 border-b" style={{ borderColor: "var(--gis-border)" }}>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className="flex-1 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-200"
                    style={{
                      background: language === lang.code ? "var(--brand-primary)" : "transparent",
                      color: language === lang.code ? "var(--gis-bg)" : "var(--gis-text-muted)",
                      border: `1px solid ${language === lang.code ? "var(--brand-primary)" : "var(--gis-border)"}`,
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium transition-colors hover:text-[var(--brand-primary)]"
                    style={{
                      color: location === link.href ? "var(--brand-primary)" : "var(--gis-text-muted)",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.button
                onClick={() => { setIsOpen(false); popup.open(); }}
                type="button"
                whileTap={{ scale: 0.96 }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold rounded-sm uppercase tracking-widest"
                style={{ background: "var(--brand-primary)", color: "var(--gis-bg)" }}
              >
                <Shield className="h-3.5 w-3.5" />
                {t.hero.contact}
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
