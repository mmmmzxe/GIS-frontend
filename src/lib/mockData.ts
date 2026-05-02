/**
 * Mock data used as fallback when API calls fail or return empty.
 * All fields match the model types in the feature directories.
 */

import type { ClientSummary } from "@/features/clients/model/clientSummary";
import type { ProjectSummary } from "@/features/projects/model/projectSummary";
import type { BlogPostSummary } from "@/features/blog/model/blogPostSummary";
import type { ServiceSummary } from "@/features/services/model/serviceSummary";

// ── Clients ────────────────────────────────────────────────
export const MOCK_CLIENTS: ClientSummary[] = [
  { id: 1,  name: "Saudi Aramco",         website: "https://aramco.com" },
  { id: 2,  name: "NEOM",                 website: "https://neom.com" },
  { id: 3,  name: "SABIC",                website: "https://sabic.com" },
  { id: 4,  name: "Saudi Telecom",        website: "https://stc.com.sa" },
  { id: 5,  name: "Maaden",               website: "https://maaden.com.sa" },
  { id: 6,  name: "Vision 2030",          website: "https://vision2030.gov.sa" },
  { id: 7,  name: "Red Sea Global",       website: "https://redseaglobal.com" },
  { id: 8,  name: "KAPSARC",              website: "https://kapsarc.org" },
  { id: 9,  name: "Riyad Bank",           website: "https://riyadbank.com" },
  { id: 10, name: "Saudi Airlines",       website: "https://saudiairlines.com" },
  { id: 11, name: "King Abdulaziz Univ.", website: "https://kau.edu.sa" },
  { id: 12, name: "Ministry of Health",   website: "https://moh.gov.sa" },
];

// ── Projects ───────────────────────────────────────────────
export const MOCK_PROJECTS: ProjectSummary[] = [
  {
    id: 1,
    title: "NEOM Smart City Surveillance",
    category: "CCTV",
    location: "NEOM, Saudi Arabia",
    client: "NEOM",
    imageUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Aramco Facility Access Control",
    category: "Access Control",
    location: "Dhahran, Saudi Arabia",
    client: "Saudi Aramco",
    imageUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80",
    featured: true,
  },
  {
    id: 3,
    title: "King Fahad Hospital Fire Safety",
    category: "Fire Safety",
    location: "Riyadh, Saudi Arabia",
    client: "Ministry of Health",
    imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    featured: true,
  },
  {
    id: 4,
    title: "Red Sea Resort Networking",
    category: "Networking",
    location: "Umluj, Saudi Arabia",
    client: "Red Sea Global",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    featured: false,
  },
  {
    id: 5,
    title: "STC Data Centre Infrastructure",
    category: "Networking",
    location: "Riyadh, Saudi Arabia",
    client: "Saudi Telecom",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    featured: false,
  },
  {
    id: 6,
    title: "University Smart Campus",
    category: "Smart Systems",
    location: "Jeddah, Saudi Arabia",
    client: "King Abdulaziz University",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    featured: false,
  },
];

// ── Blog Posts ─────────────────────────────────────────────
export const MOCK_BLOG_POSTS: BlogPostSummary[] = [
  {
    id: 1,
    title: "The Future of AI-Driven CCTV in Smart Cities",
    excerpt: "How artificial intelligence is transforming video surveillance from passive recording to active threat detection.",
    author: "Eng. Khalid Al-Rashid",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    publishedAt: "April 28, 2025",
  },
  {
    id: 2,
    title: "NFPA 72 Compliance: What Saudi Facilities Need to Know",
    excerpt: "A deep dive into fire alarm code requirements and how GIS ensures every installation meets international standards.",
    author: "Eng. Mohammed Al-Fahad",
    imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    publishedAt: "April 15, 2025",
  },
  {
    id: 3,
    title: "Biometric Access Control: Beyond Fingerprints",
    excerpt: "Exploring the latest multi-factor authentication technologies reshaping enterprise security in 2025.",
    author: "Eng. Sara Al-Otaibi",
    imageUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80",
    publishedAt: "March 30, 2025",
  },
  {
    id: 4,
    title: "SD-WAN vs MPLS: Choosing the Right WAN for Your Business",
    excerpt: "A technical comparison of enterprise networking architectures for mission-critical environments.",
    author: "Eng. Faisal Al-Ghamdi",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    publishedAt: "March 10, 2025",
  },
  {
    id: 5,
    title: "Smart Building Integration: Lessons from NEOM",
    excerpt: "How integrated low-current systems can reduce energy costs by 40% while enhancing occupant experience.",
    author: "Eng. Khalid Al-Rashid",
    imageUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    publishedAt: "February 22, 2025",
  },
  {
    id: 6,
    title: "Cybersecurity for IP Camera Networks",
    excerpt: "Best practices for hardening IP surveillance infrastructure against modern cyber threats.",
    author: "Eng. Mohammed Al-Fahad",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
    publishedAt: "February 5, 2025",
  },
];

// ── Services ───────────────────────────────────────────────
export const MOCK_SERVICES: ServiceSummary[] = [
  {
    id: 1,
    title: "CCTV & Video Surveillance",
    description: "End-to-end IP camera systems: design, supply, install and commission for commercial, industrial, and critical infrastructure environments.",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    id: 2,
    title: "Fire Alarm & Detection",
    description: "NFPA 72 / EN 54 compliant fire detection systems from addressable panels to mass notification — protecting lives and assets.",
    imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
  },
  {
    id: 3,
    title: "Access Control Systems",
    description: "Biometric, card-based and mobile credential systems integrated with visitor management and intrusion detection platforms.",
    imageUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80",
  },
  {
    id: 4,
    title: "Networking & Infrastructure",
    description: "Structured cabling, fiber optic networks, data center buildouts and SD-WAN deployments for enterprise and campus environments.",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    id: 5,
    title: "Smart Building Systems",
    description: "Building automation, GRMS, IP intercom, public address and AV integration — creating intelligent, connected environments.",
    imageUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
  },
];
