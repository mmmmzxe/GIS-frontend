import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useBlogPost } from "@/features/blog/api/useBlogPosts";
import { useRoute, Link } from "wouter";
import { Calendar, User, ArrowLeft, Clock, Tag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

/* ── Reading progress bar ─────────────────────────────────────── */
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-[3px] z-[999] transition-all duration-100"
      style={{
        width: `${progress}%`,
        background: "linear-gradient(90deg, var(--brand-primary), var(--brand-secondary))",
      }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      aria-label="Reading progress"
    />
  );
}

/* ── Static mock fallback ─────────────────────────────────────── */
const MOCK_BLOG_EN: Record<number, {
  id: number; title: string; content: string; author: string; imageUrl: string; publishedDate: string; category?: string;
}> = {
  1: {
    id: 1,
    title: "The Future of AI-Driven CCTV in Smart Cities",
    content: `Artificial intelligence is transforming video surveillance from a passive recording tool into an active threat detection platform. Smart cities around the world are deploying AI-powered camera networks capable of real-time anomaly detection, crowd density analysis, and predictive policing — all without human operators reviewing footage after the fact.

## How AI Changes the Equation

Traditional CCTV systems require human operators to watch live feeds or review recordings after an incident. This is inherently reactive. AI-driven systems flip the model: cameras continuously analyze footage in real time, flagging unusual behavior, unattended objects, or known persons of interest immediately.

Key AI capabilities now deployed at scale include:

**Facial Recognition** — Even in crowded public spaces, modern systems can identify individuals against watchlists with sub-second latency. This has proven instrumental in airports, border crossings, and critical infrastructure facilities.

**Object Detection & Classification** — Systems can distinguish between a person, vehicle, bicycle, or animal and respond to each differently. An abandoned bag in a transit hub triggers an alert; a passing car does not.

**Behavior Analysis** — Algorithms trained on thousands of hours of footage can detect "unusual" behaviors: someone pacing nervously, a crowd suddenly dispersing, or a vehicle driving in circles.

## Privacy and Governance

The power of these technologies comes with serious ethical responsibilities. Cities that deploy AI surveillance must establish clear governance frameworks: who can access the data, under what legal authority, for how long it is retained, and how it can be used.

GDPR in Europe, PDPA in Saudi Arabia, and similar regulations are creating accountability structures. Leading integrators like GIS build these compliance requirements into system design from day one.

## The GIS Approach

At GIS, we deploy AI surveillance solutions that are both powerful and accountable. Every system we install includes audit logging, role-based access controls, and data retention policies aligned with local regulations.

Our partnerships with Axis Communications, Milestone Systems, and Hikvision's deep learning platform allow us to offer enterprise-grade AI capabilities to clients across the Kingdom.

The future of urban safety is intelligent, integrated, and accountable — and GIS is helping build it.`,
    author: "Eng. Khalid Al-Rashid",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    publishedDate: "April 28, 2025",
    category: "CCTV",
  },
  2: {
    id: 2,
    title: "NFPA 72 Compliance: What Saudi Facilities Need to Know",
    content: `NFPA 72, the National Fire Alarm and Signaling Code, is the benchmark standard for fire alarm system design and installation globally — and it is increasingly mandated for major facilities across the Kingdom of Saudi Arabia.

Understanding compliance requirements isn't optional for facility managers; it's a legal obligation and a life-safety imperative.

## What NFPA 72 Covers

NFPA 72 addresses the application, installation, location, performance, inspection, testing, and maintenance of fire alarm systems. It is updated every three years, with the 2022 edition now widely referenced in Saudi building codes.

Key areas covered include:

- **Initiating devices** — smoke detectors, heat detectors, manual pull stations, and sprinkler flow switches
- **Notification appliances** — strobes, horns, and voice evacuation systems
- **Control units** — fire alarm control panels (FACPs) and their interconnections
- **Emergency communications systems** — mass notification and two-way telephone systems

## Common Compliance Failures

In our experience auditing existing installations across the region, the most common NFPA 72 non-conformances include:

1. Detector spacing that doesn't account for beam ceilings or HVAC interference
2. Battery backup calculations that don't meet the 24-hour standby + 5-minute alarm standard
3. Missing or inadequate documentation — as-built drawings, inspection reports, and certificates of completion
4. Inadequate notification appliance coverage — especially in high-ambient-noise industrial environments

## The GIS Compliance Process

Every GIS fire alarm project begins with a detailed code compliance analysis. Our engineers are trained in NFPA 72 and work alongside local civil defense authorities to ensure approval before, during, and after installation.

We provide complete documentation packages: system design drawings, equipment submittals, commissioning reports, and ongoing inspection and testing programs.

If you're unsure about the compliance status of your existing fire alarm system, contact our team for a no-obligation assessment.`,
    author: "Eng. Mohammed Al-Fahad",
    imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
    publishedDate: "April 15, 2025",
    category: "Fire Safety",
  },
};

