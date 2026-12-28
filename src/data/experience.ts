/**
 * Sources: CV of October 2026. The 40% deployment-time figure comes from the GitHub profile
 * README and the previous site; the CV does not mention it. Nothing here should be added without a source.
 */
export interface Experience {
  company: string;
  role: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null; // null = current
  kind: "Full-time" | "Internship";
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: Experience[] = [
  {
    company: "LIONGATE",
    role: "DevOps Engineer",
    location: "Douala, Cameroon",
    start: "2026-08",
    end: null,
    kind: "Full-time",
    summary: "Delivery pipelines, containerised workloads and highly available cloud infrastructure for business-critical services.",
    highlights: [
      "Design, build and maintain the CI/CD pipelines, to ship faster and with less deployment risk.",
      "Deploy and run containerised applications on Kubernetes and Docker.",
      "Automate provisioning and configuration with Terraform, and keep environments consistent.",
      "Monitor application health, system performance and infrastructure metrics.",
      "Enforce IAM policies and harden deployments.",
      "Work with other teams to smooth releases and cut manual operations.",
      "Optimise cloud costs and design for high availability.",
    ],
    stack: ["AWS", "Kubernetes", "Docker", "Terraform", "Helm", "GitHub Actions"],
  },
  {
    company: "NEXAH",
    role: "System Administrator",
    location: "Douala, Cameroon",
    start: "2023-04",
    end: "2026-07",
    kind: "Full-time",
    summary: "Owned the AWS infrastructure end to end (EC2, VPC, RDS, IAM, S3) and moved production onto Kubernetes.",
    highlights: [
      "Led the migration from EC2 to Kubernetes on EKS, using Terraform, Helm and ArgoCD.",
      "Automated delivery with GitHub Actions deploying to Kubernetes, cutting deployment time by 40%.",
      "Reduced cloud costs by 15% through container optimisation and FinOps practices.",
      "Hardened access with IAM policies, IPSec VPN and network segmentation; set up Prometheus and Grafana for production workloads.",
      "Took part in incident response, threat detection and internal SOC work.",
    ],
    stack: ["AWS", "EKS", "Terraform", "Helm", "ArgoCD", "GitHub Actions", "Prometheus", "Grafana"],
  },
  {
    company: "COMETAL",
    role: "IT Intern",
    location: "Douala, Cameroon",
    start: "2021-11",
    end: "2022-01",
    kind: "Internship",
    summary: "Day-to-day administration of the company's Windows Server estate.",
    highlights: [
      "Administered and maintained Windows Server machines.",
      "Managed backups and monitored system performance.",
    ],
    stack: ["Windows Server", "Backups", "Monitoring"],
  },
  {
    company: "SAUNYA Cosmetics",
    role: "Network Administrator Intern",
    location: "Douala, Cameroon",
    start: "2020-11",
    end: "2021-10",
    kind: "Internship",
    summary: "First infrastructure role: building the on-premise platform from the rack up.",
    highlights: [
      "Set up a small datacenter with rack servers and a Proxmox cluster.",
      "Deployed a private OpenStack cloud on top of it.",
      "Installed and configured a pfSense captive portal for network access.",
    ],
    stack: ["OpenStack", "Proxmox", "pfSense", "Linux"],
  },
];

export const education = [
  {
    degree: "Bachelor's degree, Network Administration & Security",
    school: "Institut Universitaire de la Côte (IUC)",
    period: "2021 to 2022",
  },
  {
    degree: "BTS, Network & Security",
    school: "ISTAMA",
    period: "2019 to 2021",
  },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${months[m - 1]} ${y}`;
}
