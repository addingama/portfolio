import type { ProfileContent } from "@/types/profile";

export const profileEn: ProfileContent = {
  locale: "en",
  meta: {
    title: "Addin Gama Bertaqwa — Senior React Native Developer & Mobile Tech Lead",
    description:
      "Software engineer with 13+ years of experience and ~7 years focused on React Native. Deep case studies across international e-commerce, research products, GovTech, and IoT.",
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
        "Four deep-dive engagements that show how engineering decisions, architecture, and delivery shaped production mobile and platform systems.",
      timeline: "Career Timeline",
      timelineIntro:
        "A filterable view of roles from 2012 to present — expandable cards with the work behind each title.",
      capabilities: "Technical Capabilities",
      capabilitiesIntro:
        "A practical matrix of tools and practices used across mobile, release engineering, web/backend, and leadership.",
      education: "Education",
      languages: "Languages",
      contact: "Contact",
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
    location: "Mataram, Indonesia",
    locationNote:
      "Remote-ready, with international experience across the US, Mexico, Australia & Indonesia",
    summary:
      "Software engineer with 13+ years of professional experience since 2013 and approximately 7 years focused on React Native development. Hands-on mobile engineer and technical lead delivering production iOS and Android applications, including international e-commerce and research products, plus web and backend systems with Next.js and Laravel.",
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
    },
  },
  caseStudies: [
    {
      slug: "el-palacio-de-hierro",
      title: "El Palacio de Hierro Mobile App",
      company: "BILDIT, LLC",
      period: "Sep 2021 – Oct 2026",
      summary:
        "Built and customized the mobile shopping experience for Mexico’s luxury department store over ~2.5 years on BILDIT’s sample app foundation while leading a team of 4 developers.",
      overview:
        "El Palacio de Hierro is Mexico’s luxury department store. At BILDIT, LLC, I worked on the React Native shopping experience built on BILDIT’s sample app foundation, customizing flows for merchandising, browsing, and release operations across a multi-year engagement.",
      role: "Hands-on mobile engineer and technical lead for a team of 4 developers, owning performance-critical navigation work, OTA modernization, and CMS-driven merchandising integration while delivering production iOS and Android releases.",
      challenges: [
        {
          title: "Navigation Stack Performance Fix",
          description:
            "Resolved progressive browsing slowdowns by restructuring navigation so product listing (PLP), product detail (PDP), and search screens did not accumulate duplicate image-heavy instances in the navigation stack.",
        },
        {
          title: "OTA Modernization",
          description:
            "Migrated over-the-air updates from CodePush to Expo Updates in an Expo bare-workflow application, modernizing the release path without abandoning the existing native project structure.",
        },
        {
          title: "CMS-Driven Remote Merchandising",
          description:
            "Integrated BILDIT CMS-driven homepage banners and content so merchandising could be updated remotely without new native builds.",
        },
      ],
      architecture: [
        "Extended BILDIT’s sample-app foundation into a production luxury retail shopping experience for iOS and Android.",
        "Restructured React Navigation so PLP, PDP, and search routes avoided stacking duplicate image-heavy screens during prolonged browsing sessions.",
        "Moved OTA delivery from CodePush to Expo Updates while remaining on Expo bare workflow.",
        "Connected homepage merchandising surfaces to BILDIT CMS so banners and content could ship independently of store binary releases.",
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
        "Delivered and iterated on a production mobile shopping experience for an international luxury retailer over approximately 2.5 years.",
        "Improved browsing responsiveness by preventing progressive navigation-stack slowdowns on image-heavy product flows.",
        "Enabled remote merchandising updates without requiring new native builds.",
        "Led a team of 4 developers while remaining hands-on in architecture and implementation.",
      ],
    },
    {
      slug: "ontracka",
      title: "OnTracka Mobile Application",
      company: "OnTracka Australia Pty Ltd",
      period: "Dec 2019 – Present (maintenance)",
      summary:
        "Solely developed the React Native mobile app from the ground up for iOS and Android, collaborating with separate backend and web developers, including CI/CD and store releases.",
      overview:
        "OnTracka is an Australian research-oriented product. I solely developed the React Native mobile application for iOS and Android from the ground up, collaborating with separate backend and web developers throughout delivery and ongoing maintenance.",
      role: "Sole React Native mobile engineer responsible for application architecture, feature delivery, CI/CD setup, and App Store / Google Play release processes, with continued maintenance and support.",
      challenges: [
        {
          title: "Configuration-Driven Survey Renderer",
          description:
            "Built a mobile survey experience that displays forms dynamically based on definitions managed through the web administration system, keeping field research flows flexible without hard-coding every form variant in the app.",
        },
        {
          title: "Mobile CI/CD & International Releases",
          description:
            "Set up CI/CD workflows and handled build, testing, deployment, and App Store / Google Play store-release processes for international distribution.",
        },
      ],
      architecture: [
        "Designed and implemented the React Native app as a greenfield iOS and Android codebase.",
        "Rendered surveys dynamically from configuration definitions managed in the web administration system.",
        "Collaborated across separate backend and web codebases while owning the mobile delivery surface end to end.",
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
        "Enabled flexible field survey experiences through configuration-driven form rendering.",
        "Operationalized mobile release pipelines for App Store and Google Play distribution.",
        "Continues to provide maintenance and support.",
      ],
    },
    {
      slug: "smash-id",
      title: "Smash.id Environmental & GovTech Ecosystem",
      company: "PT Solusi Hijau Indonesia",
      period: "Nov 2014 – Present",
      summary:
        "CTO / hands-on engineer leading delivery across Adipura, SIPSD, banksampah.id, and mySmash — spanning government platforms, municipal systems, and SaaS products.",
      overview:
        "Smash.id is an environmental and GovTech ecosystem under PT Solusi Hijau Indonesia. The portfolio spans government information platforms, regional waste-management systems, and independently developed SaaS products across web, backend, and mobile.",
      role: "CTO and hands-on engineer leading engineering delivery, architecture, technical decisions, and developer mentoring across multiple products and municipal deployments.",
      challenges: [
        {
          title: "Adipura Government Platform",
          description:
            "Built Adipura (https://adipura.kemenlh.go.id), a government environmental information platform, with Next.js and Laravel.",
        },
        {
          title: "SIPSD Municipal Rollouts",
          description:
            "Delivered SIPSD, a regional waste-management information system adopted by 5 Indonesian cities/regencies, coordinating development across municipal deployments.",
        },
        {
          title: "banksampah.id Full-Stack SaaS",
          description:
            "Independently developed banksampah.id as a full-stack SaaS product spanning mobile, web, and backend.",
        },
        {
          title: "Mobile Migration to React Native",
          description:
            "banksampah.id Mobile and mySmash began as native Android versions built with one other developer, then later migrated to React Native.",
        },
      ],
      architecture: [
        "Set technical direction as CTO while remaining hands-on across architecture and implementation.",
        "Delivered Adipura with Next.js and Laravel for a government environmental information workload.",
        "Coordinated SIPSD development across multiple municipal deployments.",
        "Built banksampah.id as an independently developed full-stack SaaS product.",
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
        "Expanded SIPSD adoption across 5 Indonesian cities/regencies.",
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
        "Lead Developer building an IoT experimentation platform with MQTT device communication for connected-device and manufacturing use cases.",
      overview:
        "Geeknesia was an IoT experimentation platform developed at PT Lattice Technology for connected-device and manufacturing scenarios, with MQTT used for device communication.",
      role: "Lead Developer responsible for building the platform, guiding technical implementation, and enabling experimentation around connected devices.",
      challenges: [
        {
          title: "MQTT Device Communication",
          description:
            "Implemented MQTT-based communication so connected devices could participate in experimentation and manufacturing-oriented workflows.",
        },
        {
          title: "Lead Delivery for an IoT Platform",
          description:
            "Led development of an experimentation platform that needed to support evolving connected-device use cases rather than a single fixed product flow.",
        },
      ],
      architecture: [
        "Built the Geeknesia IoT experimentation platform as Lead Developer.",
        "Used MQTT for device communication across connected-device and manufacturing use cases.",
        "Focused the platform on experimentation workflows that could support evolving hardware integrations.",
      ],
      techStack: ["MQTT", "IoT", "JavaScript", "Web", "Backend"],
      outcomes: [
        "Delivered an IoT experimentation platform used for connected-device and manufacturing scenarios.",
        "Established MQTT-based device communication as a core platform capability.",
        "Led technical delivery across the platform’s development lifecycle from 2014 to 2016.",
      ],
    },
  ],
  timeline: [
    {
      id: "bildit",
      company: "BILDIT, LLC",
      title: "Senior React Native Developer · Mobile Tech Lead",
      period: "Sep 2021 – Oct 2026",
      location: "Remote · US / Mexico",
      focus: ["mobile", "leadership"],
      summary:
        "Led and delivered production React Native work for El Palacio de Hierro’s mobile shopping experience, including navigation performance, OTA modernization, and CMS-driven merchandising.",
      highlights: [
        "Led a team of 4 developers while remaining hands-on.",
        "Fixed progressive browsing slowdowns caused by duplicate image-heavy navigation stack entries.",
        "Migrated OTA updates from CodePush to Expo Updates in Expo bare workflow.",
        "Integrated BILDIT CMS-driven homepage banners and content for remote updates.",
      ],
      relatedProjectSlug: "el-palacio-de-hierro",
    },
    {
      id: "ontracka",
      company: "OnTracka Australia Pty Ltd",
      title: "React Native Developer",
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
        "Coordinated SIPSD across 5 Indonesian cities/regencies.",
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
      title: "Software Engineer",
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
    copyEmail: "Copy email",
    copiedEmail: "Copied",
    resumeCta: "Open print-friendly resume",
    note: "Open to remote collaboration and deep technical conversations about React Native, mobile architecture, and product delivery.",
  },
};