const MOCK_BLOG_AR: typeof MOCK_BLOG_EN = {
  1: {
    ...MOCK_BLOG_EN[1],
    title: "مستقبل كاميرات CCTV المدعومة بالذكاء الاصطناعي في المدن الذكية",
    content: `يحول الذكاء الاصطناعي المراقبة بالفيديو من أداة تسجيل سلبية إلى منصة كشف نشطة للتهديدات. تنشر المدن الذكية حول العالم شبكات كاميرات مدعومة بالذكاء الاصطناعي قادرة على الكشف الفوري عن الشذوذ وتحليل كثافة الحشود والتنبؤ بالمخاطر في الوقت الفعلي.

## كيف يغير الذكاء الاصطناعي المعادلة

تتطلب أنظمة CCTV التقليدية مراقبين بشريين. أنظمة الذكاء الاصطناعي تقلب النموذج: تحلل الكاميرات اللقطات باستمرار في الوقت الفعلي، وترصد السلوك غير المعتاد والأشياء المهجورة والأشخاص المشتبه بهم فورًا.

## نهج GIS

في GIS، ننشر حلول المراقبة بالذكاء الاصطناعي التي تجمع بين القوة والمساءلة. تتضمن كل نظام نثبته سجلات تدقيق وضوابط وصول قائمة على الأدوار وسياسات الاحتفاظ بالبيانات المتوافقة مع اللوائح المحلية.`,
    author: "م. خالد الراشد",
    publishedDate: "٢٨ أبريل ٢٠٢٥",
    category: "كاميرات المراقبة",
  },
  2: {
    ...MOCK_BLOG_EN[2],
    title: "الامتثال لـ NFPA 72: ما تحتاج المنشآت السعودية معرفته",
    content: `NFPA 72، المعيار الوطني لإنذار الحريق والإشارة، هو معيار مرجعي لتصميم وتركيب أنظمة إنذار الحريق على مستوى العالم — ويُشترط بشكل متزايد للمنشآت الكبرى في المملكة العربية السعودية.

## ما يغطيه NFPA 72

يتناول NFPA 72 التطبيق والتركيب والموقع والأداء والتفتيش والاختبار وصيانة أنظمة إنذار الحريق.

## نهج GIS للامتثال

يبدأ كل مشروع لإنذار الحريق في GIS بتحليل تفصيلي لامتثال الكود. مهندسونا مدربون على NFPA 72 ويعملون جنبًا إلى جنب مع سلطات الدفاع المدني المحلية لضمان الموافقة قبل التركيب وأثناءه وبعده.`,
    author: "م. محمد الفهد",
    publishedDate: "١٥ أبريل ٢٠٢٥",
    category: "أنظمة الحريق",
  },
};

