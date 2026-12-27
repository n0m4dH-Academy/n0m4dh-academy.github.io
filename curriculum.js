window.ACADEMY = {
 areas: [
  {
    "id": "M",
    "title": "Methodology",
    "description": "El proceso de auditoría",
    "modules": [
      {
        "id": "M.00",
        "title": "General — Fundamentals & Methodology",
        "description": "Comprender la arquitectura de los sistemas y el proceso de auditoría.",
        "deliverable": "Mapa maestro de auditoría y laboratorio configurado.",
        "topics": [
          {
            "id": "M.00.01",
            "title": "Cybersecurity Auditing & Pentesting"
          },
          {
            "id": "M.00.02",
            "title": "Security Principles: CIA, AAA & Defense in Depth"
          },
          {
            "id": "M.00.03",
            "title": "Assets, Threats, Vulnerabilities & Risks"
          },
          {
            "id": "M.00.04",
            "title": "Operating Systems: Linux & Windows"
          },
          {
            "id": "M.00.05",
            "title": "Files, Processes, Permissions & Users"
          },
          {
            "id": "M.00.06",
            "title": "Networking Fundamentals: OSI & TCP/IP"
          },
          {
            "id": "M.00.07",
            "title": "IP Addressing, Subnets & Routing"
          },
          {
            "id": "M.00.08",
            "title": "Web, Cloud & Identity Fundamentals"
          },
          {
            "id": "M.00.09",
            "title": "Lab Setup, CLI & Basic Scripting"
          },
          {
            "id": "M.00.10",
            "title": "Audit Workflow & Methodology"
          }
        ]
      },
      {
        "id": "M.01",
        "title": "Scope",
        "description": "Delimitar objetivos, activos y cobertura.",
        "deliverable": "Scope Statement, inventario inicial y matriz de aplicabilidad de marcos (referencia, versión, requisito, activo, prueba, exclusión y criterio de aceptación).",
        "topics": [
          {
            "id": "M.01.01",
            "title": "Audit Objectives & Types of Assessment"
          },
          {
            "id": "M.01.02",
            "title": "Stakeholders & Business Context"
          },
          {
            "id": "M.01.03",
            "title": "In-Scope & Out-of-Scope Assets"
          },
          {
            "id": "M.01.04",
            "title": "Assessment Approaches: Black, Grey & White Box"
          },
          {
            "id": "M.01.05",
            "title": "Constraints, Dependencies & Coverage"
          },
          {
            "id": "M.01.06",
            "title": "Scope Statement & Acceptance Criteria"
          },
          {
            "id": "M.01.07",
            "title": "Framework Selection: Methodology, Standards & Regulatory Requirements"
          },
          {
            "id": "M.01.08",
            "title": "General Testing Methodologies: NIST SP 800-115, PTES, OSSTMM & CREST Guidance"
          },
          {
            "id": "M.01.09",
            "title": "Application Security: OWASP WSTG, ASVS, MASVS/MASTG & API Security"
          },
          {
            "id": "M.01.10",
            "title": "Control & Configuration Assessment: ISO/IEC 27001, ISO 19011, NIST SP 800-53A & CIS Benchmarks"
          },
          {
            "id": "M.01.11",
            "title": "Sectoral & Regulatory Context: PCI DSS, ENS, NIS2 & GDPR (where applicable)"
          },
          {
            "id": "M.01.12",
            "title": "Threat-Led Red Teaming: TIBER-EU & DORA TLPT"
          },
          {
            "id": "M.01.13",
            "title": "Cloud, SaaS & OT/ICS: Provider Policies, Shared Responsibility & Safety Constraints"
          },
          {
            "id": "M.01.14",
            "title": "Framework-to-Scope Traceability Matrix"
          },
          {
            "id": "M.01.15",
            "title": "Integrative Scoping Case Study"
          }
        ]
      },
      {
        "id": "M.02",
        "title": "Rules of Engagement",
        "description": "Traducir la autorización en límites operativos verificables.",
        "deliverable": "Rules of Engagement, matriz de requisitos y restricciones, checklist de autorización y aprobación del cliente.",
        "topics": [
          {
            "id": "M.02.01",
            "title": "Authorization & Ethical Boundaries"
          },
          {
            "id": "M.02.02",
            "title": "Pre-Engagement & Permissions"
          },
          {
            "id": "M.02.03",
            "title": "Permitted & Prohibited Techniques"
          },
          {
            "id": "M.02.04",
            "title": "Test Windows, Rate Limits & Stop Conditions"
          },
          {
            "id": "M.02.05",
            "title": "Incident Handling & Communication"
          },
          {
            "id": "M.02.06",
            "title": "Changes to Scope & Operational Checklist"
          },
          {
            "id": "M.02.07",
            "title": "Framework-to-RoE Mapping & Provider Authorization"
          },
          {
            "id": "M.02.08",
            "title": "Specialized Engagement Constraints: Cloud, OT/ICS & Threat-Led Testing"
          },
          {
            "id": "M.02.09",
            "title": "Privacy, Data Handling, Evidence Retention & Third-Party Restrictions"
          },
          {
            "id": "M.02.10",
            "title": "RoE Approval, Exception Handling & Integrative Case Study"
          }
        ]
      },
      {
        "id": "M.03",
        "title": "OSINT",
        "description": "Identificar información pública y distinguir hechos de inferencias.",
        "deliverable": "Registro de fuentes y mapa OSINT.",
        "topics": [
          {
            "id": "M.03.01",
            "title": "Passive vs Active Reconnaissance"
          },
          {
            "id": "M.03.02",
            "title": "Search Strategy & Seed Data"
          },
          {
            "id": "M.03.03",
            "title": "Search Engines & Public Sources"
          },
          {
            "id": "M.03.04",
            "title": "Domains, DNS Records & Certificate Transparency"
          },
          {
            "id": "M.03.05",
            "title": "Digital Footprint & Metadata"
          },
          {
            "id": "M.03.06",
            "title": "Identity Correlation & Source Verification"
          },
          {
            "id": "M.03.07",
            "title": "OSINT Graphs & Maltego"
          },
          {
            "id": "M.03.08",
            "title": "Exposure Findings & OSINT Report"
          }
        ]
      },
      {
        "id": "M.04",
        "title": "Asset Discovery",
        "description": "Identificar y clasificar activos autorizados.",
        "deliverable": "Inventario de activos con relaciones y confianza.",
        "topics": [
          {
            "id": "M.04.01",
            "title": "Asset Types & Ownership"
          },
          {
            "id": "M.04.02",
            "title": "Domain & Subdomain Discovery"
          },
          {
            "id": "M.04.03",
            "title": "IP Ranges & Network Mapping"
          },
          {
            "id": "M.04.04",
            "title": "Host Discovery & Reachability"
          },
          {
            "id": "M.04.05",
            "title": "Cloud, SaaS & External Assets"
          },
          {
            "id": "M.04.06",
            "title": "Accounts, Endpoints & Internal Assets"
          },
          {
            "id": "M.04.07",
            "title": "Asset Inventory, Classification & Confidence"
          },
          {
            "id": "M.04.08",
            "title": "Asset Relationships & Coverage Gaps"
          }
        ]
      },
      {
        "id": "M.05",
        "title": "Attack Surface — Exposure & Threat Modeling",
        "description": "Representar puntos de entrada, exposición, identidades y relaciones de confianza.",
        "deliverable": "Mapa de superficie, DFD, modelo de amenazas preliminar.",
        "topics": [
          {
            "id": "M.05.01",
            "title": "Attack Surface & Attack Vectors"
          },
          {
            "id": "M.05.02",
            "title": "External vs Internal Exposure"
          },
          {
            "id": "M.05.03",
            "title": "Identity, Authentication & Authorization"
          },
          {
            "id": "M.05.04",
            "title": "Accounts, Roles, Groups & Privilege"
          },
          {
            "id": "M.05.05",
            "title": "Identity Exposure & Account Recovery Risks"
          },
          {
            "id": "M.05.06",
            "title": "Credentials, Secrets & Access Hygiene"
          },
          {
            "id": "M.05.07",
            "title": "System Architecture & Data Flow Diagrams (DFD)"
          },
          {
            "id": "M.05.08",
            "title": "Trust Boundaries & Entry Points"
          },
          {
            "id": "M.05.09",
            "title": "Threat Modeling & STRIDE"
          },
          {
            "id": "M.05.10",
            "title": "Abuse Cases & Attack Paths"
          },
          {
            "id": "M.05.11",
            "title": "PASTA, DREAD & MITRE ATT&CK: roles and limitations"
          },
          {
            "id": "M.05.12",
            "title": "Exposure Prioritization & Attack Surface Map"
          }
        ]
      },
      {
        "id": "M.06",
        "title": "Port & Service Enumeration",
        "description": "Interpretar tráfico y enumerar puertos y servicios con control de alcance.",
        "deliverable": "Tabla de hosts, puertos, protocolos y estados.",
        "topics": [
          {
            "id": "M.06.01",
            "title": "TCP Three-Way Handshake"
          },
          {
            "id": "M.06.02",
            "title": "TCP & UDP Ports"
          },
          {
            "id": "M.06.03",
            "title": "TCP Flags"
          },
          {
            "id": "M.06.04",
            "title": "Host Discovery Methods (Nmap)"
          },
          {
            "id": "M.06.05",
            "title": "TCP Connect Scan"
          },
          {
            "id": "M.06.06",
            "title": "TCP SYN Scan"
          },
          {
            "id": "M.06.07",
            "title": "UDP Scan"
          },
          {
            "id": "M.06.08",
            "title": "Advanced Port Scans & Limitations"
          },
          {
            "id": "M.06.09",
            "title": "Port States & Packet Interpretation"
          },
          {
            "id": "M.06.10",
            "title": "Scope, Scan Performance & Safety"
          },
          {
            "id": "M.06.11",
            "title": "Service & Version Detection"
          },
          {
            "id": "M.06.12",
            "title": "Nmap Scripting Engine (authorized checks)"
          },
          {
            "id": "M.06.13",
            "title": "Output Interpretation & Corroboration"
          },
          {
            "id": "M.06.14",
            "title": "Enumeration Evidence & Results"
          },
          {
            "id": "M.06.15",
            "title": "Integrative Enumeration Lab"
          }
        ]
      },
      {
        "id": "M.07",
        "title": "Technology Identification",
        "description": "Identificar productos, versiones y dependencias con grado de confianza.",
        "deliverable": "Inventario tecnológico contrastado.",
        "topics": [
          {
            "id": "M.07.01",
            "title": "Technology Fingerprinting"
          },
          {
            "id": "M.07.02",
            "title": "Service Banners & Version Confidence"
          },
          {
            "id": "M.07.03",
            "title": "Operating System Identification"
          },
          {
            "id": "M.07.04",
            "title": "HTTP, TLS & Web Technologies"
          },
          {
            "id": "M.07.05",
            "title": "Frameworks, CMS & Dependencies"
          },
          {
            "id": "M.07.06",
            "title": "Network Services & Remote Access Technologies"
          },
          {
            "id": "M.07.07",
            "title": "Cloud & Container Technologies"
          },
          {
            "id": "M.07.08",
            "title": "Technology Inventory & Verification"
          }
        ]
      },
      {
        "id": "M.08",
        "title": "Vulnerability Assessment",
        "description": "Identificar candidatos y distinguir vulnerabilidad, configuración insegura y exposición.",
        "deliverable": "Registro de candidatos con referencias y evidencias iniciales.",
        "topics": [
          {
            "id": "M.08.01",
            "title": "Vulnerability Types & Misconfigurations"
          },
          {
            "id": "M.08.02",
            "title": "CVE, CWE & Vulnerability Advisories"
          },
          {
            "id": "M.08.03",
            "title": "CVSS, EPSS & Known Exploited Vulnerabilities"
          },
          {
            "id": "M.08.04",
            "title": "Vulnerability Scanning: authenticated vs unauthenticated"
          },
          {
            "id": "M.08.05",
            "title": "Network & Host Vulnerability Assessment"
          },
          {
            "id": "M.08.06",
            "title": "Web Application & API Security / OWASP"
          },
          {
            "id": "M.08.07",
            "title": "Identity & Access Misconfigurations"
          },
          {
            "id": "M.08.08",
            "title": "Cloud & Dependency Assessment"
          },
          {
            "id": "M.08.09",
            "title": "False Positives, Confidence & Coverage"
          },
          {
            "id": "M.08.10",
            "title": "Candidate Finding Register"
          }
        ]
      },
      {
        "id": "M.09",
        "title": "Manual Validation",
        "description": "Comprobar hallazgos de forma controlada y reproducible.",
        "deliverable": "Registro de hallazgos confirmados, descartados o no verificables.",
        "topics": [
          {
            "id": "M.09.01",
            "title": "Validation Strategy & Preconditions"
          },
          {
            "id": "M.09.02",
            "title": "Hypothesis, Reproduction & Evidence"
          },
          {
            "id": "M.09.03",
            "title": "Safe Proof of Concept in Authorized Labs"
          },
          {
            "id": "M.09.04",
            "title": "Web & API Validation"
          },
          {
            "id": "M.09.05",
            "title": "Authentication & Access Control Validation"
          },
          {
            "id": "M.09.06",
            "title": "Host & Service Configuration Validation"
          },
          {
            "id": "M.09.07",
            "title": "Privilege & Attack Path Validation in Labs"
          },
          {
            "id": "M.09.08",
            "title": "False Positives & Unverified Findings"
          },
          {
            "id": "M.09.09",
            "title": "Impact Demonstration & Cleanup"
          }
        ]
      },
      {
        "id": "M.10",
        "title": "Risk Assessment",
        "description": "Contextualizar severidad, probabilidad, impacto y riesgo residual.",
        "deliverable": "Registro de riesgos y prioridades justificadas.",
        "topics": [
          {
            "id": "M.10.01",
            "title": "Technical Severity vs Business Risk"
          },
          {
            "id": "M.10.02",
            "title": "Likelihood, Impact & Asset Criticality"
          },
          {
            "id": "M.10.03",
            "title": "CVSS Interpretation & Contextual Prioritization"
          },
          {
            "id": "M.10.04",
            "title": "Threat Exploitability & Exposure"
          },
          {
            "id": "M.10.05",
            "title": "Risk Matrix & Scoring"
          },
          {
            "id": "M.10.06",
            "title": "Attack Path Impact & Compensating Controls"
          },
          {
            "id": "M.10.07",
            "title": "Inherent & Residual Risk"
          },
          {
            "id": "M.10.08",
            "title": "Risk Register & Treatment Decisions"
          }
        ]
      },
      {
        "id": "M.11",
        "title": "Remediation",
        "description": "Proponer medidas proporcionadas y criterios verificables.",
        "deliverable": "Plan de remediación con responsables y prioridades.",
        "topics": [
          {
            "id": "M.11.01",
            "title": "Risk Treatment Options"
          },
          {
            "id": "M.11.02",
            "title": "Root Cause Analysis"
          },
          {
            "id": "M.11.03",
            "title": "Patching, Hardening & Configuration"
          },
          {
            "id": "M.11.04",
            "title": "Identity & Access Remediation"
          },
          {
            "id": "M.11.05",
            "title": "Network, Web & Cloud Controls"
          },
          {
            "id": "M.11.06",
            "title": "Compensating Controls & Trade-offs"
          },
          {
            "id": "M.11.07",
            "title": "Remediation Roadmap & Acceptance Criteria"
          }
        ]
      },
      {
        "id": "M.12",
        "title": "Retest",
        "description": "Verificar la eficacia de las medidas y registrar pendientes.",
        "deliverable": "Informe de retest y riesgo actualizado.",
        "topics": [
          {
            "id": "M.12.01",
            "title": "Retest Scope & Preconditions"
          },
          {
            "id": "M.12.02",
            "title": "Reproducing the Original Validation"
          },
          {
            "id": "M.12.03",
            "title": "Verifying Fixes & Regression Risks"
          },
          {
            "id": "M.12.04",
            "title": "Remediated, Partially Remediated & Open Findings"
          },
          {
            "id": "M.12.05",
            "title": "Residual Risk & Closure Evidence"
          }
        ]
      },
      {
        "id": "M.13",
        "title": "Final Report",
        "description": "Comunicar resultados técnicos y ejecutivos de manera trazable.",
        "deliverable": "Informe final ejecutivo y técnico.",
        "topics": [
          {
            "id": "M.13.01",
            "title": "Report Structure & Audience"
          },
          {
            "id": "M.13.02",
            "title": "Executive Summary"
          },
          {
            "id": "M.13.03",
            "title": "Scope, Methodology & Limitations"
          },
          {
            "id": "M.13.04",
            "title": "Technical Finding: Description, Evidence & Impact"
          },
          {
            "id": "M.13.05",
            "title": "Risk Rating & Remediation Recommendations"
          },
          {
            "id": "M.13.06",
            "title": "Appendices, Evidence References & Retest"
          },
          {
            "id": "M.13.07",
            "title": "Quality Review, Sanitization & Delivery"
          }
        ]
      },
      {
        "id": "M.99",
        "title": "Evidence Management",
        "description": "Mantener trazabilidad, integridad y privacidad desde el primer ejercicio.",
        "deliverable": "Repositorio de evidencia original y copias saneadas.",
        "topics": [
          {
            "id": "M.99.01",
            "title": "Evidence Types, IDs & Naming"
          },
          {
            "id": "M.99.02",
            "title": "Capture, Context, Timestamps & Tool Versions"
          },
          {
            "id": "M.99.03",
            "title": "Evidence Integrity & Hashing"
          },
          {
            "id": "M.99.04",
            "title": "Facts, Hypotheses & Findings"
          },
          {
            "id": "M.99.05",
            "title": "Evidence-to-Finding Traceability"
          },
          {
            "id": "M.99.06",
            "title": "Secure Storage, Data Minimization & Sanitization"
          },
          {
            "id": "M.99.07",
            "title": "Evidence Register & Quality Review"
          }
        ]
      }
    ]
  },
  {
    "id": "T",
    "title": "Toolbox",
    "description": "Herramientas de auditoría",
    "modules": [
      {
        "id": "T.01",
        "title": "Nmap",
        "description": "Descubrimiento, enumeración y análisis de resultados.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.01.01",
            "title": "Nmap Fundamentals & Authorized Scope"
          },
          {
            "id": "T.01.02",
            "title": "Host Discovery & Scan Types"
          },
          {
            "id": "T.01.03",
            "title": "Port States, Service & Version Detection"
          },
          {
            "id": "T.01.04",
            "title": "NSE, Output Formats & Safe Scan Configuration"
          },
          {
            "id": "T.01.05",
            "title": "Results Interpretation & Evidence"
          }
        ]
      },
      {
        "id": "T.02",
        "title": "Wireshark / tcpdump",
        "description": "Captura y análisis de comunicaciones.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.02.01",
            "title": "Packet Capture Fundamentals & Capture Scope"
          },
          {
            "id": "T.02.02",
            "title": "Capture vs Display Filters"
          },
          {
            "id": "T.02.03",
            "title": "Protocol Analysis & TCP Flows"
          },
          {
            "id": "T.02.04",
            "title": "Traffic Interpretation & Evidence"
          }
        ]
      },
      {
        "id": "T.03",
        "title": "cURL / wget",
        "description": "Interacción con servicios y recursos web.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.03.01",
            "title": "HTTP Requests & Responses"
          },
          {
            "id": "T.03.02",
            "title": "Headers, Methods & Authentication"
          },
          {
            "id": "T.03.03",
            "title": "TLS, Downloads & File Integrity"
          },
          {
            "id": "T.03.04",
            "title": "Output Handling & Evidence"
          }
        ]
      },
      {
        "id": "T.04",
        "title": "Netcat / Socat",
        "description": "Comprobación de comunicaciones y servicios en entornos autorizados.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.04.01",
            "title": "Sockets & Connections"
          },
          {
            "id": "T.04.02",
            "title": "TCP vs UDP & Service Connectivity"
          },
          {
            "id": "T.04.03",
            "title": "Safe Lab Communication & Data Handling"
          },
          {
            "id": "T.04.04",
            "title": "Troubleshooting & Evidence"
          }
        ]
      },
      {
        "id": "T.05",
        "title": "Burp Suite",
        "description": "Evaluación de aplicaciones web y API.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.05.01",
            "title": "Project Setup, Proxy & Scope"
          },
          {
            "id": "T.05.02",
            "title": "HTTP Messages & History"
          },
          {
            "id": "T.05.03",
            "title": "Request Analysis & Controlled Reproduction"
          },
          {
            "id": "T.05.04",
            "title": "Test Coverage, Validation & Reporting"
          }
        ]
      },
      {
        "id": "T.06",
        "title": "Git",
        "description": "Control de versiones y trazabilidad.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.06.01",
            "title": "Repositories & Commits"
          },
          {
            "id": "T.06.02",
            "title": "Branches, Diffs & History"
          },
          {
            "id": "T.06.03",
            "title": "Remotes, Tags & Collaboration"
          },
          {
            "id": "T.06.04",
            "title": "Secret Hygiene & Evidence Versioning"
          }
        ]
      },
      {
        "id": "T.07",
        "title": "CyberChef",
        "description": "Transformación e interpretación de datos.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.07.01",
            "title": "Recipes & Data Formats"
          },
          {
            "id": "T.07.02",
            "title": "Encoding, Decoding & Escaping"
          },
          {
            "id": "T.07.03",
            "title": "Hashes, Parsing & Extraction"
          },
          {
            "id": "T.07.04",
            "title": "Reproducible Data Transformations"
          }
        ]
      },
      {
        "id": "T.08",
        "title": "Gobuster / ffuf",
        "description": "Descubrimiento de recursos autorizados.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.08.01",
            "title": "Discovery Fundamentals & Scope"
          },
          {
            "id": "T.08.02",
            "title": "Wordlists & Test Configuration"
          },
          {
            "id": "T.08.03",
            "title": "Response Filtering & Coverage"
          },
          {
            "id": "T.08.04",
            "title": "Results Validation & Evidence"
          }
        ]
      },
      {
        "id": "T.09",
        "title": "Maltego",
        "description": "OSINT y representación de relaciones.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.09.01",
            "title": "Entities, Links & Graphs"
          },
          {
            "id": "T.09.02",
            "title": "Seeds, Sources & Transforms"
          },
          {
            "id": "T.09.03",
            "title": "Correlation, Verification & Confidence"
          },
          {
            "id": "T.09.04",
            "title": "Graph Refinement & Sanitization"
          }
        ]
      },
      {
        "id": "T.10",
        "title": "Greenbone / OpenVAS",
        "description": "Evaluación de vulnerabilidades.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.10.01",
            "title": "Scanner Architecture & Setup"
          },
          {
            "id": "T.10.02",
            "title": "Target Scope & Scan Configuration"
          },
          {
            "id": "T.10.03",
            "title": "Scan Results, CVEs & Prioritization"
          },
          {
            "id": "T.10.04",
            "title": "False Positives, Validation & Reporting"
          }
        ]
      },
      {
        "id": "T.11",
        "title": "Nessus",
        "description": "Evaluación de vulnerabilidades.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.11.01",
            "title": "Scanner Fundamentals & Scope"
          },
          {
            "id": "T.11.02",
            "title": "Policies & Authenticated Assessment"
          },
          {
            "id": "T.11.03",
            "title": "Plugins, Results & Prioritization"
          },
          {
            "id": "T.11.04",
            "title": "Validation & Reporting"
          }
        ]
      },
      {
        "id": "T.12",
        "title": "Metasploit Framework",
        "description": "Validación controlada en laboratorios autorizados.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.12.01",
            "title": "Framework Architecture & Module Types"
          },
          {
            "id": "T.12.02",
            "title": "Lab Setup, Preconditions & Authorization"
          },
          {
            "id": "T.12.03",
            "title": "Interpreting Module Documentation & Results"
          },
          {
            "id": "T.12.04",
            "title": "Evidence, Safety & Cleanup"
          }
        ]
      },
      {
        "id": "T.13",
        "title": "John the Ripper / Hashcat",
        "description": "Evaluación autorizada de contraseñas y hashes.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.13.01",
            "title": "Password Storage & Hash Formats"
          },
          {
            "id": "T.13.02",
            "title": "Approved Offline Assessment & Test Data"
          },
          {
            "id": "T.13.03",
            "title": "Results Interpretation & Password Policy"
          },
          {
            "id": "T.13.04",
            "title": "Safe Handling, Reporting & Remediation"
          }
        ]
      },
      {
        "id": "T.14",
        "title": "BloodHound",
        "description": "Evaluación de relaciones y privilegios en sistemas de identidad.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.14.01",
            "title": "Identity Graphs & Relationships"
          },
          {
            "id": "T.14.02",
            "title": "Authorized Collection & Data Privacy"
          },
          {
            "id": "T.14.03",
            "title": "Privilege Relationships & Exposure Analysis"
          },
          {
            "id": "T.14.04",
            "title": "Findings, Confidence & Remediation"
          }
        ]
      },
      {
        "id": "T.15",
        "title": "Impacket",
        "description": "Comprensión y evaluación autorizada de servicios Windows/AD.",
        "deliverable": "",
        "topics": [
          {
            "id": "T.15.01",
            "title": "Windows Network Protocols & Library Concepts"
          },
          {
            "id": "T.15.02",
            "title": "Authorized Lab Setup & Scope"
          },
          {
            "id": "T.15.03",
            "title": "Protocol Interaction & Diagnostic Interpretation"
          },
          {
            "id": "T.15.04",
            "title": "Evidence & Safe Data Handling"
          }
        ]
      }
    ]
  },
  {
    "id": "P",
    "title": "Programming & Scripting",
    "description": "Operación, análisis y automatización",
    "modules": [
      {
        "id": "P.01",
        "title": "Bash / Linux CLI",
        "description": "Operación y automatización en Linux.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.01.01",
            "title": "Shell, Terminal & Command Syntax"
          },
          {
            "id": "P.01.02",
            "title": "Filesystem, Navigation & Permissions"
          },
          {
            "id": "P.01.03",
            "title": "Pipes, Redirections & Text Processing"
          },
          {
            "id": "P.01.04",
            "title": "Processes, Environment & Networking Commands"
          },
          {
            "id": "P.01.05",
            "title": "Variables, Conditions, Loops & Functions"
          },
          {
            "id": "P.01.06",
            "title": "Script Safety, Error Handling & Logs"
          }
        ]
      },
      {
        "id": "P.02",
        "title": "PowerShell / Windows CLI",
        "description": "Operación y automatización en Windows.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.02.01",
            "title": "Shell, Cmdlets & Object Pipeline"
          },
          {
            "id": "P.02.02",
            "title": "Windows Files, Users & Permissions"
          },
          {
            "id": "P.02.03",
            "title": "Objects, Filtering & Formatting"
          },
          {
            "id": "P.02.04",
            "title": "Processes, Services & Network Diagnostics"
          },
          {
            "id": "P.02.05",
            "title": "Variables, Conditions, Functions & Scripts"
          },
          {
            "id": "P.02.06",
            "title": "Error Handling, Logging & Safe Administration"
          }
        ]
      },
      {
        "id": "P.03",
        "title": "Regular Expressions",
        "description": "Búsqueda, filtrado y extracción de datos.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.03.01",
            "title": "Patterns, Character Classes & Anchors"
          },
          {
            "id": "P.03.02",
            "title": "Quantifiers, Groups & Alternation"
          },
          {
            "id": "P.03.03",
            "title": "Matching, Capture & Replacement"
          },
          {
            "id": "P.03.04",
            "title": "Logs, CLI Tools & Validation"
          }
        ]
      },
      {
        "id": "P.04",
        "title": "Python",
        "description": "Scripting, automatización y desarrollo de herramientas.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.04.01",
            "title": "Environment, Syntax & Data Types"
          },
          {
            "id": "P.04.02",
            "title": "Control Flow, Functions & Modules"
          },
          {
            "id": "P.04.03",
            "title": "Files, Exceptions & Logging"
          },
          {
            "id": "P.04.04",
            "title": "Data Structures, CSV & JSON"
          },
          {
            "id": "P.04.05",
            "title": "HTTP/API Clients & Networking in Labs"
          },
          {
            "id": "P.04.06",
            "title": "Automation, Testing & Reusable Tools"
          }
        ]
      },
      {
        "id": "P.05",
        "title": "JSON, XML & YAML",
        "description": "Interpretación e intercambio de datos estructurados.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.05.01",
            "title": "Structured Data & Serialization"
          },
          {
            "id": "P.05.02",
            "title": "JSON Objects, Arrays & Schema"
          },
          {
            "id": "P.05.03",
            "title": "XML Structure & Parsing"
          },
          {
            "id": "P.05.04",
            "title": "YAML Configuration & Safe Parsing"
          },
          {
            "id": "P.05.05",
            "title": "Data Validation & Transformation"
          }
        ]
      },
      {
        "id": "P.06",
        "title": "HTML & CSS",
        "description": "Comprensión de interfaces web.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.06.01",
            "title": "HTML Structure & Semantic Elements"
          },
          {
            "id": "P.06.02",
            "title": "Forms, Inputs & HTTP Context"
          },
          {
            "id": "P.06.03",
            "title": "CSS Selectors, Layout & Rendering"
          },
          {
            "id": "P.06.04",
            "title": "DOM Structure & Client-Side Inspection"
          }
        ]
      },
      {
        "id": "P.07",
        "title": "JavaScript",
        "description": "Comprensión de lógica y aplicaciones web.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.07.01",
            "title": "Syntax, Variables & Types"
          },
          {
            "id": "P.07.02",
            "title": "Control Flow, Functions & Objects"
          },
          {
            "id": "P.07.03",
            "title": "DOM, Events & Forms"
          },
          {
            "id": "P.07.04",
            "title": "Asynchronous JavaScript & Fetch"
          },
          {
            "id": "P.07.05",
            "title": "Client–Server Boundaries & Defensive Code Review"
          }
        ]
      },
      {
        "id": "P.08",
        "title": "SQL",
        "description": "Comprensión y consulta de bases de datos.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.08.01",
            "title": "Relational Data & Schema"
          },
          {
            "id": "P.08.02",
            "title": "Queries, Filtering & Joins"
          },
          {
            "id": "P.08.03",
            "title": "Data Modification & Transactions"
          },
          {
            "id": "P.08.04",
            "title": "Permissions & Parameterized Queries"
          },
          {
            "id": "P.08.05",
            "title": "Safe Lab Data Analysis & Defensive Review"
          }
        ]
      },
      {
        "id": "P.09",
        "title": "Java",
        "description": "Comprensión de aplicaciones empresariales.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.09.01",
            "title": "Java Syntax, Types & Control Flow"
          },
          {
            "id": "P.09.02",
            "title": "Classes, Objects & Exceptions"
          },
          {
            "id": "P.09.03",
            "title": "Dependencies, JVM & Build Concepts"
          },
          {
            "id": "P.09.04",
            "title": "Web Applications & Defensive Code Review"
          }
        ]
      },
      {
        "id": "P.10",
        "title": "PHP",
        "description": "Comprensión de aplicaciones web del lado servidor.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.10.01",
            "title": "PHP Syntax & Data Types"
          },
          {
            "id": "P.10.02",
            "title": "Requests, Forms & Sessions"
          },
          {
            "id": "P.10.03",
            "title": "Database Access & Parameterization"
          },
          {
            "id": "P.10.04",
            "title": "Dependencies, Configuration & Defensive Review"
          }
        ]
      },
      {
        "id": "P.11",
        "title": "C / C++",
        "description": "Comprensión de sistemas y memoria.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.11.01",
            "title": "Compilation, Types & Control Flow"
          },
          {
            "id": "P.11.02",
            "title": "Pointers, Arrays & Memory"
          },
          {
            "id": "P.11.03",
            "title": "Structs, Functions & Resource Lifetime"
          },
          {
            "id": "P.11.04",
            "title": "Memory Safety, Debugging & Defensive Review"
          }
        ]
      },
      {
        "id": "P.12",
        "title": "Assembly",
        "description": "Comprensión del código de bajo nivel.",
        "deliverable": "",
        "topics": [
          {
            "id": "P.12.01",
            "title": "CPU, Registers & Memory"
          },
          {
            "id": "P.12.02",
            "title": "Instruction Set & Addressing Concepts"
          },
          {
            "id": "P.12.03",
            "title": "Stack, Calling Conventions & Control Flow"
          },
          {
            "id": "P.12.04",
            "title": "Disassembly Reading & Safe Lab Analysis"
          }
        ]
      }
    ]
  },
  {
    "id": "A",
    "title": "AI-Assisted Security Auditing",
    "description": "Integrar la inteligencia artificial en los procesos de auditoría autorizada, con supervisión humana.",
    "modules": [
      {
        "id": "A.00",
        "title": "AI Fundamentals for Cybersecurity",
        "description": "Comprender capacidades, límites y riesgos de la IA.",
        "topics": [
          {
            "id": "A.00.01",
            "title": "AI, Machine Learning & LLM Fundamentals",
            "proposed": true
          },
          {
            "id": "A.00.02",
            "title": "Capabilities, Limitations & Hallucinations",
            "proposed": true
          },
          {
            "id": "A.00.03",
            "title": "Human–AI Collaborative Auditing",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.01",
        "title": "Prompt Engineering & Context Management",
        "description": "Estructurar consultas, contexto y resultados reproducibles.",
        "topics": [
          {
            "id": "A.01.01",
            "title": "Prompt Structure & Task Definition",
            "proposed": true
          },
          {
            "id": "A.01.02",
            "title": "Context, Grounding & Source Verification",
            "proposed": true
          },
          {
            "id": "A.01.03",
            "title": "Structured Outputs & Evaluation",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.02",
        "title": "AI Models, Tools & Platforms",
        "description": "Seleccionar modelos e instrumentos según necesidades y restricciones.",
        "topics": [
          {
            "id": "A.02.01",
            "title": "Model Selection & Evaluation",
            "proposed": true
          },
          {
            "id": "A.02.02",
            "title": "AI Interfaces, APIs & Tool Integration",
            "proposed": true
          },
          {
            "id": "A.02.03",
            "title": "Cost, Privacy & Deployment Trade-offs",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.03",
        "title": "AI-Assisted Planning, Scope & RoE",
        "description": "Formalizar alcance y autorización con supervisión humana.",
        "topics": [
          {
            "id": "A.03.01",
            "title": "Scope & Asset Inventory Assistance",
            "proposed": true
          },
          {
            "id": "A.03.02",
            "title": "Rules of Engagement & Approval Gates",
            "proposed": true
          },
          {
            "id": "A.03.03",
            "title": "Audit Planning & Traceability",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.04",
        "title": "AI-Assisted Reconnaissance & OSINT",
        "description": "Organizar fuentes autorizadas y contrastar resultados.",
        "topics": [
          {
            "id": "A.04.01",
            "title": "Source Evaluation & OSINT Planning",
            "proposed": true
          },
          {
            "id": "A.04.02",
            "title": "Entity Correlation & Visual Maps",
            "proposed": true
          },
          {
            "id": "A.04.03",
            "title": "Privacy, Provenance & OSINT Validation",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.05",
        "title": "AI-Assisted Enumeration & Attack Surface Analysis",
        "description": "Interpretar inventarios y visualizar exposición.",
        "topics": [
          {
            "id": "A.05.01",
            "title": "Interpreting Authorized Inventory & Scan Results",
            "proposed": true
          },
          {
            "id": "A.05.02",
            "title": "Attack Surface Mapping & Correlation",
            "proposed": true
          },
          {
            "id": "A.05.03",
            "title": "Coverage, False Positives & Verification",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.06",
        "title": "AI-Assisted Vulnerability Analysis",
        "description": "Contrastar hallazgos, fuentes y evidencias.",
        "topics": [
          {
            "id": "A.06.01",
            "title": "Vulnerability Data & Source Verification",
            "proposed": true
          },
          {
            "id": "A.06.02",
            "title": "Finding Triage & Prioritization",
            "proposed": true
          },
          {
            "id": "A.06.03",
            "title": "False Positives & Evidence Validation",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.07",
        "title": "AI-Assisted Pentesting",
        "description": "Asistir pruebas autorizadas, con límites y validación humana.",
        "topics": [
          {
            "id": "A.07.01",
            "title": "Test Planning within Authorized Scope",
            "proposed": true
          },
          {
            "id": "A.07.02",
            "title": "Lab-based Validation & Safe Evidence Collection",
            "proposed": true
          },
          {
            "id": "A.07.03",
            "title": "Human Review & Stop Conditions",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.08",
        "title": "AI-Assisted Threat Modeling & Risk Assessment",
        "description": "Modelar sistemas, fronteras y riesgos verificables.",
        "topics": [
          {
            "id": "A.08.01",
            "title": "Architecture, DFDs & Trust Boundaries",
            "proposed": true
          },
          {
            "id": "A.08.02",
            "title": "Threat Modeling Assistance & Coverage",
            "proposed": true
          },
          {
            "id": "A.08.03",
            "title": "Risk Analysis & Residual Risk Review",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.09",
        "title": "AI-Assisted Reporting & Remediation",
        "description": "Construir informes verificables y propuestas de remediación.",
        "topics": [
          {
            "id": "A.09.01",
            "title": "Findings, Evidence & Report Structure",
            "proposed": true
          },
          {
            "id": "A.09.02",
            "title": "Remediation Recommendations & Review",
            "proposed": true
          },
          {
            "id": "A.09.03",
            "title": "Retest, Executive Summary & Communication",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.10",
        "title": "AI-Assisted Scripting & Automation",
        "description": "Diseñar y revisar automatizaciones con pruebas y restricciones.",
        "topics": [
          {
            "id": "A.10.01",
            "title": "Script Design & Code Review",
            "proposed": true
          },
          {
            "id": "A.10.02",
            "title": "Testing, Input Validation & Error Handling",
            "proposed": true
          },
          {
            "id": "A.10.03",
            "title": "Controlled Automation & Reproducibility",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.11",
        "title": "AI Agents, MCP & Agentic Workflows",
        "description": "Diseñar agentes y conexiones con permisos mínimos.",
        "topics": [
          {
            "id": "A.11.01",
            "title": "Agent Architecture & MCP Fundamentals",
            "proposed": true
          },
          {
            "id": "A.11.02",
            "title": "Tool Permissions, Approval & Sandboxing",
            "proposed": true
          },
          {
            "id": "A.11.03",
            "title": "Workflow Evaluation, Audit Logs & Stop Controls",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.12",
        "title": "Local LLMs & Private AI Environments",
        "description": "Evaluar y operar modelos locales con protección de datos.",
        "topics": [
          {
            "id": "A.12.01",
            "title": "Local Inference & Model Selection",
            "proposed": true
          },
          {
            "id": "A.12.02",
            "title": "Isolation, Data Handling & Resource Limits",
            "proposed": true
          },
          {
            "id": "A.12.03",
            "title": "Local Evaluation & Reproducibility",
            "proposed": true
          }
        ]
      },
      {
        "id": "A.13",
        "title": "AI Security, Governance & Human Oversight",
        "description": "Gobernar el uso de IA en auditorías con control humano.",
        "topics": [
          {
            "id": "A.13.01",
            "title": "AI Use Policy, Authorization & Data Minimization",
            "proposed": true
          },
          {
            "id": "A.13.02",
            "title": "Prompt Injection, Untrusted Inputs & Output Review",
            "proposed": true
          },
          {
            "id": "A.13.03",
            "title": "Human Oversight, Auditability & Incident Handling",
            "proposed": true
          }
        ]
      }
    ]
  }
],

 units: {},
 plannedUnits: [
  {
    "id": "M.05.01.01",
    "title": "Attack Surface Fundamentals"
  },
  {
    "id": "M.05.01.02",
    "title": "Attack Vector Fundamentals"
  },
  {
    "id": "M.05.01.03",
    "title": "Entry Points"
  },
  {
    "id": "M.05.01.04",
    "title": "Attack Surface vs Attack Vector"
  },
  {
    "id": "M.05.01.05",
    "title": "Digital Attack Surface"
  },
  {
    "id": "M.05.01.06",
    "title": "Physical Attack Surface"
  },
  {
    "id": "M.05.01.07",
    "title": "Human Attack Surface"
  },
  {
    "id": "M.05.01.08",
    "title": "Attack Surface Mapping"
  },
  {
    "id": "M.05.01.09",
    "title": "Attack Surface Reduction"
  },
  {
    "id": "M.05.01.10",
    "title": "Integrative Practice"
  }
],
 related: {
  "M.03.07": [
    "T.09",
    "P.03",
    "P.04",
    "P.05",
    "A.04"
  ],
  "M.06.03": [
    "T.02",
    "P.01",
    "P.02",
    "A.05"
  ],
  "M.06.06": [
    "T.01",
    "T.02",
    "P.01",
    "P.04",
    "P.05",
    "A.05"
  ],
  "M.08.06": [
    "T.03",
    "T.05",
    "P.06",
    "P.07",
    "P.08",
    "A.06"
  ],
  "M.09.03": [
    "T.12",
    "P.01",
    "P.02",
    "P.04",
    "A.07"
  ],
  "M.99.03": [
    "T.06",
    "T.07",
    "P.01",
    "P.02",
    "P.04",
    "A.13"
  ],
  "A.00.01": [
    "M.00",
    "M.99"
  ],
  "A.00.02": [
    "M.00",
    "M.99"
  ],
  "A.00.03": [
    "M.00",
    "M.99"
  ],
  "A.01.01": [
    "M.02",
    "P.05"
  ],
  "A.01.02": [
    "M.02",
    "P.05"
  ],
  "A.01.03": [
    "M.02",
    "P.05"
  ],
  "A.02.01": [
    "T.06",
    "P.04"
  ],
  "A.02.02": [
    "T.06",
    "P.04"
  ],
  "A.02.03": [
    "T.06",
    "P.04"
  ],
  "A.03.01": [
    "M.01",
    "M.02"
  ],
  "A.03.02": [
    "M.01",
    "M.02"
  ],
  "A.03.03": [
    "M.01",
    "M.02"
  ],
  "A.04.01": [
    "M.03",
    "T.09"
  ],
  "A.04.02": [
    "M.03",
    "T.09"
  ],
  "A.04.03": [
    "M.03",
    "T.09"
  ],
  "A.05.01": [
    "M.05",
    "M.06",
    "T.01",
    "T.02"
  ],
  "A.05.02": [
    "M.05",
    "M.06",
    "T.01",
    "T.02"
  ],
  "A.05.03": [
    "M.05",
    "M.06",
    "T.01",
    "T.02"
  ],
  "A.06.01": [
    "M.08",
    "M.10"
  ],
  "A.06.02": [
    "M.08",
    "M.10"
  ],
  "A.06.03": [
    "M.08",
    "M.10"
  ],
  "A.07.01": [
    "M.02",
    "M.09",
    "M.99"
  ],
  "A.07.02": [
    "M.02",
    "M.09",
    "M.99"
  ],
  "A.07.03": [
    "M.02",
    "M.09",
    "M.99"
  ],
  "A.08.01": [
    "M.00",
    "M.10"
  ],
  "A.08.02": [
    "M.00",
    "M.10"
  ],
  "A.08.03": [
    "M.00",
    "M.10"
  ],
  "A.09.01": [
    "M.11",
    "M.12",
    "M.13",
    "M.99"
  ],
  "A.09.02": [
    "M.11",
    "M.12",
    "M.13",
    "M.99"
  ],
  "A.09.03": [
    "M.11",
    "M.12",
    "M.13",
    "M.99"
  ],
  "A.10.01": [
    "P.01",
    "P.02",
    "P.04"
  ],
  "A.10.02": [
    "P.01",
    "P.02",
    "P.04"
  ],
  "A.10.03": [
    "P.01",
    "P.02",
    "P.04"
  ],
  "A.11.01": [
    "M.02",
    "M.99",
    "P.04"
  ],
  "A.11.02": [
    "M.02",
    "M.99",
    "P.04"
  ],
  "A.11.03": [
    "M.02",
    "M.99",
    "P.04"
  ],
  "A.12.01": [
    "M.02",
    "P.04"
  ],
  "A.12.02": [
    "M.02",
    "P.04"
  ],
  "A.12.03": [
    "M.02",
    "P.04"
  ],
  "A.13.01": [
    "M.02",
    "M.99"
  ],
  "A.13.02": [
    "M.02",
    "M.99"
  ],
  "A.13.03": [
    "M.02",
    "M.99"
  ]
}
};
