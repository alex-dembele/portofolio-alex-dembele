/**
 * Skills grouped by engineering domain. Tools come from the CV; `evidence` points to
 * the work on this site that shows them in use. No levels or percentages on purpose.
 */
export interface Domain {
  id: string;
  title: string;
  description: string;
  tools: string[];
  evidence: { label: string; href: string }[];
}

export const domains: Domain[] = [
  {
    id: "cloud",
    title: "Cloud & infrastructure",
    description:
      "I ran a company's production AWS infrastructure for three years. Before that I deployed a private OpenStack cloud.",
    tools: [
      "AWS (EC2, VPC, RDS, IAM, S3, EKS)",
      "Google Cloud",
      "Azure",
      "Kubernetes",
      "Docker",
      "OpenStack",
    ],
    evidence: [
      { label: "AWS foundation with Terraform", href: "/projects/aws-infrastructure-with-terraform" },
      { label: "EC2 to EKS migration at NEXAH", href: "/#experience" },
    ],
  },
  {
    id: "delivery",
    title: "DevOps & delivery",
    description:
      "Infrastructure written as code, deployments driven from Git, and CI/CD pipelines that build and ship containers.",
    tools: ["Terraform", "Helm", "ArgoCD", "GitHub Actions", "GitOps", "Bash", "Python", "Go"],
    evidence: [
      { label: "Deployment Control Center", href: "/projects/deployment-control-center" },
      { label: "Multi-cloud disaster recovery", href: "/projects/disaster-recovery-pipeline" },
    ],
  },
  {
    id: "security",
    title: "Security",
    description:
      "IAM hardening, vulnerability management and incident response, plus the governance side through OpenRisk and ISO 27001.",
    tools: ["IAM hardening", "Vulnerability management", "Threat intelligence", "Incident response", "IPSec VPN", "CrowdSec", "AWS WAF", "ISO/IEC 27001"],
    evidence: [
      { label: "OpenRisk", href: "/projects/openrisk" },
      { label: "Threat detection with CrowdSec", href: "/projects/threat-detection-system" },
    ],
  },
  {
    id: "network",
    title: "Network & systems",
    description: "LAN and WAN administration, firewalls and servers, from the rack to the captive portal.",
    tools: ["LAN/WAN", "Cisco", "pfSense", "Linux", "Windows Server", "Proxmox"],
    evidence: [{ label: "The datacenter built at SAUNYA", href: "/#experience" }],
  },
  {
    id: "observability",
    title: "Observability & cost",
    description: "Monitoring production workloads with Prometheus and Grafana, and keeping cloud costs under control.",
    tools: ["Prometheus", "Grafana", "Cloud cost optimisation"],
    evidence: [{ label: "−15% cloud costs at NEXAH", href: "/#experience" }],
  },
];