export default function BlogDetailPage() {
  const { language, dir, t } = useLanguage();
  const [, params] = useRoute<{ id: string }>("/blog/:id");
  const id = params ? Number.parseInt(params.id, 10) : 0;
  const { data: apiPost, isLoading } = useBlogPost(id, language);

  const mockPosts = language === "ar" ? MOCK_BLOG_AR : MOCK_BLOG_EN;
  const post = apiPost ?? mockPosts[id] ?? mockPosts[1];

  const wordCount = post?.content?.split(" ").length ?? 0;
  const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} ${t.blog.minRead}`;

  if (isLoading) {
    return (
      <div className="pt-40 pb-24 mx-auto max-w-3xl px-8 md:px-16">
        <Skeleton className="h-4 w-32 mb-8 bg-[var(--gis-surface)]" />
        <Skeleton className="h-16 w-3/4 mb-6 bg-[var(--gis-surface)]" />
        <div className="flex gap-4 mb-8">
          <Skeleton className="h-4 w-24 bg-[var(--gis-surface)]" />
          <Skeleton className="h-4 w-24 bg-[var(--gis-surface)]" />
        </div>
        <Skeleton className="h-[400px] w-full mb-12 bg-[var(--gis-surface)]" />
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-4 w-full mb-3 bg-[var(--gis-surface)]" />
        ))}
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-40 pb-24 mx-auto max-w-3xl px-8 md:px-16 text-center">
        <h1 className="text-3xl font-bold mb-4 text-[var(--gis-text)]">{t.blog.notFound}</h1>
        <Link href="/blog" style={{ color: "var(--brand-primary)" }} className="hover:underline">
          {t.blog.returnToBlog}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      <ReadingProgressBar />

      {/* Hero */}
      <section
        className="relative pt-40 pb-20 overflow-hidden border-b"
        style={{ background: "var(--gis-surface)", borderColor: "rgba(211,168,6,0.1)" }}
      >
        {post.imageUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.08]"
            style={{ backgroundImage: `url(${post.imageUrl})` }}
            aria-hidden="true"
          />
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

        <div className="relative z-10 mx-auto max-w-3xl px-8 md:px-0">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[var(--gis-text-muted)] transition-colors mb-10 hover:text-[var(--brand-primary)]"
          >
            <ArrowLeft className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
            {t.blog.backToBlog}
          </Link>

          {post.category && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span
                className="inline-flex items-center gap-2 rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-widest"
                style={{ background: "var(--brand-primary)", color: "var(--gis-bg)" }}
              >
                <Tag className="h-3 w-3" />
                {post.category}
              </span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight tracking-tight text-[var(--gis-text)]"
          >
            {post.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6"
          >
            {post.author && (
              <div className="flex items-center gap-2 text-sm text-[var(--gis-text-muted)]">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gis-border)] bg-[var(--gis-surface-2)]"
                >
                  <User className="h-3.5 w-3.5" style={{ color: "var(--brand-primary)" }} />
                </div>
                <span className="font-medium">{post.author}</span>
              </div>
            )}
            {post.publishedDate && (
              <div className="flex items-center gap-1.5 text-sm text-[var(--gis-text-muted)]">
                <Calendar className="h-3.5 w-3.5" style={{ color: "var(--brand-primary)" }} />
                {post.publishedDate}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-sm text-[var(--gis-text-muted)]">
              <Clock className="h-3.5 w-3.5" style={{ color: "var(--brand-secondary)" }} />
              {readTime}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <article className="py-20">
        <div className="mx-auto max-w-3xl px-8 md:px-0">
          {post.imageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="rounded-sm overflow-hidden mb-16 border border-[var(--gis-border)]"
              style={{ maxHeight: "500px" }}
            >
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
            </motion.div>
          )}

          <div
            className="prose prose-invert max-w-none text-[var(--gis-text-muted)] leading-relaxed
              prose-headings:text-[var(--gis-text)] prose-headings:font-black prose-headings:tracking-tight
              prose-a:no-underline hover:prose-a:underline
              prose-strong:text-[var(--gis-text)]
              prose-code:bg-[var(--gis-surface)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-blockquote:text-[var(--gis-text-muted)]
              whitespace-pre-wrap"
            style={{
              ["--tw-prose-links" as string]: "var(--brand-primary)",
              ["--tw-prose-code" as string]: "var(--brand-primary)",
              ["--tw-prose-quote-borders" as string]: "var(--brand-primary)",
            }}
          >
            {post.content}
          </div>

          {/* Back nav */}
          <div className="mt-20 pt-8 border-t border-[var(--gis-border)]">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-[var(--gis-text-muted)] transition-colors hover:text-[var(--brand-primary)]"
            >
              <ArrowLeft className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
              {t.blog.backToArticles}
              <span
                className="h-px w-0 transition-all duration-300 group-hover:w-8"
                style={{ background: "var(--brand-primary)" }}
              />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}