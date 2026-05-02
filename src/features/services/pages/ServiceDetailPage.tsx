import { useLanguage } from "@/i18n/LanguageContext";
import { useService } from "@/features/services/api/useServices";
import { useRoute, Link } from "wouter";
import { CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

/* ── Static mock fallback ─────────────────────────────────────── */
const MOCK_SERVICES_EN: Record<number, {
  id: number; title: string; description: string; fullDescription: string; imageUrl: string;
}> = {
  1: {
    id: 1,
    title: "CCTV & Video Surveillance",
    description: "End-to-end IP camera systems designed for commercial, industrial, and critical infrastructure environments.",
    fullDescription: "Our CCTV & Video Surveillance service delivers complete turnkey solutions — from initial site survey and system design through to supply, installation, and commissioning.\n\nWe work with leading manufacturers including Hikvision, Axis, and Dahua to deploy high-resolution IP camera networks capable of 24/7 monitoring across any scale of facility.\n\nKey capabilities:\n• AI-powered video analytics (facial recognition, object detection, crowd analysis)\n• License plate recognition (LPR/ANPR)\n• PTZ and fixed camera integration\n• Cloud and on-premise VMS solutions\n• Integration with access control and alarm systems\n• Remote monitoring and managed security services",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
  },
  2: {
    id: 2,
    title: "Fire Alarm & Detection",
    description: "NFPA 72 / EN 54 compliant fire detection systems protecting lives and assets across all facility types.",
    fullDescription: "GIS designs and installs state-of-the-art fire detection and alarm systems that comply with the most stringent international standards including NFPA 72 and EN 54.\n\nOur solutions range from conventional zone-based systems for smaller facilities to fully addressable, networked fire alarm systems for large campuses and high-rise buildings.\n\nKey capabilities:\n• Addressable and conventional fire alarm panels\n• Multi-sensor detectors (smoke, heat, CO)\n• Mass notification systems (MNS)\n• Voice evacuation and PA integration\n• Emergency lighting integration\n• FM200 and clean agent suppression systems\n• Annual maintenance and testing contracts",
    imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
  },
  3: {
    id: 3,
    title: "Access Control Systems",
    description: "Biometric, card-based and mobile credential systems integrated with visitor management platforms.",
    fullDescription: "Modern access control is the foundation of physical security. GIS delivers intelligent, scalable access control solutions that manage who enters your facility — and when.\n\nFrom simple standalone readers to enterprise-wide systems managing thousands of doors and employees, we design solutions that are both secure and user-friendly.\n\nKey capabilities:\n• Biometric authentication (fingerprint, face, iris)\n• RFID card and mobile credential systems\n• Video intercom and door station integration\n• Visitor management and pre-registration portals\n• Turnstile, barrier, and boom gate integration\n• Integration with HR and payroll systems\n• Detailed audit trails and reporting",
    imageUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1200&q=80",
  },
};

const MOCK_SERVICES_AR: typeof MOCK_SERVICES_EN = {
  1: {
    ...MOCK_SERVICES_EN[1],
    title: "كاميرات CCTV ومراقبة الفيديو",
    description: "أنظمة كاميرا IP متكاملة مصممة للبيئات التجارية والصناعية والبنية التحتية الحيوية.",
    fullDescription: "تقدم خدمة CCTV ومراقبة الفيديو لدينا حلولاً متكاملة جاهزة — من المسح الأولي للموقع وتصميم النظام وصولاً إلى التوريد والتركيب والتشغيل.\n\nنعمل مع كبار المصنعين بما في ذلك Hikvision وAxis وDahua لنشر شبكات كاميرات IP عالية الدقة قادرة على المراقبة على مدار الساعة في أي نطاق من المنشآت.\n\nالقدرات الرئيسية:\n• تحليلات فيديو مدعومة بالذكاء الاصطناعي (التعرف على الوجه، كشف الأجسام)\n• التعرف على لوحات الأرقام (LPR/ANPR)\n• تكامل كاميرات PTZ والثابتة\n• حلول VMS سحابية ومحلية\n• التكامل مع أنظمة التحكم في الوصول والإنذار\n• المراقبة عن بُعد وخدمات الأمن المُدارة",
  },
  2: {
    ...MOCK_SERVICES_EN[2],
    title: "أنظمة إنذار الحريق والكشف",
    description: "أنظمة كشف الحريق المتوافقة مع NFPA 72 / EN 54 لحماية الأرواح والأصول.",
    fullDescription: "تصمم GIS وتثبت أحدث أنظمة كشف الحريق والإنذار التي تتوافق مع أكثر المعايير الدولية صرامة.\n\nتتراوح حلولنا من أنظمة المناطق التقليدية للمنشآت الأصغر إلى أنظمة إنذار الحريق القابلة للتوجيه بالكامل لمجمعات كبيرة وأبراج شاهقة.",
  },
  3: {
    ...MOCK_SERVICES_EN[3],
    title: "أنظمة التحكم في الوصول",
    description: "أنظمة بيومترية وبطاقات واعتماد موبايل مدمجة مع منصات إدارة الزوار.",
    fullDescription: "التحكم في الوصول الحديث هو أساس الأمن المادي. تقدم GIS حلول تحكم في الوصول ذكية وقابلة للتوسع تدير دخول منشأتك.\n\nمن القارئات المستقلة البسيطة إلى الأنظمة الشاملة للمؤسسات التي تدير آلاف الأبواب والموظفين.",
  },
};

const MOCK_BENEFITS_EN = [
  "Certified engineers with 15+ years of experience",
  "NFPA, EN54, and SASO compliant designs",
  "24/7 post-installation support and monitoring",
  "Competitive pricing with transparent quotations",
  "Full integration with existing infrastructure",
];

const MOCK_BENEFITS_AR = [
  "مهندسون معتمدون بخبرة تزيد عن 15 عامًا",
  "تصاميم متوافقة مع NFPA وEN54 والمواصفة السعودية",
  "دعم ومراقبة على مدار الساعة بعد التركيب",
  "أسعار تنافسية مع عروض أسعار شفافة",
  "تكامل كامل مع البنية التحتية الحالية",
];

export default function ServiceDetailPage() {
  const { language, dir, t } = useLanguage();
  const [, params] = useRoute<{ id: string }>("/services/:id");
  const id = params ? Number.parseInt(params.id, 10) : 0;
  const { data: apiService, isLoading } = useService(id, language);

  const mockServices = language === "ar" ? MOCK_SERVICES_AR : MOCK_SERVICES_EN;
  const mockBenefits = language === "ar" ? MOCK_BENEFITS_AR : MOCK_BENEFITS_EN;

  const service = apiService ?? mockServices[id] ?? mockServices[1];

  if (isLoading) {
    return (
      <div className="pt-40 pb-24 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
        <Skeleton className="h-4 w-32 mb-8 bg-[var(--gis-surface)]" />
        <Skeleton className="h-14 w-2/3 mb-6 bg-[var(--gis-surface)]" />
        <Skeleton className="h-[400px] w-full mb-8 bg-[var(--gis-surface)]" />
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-4 w-full bg-[var(--gis-surface)]" />
          ))}
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="pt-40 pb-24 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24 text-center">
        <h1 className="text-3xl font-bold mb-4 text-[var(--gis-text)]">{t.services.notFound}</h1>
        <Link href="/services" style={{ color: "var(--brand-primary)" }} className="hover:underline">
          {t.services.returnToServices}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)]">
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden border-b"
        style={{ background: "var(--gis-surface)", borderColor: "rgba(211,168,6,0.1)" }}
      >
        {service.imageUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.07]"
            style={{ backgroundImage: `url(${service.imageUrl})` }}
            aria-hidden="true"
          />
        )}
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
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, var(--brand-primary) 50%, transparent)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-[var(--gis-text-muted)] transition-colors mb-10 hover:text-[var(--brand-primary)]"
          >
            <ArrowLeft className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
            {t.services.backToServices}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span
              className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em]"
              style={{ color: "var(--brand-primary)" }}
            >
              <span className="h-px w-8" style={{ background: "var(--brand-primary)" }} />
              {t.services.ourServices}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight leading-tight text-[var(--gis-text)]">
              {service.title}
            </h1>
            <p className="text-lg text-[var(--gis-text-muted)] leading-relaxed">{service.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="mx-auto max-w-[1600px] px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main */}
            <div className="lg:col-span-2">
              {service.imageUrl && (
                <div className="rounded-sm overflow-hidden border border-[var(--gis-border)] mb-12 h-[400px] group">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="prose max-w-none">
                <p className="text-[var(--gis-text-muted)] leading-relaxed whitespace-pre-wrap text-base">
                  {service.fullDescription}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div
                className="rounded-sm border border-[var(--gis-border)] bg-[var(--gis-surface)] p-8 sticky top-32 transition-all duration-300"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(211,168,6,0.1)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(211,168,6,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "";
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-60 rounded-t-sm"
                  style={{ background: "var(--brand-primary)" }}
                />
                <h3 className="text-lg font-black mb-6 text-[var(--gis-text)]">
                  {t.services.benefitsTitle} {service.title}
                </h3>
                <ul className="space-y-4">
                  {mockBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--brand-primary)" }} />
                      <span className="text-[var(--gis-text-muted)] text-sm leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-8 border-t border-[var(--gis-border)]">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-sm text-sm font-bold h-12 px-8 transition-all duration-300 hover:opacity-90"
                    style={{
                      background: "var(--brand-primary)",
                      color: "var(--gis-bg)",
                      boxShadow: "0 0 20px rgba(211,168,6,0.3)",
                    }}
                  >
                    {t.services.consultation}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}