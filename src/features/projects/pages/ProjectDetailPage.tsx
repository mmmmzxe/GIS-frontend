import { useLanguage } from "@/i18n/LanguageContext";
import { useProject } from "@/features/projects/api/useProjects";
import { useRoute, Link } from "wouter";
import { MapPin, Building, Calendar, ArrowLeft, ArrowUpRight, Layers } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useState } from "react";

/* ── Lightbox ──────────────────────────────────────────────────── */
function Lightbox({ images, index, onClose }: { images: string[]; index: number; onClose: () => void }) {
  const [current, setCurrent] = useState(index);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.img
        key={current}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        src={images[current]}
        alt={`Gallery ${current + 1}`}
        className="max-h-[85vh] max-w-full rounded-sm object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      {current > 0 && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent((c) => c - 1); }}
          className="absolute left-6 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--brand-primary)]/40 text-white hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
          aria-label="Previous"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}
      {current < images.length - 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent((c) => c + 1); }}
          className="absolute right-6 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--brand-primary)]/40 text-white hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
          aria-label="Next"
        >
          <ArrowUpRight className="h-5 w-5 rotate-90" />
        </button>
      )}
      <span className="absolute bottom-6 text-xs text-white/50">
        {current + 1} / {images.length}
      </span>
    </motion.div>
  );
}

/* ── Static mock fallback ─────────────────────────────────────── */
const MOCK_PROJECT_EN = {
  id: 1,
  title: "Smart Surveillance System",
  description: "A comprehensive AI-powered CCTV deployment covering all critical zones of a major government facility in Riyadh. The system integrates 400+ IP cameras, intelligent video analytics, and a real-time command center dashboard.\n\nKey technologies include license plate recognition, facial detection, and automated perimeter alerts — all managed from a central security operations center (SOC).",
  category: "CCTV",
  client: "Government of Riyadh",
  location: "Riyadh, KSA",
  completedDate: "March 2025",
  images: [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
  ],
};

const MOCK_PROJECT_AR = {
  ...MOCK_PROJECT_EN,
  title: "نظام المراقبة الذكي",
  description: "نشر شامل لكاميرات CCTV مدعومة بالذكاء الاصطناعي يغطي جميع المناطق الحساسة في منشأة حكومية كبرى في الرياض. يدمج النظام أكثر من 400 كاميرا IP وتحليلات فيديو ذكية ولوحة تحكم مركز قيادة فوري.\n\nتتضمن التقنيات الرئيسية التعرف على لوحات الأرقام والكشف عن الوجوه والتنبيهات التلقائية على المحيط — كل ذلك مُدار من مركز عمليات أمني مركزي.",
  client: "حكومة الرياض",
  location: "الرياض، المملكة العربية السعودية",
  completedDate: "مارس 2025",
};

