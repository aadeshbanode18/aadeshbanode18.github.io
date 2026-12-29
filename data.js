// Portfolio data sourced from https://aadeshbanode18.github.io/
export const PORTFOLIO = {
  profile: {
    name: "Aadesh Banode",
    initials: "AB",
    role: "Software Design Engineer (SDE-1)",
    company: "Masycoda Solutions Pvt. Ltd.",
    location: "Nagpur, India",
    photo: "./photo.jpg",
    resumeUrl: "https://aadeshbanode18.github.io/Aadesh_Banode_Resume.pdf",
    portfolioUrl: "https://aadeshbanode18.github.io/",
    github: "https://github.com/aadeshbanode18",
    linkedin: "https://www.linkedin.com/in/aadesh-banode-665348247",
    email: "aadeshbanode18@gmail.com",
    gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=aadeshbanode18%40gmail.com",
    phone: "+91 85300 70442",
    phoneHref: "tel:+918530070442",
    headline: "building enterprise Power Platform, PCF and AI integration solutions",
    subtitle: "Software Design Engineer | Microsoft Power Platform | Custom PCF | React & TypeScript | Enterprise AI Integration",
    summary:
      "Software Design Engineer with 1+ years of experience developing enterprise applications, workflow automation, business intelligence solutions and custom integrations using Microsoft Power Platform and modern frontend technologies. My work spans Canvas Apps, Power Automate, SQL Server and SharePoint integration, Power BI, and a custom React and TypeScript PCF control with Entra ID authentication for a Copilot Studio agent.",
    aboutLead:
      "I work with business stakeholders to turn how a process runs today into a tested Microsoft solution, then keep it healthy in production.",
    stats: [
      { value: "1+", label: "Years Experience" },
      { value: "4", label: "Microsoft Certs" },
      { value: "3", label: "Flagship Case Studies" },
      { value: "8+", label: "Shipped Builds" },
    ],
    pillars: [
      {
        code: "01",
        title: "Build & Integrate",
        text: "Canvas Apps, Power Automate flows and SQL Server to SharePoint integration for business processes.",
      },
      {
        code: "02",
        title: "Extend with Code",
        text: "Custom React and TypeScript PCF controls, Microsoft Entra ID and MSAL sign-in, and Copilot Studio integration.",
      },
      {
        code: "03",
        title: "Manage & Migrate",
        text: "SharePoint Online sites, permissions and metadata, with validated ShareGate migrations.",
      },
      {
        code: "04",
        title: "Report",
        text: "Power BI reports and dashboards on SQL and Dataverse data, with DAX, Power Query and data modelling.",
      },
    ],
    workflowDemo: {
      filename: "approval-workflow.flow",
      caption:
        "Illustration of the approval and document workflow project, including error handling and monitoring.",
      steps: [
        { name: "Trigger", detail: "A request comes in from SharePoint" },
        { name: "Notify", detail: "Approver is notified through Outlook" },
        { name: "Escalate", detail: "Pending approvals are escalated" },
        { name: "Track", detail: "Status is recorded and monitored" },
      ],
    },
  },

  experience: [
    {
      period: "Aug 2025 – Present",
      role: "Software Design Engineer (SDE-1)",
      company: "Masycoda Solutions Pvt. Ltd.",
      location: "Nagpur, India",
      areas: [
        {
          id: "automation",
          title: "Business process automation and integration",
          summary:
            "Delivered approval, notification, document and data-synchronisation processes as maintainable Power Platform solutions.",
          bullets: [
            "Built, deployed and maintained cloud and desktop flows alongside Canvas and Model-Driven apps.",
            "Structured model-driven solutions with Dataverse tables, forms, views, business rules and dashboards.",
            "Connected processes across SharePoint, Outlook, SQL Server and REST APIs.",
            "Built a scheduled Power Automate flow that synchronises SQL Server data into SharePoint through the SharePoint REST API, and investigated duplicate-record and time-zone issues in it.",
          ],
          related: "Bin Count & Warehouse Inventory case study",
          tags: [
            "Power Apps (Canvas & Model-Driven)",
            "Power Automate (Cloud & Desktop)",
            "Dataverse",
            "SharePoint Online",
            "REST APIs",
            "SQL Server",
            "Power Fx",
          ],
        },
        {
          id: "pcf",
          title: "Custom PCF controls, React and TypeScript",
          summary:
            "Built a reusable chat control that embeds a Copilot Studio agent in three Canvas Apps, with Microsoft Entra ID sign-in.",
          bullets: [
            "Developed a custom Power Apps Component Framework control in React and TypeScript, including the manifest, lifecycle and input and output properties.",
            "Implemented MSAL Browser authentication with silent token acquisition, single sign-on and a popup fallback.",
            "Integrated an existing Copilot Studio agent through the Copilot Studio SDK, with conversation handling and multiple file attachments.",
            "Built and deployed the control with npm and the Power Platform CLI, resolved Windows build and packaging issues, and integrated it into the NC, TX and MN Canvas Apps.",
          ],
          related: "Enterprise Copilot Integration case study",
          tags: [
            "React",
            "TypeScript",
            "JavaScript",
            "Power Apps Component Framework (PCF)",
            "Microsoft Entra ID",
            "MSAL",
            "OAuth 2.0 delegated access (concepts)",
            "Microsoft Copilot Studio",
            "Custom Copilot integrations",
            "Embedded AI experiences",
            "Power Platform CLI (pac)",
            "npm",
            "PCF build & packaging",
          ],
        },
        {
          id: "reporting",
          title: "Operational and business reporting",
          summary:
            "Turned SQL and Dataverse data into KPI dashboards and enterprise reports for operational and business reporting.",
          bullets: [
            "Designed data models and wrote DAX measures behind the KPIs.",
            "Built interactive Power BI visualizations for operational and business reporting.",
            "Investigated source data, modelled it and supported an enterprise Power BI reporting solution for a US-based Oil & Gas company, and built Power BI reporting over warehouse bin-count and findings data.",
          ],
          related: "Operating LOS & Bin Count case studies",
          tags: [
            "Power BI",
            "DAX",
            "Power Query",
            "Data Modeling",
            "SQL Server",
            "Dataverse",
          ],
        },
        {
          id: "sharepoint",
          title: "SharePoint Online and migration",
          summary: "Moved content with ShareGate and verified data integrity after migration.",
          bullets: [
            "Developed and maintained sites, lists, document libraries, metadata and permissions.",
            "Ran post-migration validation, UAT and data-integrity checks.",
          ],
          tags: [
            "SharePoint Online",
            "Lists & Libraries",
            "Site Management",
            "Permission Management",
            "Metadata",
            "Document Management",
            "SharePoint Migration",
            "ShareGate",
            "UAT",
          ],
        },
        {
          id: "alm",
          title: "Release management and production reliability",
          summary:
            "3-stage ALM: Promoted managed solutions through Development, Test and Production environments.",
          bullets: [
            "Implemented Power Platform ALM using managed solutions.",
            "Traced workflow, synchronisation and application issues to root cause and supported production delivery.",
          ],
          tags: [
            "Power Platform Solutions",
            "ALM",
            "Managed Solutions",
            "Environment Management",
            "Debugging",
            "Root Cause Analysis",
            "Production Support",
          ],
        },
        {
          id: "fabric",
          title: "Data engineering on Azure and Fabric",
          summary: "Developed pipelines that ingest and transform data for Lakehouse workflows.",
          bullets: [
            "Built ingestion and transformation pipelines with Azure Data Factory and Microsoft Fabric.",
            "Worked with Lakehouse and OneLake-based workflows.",
          ],
          tags: ["Azure Data Factory", "Microsoft Fabric", "Fabric Lakehouse", "OneLake"],
        },
        {
          id: "copilot",
          title: "Copilot agents",
          summary: "Designed and implemented agents that automate user interactions and business processes.",
          bullets: [
            "Integrated Copilot capabilities with Power Platform solutions, including embedding an existing Copilot Studio agent in Canvas Apps.",
          ],
          tags: ["Microsoft Copilot Studio"],
        },
        {
          id: "delivery",
          title: "Requirements to delivery",
          summary:
            "Translated business processes into tested technical solutions with stakeholders on client-facing enterprise projects.",
          bullets: [
            "Gathered requirements, performed testing and delivered enterprise Microsoft solutions using Agile and SDLC practices.",
          ],
          tags: ["Agile", "SDLC"],
        },
      ],
    },
  ],

  skills: [
    {
      group: "Microsoft Power Platform",
      tier: "Core",
      items: [
        "Power Apps (Canvas & Model-Driven)",
        "Power Automate (Cloud & Desktop)",
        "Dataverse",
        "SharePoint Online",
        "Power Fx",
        "Power Platform Solutions",
        "Power Apps Component Framework (PCF)",
      ],
    },
    {
      group: "Frontend Engineering",
      tier: "Core",
      items: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    },
    {
      group: "Data & Business Intelligence",
      tier: "Core",
      items: ["Power BI", "DAX", "Power Query", "SQL Server", "Data Modeling"],
    },
    {
      group: "Authentication & Identity",
      tier: "Core",
      items: ["Microsoft Entra ID", "MSAL", "OAuth 2.0 delegated access (concepts)"],
    },
    {
      group: "Copilot & AI Integration",
      tier: "Core",
      items: [
        "Microsoft Copilot Studio",
        "Custom Copilot integrations",
        "Embedded AI experiences",
      ],
    },
    {
      group: "Development & Deployment",
      tier: "Core",
      items: [
        "Power Platform CLI (pac)",
        "npm",
        "PCF build & packaging",
        "Environment Management",
        "Git",
        "VS Code",
      ],
    },
    {
      group: "Microsoft 365 & SharePoint",
      tier: "Applied",
      items: [
        "Lists & Libraries",
        "Site Management",
        "Permission Management",
        "Metadata",
        "Document Management",
        "SharePoint Migration",
        "ShareGate",
        "REST APIs",
      ],
    },
    {
      group: "Engineering Practices",
      tier: "Applied",
      items: [
        "Agile",
        "SDLC",
        "ALM",
        "Debugging",
        "Root Cause Analysis",
        "UAT",
        "Production Support",
      ],
    },
    {
      group: "Also Worked With",
      tier: "Familiarity",
      items: [
        "Azure Data Factory",
        "Microsoft Fabric",
        "Fabric Lakehouse",
        "OneLake",
        "Dynamics 365 CRM",
        "Power Pages",
        "AI Builder",
        "Managed Solutions",
        "CI/CD",
        "Unit Testing",
        "JSON",
        "Postman",
        "Python",
        "C++",
        "PL/SQL",
      ],
    },
  ],

  projects: [
    {
      id: "los",
      featured: true,
      codeName: "OP: BLACK GOLD",
      title: "Operating LOS Power BI Reporting Solution",
      role: "Power BI Developer, primary technical developer",
      industry: "US-based Oil & Gas company",
      reward: "$45,000",
      description:
        "Enterprise financial and operational reporting for a US-based Oil & Gas company. Primary technical developer from database investigation and data modelling to DAX, report development and production support.",
      problem:
        "Financial and operational data for Lease Operating Statements (LOS) was scattered across SQL databases, SharePoint, and Excel, with complex fund/well mappings and legacy report discrepancies.",
      built:
        "Investigated source tables, designed the star-schema data model, authored DAX measures, built interactive LOS/revenue/expense/CAPEX reports with Activity Month & Accounting Date filtering, and supported production.",
      result:
        "Delivered one dependable Power BI reporting solution reconciled directly against legacy reports for finance and operations teams.",
      highlights: [
        "Lease Operating Statement (LOS), revenue, expense and CAPEX reporting by fund, well and region.",
        "Brought together distributed data held in databases, SharePoint and Excel.",
        "Activity Month & Accounting Date filtering, product-level analysis and reconciliation against legacy Power BI reports.",
        "Complex fund & well mapping, troubleshooting, performance investigation and production support.",
      ],
      pipeline: ["Investigate", "Model", "DAX", "Report", "Support"],
      tags: ["Power BI", "DAX", "Power Query", "SQL", "SharePoint Online", "Excel"],
      url: "https://aadeshbanode18.github.io/operating-los-case-study.html",
      cta: "View Case Study",
    },
    {
      id: "bincount",
      featured: true,
      codeName: "OP: WAREHOUSE RUN",
      title: "Bin Count & Warehouse Inventory Management Solution",
      role: "Power Platform Developer / Software Developer",
      industry: "US-based beverage manufacturing (MN, TX, NC)",
      reward: "$52,000",
      description:
        "Power Platform inventory counting, discrepancy management and warehouse findings automation for a US-based beverage manufacturing company. Power Apps, scheduled SQL Server to SharePoint sync, SharePoint REST API and Power BI reporting.",
      problem:
        "Warehouse teams across Minnesota, Texas, and North Carolina needed a consistent digital way to record physical bin counts against system quantities and resolve inventory findings.",
      built:
        "Built Canvas Apps in Power Fx, a scheduled Power Automate flow syncing SQL Server to SharePoint via REST API (resolving duplicate-record & timezone issues), plus Power BI bin-count dashboards.",
      result:
        "Unified physical counting, discrepancy tracking, corrective-action lifecycles, and operational reporting across three US manufacturing regions.",
      highlights: [
        "Physical bin count capture compared against live system inventory across MN, TX & NC sites.",
        "Warehouse Findings & Actions lifecycle tracking for inventory issues and corrective actions.",
        "Scheduled Power Automate sync from SQL Server into SharePoint via SharePoint REST API, including duplicate & timezone fixes.",
        "Power BI performance dashboards powered by Power Query and DAX.",
      ],
      pipeline: ["SQL Server", "Power Automate", "SharePoint", "Power Apps", "Power BI"],
      tags: ["Power Apps", "Power Automate", "SQL Server", "SharePoint REST API", "Power BI", "DAX"],
      url: "https://aadeshbanode18.github.io/bin-count-case-study.html",
      cta: "View Case Study",
    },
    {
      id: "copilot-pcf",
      featured: true,
      codeName: "OP: NEON COPILOT",
      title: "Enterprise Copilot Integration: Custom PCF Component",
      role: "Software Design Engineer, Power Platform & custom components",
      industry: "US-based beverage manufacturing (NC, TX, MN)",
      reward: "$60,000",
      description:
        "A reusable React and TypeScript PCF control that embeds an existing Copilot Studio agent in three enterprise Canvas Apps, with Microsoft Entra ID and MSAL authentication, multi-file attachments and Power Platform CLI deployment.",
      problem:
        "Users across three state-specific Canvas Apps (NC, TX, MN) needed seamless access to the organization's existing Copilot Studio agent with secure sign-in and multi-file attachments.",
      built:
        "Engineered a single reusable React & TypeScript PCF component with MSAL Browser Entra ID auth (SSO + silent tokens + popup fallback), Copilot Studio SDK integration, and multi-file attachments deployed via pac CLI.",
      result:
        "One maintainable AI chat control embedded across all three enterprise Canvas Apps without replacing the organization's existing agent.",
      highlights: [
        "Single reusable custom PCF control deployed across three state-specific Canvas Apps (NC, TX, MN).",
        "MSAL Browser auth with Microsoft Entra ID, silent token acquisition, SSO and popup fallback.",
        "Integrated existing Copilot Studio agent via SDK with conversation state and multi-file attachments.",
        "Packaged with npm and Power Platform CLI (pac), resolving Windows build and packaging issues.",
      ],
      pipeline: ["Authenticate", "Converse", "Attach", "Deploy", "Integrate"],
      tags: ["PCF", "React", "TypeScript", "Copilot Studio", "Entra ID", "MSAL"],
      url: "https://aadeshbanode18.github.io/copilot-integration-case-study.html",
      cta: "View Case Study",
    },
    {
      id: "sp-migration",
      featured: false,
      codeName: "SIDE JOB 01",
      title: "SharePoint Online Migration",
      role: "SharePoint & Migration Specialist",
      reward: "$18,000",
      description:
        "Migrated enterprise sites, libraries, lists, metadata, permissions and documents. Validated before and after the move and optimized the information architecture.",
      pipeline: ["Pre-validate", "Migrate", "Post-validate", "UAT"],
      tags: ["SharePoint Online", "ShareGate"],
    },
    {
      id: "ems-power",
      featured: false,
      codeName: "SIDE JOB 02",
      title: "Employee Management System",
      role: "Power Platform Developer",
      reward: "$15,000",
      description:
        "One Canvas App for employee onboarding, leave and profile management, with role-based access over structured data.",
      pipeline: ["Onboarding", "Leave", "Profiles"],
      tags: ["Power Apps", "Dataverse", "SharePoint", "Power Automate"],
    },
    {
      id: "approval-flow",
      featured: false,
      codeName: "SIDE JOB 03",
      title: "Automated Approval & Document Workflow",
      role: "Automation Engineer",
      reward: "$16,500",
      description:
        "Automated approvals with notifications, escalation and status tracking, backed by error handling and workflow monitoring.",
      pipeline: ["Notify", "Escalate", "Track", "Monitor"],
      tags: ["Power Automate", "SharePoint", "Outlook"],
    },
    {
      id: "sales-bi",
      featured: false,
      codeName: "SIDE JOB 04",
      title: "Sales Analytics Dashboard",
      role: "Power BI Developer",
      reward: "$21,000",
      description:
        "Interactive KPI dashboards with drill-through reports for operational decisions, built on DAX measures and optimized data models.",
      pipeline: ["SQL", "Data model", "DAX", "Drill-through"],
      tags: ["Power BI", "SQL", "DAX"],
    },
    {
      id: "ems-java",
      featured: false,
      codeName: "SIDE JOB 05",
      title: "Employee Management System (Java Full Stack)",
      role: "Full Stack Developer",
      reward: "$14,000",
      description:
        "A full-stack Java project for employee management, with the source code published on GitHub.",
      pipeline: ["Backend", "Frontend", "CRUD"],
      tags: ["Java", "Full Stack"],
      url: "https://github.com/aadeshbanode18/Employee-Management-System-Java-Full-Stack-",
      cta: "GitHub Repo",
    },
  ],

  certifications: [
    {
      code: "PL-400",
      issuer: "Microsoft Certified",
      title: "Power Platform Developer Associate",
      url: "https://learn.microsoft.com/en-us/users/aadeshbanode-2046/credentials/certification/power-platform-developer-associate?tab=credentials-tab",
    },
    {
      code: "PL-300",
      issuer: "Microsoft Certified",
      title: "Power BI Data Analyst Associate",
      url: "https://learn.microsoft.com/en-us/users/aadeshbanode-2046/credentials/certification/data-analyst-associate?tab=credentials-tab",
    },
    {
      code: "AB-100",
      issuer: "Microsoft Certified",
      title: "Agentic AI Business Solutions Architect",
      url: "https://learn.microsoft.com/en-us/users/aadeshbanode-2046/credentials/certification/agentic-ai-business-solutions-architect?tab=credentials-tab",
    },
    {
      code: "DP-600",
      issuer: "Microsoft Certified",
      title: "Fabric Analytics Engineer Associate",
      url: "https://learn.microsoft.com/en-us/users/aadeshbanode-2046/credentials/certification/fabric-analytics-engineer-associate?tab=credentials-tab",
    },
  ],

  appliedSkills: ["Build Apps with Microsoft Power Platform"],

  securityAndInternships: [
    "Zero Trust Certified Associate (ZTCA)",
    "Zscaler Cybersecurity Fundamentals",
    "AWS Cloud Virtual Internship",
    "Google AI-ML Virtual Internship",
    "Palo Alto Networks Cybersecurity Virtual Internship",
  ],

  education: [
    {
      period: "2022 – 2025",
      degree: "B.Tech, Computer Science (Cyber Security)",
      institution: "Shri Ramdeobaba College of Engineering and Management, Nagpur",
      meta: "CGPA 7.8 / 10",
    },
    {
      period: "2019 – 2022",
      degree: "Diploma, Electrical Engineering",
      institution: "Government Polytechnic, Nagpur",
      meta: "Engineering Foundation",
    },
  ],
};

