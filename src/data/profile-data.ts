/** Identity, about prose, hero stats, and nav anchors. */

export const profile = {
  name: "Vu Duong",
  fullName: "Duong Huy Vu",
  title: "Senior Software Engineer · Former Technical Lead",
  headline:
    "Senior Software Engineer | AWS Cloud Engineer | Node.js & NestJS Expert | Former Technical Lead",
  tagline:
    "Senior Software Engineer & former Technical Lead — 6+ years building scalable SaaS, microservices, and serverless platforms on AWS with Node.js, NestJS, and React.",
  location: "Da Nang, Vietnam",
  email: "duonghuyvu.dev@gmail.com",
  phone: "+84 398 68 7788",
  /** CV served from /public for the download button. */
  resumeUrl: "/VuDuong_CV.pdf",
  /** Transparent-background portrait in /public (shown in the About tile). */
  photo: "/me.png",
  // TODO: replace with your real profile URLs
  socials: {
    github: "https://github.com/duonghuyvu",
    linkedin: "https://www.linkedin.com/in/duonghuyvu",
  },
} as const;

export const about = {
  /** `**…**` spans render highlighted (see Highlighted in about.tsx). */
  paragraphs: [
    "I'm a Senior Software Engineer with **6+ years** of professional experience building **scalable, cloud-native applications**. Starting as an intern and progressing through engineering and technical-leadership roles, I've designed, developed, and operated **enterprise-grade systems on AWS**.",
    "My core expertise is backend development with **Node.js and TypeScript** — particularly **NestJS, microservices, and serverless architectures** — paired with strong full-stack capabilities in **React and Angular** that let me deliver end-to-end features from UI to infrastructure.",
    "Beyond hands-on development, I've **led engineering teams of up to 16**, mentored developers, driven technical decisions, and coordinated with stakeholders to ship **business-critical software**.",
  ],
  highlights: [
    { value: "6+", label: "Years of experience" },
    { value: "16", label: "Largest team led" },
    { value: "10+", label: "Production projects" },
    { value: "AWS", label: "Cloud expertise" },
  ],
  focusAreas: [
    {
      icon: "ri-server-line",
      color: "#6366f1",
      title: "Backend & APIs",
      desc: "Scalable Node.js / NestJS services, event-driven microservices with Kafka, REST & GraphQL APIs, serverless on AWS Lambda.",
    },
    {
      icon: "ri-cloud-line",
      color: "#ec7211",
      title: "Cloud & infrastructure",
      desc: "AWS (ECS Fargate, Lambda, CloudFront, Cognito), multi-account architecture, CI/CD pipelines, observability, reliable deployments.",
    },
    {
      icon: "ri-team-line",
      color: "#0d9488",
      title: "Technical leadership",
      desc: "Led teams up to 16 engineers — architecture ownership, code reviews, mentoring, and stakeholder coordination.",
    },
  ],
} as const;

/** Nav anchors used by the navbar and sections. */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
