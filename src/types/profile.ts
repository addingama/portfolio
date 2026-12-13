export type Locale = "en" | "id";

export type TimelineFocus =
  | "all"
  | "mobile"
  | "leadership"
  | "webBackendIot";

export interface NavLabels {
  caseStudies: string;
  experience: string;
  capabilities: string;
  education: string;
  contact: string;
  resume: string;
  home: string;
}

export interface HeroContent {
  name: string;
  role: string;
  location: string;
  locationNote: string;
  summary: string;
  photoAlt: string;
  highlights: Array<{ label: string; value: string }>;
  ctas: {
    caseStudies: string;
    timeline: string;
    email: string;
    linkedIn: string;
    github: string;
  };
}

export interface CaseStudyChallenge {
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  period: string;
  summary: string;
  overview: string;
  role: string;
  challenges: CaseStudyChallenge[];
  architecture: string[];
  techStack: string[];
  outcomes: string[];
  links?: Array<{ label: string; href: string }>;
}

export interface TimelineRole {
  id: string;
  company: string;
  title: string;
  period: string;
  location: string;
  focus: Array<Exclude<TimelineFocus, "all">>;
  summary: string;
  highlights: string[];
  relatedProjectSlug?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface AvailabilityContent {
  title: string;
  labels: {
    location: string;
    hours: string;
    overlap: string;
    style: string;
  };
  location: string;
  hours: string;
  overlap: string;
  asyncNote: string;
}

export interface ContactContent {
  email: string;
  linkedIn: string;
  linkedInLabel: string;
  github: string;
  githubLabel: string;
  copyEmail: string;
  copiedEmail: string;
  resumeCta: string;
  note: string;
  availability: AvailabilityContent;
}

export interface UiLabels {
  nav: NavLabels;
  theme: { light: string; dark: string; toggle: string };
  language: { en: string; id: string; switchTo: string };
  sections: {
    caseStudies: string;
    caseStudiesIntro: string;
    timeline: string;
    timelineIntro: string;
    capabilities: string;
    capabilitiesIntro: string;
    education: string;
    languages: string;
    contact: string;
  };
  timeline: {
    filters: Record<TimelineFocus, string>;
    expand: string;
    collapse: string;
    viewCaseStudy: string;
  };
  caseStudy: {
    back: string;
    overviewRole: string;
    challenges: string;
    architecture: string;
    techStack: string;
    outcomes: string;
    relatedLinks: string;
    readMore: string;
    liveApps: string;
  };
  resume: {
    title: string;
    print: string;
    back: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export interface ProfileContent {
  locale: Locale;
  meta: {
    title: string;
    description: string;
    siteName: string;
  };
  ui: UiLabels;
  hero: HeroContent;
  caseStudies: CaseStudy[];
  timeline: TimelineRole[];
  skills: SkillGroup[];
  education: EducationItem[];
  languages: LanguageItem[];
  contact: ContactContent;
}