// Interactive Vice City map districts / mission beacons
export const MISSION_BEACONS = [
  {
    id: "brief",
    letter: "H",
    name: "Ocean View Hotel",
    district: "Ocean Drive",
    label: "ABOUT SAFEHOUSE",
    weaponSlot: "PROFILE",
    color: "#ff3fa4",
    x: 1580,
    y: 1200,
    reward: 5000,
    summary: "Aadesh Banode — SDE-1 dossier, portrait & workflow demo",
  },
  {
    id: "empire",
    letter: "M",
    name: "Masycoda Tower",
    district: "Downtown Financial",
    label: "EXPERIENCE HQ",
    weaponSlot: "SDE-1",
    color: "#22e5ff",
    x: 920,
    y: 520,
    reward: 7500,
    summary: "Masycoda Solutions (Aug 2025 – Present) · 8 role pillars",
  },
  {
    id: "missions",
    letter: "P",
    name: "Vice Film Studios",
    district: "Little Havana Tech",
    label: "PROJECTS & CASES",
    weaponSlot: "MISSIONS",
    color: "#ffd166",
    x: 920,
    y: 1200,
    reward: 10000,
    summary: "3 flagship enterprise case studies & 5 shipped builds",
  },
  {
    id: "arsenal",
    letter: "A",
    name: "Ammu-Dev Armory",
    district: "Washington Strip",
    label: "TECH STACK",
    weaponSlot: "PCF/BI",
    color: "#ff7a59",
    x: 420,
    y: 860,
    reward: 5000,
    summary: "Core, Applied & Familiarity loadout — click skills to filter",
  },
  {
    id: "stats",
    letter: "C",
    name: "Starfish Academy",
    district: "Starfish Island",
    label: "CERTS & EDU",
    weaponSlot: "PL-400",
    color: "#a855f7",
    x: 1580,
    y: 520,
    reward: 6500,
    summary: "PL-400, PL-300, AB-100, DP-600 + B.Tech RCOEM Nagpur",
  },
  {
    id: "payphone",
    letter: "T",
    name: "Malibu Payphone",
    district: "Vice Beach North",
    label: "CONTACT LINE",
    weaponSlot: "COMMS",
    color: "#59f08a",
    x: 1860,
    y: 860,
    reward: 4000,
    summary: "Email, phone, LinkedIn, GitHub & Resume link",
  },
];

