/**
 * Curated case studies. Every statement is taken from the project's repository
 * (README, file tree, releases) as of November 2026. Keep it that way: if a claim
 * cannot be pointed to in the repo, it does not belong here.
 *
 * `repo` is "owner/name" and is used to enrich the page with live GitHub data
 * (stars, last push). The page still renders if GitHub is unreachable.
 */

export type StatusTone = "active" | "live" | "reference";

export interface FlowStep {
  label: string;
  detail: string;
  tools: string[];
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: string;
  status: { label: string; tone: StatusTone };
  repo: string;
  demo?: { href: string; label: string };
  summary: string;
  /** One line for the project index on the home page. */
  short: string;
  role: string;
  stack: string[];
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  overview: string;
  problem: string;
  contribution: string[];
  architecture: { caption: string; steps: FlowStep[] };
  decisions: { title: string; body: string }[];
  tradeoffs: string[];
  state: { shipped: string[]; open?: string[] };
}

export const projects: Project[] = [
  {
    slug: "openrisk",
    short: "Risk register, assets, controls and financial quantification, self-hosted",
    title: "OpenRisk",
    kind: "Open-source risk management platform",
    year: "Since 2025",
    status: { label: "Active · v1.1.0 release candidates", tone: "active" },
    repo: "opendefender/OpenRisk",
    summary:
      "A self-hostable GRC platform: risk register, asset inventory, compliance controls and financial risk quantification in one place.",
    role: "Creator and main developer. Almost every commit in the repository is mine; the project lives under the OpenDefender organisation.",
    stack: ["Go", "Fiber", "PostgreSQL", "Redis", "React", "TypeScript", "Docker", "Helm", "GitHub Actions"],
    image: {
      src: "/work/openrisk-crq.png",
      width: 1192,
      height: 900,
      alt: "OpenRisk financial quantification dashboard showing annual expected loss, a P10 to P90 range and loss projections over five years.",
      caption: "Financial quantification view, running on OpenRisk's built-in demonstration dataset.",
    },
    overview:
      "OpenRisk replaces the risk spreadsheet with a platform that ties each risk to the assets it affects, the controls that mitigate it and the evidence behind those controls. It runs on a Go API, PostgreSQL and a React front end, and installs with a single script.",
    problem:
      "Risk registers often live in spreadsheets. They are disconnected from the infrastructure they describe, hard to audit and out of date as soon as something changes. The frameworks that matter to organisations in Central and West Africa (COBAC, BCEAO/UEMOA, ANTIC) are rarely available as ready-made control catalogues.",
    contribution: [
      "Designed and built the backend in Go with Fiber and GORM, organised around domain boundaries.",
      "Built the React 19 front end: risk register, mitigation tracking, dashboards and the guided onboarding.",
      "Wrote ten asset collectors (AWS, Azure, Google Cloud, Kubernetes, Docker, vCenter, Active Directory, Microsoft 365, GitHub, GitLab) plus an nmap-based agent for networks the platform cannot reach.",
      "Packaged it for self-hosting with Docker Compose and a Helm chart, with CI on GitHub Actions.",
    ],
    architecture: {
      caption: "From discovered assets to the reports a CISO or auditor reads.",
      steps: [
        {
          label: "Discover",
          detail:
            "Collectors pull assets from cloud, identity and code platforms; an on-premise agent scans private networks.",
          tools: ["AWS", "Azure", "GCP", "Kubernetes", "nmap agent"],
        },
        {
          label: "Model",
          detail:
            "Assets, risks, mitigations, controls and evidence are linked, so a risk's score follows the criticality of what it touches.",
          tools: ["Go", "Fiber", "GORM"],
        },
        {
          label: "Store",
          detail: "PostgreSQL holds the register and an append-only audit trail; Redis handles sessions and caching.",
          tools: ["PostgreSQL 16", "Redis"],
        },
        {
          label: "Quantify",
          detail:
            "Each risk gets a FAIR-style estimate (SLE, ARO, ALE, ROSI), simulated and presented in XAF or other currencies.",
          tools: ["Monte Carlo", "FAIR-lite"],
        },
        {
          label: "Report",
          detail: "Dashboards, compliance views and PDF reports for the people who sign off on risk.",
          tools: ["React 19", "Recharts", "PDF export"],
        },
      ],
    },
    decisions: [
      {
        title: "No default credentials, ever",
        body: "The installer generates the RS256 keypair and every secret, then prints a random 32-character admin password. Compose files refuse to start without their database and cache passwords. A security tool should not ship with admin123.",
      },
      {
        title: "SAML stays off until it is safe",
        body: "SAML endpoints exist but redirect to the login screen until signed assertions are verified. Shipping SSO that can be bypassed would be worse than not shipping it. OAuth2 (Google, GitHub, Microsoft Entra) is available in the meantime.",
      },
      {
        title: "Security in the core, not the paid tier",
        body: "Argon2id password hashing, AES-256-GCM for sensitive data at rest, JWT with a revocation list, per-IP and per-tenant rate limits, and an append-only audit log are all part of the AGPL edition.",
      },
      {
        title: "Regional frameworks as first-class catalogues",
        body: "COBAC R-2016/04 (45 controls), BCEAO/UEMOA payment systems (35) and Cameroon's ANTIC law (25) ship next to the usual standards. Each control cites the article it comes from.",
      },
    ],
    tradeoffs: [
      "The control descriptions are rewordings, not the regulatory text. The README says so and asks for review by a qualified professional before they are used in a real audit.",
      "The monthly CI job that installs OpenRisk on a fresh Ubuntu VM has not had a green run yet. The fixes are in pull request #328, and the flow was verified by hand on a clean stack in September 2026.",
      "Open-core licensing: AGPL for the core, a commercial licence for enterprise features, Apache-2.0 for the design system. It keeps the core free to self-host and funds the rest.",
    ],
    state: {
      shipped: [
        "Authentication, RBAC and API tokens",
        "Risk register, scoring, lifecycle and mitigation tracking",
        "Asset inventory with criticality and dependencies",
        "Compliance frameworks, controls, evidence and PDF reports",
        "Incident register, vulnerability management and asset discovery",
        "Financial risk quantification and vendor risk management (paid plans)",
      ],
      open: ["v1.1.0 is in release candidates (rc.8, October 2026).", "Green run for the self-host install job."],
    },
  },
  {
    slug: "aws-infrastructure-with-terraform",
    short: "VPC, EKS with Karpenter and Multi-AZ PostgreSQL, add-ons through ArgoCD",
    title: "AWS foundation with Terraform",
    kind: "Reference infrastructure",
    year: "2025",
    status: { label: "Reference implementation", tone: "reference" },
    repo: "alex-dembele/AWS-infrastructure-with-Terraform",
    summary:
      "A production-shaped AWS base in Terraform: private networking, EKS with Karpenter, Multi-AZ PostgreSQL, and every add-on delivered by ArgoCD.",
    role: "Sole author.",
    stack: ["Terraform", "AWS", "EKS", "Karpenter", "RDS", "ArgoCD", "cert-manager", "ExternalDNS"],
    overview:
      "The repository provisions the network, cluster and database with Terraform, then hands over to ArgoCD. From that point the cluster's add-ons are applications in Git, declared through an app-of-apps.",
    problem:
      "Environments built by hand in the AWS console drift, accumulate untracked security exceptions and are slow to rebuild. The goal was a base that can be read, reviewed and recreated from code.",
    contribution: [
      "Wrote the Terraform for the VPC, security groups, bastion, EKS cluster and RDS instance.",
      "Configured IRSA so pods receive scoped AWS permissions without stored access keys.",
      "Declared the cluster add-ons (AWS Load Balancer Controller, Karpenter, ExternalDNS, cert-manager, kube-prometheus-stack) as ArgoCD applications.",
    ],
    architecture: {
      caption: "Terraform builds the platform; ArgoCD keeps what runs on it in line with Git.",
      steps: [
        {
          label: "Network",
          detail:
            "VPC across two availability zones. Public subnets for load balancers and the bastion, private subnets for nodes and the database, NAT for outbound traffic.",
          tools: ["VPC", "NAT Gateway", "Security groups"],
        },
        {
          label: "Compute",
          detail:
            "Managed EKS control plane, a small system node group, and Karpenter for application nodes, including Spot and Graviton instances.",
          tools: ["EKS", "Karpenter"],
        },
        {
          label: "Data",
          detail: "PostgreSQL on RDS in Multi-AZ with a read replica, reachable only from the cluster's nodes.",
          tools: ["RDS PostgreSQL"],
        },
        {
          label: "Delivery",
          detail: "ArgoCD watches the repository; an app-of-apps deploys every add-on and application.",
          tools: ["ArgoCD", "Helm"],
        },
        {
          label: "Edge & ops",
          detail: "ALBs for ingress, Route 53 records, Let's Encrypt certificates and a Prometheus and Grafana stack.",
          tools: ["AWS LBC", "ExternalDNS", "cert-manager", "Prometheus"],
        },
      ],
    },
    decisions: [
      {
        title: "IRSA for every AWS permission",
        body: "Add-ons such as the load balancer controller and Karpenter authenticate through the cluster's OIDC provider. No long-lived access keys live in the cluster.",
      },
      {
        title: "Terraform stops at the cluster boundary",
        body: "Terraform owns AWS resources; ArgoCD owns what runs inside Kubernetes. Each tool keeps the state it is good at, and add-on upgrades become pull requests.",
      },
      {
        title: "Karpenter instead of a fixed node group",
        body: "Application capacity is provisioned on demand and can use Spot and ARM64 Graviton instances, which keeps idle cost down.",
      },
    ],
    tradeoffs: [
      "Terraform outputs (role ARNs, endpoints) are copied into the Kubernetes manifests by hand in step four. It is explicit, but it is a manual step that a future version should template.",
      "The S3 backend for Terraform state ships as an example file and must be enabled by whoever deploys it.",
    ],
    state: {
      shipped: [
        "Complete Terraform for VPC, EKS, RDS and bastion",
        "ArgoCD app-of-apps with six core add-ons",
        "Step-by-step deploy and teardown guide",
      ],
    },
  },
  {
    slug: "deployment-control-center",
    short: "Deploys by pull request, with approvals for staging and production",
    title: "Deployment Control Center",
    kind: "Internal platform tool",
    year: "2025",
    status: { label: "Built for NEXAH's delivery workflow", tone: "reference" },
    repo: "alex-dembele/deployment-control-center",
    summary:
      "A web front door to GitOps: pick a service, tag and environment, and the platform opens the pull request ArgoCD will deploy, with approvals for staging and production.",
    role: "Designed and built the backend and front end.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "Material UI", "WebSocket", "ArgoCD", "GitHub API"],
    overview:
      "GitOps keeps deployments auditable, but asking every developer to edit Helm values in the right environment repository is error-prone. This tool keeps Git as the source of truth and puts a guided interface in front of it.",
    problem:
      "With one GitOps repository per environment (dev, staging, prod), every deployment means editing Helm values and secrets by hand in the right place, and production approvals rely on convention rather than tooling.",
    contribution: [
      "FastAPI backend that validates input, generates Kubernetes secrets and Helm values, updates the ArgoCD ApplicationSet and opens the pull request.",
      "React interface with a deployment wizard, an approval queue and a paginated, filterable history.",
      "Live pull request and deployment status over WebSocket, rendered as a flow diagram.",
      "Slack and email notifications for pending, approved and rejected deployments.",
    ],
    architecture: {
      caption: "Every deployment still goes through Git; the tool only prepares and tracks it.",
      steps: [
        {
          label: "Request",
          detail: "A developer chooses a service, an image tag (suggested from Docker Hub) and an environment.",
          tools: ["React", "Docker Hub API"],
        },
        {
          label: "Prepare",
          detail:
            "The backend validates the input, renders values and secrets, and updates the ApplicationSet for that environment.",
          tools: ["FastAPI", "PostgreSQL"],
        },
        {
          label: "Propose",
          detail: "A pull request is opened on the environment repository and recorded in the database.",
          tools: ["GitHub API"],
        },
        {
          label: "Approve",
          detail: "Staging and production require an approval; reviewers are notified on Slack or by email.",
          tools: ["Slack", "SMTP"],
        },
        {
          label: "Sync",
          detail: "Once merged, ArgoCD reconciles the cluster. Status streams back to the interface.",
          tools: ["ArgoCD", "WebSocket"],
        },
      ],
    },
    decisions: [
      {
        title: "Pull requests, not direct cluster access",
        body: "The tool never applies manifests itself. It writes to Git and lets ArgoCD deploy, so the audit trail and rollback path stay the same as for any other change.",
      },
      {
        title: "Approvals only where they matter",
        body: "Development deploys go straight through. Staging and production wait for a reviewer, which keeps the fast path fast.",
      },
    ],
    tradeoffs: [
      "The backend detects Git conflicts and retries kubeconfig access rather than assuming a clean state, which adds code but avoids silent failures.",
      "Service definitions live in a Python template file, so adding a service is a code change.",
    ],
    state: {
      shipped: [
        "Deployment wizard, approvals and history",
        "WebSocket status updates",
        "Docker Compose setup for local development",
      ],
    },
  },
  {
    slug: "threat-detection-system",
    short: "CrowdSec bans an IP inside Kubernetes, AWS WAF blocks it at the edge",
    title: "Threat detection with CrowdSec and AWS WAF",
    kind: "Security reference setup",
    year: "2025",
    status: { label: "Reference implementation", tone: "reference" },
    repo: "alex-dembele/threat-detection-system",
    summary:
      "CrowdSec reads application logs inside Kubernetes, decides to ban an IP, and a bouncer pushes it to AWS WAF so the traffic stops at the edge.",
    role: "Sole author.",
    stack: ["CrowdSec", "AWS WAF", "Kubernetes", "Prometheus", "Grafana", "GitHub Actions"],
    overview:
      "A compact setup that adds behaviour-based detection to a Kubernetes application and moves the response out to the edge, where blocking is cheapest.",
    problem:
      "Brute force, vulnerability scans and credential stuffing reach the application before anything notices. Blocking inside the cluster still spends cluster resources on the attacker.",
    contribution: [
      "Kubernetes manifests for a sample application and the CrowdSec agent and local API.",
      "Configuration script for the AWS WAF bouncer and the WAF rules.",
      "Prometheus scrape configuration and a Grafana dashboard for CrowdSec decisions, deployed through GitHub Actions.",
    ],
    architecture: {
      caption: "Detection happens next to the logs; enforcement happens at the edge.",
      steps: [
        { label: "Attack", detail: "A client starts brute-forcing or scanning the application.", tools: ["Ingress"] },
        {
          label: "Detect",
          detail: "The CrowdSec agent parses the logs against known attack scenarios.",
          tools: ["CrowdSec agent"],
        },
        { label: "Decide", detail: "The local API turns the signal into a ban decision.", tools: ["CrowdSec LAPI"] },
        {
          label: "Block",
          detail: "The bouncer adds the IP to an AWS WAF IP set in front of the load balancer.",
          tools: ["AWS WAF"],
        },
        {
          label: "Observe",
          detail: "Decisions and alerts appear on a Grafana dashboard.",
          tools: ["Prometheus", "Grafana"],
        },
      ],
    },
    decisions: [
      {
        title: "Enforce at the edge",
        body: "Blocking in AWS WAF stops the request before it reaches the cluster, rather than spending pods and bandwidth on rejecting it.",
      },
    ],
    tradeoffs: [
      "It is intentionally small: eight files, one sample app. It shows the wiring rather than a hardened production rollout.",
      "The README maps the setup to ISO 27001 controls A.12.1.2, A.14.2.1 and A.16.1.7.",
    ],
    state: { shipped: ["Manifests, bouncer script, WAF rules", "Grafana dashboard and CI workflow"] },
  },
  {
    slug: "disaster-recovery-pipeline",
    short: "Velero backups on EKS, AKS and GKE, restored through ArgoCD",
    title: "Multi-cloud disaster recovery",
    kind: "Resilience reference setup",
    year: "2025",
    status: { label: "Reference implementation", tone: "reference" },
    repo: "alex-dembele/disaster-recovery-pipeline",
    summary:
      "Identical clusters on EKS, AKS and GKE, Velero backups to each cloud's object storage, and ArgoCD to bring applications back on whichever cloud is healthy.",
    role: "Sole author.",
    stack: ["Terraform", "EKS", "AKS", "GKE", "Velero", "ArgoCD", "GitHub Actions"],
    overview:
      "A disaster recovery plan that exists as code rather than as a document: the target clusters, the backups and the restore path are all in the repository.",
    problem:
      "A regional outage or an accidental namespace deletion turns into days of downtime when recovery depends on a procedure nobody has run.",
    contribution: [
      "Terraform for networking and the three managed clusters.",
      "Velero values for AWS, Azure and GCP, with an IAM role script for secretless access on AWS.",
      "A backup test script, a small chaos script and a CI workflow to exercise the setup.",
    ],
    architecture: {
      caption: "Back up everywhere, restore anywhere, let GitOps re-converge.",
      steps: [
        {
          label: "Provision",
          detail: "One Terraform configuration creates matching clusters on three clouds.",
          tools: ["Terraform"],
        },
        {
          label: "Back up",
          detail: "Velero schedules backups of volumes and objects to S3, Blob Storage and GCS.",
          tools: ["Velero"],
        },
        {
          label: "Break",
          detail: "A chaos script deletes a random application pod to check that the platform recovers.",
          tools: ["chaos-monkey.sh"],
        },
        {
          label: "Restore",
          detail: "Velero restores state on the healthy cluster; ArgoCD re-syncs the applications.",
          tools: ["Velero", "ArgoCD"],
        },
      ],
    },
    decisions: [
      {
        title: "Secretless backup credentials",
        body: "Velero uses IAM Roles for Service Accounts on AWS and Workload Identity on Azure and GCP, so no cloud keys sit in the clusters.",
      },
    ],
    tradeoffs: [
      "The Prometheus and Grafana manifests are placeholders, so RTO and RPO are not yet measured by the pipeline itself.",
      "Running three managed clusters is expensive; this is a design to study and adapt, not something to leave running.",
    ],
    state: {
      shipped: ["Terraform for EKS, AKS and GKE", "Velero configuration per cloud", "Backup test and chaos scripts"],
      open: ["Real monitoring of backup success and recovery times"],
    },
  },
];

