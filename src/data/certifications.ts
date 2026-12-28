/**
 * Credentials with their public verification links.
 *
 * kind:
 *  - "Certification": exam-based, issued by a vendor or certification body.
 *  - "Skill badge": hands-on lab badge (e.g. Google Cloud Skills Boost).
 *  - "Course": completion of a course or learning path.
 */
export type CredentialKind = "Certification" | "Skill badge" | "Course";
export type CredentialDomain = "Cloud" | "Security" | "Infrastructure" | "Governance";

export interface Credential {
  name: string;
  issuer: string;
  kind: CredentialKind;
  domain: CredentialDomain;
  url: string;
  /** Shown first on the home page. */
  highlight?: boolean;
}

export const credentials: Credential[] = [
  {
    name: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    kind: "Certification",
    domain: "Cloud",
    url: "https://www.credly.com/badges/8edc48d4-62f8-4a5e-afc2-664bac2a7623/public_url",
    highlight: true,
  },
  {
    name: "Fortinet Certified Associate in Cybersecurity",
    issuer: "Fortinet",
    kind: "Certification",
    domain: "Security",
    url: "https://credly.com/badges/341c49e1-ee50-4198-9add-7d58af3c1032",
    highlight: true,
  },
  {
    name: "ISO/IEC 27001 Information Security Associate",
    issuer: "SkillFront",
    kind: "Certification",
    domain: "Governance",
    url: "https://www.skillfront.com/Badges/08130013406379",
    highlight: true,
  },
  {
    name: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet",
    kind: "Certification",
    domain: "Security",
    url: "https://www.credly.com/badges/2554ca84-9ebd-4f14-9529-bd10b8cc7735",
  },
  {
    name: "CTI Level Threat Intelligence Analyst",
    issuer: "arcX",
    kind: "Course",
    domain: "Security",
    url: "https://arcx.io/verify-certificate?id=57c66840dc18ac10768a1626185615127222065a&k=e52ae2e391e84596b27427863b951eab",
  },
  {
    name: "Certified Associate in Scrum Fundamentals",
    issuer: "SkillFront",
    kind: "Certification",
    domain: "Governance",
    url: "https://www.skillfront.com/Badges/79639064273882",
  },
  {
    name: "Build Infrastructure with Terraform",
    issuer: "Google Cloud Skills Boost",
    kind: "Skill badge",
    domain: "Cloud",
    url: "https://www.credly.com/badges/f0a0073b-59f4-452e-91d3-4fe4ffb93a30/public_url",
  },
  {
    name: "Build a Secure Google Cloud Network",
    issuer: "Google Cloud Skills Boost",
    kind: "Skill badge",
    domain: "Cloud",
    url: "https://www.credly.com/badges/4c026333-8a7f-4285-8ec1-a18ce5fc8693/public_url",
  },
  {
    name: "Implement Cloud Security Fundamentals",
    issuer: "Google Cloud Skills Boost",
    kind: "Skill badge",
    domain: "Cloud",
    url: "https://www.credly.com/badges/b329f6e0-d46d-45ea-8d83-aefa7f1a894a/public_url",
  },
  {
    name: "Implement Load Balancing on Compute Engine",
    issuer: "Google Cloud Skills Boost",
    kind: "Skill badge",
    domain: "Cloud",
    url: "https://www.credly.com/badges/34b17ac8-4d1d-4a9a-800c-eb1ced5ea5d5/public_url",
  },
  {
    name: "Introduction to Kubernetes (LFS158)",
    issuer: "The Linux Foundation",
    kind: "Course",
    domain: "Infrastructure",
    url: "https://www.credly.com/badges/1255106a-efbf-446e-bcd4-43b68b7a8540/public_url",
  },
  {
    name: "Cybersecurity Essentials (LFC108)",
    issuer: "The Linux Foundation",
    kind: "Course",
    domain: "Security",
    url: "https://www.credly.com/earner/earned/badge/02ea50e9-9e9b-408e-a46c-98141bc732c3",
  },
  {
    name: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    kind: "Course",
    domain: "Security",
    url: "https://www.credly.com/badges/2dad3f6a-b747-4f97-b5ad-04742e89f991/public_url",
  },
  {
    name: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    kind: "Course",
    domain: "Security",
    url: "https://www.credly.com/earner/earned/badge/b9225cd3-85ca-4276-9609-73c34d096e75",
  },
  {
    name: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    kind: "Course",
    domain: "Security",
    url: "https://www.credly.com/earner/earned/badge/c233ffe1-751b-4917-95b1-5ac8750b48ea",
  },
  {
    name: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    kind: "Course",
    domain: "Security",
    url: "https://www.credly.com/earner/earned/badge/2c3adafc-b094-416b-80a3-9f2862061e8c",
  },
  {
    name: "Network Technician Career Path",
    issuer: "Cisco Networking Academy",
    kind: "Course",
    domain: "Infrastructure",
    url: "https://www.credly.com/earner/earned/badge/8e2ee3bf-7de6-419b-9e06-faf45cbc3654",
  },
  {
    name: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    kind: "Course",
    domain: "Security",
    url: "https://www.credly.com/earner/earned/badge/85490e33-5538-4f25-ac25-4f1c8962d6dd",
  },
  {
    name: "CrowdSec Driven Cybersecurity",
    issuer: "CrowdSec Academy",
    kind: "Course",
    domain: "Security",
    url: "https://mycourse.app/CBjeBDzU0EJN9HTLX",
  },
  {
    name: "CrowdSec Threat Intelligence",
    issuer: "CrowdSec Academy",
    kind: "Course",
    domain: "Security",
    url: "https://mycourse.app/pkxOQWQe64w8DaWVQ",
  },
];

export const credentialKinds: CredentialKind[] = ["Certification", "Skill badge", "Course"];
