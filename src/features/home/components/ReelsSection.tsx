import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import FadeSection from "./FadeSection";
import { useLanguage } from "@/i18n/LanguageContext";

/* ── Reel data ──────────────────────────────────────────── */
const REELS = [
  {
    id: 1,
    title: "CCTV Command Center",
    tag: "Surveillance",
    thumbUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    videoUrl: "",
    accentColor: "var(--brand-primary)",
  },
  {
    id: 2,
    title: "Access Control Deployment",
    tag: "Access Control",
    thumbUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80",
    videoUrl: "",
    accentColor: "var(--brand-primary)",
  },
  {
    id: 3,
    title: "Fire Detection Network",
    tag: "Fire Safety",
    thumbUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    videoUrl: "",
    accentColor: "#e85d04",
  },
  {
    id: 4,
    title: "Smart Campus Integration",
    tag: "Smart Systems",
    thumbUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    videoUrl: "",
    accentColor: "var(--brand-primary)",
  },
  {
    id: 5,
    title: "Data Center Infrastructure",
    tag: "Networking",
    thumbUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    videoUrl: "",
    accentColor: "var(--brand-primary)",
  },
];

/* ── 3-D phone card ─────────────────────────────────────── */
function ReelCard({
  reel,
  isActive,
  onClick,
}: {
  reel: (typeof REELS)[number];
  isActive: boolean;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current || !reel.videoUrl) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        scale: isActive ? 1 : 0.88,
        opacity: isActive ? 1 : 0.5,
        filter: isActive ? "blur(0px)" : "blur(1px)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="relative cursor-pointer flex-shrink-0"
      style={{
        rotateX: isActive ? rotateX : 0,
        rotateY: isActive ? rotateY : 0,
        transformStyle: "preserve-3d",
        width: "280px",
      } as React.CSSProperties}
    >
      {/* Phone shell */}
      <div
        className="relative overflow-hidden rounded-[2rem] border-[6px]"
        style={{
          borderColor: isActive ? reel.accentColor : "var(--gis-border)",
          background: "var(--gis-surface)",
          boxShadow: isActive
            ? `0 30px 80px rgba(0,0,0,0.6), 0 0 40px ${reel.accentColor}44`
            : "0 10px 30px rgba(0,0,0,0.3)",
          aspectRatio: "9/16",
          transition: "border-color 0.4s, box-shadow 0.4s",
        }}
      >
        {/* Top notch */}
        <div
          className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full"
          style={{ width: "70px", height: "20px", background: "#000" }}
        />

        {/* Thumbnail / video */}
        <div className="absolute inset-0">
          {reel.videoUrl ? (
            <video
              ref={videoRef}
              src={reel.videoUrl}
              muted={muted}
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={reel.thumbUrl}
              alt={reel.title}
              className="w-full h-full object-cover transition-transform duration-700"
              style={{ transform: isActive ? "scale(1.05)" : "scale(1)" }}
            />
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        </div>

        {/* Scan line — active only */}
        {isActive && (
          <div
            className="absolute left-0 right-0 h-px pointer-events-none gis-scan-line z-10 opacity-30"
            style={{
              background: `linear-gradient(90deg, transparent, ${reel.accentColor}, transparent)`,
            }}
          />
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
          {/* Account tag */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-black"
              style={{ background: reel.accentColor, color: "#000" }}
            >
              G
            </div>
            <span className="text-xs font-bold text-white/80">@gis_systems</span>
          </div>

          <span
            className="inline-block rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest mb-2"
            style={{ background: `${reel.accentColor}33`, color: reel.accentColor, border: `1px solid ${reel.accentColor}55` }}
          >
            {reel.tag}
          </span>
          <h4 className="text-sm font-black leading-tight text-white">
            {reel.title}
          </h4>

          {/* Controls */}
          {isActive && (
            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={togglePlay}
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  background: `${reel.accentColor}22`,
                  border: `1px solid ${reel.accentColor}44`,
                }}
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5 text-white" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-white" />
                )}
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setMuted(!muted); }}
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                {muted ? (
                  <VolumeX className="h-3 w-3 text-white/60" />
                ) : (
                  <Volume2 className="h-3 w-3 text-white" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Section ────────────────────────────────────────────── */
export default function ReelsSection() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(1);

  // Auto-advance every 4 s
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % REELS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + REELS.length) % REELS.length);
  const next = () => setActiveIndex((i) => (i + 1) % REELS.length);

  return (
    <section className="py-32 overflow-hidden border-y border-[var(--gis-border)] bg-[var(--gis-surface)]">
      {/* Grid bg */}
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

      <div className="relative mx-auto w-full max-w-[1600px] px-8 md:px-16 lg:px-24">
        {/* Header */}
        <FadeSection className="mb-20">
          <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--brand-primary)]">
            <span className="h-px w-8 bg-[var(--brand-primary)]" />
            {language === "en" ? "Case Highlights" : "أبرز المشاريع"}
          </span>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-[var(--gis-text)] md:text-6xl">
              {language === "en" ? (
                <>
                  Projects in
                  <br />
                  <span className="text-[var(--brand-primary)]">Action</span>
                </>
              ) : (
                <>
                  المشاريع في
                  <br />
                  <span className="text-[var(--brand-primary)]">الميدان</span>
                </>
              )}
            </h2>
            {/* Navigation arrows */}
            <div className="flex items-center gap-3">
              <motion.button
                onClick={prev}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.93 }}
                className="flex h-12 w-12 items-center justify-center rounded-sm border transition-all duration-300 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                style={{ borderColor: "var(--gis-border)", color: "var(--gis-text-muted)" }}
                aria-label="Previous reel"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                onClick={next}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.93 }}
                className="flex h-12 w-12 items-center justify-center rounded-sm border transition-all duration-300 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                style={{ borderColor: "var(--gis-border)", color: "var(--gis-text-muted)" }}
                aria-label="Next reel"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
              {/* Dots */}
              <div className="flex items-center gap-1.5 ml-3">
                {REELS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === activeIndex ? "24px" : "6px",
                      height: "6px",
                      background: i === activeIndex ? "var(--brand-primary)" : "var(--gis-border)",
                    }}
                    aria-label={`Go to reel ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </FadeSection>

        {/* Carousel */}
        <div className="flex items-center justify-center gap-6 perspective-1000">
          {REELS.map((reel, i) => {
            const offset = ((i - activeIndex + REELS.length) % REELS.length);
            // Only show -2 to +2 relative
            const relOffset = offset > REELS.length / 2 ? offset - REELS.length : offset;
            if (Math.abs(relOffset) > 2) return null;
            return (
              <ReelCard
                key={reel.id}
                reel={reel}
                isActive={i === activeIndex}
                onClick={() => setActiveIndex(i)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