// Collectible neon briefcases hidden around the map
export const HIDDEN_PACKAGES = [
  { id: "pkg1", x: 2240, y: 1260, label: "Ocean Pier Briefcase", value: 5000 },
  { id: "pkg2", x: 2150, y: 420, label: "Lifeguard Tower Stash", value: 5000 },
  { id: "pkg3", x: 310, y: 310, label: "North Alley Dataverse Key", value: 5000 },
  { id: "pkg4", x: 300, y: 1470, label: "South Garage PCF Bundle", value: 5000 },
  { id: "pkg5", x: 1250, y: 942, label: "Fountain Plaza DAX Core", value: 5000 },
  { id: "pkg6", x: 1250, y: 240, label: "Midtown Overpass Token", value: 5000 },
  { id: "pkg7", x: 1250, y: 1520, label: "Harbor Strip MSAL Pass", value: 5000 },
  { id: "pkg8", x: 2075, y: 175, label: "North Cove Secret Relic", value: 10000 },
];

export const RADIO_STATIONS = [
  { id: "flash", name: "FLASH FM", tag: "SYNTHWAVE 86 · 118 BPM", bpm: 118, key: "A" },
  { id: "wave", name: "WAVE 103", tag: "NIGHT DRIVE · 102 BPM", bpm: 102, key: "F" },
  { id: "fever", name: "FEVER 105", tag: "MIAMI FUNK · 108 BPM", bpm: 108, key: "D" },
  { id: "off", name: "RADIO OFF", tag: "CITY AMBIENCE", bpm: 0, key: "" },
];

export const CHEAT_CODES = {
  SEAWAYS: "Amphibious mode toggled — drive across the turquoise waves!",
  PANZER: "Armored Neon Cruiser deployed!",
  FASTLANE: "Turbo Sunset Infernus engaged!",
  ASPIRINE: "Health & Focus maxed · +$10,000 bonus!",
  BIGBANG: "Neon fireworks! Wanted stars cleared!",
};
