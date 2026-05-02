import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useContactForm, type ContactFormPayload } from "@/features/contact/api/useContactForm";
import { contactPageContent } from "@/features/contact/content/contactPageContent";
import { Mail, Phone, MapPin, ArrowRight, Send, CheckCircle2, Clock, Shield, MessageSquare } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/shared/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import FadeSection from "@/features/home/components/FadeSection";
import GlowButton from "@/components/ui/GlowButton";

import PageHero from "@/shared/components/layout/PageHero";

/* ── Schema ─────────────────────────────────────────────── */
const formSchema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Invalid email address"),
  phone:   z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type ContactFormValues = z.infer<typeof formSchema>;
type ContactFormErrors  = Partial<Record<keyof ContactFormValues, string>>;

function getFormErrors(v: ContactFormValues): ContactFormErrors {
  const r = formSchema.safeParse(v);
  if (r.success) return {};
  return r.error.issues.reduce<ContactFormErrors>((acc, issue) => {
    const f = issue.path[0];
    if (typeof f === "string" && !(f in acc))
      acc[f as keyof ContactFormValues] = issue.message;
    return acc;
  }, {});
}

/* ── Float input ────────────────────────────────────────── */
function Field({
  id, label, type = "text", required = false, textarea = false, value, onChange, error,
}: {
  id: string; label: string; type?: string; required?: boolean;
  textarea?: boolean; value: string;
  onChange: (v: string) => void; error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  const base =
    "w-full bg-transparent border-b pb-3 pt-6 text-sm text-[var(--gis-text)] outline-none resize-none transition-colors duration-300 placeholder-transparent";

  return (
    <div className="relative group">
      {textarea ? (
        <textarea
          id={id} rows={4} required={required} value={value} placeholder={label}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className={base}
          style={{ borderColor: focused ? "var(--brand-primary)" : error ? "#e85d04" : "var(--gis-border)" }}
        />
      ) : (
        <input
          id={id} type={type} required={required} value={value} placeholder={label}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className={base}
          style={{ borderColor: focused ? "var(--brand-primary)" : error ? "#e85d04" : "var(--gis-border)" }}
        />
      )}
      <label
        htmlFor={id}
        className="absolute left-0 pointer-events-none transition-all duration-300"
        style={{
          top: focused || filled ? "0" : "1.5rem",
          fontSize: focused || filled ? "9px" : "12px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          color: focused ? "var(--brand-primary)" : error ? "#e85d04" : "var(--gis-text-subtle)",
        }}
      >
        {label}{required && " *"}
      </label>
      <motion.div
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-px origin-left"
        style={{ background: "var(--brand-primary)" }}
      />
      {error && (
        <p className="mt-1 text-[10px] font-semibold" style={{ color: "#e85d04" }}>{error}</p>
      )}
    </div>
  );
}

/* ── Info card ──────────────────────────────────────────── */
function InfoCard({ icon: Icon, title, lines, href }: {
  icon: React.ElementType; title: string; lines: string[]; href?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex items-start gap-4 rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-6 transition-all duration-300 hover:border-[var(--brand-primary)]/40"
    >
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm transition-all duration-300 group-hover:scale-110"
        style={{ background: "rgba(211,168,6,0.10)", border: "1px solid rgba(211,168,6,0.25)" }}>
        <Icon className="h-5 w-5" style={{ color: "var(--brand-primary)" }} />
      </div>
      <div>
        <h3 className="text-sm font-black text-[var(--gis-text)] mb-1">{title}</h3>
        {lines.map((l, i) => (
          href ? (
            <a key={i} href={href}
              className="block text-sm text-[var(--gis-text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200">
              {l}
            </a>
          ) : (
            <p key={i} className="text-sm text-[var(--gis-text-muted)] leading-relaxed">{l}</p>
          )
        ))}
      </div>
    </motion.div>
  );
}

/* ── Page ───────────────────────────────────────────────── */
const INIT: ContactFormValues = { name: "", email: "", phone: "", message: "" };

export default function ContactPage() {
  const { t, language } = useLanguage();
  const { toast }       = useToast();
  const mutation        = useContactForm();
  const [values, setValues]   = useState<ContactFormValues>(INIT);
  const [errors, setErrors]   = useState<ContactFormErrors>({});
  const [sent,   setSent]     = useState(false);

  const set = (f: keyof ContactFormValues) => (v: string) => {
    setValues((c) => ({ ...c, [f]: v }));
    setErrors((c) => ({ ...c, [f]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = getFormErrors(values);
    if (Object.keys(nextErrors).length > 0) { setErrors(nextErrors); return; }

    const payload: ContactFormPayload = { name: values.name, email: values.email, phone: values.phone, message: values.message };
    mutation.mutate({ data: payload }, {
      onSuccess: () => { setSent(true); setValues(INIT); setErrors({}); },
      onError:   () => toast({ title: t.contact.error, variant: "destructive" }),
    });
  };

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      <PageHero
        eyebrow={language === "en" ? "Get In Touch" : "تواصل معنا"}
        title={
          language === "en" ? (
            <>Let's Build Your<br /><span style={{ color: "var(--brand-primary)" }}>Security System</span></>
          ) : (
            <>لنبني منظومة<br /><span style={{ color: "var(--brand-primary)" }}>الأمن الخاصة بك</span></>
          )
        }
        description={contactPageContent.heroDescription}
        backgroundImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=60"
      />

      {/* ── Form + Info ── */}
      <section className="py-24">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* Left — form */}
            <div className="lg:col-span-3">
              <FadeSection>
                <div className="flex items-center gap-3 mb-10">
                  <MessageSquare className="h-5 w-5 text-[var(--brand-primary)]" />
                  <h2 className="text-2xl font-black text-[var(--gis-text)]">
                    {language === "en" ? "Send Us a Message" : "أرسل لنا رسالة"}
                  </h2>
                </div>
              </FadeSection>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                      className="mb-6 flex h-20 w-20 items-center justify-center rounded-full"
                      style={{ background: "rgba(211,168,6,0.12)", border: "2px solid var(--brand-primary)", boxShadow: "0 0 40px rgba(211,168,6,0.2)" }}
                    >
                      <CheckCircle2 className="h-10 w-10" style={{ color: "var(--brand-primary)" }} />
                    </motion.div>
                    <h3 className="text-2xl font-black text-[var(--gis-text)] mb-2">{t.contact.success}</h3>
                    <p className="text-[var(--gis-text-muted)] mb-8 max-w-xs">
                      {language === "en" ? "A specialist will respond within 2 business hours." : "سيرد عليك متخصص خلال ساعتين عمل."}
                    </p>
                    <GlowButton variant="outline" onClick={() => setSent(false)}>
                      {language === "en" ? "Send Another" : "إرسال رسالة أخرى"}
                    </GlowButton>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={onSubmit}
                    className="space-y-8"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <Field id="cn" label={t.contact.name} required value={values.name} onChange={set("name")} error={errors.name} />
                      <Field id="cph" label={t.contact.phone} type="tel" value={values.phone ?? ""} onChange={set("phone")} error={errors.phone} />
                    </div>
                    <Field id="cem" label={t.contact.email} type="email" required value={values.email} onChange={set("email")} error={errors.email} />

                    {/* Service selector */}
                    <div className="relative">
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-[var(--gis-text-subtle)] mb-2">
                        {language === "en" ? "Service Needed" : "الخدمة المطلوبة"}
                      </label>
                      <select className="w-full bg-[var(--gis-surface)] border border-[var(--gis-border)] rounded-sm px-3 py-3 text-sm text-[var(--gis-text)] outline-none transition-all duration-300 focus:border-[var(--brand-primary)] appearance-none cursor-pointer">
                        <option value="">{language === "en" ? "Select a service…" : "اختر خدمة…"}</option>
                        <option value="cctv">CCTV & Surveillance</option>
                        <option value="fire">Fire Alarm Systems</option>
                        <option value="access">Access Control</option>
                        <option value="network">Networking & Infrastructure</option>
                        <option value="smart">Smart Building Systems</option>
                        <option value="other">Other / Multiple</option>
                      </select>
                    </div>

                    <Field id="cmsg" label={t.contact.message} textarea required value={values.message} onChange={set("message")} error={errors.message} />

                    <GlowButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={mutation.isPending}
                      icon={!mutation.isPending ? <Send className="h-4 w-4" /> : undefined}
                      iconRight={!mutation.isPending ? <ArrowRight className="h-4 w-4" /> : undefined}
                    >
                      {mutation.isPending ? (contactPageContent.submittingLabel) : t.contact.submit}
                    </GlowButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Right — info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <FadeSection delay={100}>
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="h-5 w-5 text-[var(--brand-primary)]" />
                  <h2 className="text-2xl font-black text-[var(--gis-text)]">
                    {language === "en" ? "Contact Information" : "معلومات التواصل"}
                  </h2>
                </div>
              </FadeSection>

              <InfoCard icon={MapPin} title={contactPageContent.office.title}
                lines={contactPageContent.office.addressLines} />
              <InfoCard icon={Phone} title={contactPageContent.phone.title}
                lines={[contactPageContent.phone.display]} href={contactPageContent.phone.href} />
              <InfoCard icon={Mail}  title={contactPageContent.email.title}
                lines={[contactPageContent.email.display]} href={contactPageContent.email.href} />

              {/* Response time badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full gis-glow-pulse"
                  style={{ background: "rgba(211,168,6,0.12)", border: "1px solid rgba(211,168,6,0.3)" }}>
                  <Clock className="h-5 w-5" style={{ color: "var(--brand-primary)" }} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--brand-primary)] uppercase tracking-widest mb-0.5">
                    {language === "en" ? "Fast Response" : "استجابة سريعة"}
                  </p>
                  <p className="text-sm text-[var(--gis-text-muted)]">
                    {language === "en"
                      ? "Our team responds within 2 business hours."
                      : "يرد فريقنا خلال ساعتين عمل."}
                  </p>
                </div>
              </motion.div>

              {/* Map placeholder */}
              <div className="relative flex-1 min-h-[200px] rounded-sm overflow-hidden border border-[var(--gis-border)]"
                style={{ background: "var(--gis-surface)" }}>
                <div className="absolute inset-0 opacity-[0.025]"
                  style={{ backgroundImage: `linear-gradient(to right, var(--brand-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
                  aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full"
                    style={{ background: "rgba(211,168,6,0.10)", border: "2px solid rgba(211,168,6,0.3)" }}>
                    <MapPin className="h-6 w-6" style={{ color: "var(--brand-primary)" }} />
                  </div>
                  <p className="text-xs font-semibold text-[var(--gis-text-muted)]">
                    {contactPageContent.mapPlaceholderLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}