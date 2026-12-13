import type { ProfileContent } from "@/types/profile";

export const profileEn: ProfileContent = {
  locale: "en",
  meta: {
    title: "Addin Gama Bertaqwa — Senior React Native Developer & Mobile Tech Lead",
    description:
      "Software engineer with 13+ years of experience and ~7 years focused on React Native. Case studies across international e-commerce, research products, GovTech, and IoT.",
    siteName: "Addin Gama Bertaqwa",
  },
  ui: {
    nav: {
      caseStudies: "Case Studies",
      experience: "Experience",
      capabilities: "Capabilities",
      education: "Education",
      contact: "Contact",
      resume: "Resume",
      home: "Home",
    },
    theme: {
      light: "Light",
      dark: "Dark",
      toggle: "Toggle color theme",
    },
    language: {
      en: "EN",
      id: "ID",
      switchTo: "Switch language",
    },
    sections: {
      caseStudies: "Featured Case Studies",
      caseStudiesIntro:
        "Selected engagements that show how architecture, engineering judgment, and delivery shaped production mobile and platform systems.",
      timeline: "Career Timeline",
      timelineIntro:
        "Filterable roles from 2012 to present — expand any entry for the work behind the title.",
      capabilities: "Technical Capabilities",
      capabilitiesIntro:
        "Tools and practices used across mobile, release engineering, web/backend, and technical leadership.",
      education: "Education",
      languages: "Languages",
      contact: "Contact & Collaboration",
    },
    timeline: {
      filters: {
        all: "All",
        mobile: "Mobile & React Native",
        leadership: "Leadership & Architecture",
        webBackendIot: "Web, Backend & IoT",
      },
      expand: "Expand",
      collapse: "Collapse",
      viewCaseStudy: "View case study",
    },
    caseStudy: {
      back: "Back to portfolio",
      overviewRole: "Overview & Role",
      challenges: "Technical Challenges",
      architecture: "Architecture & Engineering Decisions",
      techStack: "Tech Stack",
      outcomes: "Outcomes",
      relatedLinks: "Related Links",
      readMore: "Read case study",
      liveApps: "Live on",
    },
    resume: {
      title: "Resume",
      print: "Print / Save PDF",
      back: "Back to portfolio",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with Next.js, TypeScript, and Tailwind CSS.",
    },
  },
  hero: {
    name: "Addin Gama Bertaqwa",
    role: "Senior React Native Developer · Mobile Tech Lead",
    location: "Mataram, Indonesia (WITA / UTC+8)",
    locationNote:
      "Remote collaboration · Available 06:00–22:00 WITA with strong overlap for Australia and comfortable async coverage for US / EU teams",
    summary:
      "Software engineer with 13+ years of professional experience since 2013, including roughly 7 years focused on React Native. I lead and ship production iOS and Android apps for international products, and still contribute hands-on across web and backend with Next.js and Laravel when the work calls for it.",
    photoAlt: "Portrait of Addin Gama Bertaqwa",
    highlights: [
      { label: "Engineering", value: "13+ Years" },
      { label: "React Native", value: "~7 Years" },
      { label: "Companies", value: "6" },
      { label: "Platforms", value: "iOS / Android / Full-Stack" },
    ],
    ctas: {
      caseStudies: "Explore Case Studies",
      timeline: "Experience Timeline",
      email: "Email",
      linkedIn: "LinkedIn",
      github: "GitHub",
    },
  },
  caseStudies: [
    {
      slug: "el-palacio-de-hierro",
      title: "El Palacio de Hierro Mobile App",
      company: "BILDIT, LLC",
      period: "Sep 2021 – Oct 2026",
      summary:
        "Lead Engineer for Mexico’s flagship luxury department-store app — customizing BILDIT’s React Native foundation into a production shopping experience while mentoring a team of four.",
      overview:
        "El Palacio de Hierro is Mexico’s best-known luxury department store. Through BILDIT, LLC, I helped turn the company’s sample-app foundation into a branded shopping experience for iOS and Android, covering browsing, merchandising surfaces, and release operations across a multi-year engagement.",
      role: "Hands-on Lead Engineer / React Native Developer for a team of four, owning performance-critical navigation work, OTA modernization, and CMS-driven homepage content while shipping production store releases.",
      challenges: [
        {
          title: "Navigation Stack Performance",
          description:
            "Long browsing sessions slowed down because product listing (PLP), product detail (PDP), and search screens kept stacking duplicate, image-heavy instances. The navigation model needed a structural fix, not cosmetic tuning.",
        },
        {
          title: "OTA Modernization on Bare Workflow",
          description:
            "Over-the-air updates still ran on CodePush. The team needed Expo Updates without abandoning the existing Expo bare-workflow native project.",
        },
        {
          title: "Remote Merchandising Without Rebuilds",
          description:
            "Homepage banners and content had to change with campaign cadence. Merchandising teams needed CMS control without waiting on new App Store or Google Play binaries.",
        },
      ],
      architecture: [
        "Extended BILDIT’s sample-app foundation into a branded luxury retail shopping experience for iOS and Android.",
        "Restructured React Navigation so PLP, PDP, and search routes stopped stacking duplicate image-heavy screens during long sessions.",
        "Moved OTA delivery from CodePush to Expo Updates while staying on Expo bare workflow.",
        "Wired homepage banners and content to BILDIT CMS so merchandising could ship independently of store binaries.",
      ],
      techStack: [
        "React Native",
        "Expo (bare workflow)",
        "Expo Updates",
        "React Navigation",
        "TypeScript",
        "JavaScript",
        "iOS",
        "Android",
      ],
      outcomes: [
        "Shipped and iterated a production shopping experience for an international luxury retailer over roughly 2.5 years.",
        "Restored browsing responsiveness on image-heavy product flows by removing progressive navigation-stack slowdowns.",
        "Enabled remote merchandising updates without new native builds.",
        "Led four developers while remaining hands-on in architecture and implementation.",
      ],
      links: [
        {
          label: "App Store",
          href: "https://apps.apple.com/us/app/el-palacio-de-hierro/id6449685817",
        },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.eph.superapp",
        },
      ],
    },
    {
      slug: "ontracka",
      title: "OnTracka Mobile Application",
      company: "OnTracka Australia Pty Ltd",
      period: "Dec 2019 – Present (maintenance)",
      summary:
        "Sole React Native engineer for an Australian research product — greenfield iOS and Android delivery, store releases, and ongoing maintenance alongside separate backend and web teams.",
      overview:
        "OnTracka is an Australian research-oriented product. I owned the mobile surface end to end: architecture, feature delivery, CI/CD, and App Store / Google Play releases, while collaborating with separate backend and web developers through launch and maintenance.",
      role: "Senior Mobile Engineer / React Native Developer and the sole mobile owner — responsible for application architecture, feature delivery, CI/CD, store publication, and continued support.",
      challenges: [
        {
          title: "Configuration-Driven Survey Forms",
          description:
            "Field research needed many form variants. Hard-coding each survey in the app would not scale, so the mobile client had to render forms from definitions managed in the web administration system.",
        },
        {
          title: "International Mobile Release Pipeline",
          description:
            "As the only mobile engineer, I also needed reliable build, test, deploy, and store-release workflows for App Store and Google Play distribution.",
        },
      ],
      architecture: [
        "Designed a greenfield React Native codebase shared across iOS and Android.",
        "Rendered surveys dynamically from configuration definitions managed in the web administration system.",
        "Kept mobile delivery independent while integrating cleanly with separate backend and web codebases.",
        "Established CI/CD and store-release workflows covering build, testing, deployment, and publication.",
      ],
      techStack: [
        "React Native",
        "JavaScript",
        "TypeScript",
        "iOS",
        "Android",
        "CI/CD",
        "App Store Connect",
        "Google Play Console",
      ],
      outcomes: [
        "Shipped a production React Native app for iOS and Android as the sole mobile developer.",
        "Supported flexible field-survey workflows through configuration-driven form rendering.",
        "Operationalized App Store and Google Play release pipelines.",
        "Continues to provide maintenance and support.",
      ],
      links: [
        {
          label: "App Store",
          href: "https://apps.apple.com/us/app/ontracka-health-research-app/id1488251756",
        },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.ontracka",
        },
      ],
    },
    {
      slug: "smash-id",
      title: "Smash.id Environmental & GovTech Ecosystem",
      company: "PT Solusi Hijau Indonesia",
      period: "Nov 2014 – Present",
      summary:
        "CTO and hands-on engineer for an Indonesian environmental / GovTech portfolio spanning Adipura, SIPSD, banksampah.id, and mySmash across web, backend, and mobile.",
      overview:
        "Smash.id sits under PT Solusi Hijau Indonesia and spans national government information platforms, municipal waste-management systems, and independently built SaaS products. The work cuts across web, backend, and mobile delivery for public-sector and environmental use cases.",
      role: "CTO / Hands-on Engineer setting technical direction while staying close to architecture, implementation, mentoring, and municipal rollout coordination.",
      challenges: [
        {
          title: "National Government Information Platform",
          description:
            "Adipura needed a dependable public-sector stack for environmental information at national scale, delivered with Next.js and Laravel at https://adipura.kemenlh.go.id.",
        },
        {
          title: "Multi-City Municipal Rollouts",
          description:
            "SIPSD, a regional waste-management information system, had to be coordinated across five Indonesian cities/regencies with local deployment realities.",
        },
        {
          title: "Independent Full-Stack SaaS Delivery",
          description:
            "banksampah.id required a complete mobile, web, and backend product built with lean ownership rather than a large dedicated product team.",
        },
        {
          title: "Native-to-React-Native Migration",
          description:
            "banksampah.id Mobile and mySmash began as native Android apps built with one other developer, then needed a later migration path to React Native.",
        },
      ],
      architecture: [
        "Set technical direction as CTO while remaining hands-on across architecture and implementation.",
        "Delivered Adipura with Next.js and Laravel for a government environmental information platform.",
        "Coordinated SIPSD development across multiple municipal deployments.",
        "Built banksampah.id as an independently developed full-stack SaaS product spanning mobile, web, and backend.",
        "Migrated banksampah.id Mobile and mySmash from initial native Android implementations to React Native.",
      ],
      techStack: [
        "Next.js",
        "Laravel",
        "PHP",
        "React Native",
        "Android",
        "MySQL",
        "Docker",
        "Nginx",
      ],
      outcomes: [
        "Led long-running engineering delivery across government, municipal, and SaaS products.",
        "Shipped Adipura as a live government environmental information platform.",
        "Expanded SIPSD adoption across five Indonesian cities/regencies.",
        "Built and evolved banksampah.id and mySmash across native Android and React Native generations.",
      ],
      links: [
        {
          label: "Adipura",
          href: "https://adipura.kemenlh.go.id",
        },
      ],
    },
    {
      slug: "geeknesia",
      title: "Geeknesia IoT Platform",
      company: "PT Lattice Technology",
      period: "Jan 2014 – Dec 2016",
      summary:
        "Lead Developer for an IoT experimentation platform that used MQTT device communication for connected-device and manufacturing scenarios.",
      overview:
        "Geeknesia was an IoT experimentation platform at PT Lattice Technology. The goal was to support connected-device and manufacturing experiments with a flexible platform layer rather than a single fixed product flow.",
      role: "Lead Developer responsible for platform delivery, technical guidance, and enabling experimentation around connected devices.",
      challenges: [
        {
          title: "Reliable Device Communication",
          description:
            "Connected devices needed a practical messaging layer for experimentation and manufacturing-oriented workflows — MQTT became the communication backbone.",
        },
        {
          title: "Platform, Not a Single Fixed Flow",
          description:
            "The product had to absorb evolving hardware integrations and experiment shapes instead of locking into one predetermined journey.",
        },
      ],
      architecture: [
        "Built Geeknesia as an IoT experimentation platform under Lead Developer ownership.",
        "Used MQTT for device communication across connected-device and manufacturing use cases.",
        "Designed around experimentation workflows that could absorb evolving hardware integrations.",
      ],
      techStack: ["MQTT", "IoT", "JavaScript", "Web", "Backend"],
      outcomes: [
        "Delivered an IoT experimentation platform for connected-device and manufacturing scenarios.",
        "Established MQTT-based device communication as a core platform capability.",
        "Led technical delivery across the platform’s lifecycle from 2014 to 2016.",
      ],
    },
  ],
  timeline: [
    {
      id: "bildit",
      company: "BILDIT, LLC",
      title: "Lead Engineer / React Native Developer",
      period: "Sep 2021 – Oct 2026",
      location: "Remote · US / Mexico",
      focus: ["mobile", "leadership"],
      summary:
        "Led React Native delivery for El Palacio de Hierro’s mobile shopping experience, covering navigation performance, OTA modernization, and CMS-driven merchandising.",
      highlights: [
        "Led a team of four developers while remaining hands-on.",
        "Fixed progressive browsing slowdowns caused by duplicate image-heavy navigation stack entries.",
        "Migrated OTA updates from CodePush to Expo Updates in Expo bare workflow.",
        "Integrated BILDIT CMS-driven homepage banners and content for remote updates.",
      ],
      relatedProjectSlug: "el-palacio-de-hierro",
    },
    {
      id: "ontracka",
      company: "OnTracka Australia Pty Ltd",
      title: "Senior Mobile Engineer / React Native Developer",
      period: "Dec 2019 – Present (maintenance)",
      location: "Remote · Australia",
      focus: ["mobile"],
      summary:
        "Solely developed the OnTracka React Native mobile app for iOS and Android, including configuration-driven surveys, CI/CD, and store releases.",
      highlights: [
        "Built the mobile app from the ground up as the sole mobile developer.",
        "Implemented configuration-driven survey rendering from web administration definitions.",
        "Set up CI/CD and handled App Store / Google Play release processes.",
        "Currently providing maintenance and support.",
      ],
      relatedProjectSlug: "ontracka",
    },
    {
      id: "smash",
      company: "PT Solusi Hijau Indonesia / Smash.id",
      title: "CTO / Hands-on Engineer",
      period: "Nov 2014 – Present",
      location: "Indonesia",
      focus: ["leadership", "webBackendIot", "mobile"],
      summary:
        "Leading engineering delivery, architecture, technical decisions, and mentoring across Adipura, SIPSD, banksampah.id, and mySmash.",
      highlights: [
        "Built Adipura with Next.js and Laravel.",
        "Coordinated SIPSD across five Indonesian cities/regencies.",
        "Independently developed banksampah.id as a full-stack SaaS product.",
        "Migrated banksampah.id Mobile and mySmash from native Android to React Native.",
      ],
      relatedProjectSlug: "smash-id",
    },
    {
      id: "mitrais",
      company: "Mitrais",
      title: "Software Engineer",
      period: "Jan 2017 – Dec 2017",
      location: "Indonesia",
      focus: ["mobile", "webBackendIot"],
      summary:
        "Software modernization and maintenance, including smaller native Android and iOS Swift projects with close collaboration between development and QA.",
      highlights: [
        "Contributed to software modernization and maintenance initiatives.",
        "Delivered smaller native Android and iOS Swift projects.",
        "Collaborated closely with development and QA teams.",
      ],
    },
    {
      id: "lattice",
      company: "PT Lattice Technology",
      title: "Lead Developer",
      period: "Jan 2014 – Dec 2016",
      location: "Indonesia",
      focus: ["webBackendIot", "leadership"],
      summary:
        "Built the Geeknesia IoT experimentation platform with MQTT device communication for connected-device and manufacturing use cases.",
      highlights: [
        "Led development of the Geeknesia IoT platform.",
        "Implemented MQTT-based device communication.",
        "Supported connected-device and manufacturing experimentation workflows.",
      ],
      relatedProjectSlug: "geeknesia",
    },
    {
      id: "walden",
      company: "PT Walden Global Services",
      title: "Programmer",
      period: "Oct 2012 – Dec 2014",
      location: "Indonesia",
      focus: ["webBackendIot"],
      summary:
        "Built client web applications with PHP, CodeIgniter, and WordPress.",
      highlights: [
        "Delivered client web applications using PHP and CodeIgniter.",
        "Worked with WordPress-based project needs.",
        "Started professional engineering work that has continued since 2013.",
      ],
    },
  ],
  skills: [
    {
      category: "Mobile",
      items: [
        "React Native",
        "Expo (bare workflow)",
        "Expo Updates",
        "JavaScript",
        "TypeScript",
        "Hermes",
        "React Navigation",
        "Responsive Design",
        "iOS SDK",
        "Android SDK",
        "Xcode",
        "Android Studio",
      ],
    },
    {
      category: "Release & Engineering",
      items: [
        "iOS/Android App Releases",
        "App Store Connect",
        "Google Play Console",
        "TestFlight",
        "CI/CD",
        "Bitrise",
        "GitHub Actions",
        "REST API Integration",
        "Performance Optimization",
        "Native Android/iOS Development",
      ],
    },
    {
      category: "Web & Backend",
      items: [
        "React",
        "Next.js",
        "Laravel",
        "PHP",
        "MySQL",
        "Docker",
        "Nginx",
        "MQTT",
      ],
    },
    {
      category: "Leadership",
      items: [
        "Technical Leadership",
        "Code Reviews",
        "Mentoring",
        "Cross-Functional Collaboration",
        "Distributed Teams",
      ],
    },
  ],
  education: [
    {
      degree: "M.Eng, Information Systems",
      institution: "Bandung Institute of Technology (ITB)",
      period: "2013–2016",
    },
    {
      degree: "B.Eng, Electrical Engineering",
      institution: "Universitas Mataram",
      period: "2008–2012",
    },
  ],
  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
  contact: {
    email: "addingama@gmail.com",
    linkedIn: "https://linkedin.com/in/addingama",
    linkedInLabel: "linkedin.com/in/addingama",
    github: "https://github.com/addingama",
    githubLabel: "github.com/addingama",
    copyEmail: "Copy email",
    copiedEmail: "Copied",
    resumeCta: "Open print-friendly resume",
    note: "Open to remote collaboration on React Native products, mobile architecture, and cross-timezone engineering delivery.",
    availability: {
      title: "How I Work Remotely",
      labels: {
        location: "Location",
        hours: "Hours",
        overlap: "Timezone overlap",
        style: "Working style",
      },
      location: "Based in Mataram, Indonesia (WITA / UTC+8)",
      hours: "Available 06:00–22:00 WITA (UTC+8)",
      overlap:
        "Comfortable real-time overlap with Australia (AEST/AEDT) and workable coverage windows for US / EU distributed teams.",
      asyncNote:
        "Strong async engineering communication — clear written updates, thoughtful reviews, and reliable follow-through across time zones.",
    },
  },
};
