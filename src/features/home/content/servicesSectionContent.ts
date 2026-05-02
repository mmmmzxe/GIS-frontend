export interface LocalizedCopy {
  en: string;
  ar: string;
}

export interface ServicesSectionPanel {
  key: string;
  title: LocalizedCopy;
  description: LocalizedCopy;
  image: string;
  href: string;
}

export const servicesSectionContent = {
  eyebrow: {
    en: "What We Do",
    ar: "ما نقدمه",
  },
  title: {
    en: ["Integrated", "Security", "Solutions"],
    ar: ["حلول أمنية", "متكاملة"],
  },
  linkLabel: {
    en: "All Services",
    ar: "جميع الخدمات",
  },
  exploreLabel: {
    en: "Explore",
    ar: "استكشف",
  },
  panels: [
    {
      key: "cctv",
      title: {
        en: "CCTV & Video Surveillance",
        ar: "الكاميرات والمراقبة",
      },
      description: {
        en: "AI-powered 4K camera systems with real-time analytics, facial recognition, and 24/7 monitoring for complete security coverage.",
        ar: "أنظمة كاميرات 4K مدعومة بالذكاء الاصطناعي مع تحليلات فورية ومراقبة على مدار الساعة.",
      },
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&q=80",
      href: "/services",
    },
    {
      key: "fire",
      title: {
        en: "Fire Alarm & Detection",
        ar: "أنظمة الإنذار من الحريق",
      },
      description: {
        en: "Intelligent multi-sensor fire detection and suppression systems with early-warning capabilities. NFPA-compliant design and installation.",
        ar: "أنظمة ذكية للكشف عن الحرائق والإنذار بها مع قدرات الإنذار المبكر والامتثال الكامل للمعايير الدولية.",
      },
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
      href: "/services",
    },
    {
      key: "access",
      title: {
        en: "Access Control",
        ar: "التحكم في الدخول",
      },
      description: {
        en: "Biometric, card-based, and mobile credential systems integrated with visitor management and enterprise HR platforms.",
        ar: "حلول التحكم في الوصول بالبصمة والبطاقة مع إدارة مركزية وتكامل مع منظومات الموارد البشرية.",
      },
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=80",
      href: "/services",
    },
    {
      key: "network",
      title: {
        en: "Network Infrastructure",
        ar: "البنية التحتية للشبكات",
      },
      description: {
        en: "End-to-end structured cabling, fiber optic, and enterprise Wi-Fi 6 solutions engineered for maximum reliability.",
        ar: "حلول الكابلات المنظمة والألياف الضوئية وشبكات Wi-Fi 6 للمؤسسات.",
      },
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
      href: "/services",
    },
    {
      key: "smart",
      title: {
        en: "Smart Building Systems",
        ar: "أنظمة المباني الذكية",
      },
      description: {
        en: "Unified building automation combining HVAC, lighting, energy management, and security into a single intelligent control platform.",
        ar: "أتمتة المباني الموحدة التي تجمع بين التهوية والإضاءة وإدارة الطاقة والأمن في منصة تحكم ذكية واحدة.",
      },
      image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      href: "/services",
    },
  ] satisfies ServicesSectionPanel[],
};