export default function ProjectDetailPage() {
  const { language, dir, t } = useLanguage();
  const [, params] = useRoute<{ id: string }>("/projects/:id");
  const id = params ? Number.parseInt(params.id, 10) : 0;
  const { data: apiProject, isLoading } = useProject(id, language);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Use API data if available, else fall back to rich mock
  const project = apiProject ?? (language === "ar" ? MOCK_PROJECT_AR : MOCK_PROJECT_EN);

  if (isLoading) {
    return (
      <div className="pt-40 pb-24 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
        <Skeleton className="h-4 w-32 mb-8 bg-[var(--gis-surface)]" />
        <Skeleton className="h-14 w-2/3 mb-6 bg-[var(--gis-surface)]" />
        <Skeleton className="h-[500px] w-full mb-8 bg-[var(--gis-surface)]" />
      </div>
    );
  }

  const systems = project.category
    ? [project.category, language === "ar" ? "التكامل الأمني" : "Security Integration", language === "ar" ? "شبكات IP" : "IP Networking"]
    : [];

  const timelineSteps = [
    t.projects.timelineSteps.survey,
    t.projects.timelineSteps.design,
    t.projects.timelineSteps.installation,
    t.projects.timelineSteps.commissioning,
    t.projects.timelineSteps.support,
  ];

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      {/* Hero */}
      <section
        className="relative pt-40 pb-0 overflow-hidden min-h-[70vh] flex flex-col justify-end"
        style={{ background: "linear-gradient(to bottom, var(--gis-surface), var(--gis-bg))" }}
      >
        {project.images?.[0] && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${project.images[0]})` }}
            />
            <div className="absolute inset-0 bg-[var(--gis-bg)]/75" />
            <div className="absolute inset-0 scrim-hero-t" />
          </>
        )}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, var(--brand-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--brand-primary) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, var(--brand-primary) 50%, transparent)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 pb-20">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--gis-text-muted-on-image)] hover:text-[var(--brand-primary)] transition-colors mb-10"
          >
            <ArrowLeft className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
            {t.projects.backToProjects}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="mb-4 inline-block rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-widest text-[var(--gis-bg)]"
                style={{ background: "var(--brand-primary)" }}
              >
                {project.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight text-[var(--gis-text-on-image)]">
                {project.title}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-3"
            >
              {[
                { icon: Building,  label: t.projects.client,    value: project.client },
                { icon: MapPin,    label: t.projects.location,  value: project.location },
                { icon: Calendar,  label: t.projects.completed, value: project.completedDate },
              ].map(({ icon: Icon, label, value }) =>
                value ? (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-sm border border-[var(--gis-border-on-image)] bg-white/5 px-5 py-4 backdrop-blur-sm"
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" style={{ color: "var(--brand-primary)" }} />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--gis-text-subtle-on-image)]">{label}</span>
                      <span className="text-sm font-semibold text-[var(--gis-text-on-image)]">{value}</span>
                    </div>
                  </div>
                ) : null
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview + Timeline */}
      <section className="py-24">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Overview */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-black mb-8 text-[var(--gis-text)] tracking-tight">
                {t.projects.overview}
              </h2>
              <p className="text-[var(--gis-text-muted)] leading-relaxed whitespace-pre-wrap text-base mb-12">
                {project.description}
              </p>

              {systems.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-lg font-black mb-6 text-[var(--gis-text)] flex items-center gap-3">
                    <Layers className="h-5 w-5" style={{ color: "var(--brand-primary)" }} />
                    {t.projects.systemsImplemented}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {systems.map((sys) => (
                      <span
                        key={sys}
                        className="rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[var(--gis-text-muted)] transition-colors hover:text-[var(--brand-primary)]"
                        style={{ ["--tw-border-opacity" as string]: "1" }}
                        onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--brand-primary)")}
                        onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div>
                <h3 className="text-lg font-black mb-8 text-[var(--gis-text)]">
                  {t.projects.projectScope}
                </h3>
                <div className="relative">
                  <div
                    className="absolute left-3.5 top-0 bottom-0 w-px"
                    style={{ background: "linear-gradient(to bottom, var(--brand-primary), transparent)" }}
                  />
                  <div className="flex flex-col gap-8 pl-12">
                    {timelineSteps.map((step, i) => (
                      <motion.div
                        key={step.phase}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="relative"
                      >
                        <div
                          className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2"
                          style={{ borderColor: "var(--brand-primary)", background: "var(--gis-bg)" }}
                        />
                        <h4 className="text-sm font-black uppercase tracking-widest mb-1" style={{ color: "var(--brand-primary)" }}>
                          {step.phase}
                        </h4>
                        <p className="text-sm text-[var(--gis-text-muted)] leading-relaxed">{step.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA sidebar */}
            <div>
              <div
                className="rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-8 sticky top-32"
                style={{ boxShadow: "0 0 30px rgba(211,168,6,0.06)" }}
              >
                <div className="absolute top-0 left-0 right-0 h-px opacity-60 rounded-t-sm" style={{ background: "var(--brand-primary)" }} />
                <h3 className="text-lg font-black mb-4 text-[var(--gis-text)]">{t.projects.interested}</h3>
                <p className="text-sm text-[var(--gis-text-muted)] mb-8 leading-relaxed">{t.projects.interestedDesc}</p>
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-sm text-sm font-bold h-12 px-8 transition-all duration-300 hover:opacity-90"
                  style={{
                    background: "var(--brand-primary)",
                    color: "var(--gis-bg)",
                    boxShadow: "0 0 20px rgba(211,168,6,0.3)",
                  }}
                >
                  {t.projects.requestConsultation}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.images && project.images.length > 0 && (
        <section className="pb-24 border-t border-[var(--gis-border)]">
          <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 pt-16">
            <h2 className="text-2xl font-black mb-10 text-[var(--gis-text)] tracking-tight">
              {t.projects.gallery}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-video rounded-sm overflow-hidden border border-[var(--gis-border)] cursor-zoom-in"
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(211,168,6,0.5)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
                >
                  <img
                    src={image}
                    alt={`${project.title} — ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 gis-hover-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/30 bg-white/10 backdrop-blur-sm">
                      <ArrowUpRight className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && project.images && (
        <Lightbox
          images={project.images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}