/** Smaller projects shown in the index, without a case-study page. */
export interface ProjectNote {
  title: string;
  repo: string;
  summary: string;
  short: string;
  stack: string[];
  year: string;
}

export const projectNotes: ProjectNote[] = [
  {
    title: "SSL Certs Monitor",
    short: "Certificate expiry and validity across many domains, with email alerts",
    repo: "nexahub/ssl-certs-monitor",
    summary: "Tracks TLS certificate expiry and validity across many domains, with a dashboard and email alerts.",
    stack: ["Python", "FastAPI", "TypeScript", "Docker"],
    year: "2026",
  },
  {
    title: "Kubernetes multi-cloud deployment",
    short: "dev, staging and prod synced by ArgoCD to clusters on AWS, GCP and Azure",
    repo: "alex-dembele/k8s-multi-cloud-deployment",
    summary:
      "dev, staging and prod environments synced by ArgoCD to clusters on one or several clouds, with Prometheus and Grafana per environment.",
    stack: ["Kubernetes", "ArgoCD", "Prometheus", "Grafana"],
    year: "2025",
  },
  {
    title: "Mail server on Kubernetes",
    short: "Self-hosted mail with a Flask admin interface, still in progress",
    repo: "alex-dembele/secure-mail-server",
    summary:
      "Work in progress: a mail platform for Kubernetes. The Postfix service, MySQL schema and multi-arch Docker build are in place; Dovecot, Rspamd and the Helm chart come next.",
    stack: ["Python", "Flask", "Postfix", "MySQL", "Docker", "Kubernetes"],
    year: "Since 2025",
  },
  {
    title: "AWS GitOps infrastructure",
    short: "VPC, EKS and IAM in Terraform for a separate GitOps repository",
    repo: "alex-dembele/aws-gitops-infrastructure",
    summary: "VPC, EKS and IAM in Terraform, built to support a separate GitOps applications repository.",
    stack: ["Terraform", "AWS", "EKS"],
    year: "2026",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function repoUrl(repo: string) {
  return `https://github.com/${repo}`;
}
