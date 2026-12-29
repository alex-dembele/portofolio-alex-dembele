/**
 * Identity and contact details.
 * Sources: CV_Alexandre_Dembele.pdf, the GitHub profile README (alex-dembele/alex-dembele)
 * and the links already published on the previous version of this site.
 */
export const site = {
  name: "Alexandre Dembele",
  role: "DevOps & Cloud Security Engineer",
  url: "https://alex-dembele-portofolio.vercel.app",
  location: "Douala, Cameroon",
  availability: "Open to international opportunities",
  currentPosition: { title: "DevOps Engineer", company: "LIONGATE" },
  description:
    "Alexandre Dembele is a DevOps and cloud security engineer based in Douala, Cameroon. He works with AWS, Kubernetes, Terraform and GitOps, and created OpenRisk, an open-source risk management platform.",
  email: "alexandredembele16@gmail.com",
  links: {
    github: "https://github.com/alex-dembele",
    linkedin: "https://www.linkedin.com/in/alexandre-dembele-devops/",
    x: "https://x.com/al3x_dembele",
    cv: "/CV_Alexandre_Dembele.pdf",
    source: "https://github.com/alex-dembele/portofolio-alex-dembele",
  },
  languages: [
    { name: "French", level: "native" },
    { name: "English", level: "intermediate, fluent in writing" },
  ],
  /** Set to a file in /public (e.g. { src: "/portrait.jpg", alt: "..." }) once a real photo exists. */
  portrait: null as null | { src: string; alt: string },
} as const;

/** Sections of the home page, in order. Used by the command menu. */
export const sections = [
  { id: "openrisk", label: "OpenRisk" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills and certifications" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
