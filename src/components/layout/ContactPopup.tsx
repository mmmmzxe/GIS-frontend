import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Shield,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

/* ── Context ────────────────────────────────────────────── */
import { createContext, useContext } from "react";

interface ContactPopupContextValue {
  open: () => void;
  close: () => void;
  isOpen: boolean;
}

const ContactPopupContext = createContext<ContactPopupContextValue>({
  open: () => {},
  close: () => {},
  isOpen: false,
});

export function useContactPopup() {
  return useContext(ContactPopupContext);
}

/* ── Animated input field ───────────────────────────────── */
function FloatingInput({
  id,
  label,
  type = "text",
  required = false,
  textarea = false,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  const baseClass =
    "w-full bg-transparent border-b pb-2 pt-5 text-sm text-[var(--gis-text)] outline-none resize-none transition-colors duration-300 placeholder-transparent";

  return (
    <div className="relative group">
      {textarea ? (
        <textarea
          id={id}
          rows={3}
          required={required}
          value={value}
          placeholder={label}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={baseClass}
          style={{
            borderColor: focused
              ? "var(--brand-primary)"
              : "var(--gis-border)",
          }}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          placeholder={label}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={baseClass}
          style={{
            borderColor: focused
              ? "var(--brand-primary)"
              : "var(--gis-border)",
          }}
        />
      )}
      <label
        htmlFor={id}
        className="absolute left-0 text-xs font-semibold uppercase tracking-widest transition-all duration-300 pointer-events-none"
        style={{
          top: focused || filled ? "0" : "1.25rem",
          fontSize: focused || filled ? "9px" : "12px",
          color: focused ? "var(--brand-primary)" : "var(--gis-text-subtle)",
        }}
      >
        {label}
        {required && " *"}
      </label>
      {/* Animated underline */}
      <motion.div
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-px origin-left"
        style={{ background: "var(--brand-primary)" }}
      />
    </div>
  );
}

/* ── Radar decoration ───────────────────────────────────── */
function RadarDeco() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-24 h-24 opacity-20"
      aria-hidden="true"
    >
      {[50, 38, 26, 14].map((r) => (
        <circle
          key={r}
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="var(--brand-primary)"
          strokeWidth="0.6"
          strokeDasharray="2 3"
        />
      ))}
      <g className="gis-radar-sweep" style={{ transformOrigin: "60px 60px" }}>
        <path
          d="M60,60 L60,10 A50,50 0 0,1 103,35 Z"
          fill="url(#radarPopupGrad)"
          opacity="0.7"
        />
      </g>
      <circle cx="75" cy="42" r="2.5" fill="var(--brand-primary)" opacity="0.9" />
      <circle cx="45" cy="72" r="1.5" fill="var(--brand-primary)" opacity="0.6" />
      <defs>
        <radialGradient id="radarPopupGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ── Popup modal ────────────────────────────────────────── */
function ContactModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setStep("success");
    }, 1400);
  };

  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(5,10,20,0.85)" }}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      {/* Backdrop blur */}
      <div className="absolute inset-0 backdrop-blur-md pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl rounded-sm border overflow-hidden"
        style={{
          background: "var(--gis-surface)",
          borderColor: "var(--gis-border)",
          boxShadow:
            "0 0 0 1px rgba(211,168,6,0.15), 0 40px 80px rgba(0,0,0,0.6), 0 0 60px rgba(211,168,6,0.08)",
        }}
      >
        {/* Top cyan accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--brand-primary) 30%, var(--brand-primary) 70%, transparent)",
          }}
        />

        {/* Cyan glow blob */}
        <div
          className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "var(--brand-primary)" }}
          aria-hidden="true"
        />

        {/* Close button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close popup"
          className="absolute top-5 right-5 z-20 flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--gis-border)] text-[var(--gis-text-muted)] transition-all duration-200 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
        >
          <X className="h-4 w-4" />
        </button>

        <AnimatePresence mode="wait">
          {step === "form" ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-5"
            >
              {/* Left panel — branding */}
              <div
                className="relative md:col-span-2 p-8 flex flex-col justify-between overflow-hidden"
                style={{
                  background:
                    "linear-gradient(160deg, var(--gis-surface-2), var(--gis-bg))",
                  borderRight: "1px solid var(--gis-border)",
                }}
              >
                <div>
                  <div className="mb-6">
                    <RadarDeco />
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-[var(--brand-primary)]" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                      GIS
                    </span>
                  </div>
                  <h2 className="text-2xl font-black leading-tight text-[var(--gis-text)] mb-3">
                    Let's Build
                    <br />
                    <span style={{ color: "var(--brand-primary)" }}>
                      Your Security
                    </span>
                    <br />
                    System.
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--gis-text-muted)]">
                    Our specialists respond within 2 business hours with a
                    tailored proposal.
                  </p>
                </div>

                {/* Contact info */}
                <div className="flex flex-col gap-3 mt-8">
                  {[
                    { icon: Phone, text: "+966 11 XXX XXXX" },
                    { icon: Mail,  text: "info@gis-group.com" },
                    { icon: MapPin,text: "Riyadh, KSA" },
                  ].map(({ icon: Icon, text }) => (
                    <div
                      key={text}
                      className="flex items-center gap-2 text-xs text-[var(--gis-text-muted)]"
                    >
                      <Icon className="h-3 w-3 text-[var(--brand-primary)] flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right panel — form */}
              <form
                onSubmit={handleSubmit}
                className="md:col-span-3 p-8 flex flex-col gap-6"
              >
                <div>
                  <h3 className="text-lg font-black text-[var(--gis-text)] mb-1">
                    Request a Consultation
                  </h3>
                  <p className="text-xs text-[var(--gis-text-muted)]">
                    Fill out the form and our team will get back to you.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <FloatingInput
                    id="popup-name"
                    label="Full Name"
                    required
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  />
                  <FloatingInput
                    id="popup-company"
                    label="Company"
                    value={form.company}
                    onChange={(v) => setForm((f) => ({ ...f, company: v }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <FloatingInput
                    id="popup-email"
                    label="Email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  />
                  <FloatingInput
                    id="popup-phone"
                    label="Phone"
                    type="tel"
                    value={form.phone}
                    onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
                  />
                </div>

                {/* Service selector */}
                <div className="relative">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-[var(--gis-text-subtle)] mb-2">
                    Service Needed
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, service: e.target.value }))
                    }
                    className="w-full bg-[var(--gis-surface-2)] border border-[var(--gis-border)] rounded-sm px-3 py-2.5 text-sm text-[var(--gis-text)] outline-none transition-colors duration-300 focus:border-[var(--brand-primary)] appearance-none"
                  >
                    <option value="">Select a service…</option>
                    <option value="cctv">CCTV & Surveillance</option>
                    <option value="fire">Fire Alarm Systems</option>
                    <option value="access">Access Control</option>
                    <option value="network">Networking & Infrastructure</option>
                    <option value="smart">Smart Building Systems</option>
                    <option value="other">Other / Multiple</option>
                  </select>
                </div>

                <FloatingInput
                  id="popup-message"
                  label="Project Brief"
                  textarea
                  value={form.message}
                  onChange={(v) => setForm((f) => ({ ...f, message: v }))}
                />

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-3 rounded-sm py-3.5 text-sm font-bold tracking-wide transition-all duration-300 disabled:opacity-70"
                  style={{
                    background: submitting
                      ? "var(--gis-surface-2)"
                      : "var(--brand-primary)",
                    color: "var(--gis-bg)",
                    boxShadow: submitting
                      ? "none"
                      : "0 0 24px rgba(211,168,6,0.4)",
                  }}
                >
                  {submitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="h-4 w-4 border-2 border-[var(--gis-text-subtle)] border-t-[var(--brand-primary)] rounded-full"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Request
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          ) : (
            /* Success state */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center py-20 px-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.1,
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                }}
                className="mb-8 flex h-20 w-20 items-center justify-center rounded-full"
                style={{
                  background: "rgba(211,168,6,0.12)",
                  border: "2px solid var(--brand-primary)",
                  boxShadow: "0 0 40px rgba(211,168,6,0.3)",
                }}
              >
                <CheckCircle2
                  className="h-10 w-10"
                  style={{ color: "var(--brand-primary)" }}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Sparkles className="h-4 w-4 text-[var(--brand-primary)]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                    Message Sent
                  </span>
                </div>
                <h3 className="text-3xl font-black text-[var(--gis-text)] mb-3">
                  We'll Be In Touch!
                </h3>
                <p className="text-[var(--gis-text-muted)] leading-relaxed max-w-sm">
                  Thank you for reaching out. A GIS specialist will contact you
                  within 2 business hours.
                </p>
                <button
                  onClick={onClose}
                  className="mt-8 inline-flex items-center gap-2 rounded-sm px-8 py-3 text-sm font-bold"
                  style={{
                    background: "var(--brand-primary)",
                    color: "var(--gis-bg)",
                  }}
                >
                  Close
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ── Auto-open teaser (after 5 min) ─────────────────────── */
function AutoOpenTeaser({ onOpen }: { onOpen: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show teaser after 5 minutes (300 000 ms)
    const timer = setTimeout(() => setVisible(true), 5 * 60 * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.9 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-[150] flex flex-col items-end gap-3"
        >
          {/* Dismiss */}
          <button
            onClick={() => setVisible(false)}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--gis-text-subtle)] hover:text-[var(--gis-text)] transition-colors"
            aria-label="Dismiss"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          {/* Card */}
          <motion.button
            onClick={() => {
              setVisible(false);
              onOpen();
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative flex items-center gap-4 rounded-sm border p-5 text-left shadow-2xl overflow-hidden max-w-xs"
            style={{
              background: "var(--gis-surface)",
              borderColor: "var(--brand-primary)",
              boxShadow:
                "0 0 0 1px rgba(211,168,6,0.3), 0 20px 40px rgba(0,0,0,0.5), 0 0 30px rgba(211,168,6,0.15)",
            }}
          >
            {/* Glow */}
            <div
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-xl pointer-events-none"
              style={{ background: "var(--brand-primary)" }}
              aria-hidden="true"
            />
            {/* Top line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
              }}
            />
            <div
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm gis-glow-pulse"
              style={{
                background: "rgba(211,168,6,0.12)",
                border: "1px solid rgba(211,168,6,0.35)",
              }}
            >
              <Shield className="h-6 w-6 text-[var(--brand-primary)]" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] mb-0.5">
                Free Consultation
              </p>
              <p className="text-sm font-black text-[var(--gis-text)]">
                Ready to secure your facility?
              </p>
              <p className="text-xs text-[var(--gis-text-muted)] mt-1">
                Get a tailored proposal in 24 hrs.
              </p>
            </div>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Provider ────────────────────────────────────────────── */
export function ContactPopupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <ContactPopupContext.Provider value={{ open, close, isOpen }}>
      {children}
      <AutoOpenTeaser onOpen={open} />
      <AnimatePresence>
        {isOpen && <ContactModal onClose={close} />}
      </AnimatePresence>
    </ContactPopupContext.Provider>
  );
}
