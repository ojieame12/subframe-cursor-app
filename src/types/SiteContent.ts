// Core types for the dynamic portfolio generator

export type UUID = string;

// Job orchestration
export enum JobType {
  ProfileHeroWide = "profile.heroWide",
  ProfileHeroTall = "profile.heroTall",
  ProfileCasualWide = "profile.casualWide",
  NameWordmark = "name.wordmark",
  ResumeParse = "resume.parse",
  StoryGenerate = "resume.story",
  AchievementsExtract = "resume.achievements",
  SkillsExtract = "resume.skills",
  EducationOrCertExtract = "resume.educationOrCert",
  LogosFetch = "logos.fetch",
  StyleAssetsGenerate = "style.assets",
}

export enum JobStatus {
  Queued = "queued",
  Running = "running",
  Completed = "completed",
  Failed = "failed",
}

export interface JobRecord<TInput = any, TOutput = any> {
  id: UUID;
  siteId: UUID;
  type: JobType;
  status: JobStatus;
  input?: TInput;
  output?: TOutput;
  error?: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

// Intake data collected on Get Started flow
export interface IntakeData {
  profilePhotoUrl: string;
  firstName: string;
  lastName: string;
  email: string;
  resumeUrl: string;
  styleId: string; // maps to a template preset and style pack
  accent: string;  // hex or token key
  preferences: {
    contactsMode: "mailing_list" | "contact_me";
    eduMode: "education" | "certifications" | "both";
    showTestimonials: boolean;
    showReferrals: boolean;
  };
  integrations: {
    calendarProvider: "calcom" | "calendly" | null;
    calendarUrl?: string; // direct embed url
    mailchimpAudienceId?: string;
  };
}

// Visual identity / assets
export interface IdentityPhotos {
  heroWide?: string;   // 2400x720 (pro)
  heroTall?: string;   // 720x2400 (semi-pro)
  casualWide?: string; // 2400x720 (casual)
  focalPoint?: { x: number; y: number }; // normalized for object-position
}

export interface LogoAsset {
  company: string;
  slug: string;
  light?: string; // URL
  dark?: string;  // URL
  mono?: string;  // URL
}

export interface WordmarkAsset {
  svg?: string; // text-to-path svg
  fontUsed?: "Blesson" | "Robertson" | "Masculin" | "Jaming";
}

export interface MotifAsset {
  id: string;
  url: string; // transparent background decorative asset
  section?: "hero" | "logos" | "story" | "achievements" | "experience" | "skills" | "education" | "certifications" | "contact" | "any";
  // Placement (normalized to container)
  x?: number; // 0..1
  y?: number; // 0..1
  widthPct?: number; // 0..1 of container width
  zIndex?: number;
  anchor?: "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

// Content schema powering the template
export interface NameHighlight {
  start: number; // inclusive
  end: number;   // exclusive
}

export interface HeroContent {
  fullName: string;
  highlight?: NameHighlight;
  role: string; // e.g., CTO
  location?: string;
  yearsExperience?: number;
  subtitle?: string; // tagline under hero
}

export interface StoryBlock {
  heading?: string;
  paragraphs: string[]; // plain text; may include soft line breaks
}

export interface AchievementItem {
  title: string;
  description?: string;
  metricValue?: number;
  metricSuffix?: string; // e.g., %, x, +
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyLogoSlug?: string; // to map into LogoAsset array
  startDate?: string; // YYYY-MM
  endDate?: string | "present";
  bullets?: string[];
}

export interface SkillItem {
  name: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
  blurb?: string;
  tags?: string[];
}

export interface EducationItem {
  school: string;
  credential: string; // degree / cert
  startYear?: number;
  endYear?: number;
  details?: string[];
}

export interface TestimonialItem {
  author: string;
  authorTitle?: string;
  photoUrl?: string;
  text: string;
  verifiedVia?: "whatsapp" | "email" | "manual";
}

export interface ReferralContact {
  name: string;
  email?: string;
  phone?: string;
  relationship?: string;
  status?: "pending" | "requested" | "responded" | "failed";
}

export interface ContactModule {
  mode: "mailing_list" | "contact_me";
  mailchimpAudienceId?: string;
  emailForwardTo?: string; // for contact form
}

export interface IntegrationsState {
  calendarProvider?: "calcom" | "calendly";
  calendarUrl?: string;
  mailchimpAudienceId?: string;
}

export interface StylePalette {
  id: string;
  name: string;
  accents: string[]; // hex values or token ids
  defaultAccent: string;
}

export interface TemplatePreset {
  id: string;
  name: string;
  sectionOrder: Array<
    | "hero"
    | "logos"
    | "story"
    | "achievements"
    | "experience"
    | "skills"
    | "education"
    | "certifications"
    | "testimonials"
    | "contact"
  >;
}

// Section visibility configuration
export interface SectionVisibility {
  hero: boolean;
  logos: boolean;
  story: boolean;
  achievements: boolean;
  experience: boolean;
  skills: boolean;
  education: boolean;
  certifications: boolean;
  testimonials: boolean;
  contact: boolean;
}

export interface SiteContentMeta {
  siteId: UUID;
  userId?: UUID;
  templateId: string;
  styleId: string;
  accent: string; // hex or token
  published?: boolean;
  sectionVisibility?: SectionVisibility;
}

export interface SiteContent {
  meta: SiteContentMeta;
  intake?: IntakeData;
  hero: HeroContent;
  wordmark?: WordmarkAsset;
  identityPhotos?: IdentityPhotos;
  motifs?: MotifAsset[];
  logos?: LogoAsset[];
  achievements?: AchievementItem[];
  experience?: ExperienceItem[];
  skills?: SkillItem[];
  education?: EducationItem[];
  certifications?: EducationItem[];
  story?: StoryBlock;
  testimonials?: TestimonialItem[];
  referrals?: ReferralContact[];
  contactModule?: ContactModule;
  integrations?: IntegrationsState;
}

// Minimal preset and palette examples
export const DefaultTemplatePreset: TemplatePreset = {
  id: "default",
  name: "Default Portfolio",
  sectionOrder: [
    "hero",
    "logos",
    "story",
    "achievements",
    "experience",
    "skills",
    "education",
    "testimonials",
    "contact",
  ],
};

export const NeutralRedPalette: StylePalette = {
  id: "neutral-red",
  name: "Neutral + Red Accent",
  accents: ["#FC3637", "#EF4444", "#DC2626"],
  defaultAccent: "#FC3637",
};

// (Palettes defined below)

// Style color palettes for different themes
export const STYLE_PALETTES = {
  modern: ["#2563eb", "#10b981", "#8b5cf6", "#ef4444", "#f59e0b"],
  classic: ["#1e293b", "#475569", "#0891b2", "#059669", "#dc2626"],
  bold: ["#dc2626", "#ea580c", "#ca8a04", "#4f46e5", "#c026d3"],
  minimal: ["#6b7280", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
  elegant: ["#0f172a", "#581c87", "#991b1b", "#166534", "#1e40af"],
} as const;

// Helper to scaffold mock content compatible with the shipped template visuals
export function createMockContent(): SiteContent {
  const fullName = "Favour Chiebueze.";
  return {
    meta: {
      siteId: "demo-site",
      templateId: "default",
      styleId: NeutralRedPalette.id,
      accent: NeutralRedPalette.defaultAccent,
      published: false,
      sectionVisibility: {
        hero: true,
        logos: true,
        story: true,
        achievements: true,
        experience: true,
        skills: true,
        education: true,
        certifications: false, // Will be toggled based on eduMode
        testimonials: true,
        contact: true,
      },
    },
    intake: {
      profilePhotoUrl:
        "https://res.cloudinary.com/subframe/image/upload/v1711417513/shared/kwut7rhuyivweg8tmyzl.jpg",
      firstName: "Favour",
      lastName: "Chiebueze",
      email: "favour@example.com",
      resumeUrl: "",
      styleId: NeutralRedPalette.id,
      accent: NeutralRedPalette.defaultAccent,
      preferences: {
        contactsMode: "contact_me",
        eduMode: "education",
        showTestimonials: true,
        showReferrals: false,
      },
      integrations: { calendarProvider: null },
    },
    hero: {
      fullName,
      role: "Chief Technology Officer",
      yearsExperience: 15,
      location: "New York",
      subtitle:
        "Building scalable fintech infrastructure that powers the next generation of digital banking.",
      highlight: { start: 7, end: 13 }, // highlight "Chiebue" part (example)
    },
    logos: [
      { company: "Company A", slug: "a", light: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/x5hvneysicflhya6blad.png" },
      { company: "Company B", slug: "b", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/plkbasdrluwzrzp9euq1.png" },
      { company: "Company C", slug: "c", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/bbbt8swgabc2l8qsgflf.png" },
      { company: "Company D", slug: "d", light: "https://res.cloudinary.com/subframe/image/upload/v1759010654/uploads/13740/bc9myidfb7dg59zaqita.svg" },
      { company: "Company E", slug: "e", light: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/sgntvaf7mge6t1f0xuwq.png" },
      { company: "Company F", slug: "f", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/yhveqxmv72set0r2o0yb.png" },
    ],
    story: {
      paragraphs: [
        "Fifteen years ago, I watched my immigrant parents struggle to send money home—days of waiting, excessive fees, and endless paperwork. That frustration sparked a career-long mission to rebuild financial infrastructure from first principles.",
      ],
    },
    achievements: [
      { title: "Daily volume processed", metricValue: 2, metricSuffix: "B" },
      { title: "Cost reduction", metricValue: 95, metricSuffix: "%" },
      { title: "Engineers led", metricValue: 150, metricSuffix: "+" },
    ],
    experience: [],
    skills: [],
    education: [],
    testimonials: [],
    contactModule: { mode: "contact_me" },
    identityPhotos: {
      heroWide:
        "https://res.cloudinary.com/subframe/image/upload/v1759047069/uploads/13740/piyoby3fy6dl77cperqk.png",
      heroTall: undefined,
      casualWide: undefined,
      focalPoint: { x: 0.5, y: 0.5 },
    },
    motifs: [
      {
        id: "demo-orb",
        url: "https://res.cloudinary.com/subframe/image/upload/v1759069788/uploads/13740/pnlmshvthjedose3czuw.png",
        section: "hero",
        x: 0.15,
        y: 0.15,
        widthPct: 0.18,
        zIndex: 1,
        anchor: "center",
      },
    ],
    integrations: {},
  };
}
