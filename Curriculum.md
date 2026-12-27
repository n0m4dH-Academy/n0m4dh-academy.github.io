# Cybersecurity Auditing — Theory & Practice

Programa curricular · v1.1

**Estado:** programa curricular aprobado, con cuarta área y 14 módulos validados; los 42 temas nuevos son propuestas iniciales para revisión.

**Base:** metodología de auditoría de ciberseguridad, herramientas y programación, con granularidad extensible y diseño pedagógico accesible.

## 1. Objetivo

Adquirir las competencias para planificar, ejecutar, documentar y evaluar auditorías de ciberseguridad autorizadas. El material se diseña teniendo en cuenta las necesidades y fortalezas de las personas neurodivergentes, con una orientación visoespacial preferente, sin presuponer que todas comparten las mismas necesidades ni excluir otras formas de aprendizaje. El currículo se orienta hacia Vulnerability Management, Exposure Management, Pentesting y Red Teaming; no constituye una certificación profesional por sí mismo.

La metodología determina el recorrido; la necesidad determina la herramienta; el conocimiento adquirido facilita su utilización.

## 2. Arquitectura general

| Área | Función | Módulos | Temas iniciales |
|---|---|---:|---:|
| Methodology | Qué hacer y por qué | 15 | 139 |
| Toolbox | Con qué hacerlo | 15 | 61 |
| Programming & Scripting | Cómo operar, comprender y automatizar | 12 | 57 |
| AI-Assisted Security Auditing | Cómo integrar IA en los procesos | 14 | 42 (propuestos) |
| **Total provisional** | | **56** | **299** |

El orden de Methodology sigue el flujo de la auditoría. Evidence Management (M.99) acompaña todas las fases desde el inicio. Toolbox y Programming se ordenan por frecuencia de uso aproximada en auditoría generalista, transversalidad y dependencias de aprendizaje: Bash y PowerShell preceden a Python porque permiten operar en Linux y Windows. El orden no es obligatorio; una auditoría especializada puede precisar otro recorrido. Se accede a los temas instrumentales directamente desde la metodología cuando hagan falta.

No se duplicará sistemáticamente la teoría de cada herramienta: Methodology explica el objetivo, el mecanismo y cómo interpretar el hallazgo en la fase; Toolbox desarrolla el manejo del instrumento; Programming desarrolla capacidades de operación, análisis, comprensión y automatización. AI-Assisted Security Auditing integra asistencia, validación y automatización supervisada en todas las fases. Las referencias cruzadas enlazan temas y unidades concretos. Los nuevos temas de Toolbox y Programming son propuestas iniciales de descomposición que podrán revisarse.

## 3. Jerarquía, códigos y granularidad

| Nivel | Descripción | Ejemplo |
|---|---|---|
| Área | Dimensión curricular | Methodology |
| Módulo | Competencia general | M.05 — Attack Surface |
| Tema | Bloque temático | M.05.01 — Attack Surface & Attack Vectors |
| Unidad didáctica | Objetivo de aprendizaje concreto y verificable | M.05.01.01 — Attack Surface Fundamentals |

| Área | Patrón | Ejemplo |
|---|---|---|
| Methodology | M.MM.TT.UU | M.05.01.03 |
| Toolbox | T.MM.TT.UU | T.01.02.04 |
| Programming | P.MM.TT.UU | P.04.01.02 |
| AI-Assisted Security Auditing | A.MM.TT.UU | A.03.01.01 |

La letra inicial identifica el área curricular (M, T, P o A) y está separada por un punto. MM identifica el módulo, TT el tema y UU la unidad didáctica. Los tres niveles numéricos usan dos dígitos. Los códigos de padres terminan en su propio nivel, sin añadir segmentos de relleno: M.05, M.05.01, M.05.01.01. Los códigos 01–99 identifican las unidades; 00 se reserva para introducciones cuando proceda. Los códigos de módulos existentes se conservan, incluidos 00 y 99. Los temas pueden subdividirse cuando sea necesario. Los 139 bloques previos de metodología son temas, no unidades cerradas. No se fija el total de unidades por tema ni se exige enumerarlas todas antes de publicar. Los identificadores se reservan y conservan para evitar romper enlaces y progreso; no se renumeran unidades publicadas al incorporar contenido nuevo.

### Ejemplo de desarrollo del tema M.05.01

- M.05.01.01 — Attack Surface Fundamentals
- M.05.01.02 — Attack Vector Fundamentals
- M.05.01.03 — Entry Points
- M.05.01.04 — Attack Surface vs Attack Vector
- M.05.01.05 — Digital Attack Surface
- M.05.01.06 — Physical Attack Surface
- M.05.01.07 — Human Attack Surface
- M.05.01.08 — Attack Surface Mapping
- M.05.01.09 — Attack Surface Reduction
- M.05.01.10 — Integrative Practice

Este desglose es un ejemplo ampliable, no un compromiso de diez unidades exactas. La unidad de demostración TCP Flags anteriormente identificada como 06.03 pasa a M.06.03.01; M.06.03 se convierte en el tema padre. El prototipo conserva la unidad existente y su identificador de progreso.

## 4. Modelo didáctico y evaluación

### 4.1 Principio de diseño neuroinclusivo y orientación visoespacial

La accesibilidad cognitiva es un requisito de diseño del curso, no un complemento posterior. El material tendrá una orientación visoespacial preferente y contemplará la diversidad de perfiles de procesamiento. El propósito es reducir barreras de orientación, carga de memoria de trabajo, iniciación y continuidad de tareas, sin simplificar indebidamente el contenido técnico ni imponer un único estilo de aprendizaje.

| Principio | Aplicación didáctica |
|---|---|
| Estructura antes que detalle | Mapa de situación, relaciones y objetivo antes de la explicación técnica. |
| Representación visoespacial | Diagramas originales, topologías, flujos, secuencias, árboles de decisión y tablas comparativas cuando aclaren el concepto, con rótulos y equivalentes textuales. |
| Granularidad y ritmo | Una unidad, un objetivo observable; bloques breves, una acción activa a la vez, ritmo propio y pausas sin penalización. |
| Orientación permanente | Mostrar área, módulo, tema, unidad, prerrequisitos, posición y siguiente paso. |
| Reducción de carga cognitiva | Patrón de página estable, jerarquía clara, contenido esencial antes de ampliaciones opcionales, instrucciones concretas y sin información redundante. |
| Aprendizaje activo y feedback | Ejercicios de completar, relacionar, reconstruir, interpretar y decidir; corrección inmediata, explicaciones de errores, pistas opcionales y reintentos sin penalización. |
| Flexibilidad y accesibilidad | Navegación con teclado, etiquetas accesibles, contraste adecuado, tema claro/oscuro, adaptación multidispositivo, ausencia de tiempos forzados y de destellos o animaciones innecesarias. No comunicar exclusivamente mediante color. |
| Continuidad y cierre | Progreso visible y guardado, criterio de cierre explícito, tareas pequeñas y reanudables, e integración de la competencia adquirida con el mapa general. |

Preferencia visual no significa exclusividad visual: diagramas y textos se complementan, y cualquier elemento visual relevante se acompaña de descripción equivalente. La accesibilidad y experiencia de aprendizaje se validarán de forma iterativa con usos reales; las necesidades no son idénticas para todas las personas divergentes.

### 4.2 Unidad didáctica, práctica y evaluación

Cada unidad didáctica corresponde a un objetivo observable y adopta el formato de libro de texto digital validado: Theory (conceptos, lenguaje visoespacial, diagramas, ejemplos), Practice (ejercicios interactivos autocorregibles con pistas y feedback), Lab cuando proceda y verificación. Puede incorporar interpretación de resultados, diagramas incompletos, simulaciones, casos y referencias cruzadas. El texto se redacta principalmente en castellano manteniendo términos técnicos en inglés.

El cierre de un tema se establece por sus objetivos de aprendizaje. El cierre de un módulo metodológico requiere una actividad integradora y un entregable profesional trazable; la calificación automática no equivale por sí sola a competencia práctica. El progreso se guarda localmente en la versión inicial; no hay sincronización entre dispositivos aún.

Solo se realizarán pruebas dentro de sistemas propios o expresamente autorizados y de sus Rules of Engagement. Los ejemplos serán originales, sintéticos o saneados. TryHackMe sirve de entrenamiento privado; no se publicarán respuestas, flags ni write-ups de las rooms.

## 5. Methodology — Índice de módulos y temas

- M.00–M.02: Fundamentos y preparación.
- M.03–M.05: Reconocimiento y exposición.
- M.06–M.07: Enumeración e identificación.
- M.08–M.09: Evaluación y validación.
- M.10–M.12: Riesgos, remediación y retest.
- M.13: Comunicación de resultados.
- M.99: Evidencias (transversal; se inicia antes de las primeras prácticas).

**15 módulos y 139 temas.**

### M.00 — General — Fundamentals & Methodology

**Competencia:** Comprender la arquitectura de los sistemas y el proceso de auditoría.

- M.00.01 — Cybersecurity Auditing & Pentesting
- M.00.02 — Security Principles: CIA, AAA & Defense in Depth
- M.00.03 — Assets, Threats, Vulnerabilities & Risks
- M.00.04 — Operating Systems: Linux & Windows
- M.00.05 — Files, Processes, Permissions & Users
- M.00.06 — Networking Fundamentals: OSI & TCP/IP
- M.00.07 — IP Addressing, Subnets & Routing
- M.00.08 — Web, Cloud & Identity Fundamentals
- M.00.09 — Lab Setup, CLI & Basic Scripting
- M.00.10 — Audit Workflow & Methodology

**Entregable:** Mapa maestro de auditoría y laboratorio configurado.

### M.01 — Scope

**Competencia:** Delimitar objetivos, activos y cobertura.

- M.01.01 — Audit Objectives & Types of Assessment
- M.01.02 — Stakeholders & Business Context
- M.01.03 — In-Scope & Out-of-Scope Assets
- M.01.04 — Assessment Approaches: Black, Grey & White Box
- M.01.05 — Constraints, Dependencies & Coverage
- M.01.06 — Scope Statement & Acceptance Criteria
- M.01.07 — Framework Selection: Methodology, Standards & Regulatory Requirements
- M.01.08 — General Testing Methodologies: NIST SP 800-115, PTES, OSSTMM & CREST Guidance
- M.01.09 — Application Security: OWASP WSTG, ASVS, MASVS/MASTG & API Security
- M.01.10 — Control & Configuration Assessment: ISO/IEC 27001, ISO 19011, NIST SP 800-53A & CIS Benchmarks
- M.01.11 — Sectoral & Regulatory Context: PCI DSS, ENS, NIS2 & GDPR (where applicable)
- M.01.12 — Threat-Led Red Teaming: TIBER-EU & DORA TLPT
- M.01.13 — Cloud, SaaS & OT/ICS: Provider Policies, Shared Responsibility & Safety Constraints
- M.01.14 — Framework-to-Scope Traceability Matrix
- M.01.15 — Integrative Scoping Case Study

**Entregable:** Scope Statement, inventario inicial y matriz de aplicabilidad de marcos (referencia, versión, requisito, activo, prueba, exclusión y criterio de aceptación).

### M.02 — Rules of Engagement

**Competencia:** Traducir la autorización en límites operativos verificables.

- M.02.01 — Authorization & Ethical Boundaries
- M.02.02 — Pre-Engagement & Permissions
- M.02.03 — Permitted & Prohibited Techniques
- M.02.04 — Test Windows, Rate Limits & Stop Conditions
- M.02.05 — Incident Handling & Communication
- M.02.06 — Changes to Scope & Operational Checklist
- M.02.07 — Framework-to-RoE Mapping & Provider Authorization
- M.02.08 — Specialized Engagement Constraints: Cloud, OT/ICS & Threat-Led Testing
- M.02.09 — Privacy, Data Handling, Evidence Retention & Third-Party Restrictions
- M.02.10 — RoE Approval, Exception Handling & Integrative Case Study

**Entregable:** Rules of Engagement, matriz de requisitos y restricciones, checklist de autorización y aprobación del cliente.

### M.03 — OSINT

**Competencia:** Identificar información pública y distinguir hechos de inferencias.

- M.03.01 — Passive vs Active Reconnaissance
- M.03.02 — Search Strategy & Seed Data
- M.03.03 — Search Engines & Public Sources
- M.03.04 — Domains, DNS Records & Certificate Transparency
- M.03.05 — Digital Footprint & Metadata
- M.03.06 — Identity Correlation & Source Verification
- M.03.07 — OSINT Graphs & Maltego
- M.03.08 — Exposure Findings & OSINT Report

**Entregable:** Registro de fuentes y mapa OSINT.

### M.04 — Asset Discovery

**Competencia:** Identificar y clasificar activos autorizados.

- M.04.01 — Asset Types & Ownership
- M.04.02 — Domain & Subdomain Discovery
- M.04.03 — IP Ranges & Network Mapping
- M.04.04 — Host Discovery & Reachability
- M.04.05 — Cloud, SaaS & External Assets
- M.04.06 — Accounts, Endpoints & Internal Assets
- M.04.07 — Asset Inventory, Classification & Confidence
- M.04.08 — Asset Relationships & Coverage Gaps

**Entregable:** Inventario de activos con relaciones y confianza.

### M.05 — Attack Surface — Exposure & Threat Modeling

**Competencia:** Representar puntos de entrada, exposición, identidades y relaciones de confianza.

- M.05.01 — Attack Surface & Attack Vectors
- M.05.02 — External vs Internal Exposure
- M.05.03 — Identity, Authentication & Authorization
- M.05.04 — Accounts, Roles, Groups & Privilege
- M.05.05 — Identity Exposure & Account Recovery Risks
- M.05.06 — Credentials, Secrets & Access Hygiene
- M.05.07 — System Architecture & Data Flow Diagrams (DFD)
- M.05.08 — Trust Boundaries & Entry Points
- M.05.09 — Threat Modeling & STRIDE
- M.05.10 — Abuse Cases & Attack Paths
- M.05.11 — PASTA, DREAD & MITRE ATT&CK: roles and limitations
- M.05.12 — Exposure Prioritization & Attack Surface Map

**Entregable:** Mapa de superficie, DFD, modelo de amenazas preliminar.

### M.06 — Port & Service Enumeration

**Competencia:** Interpretar tráfico y enumerar puertos y servicios con control de alcance.

- M.06.01 — TCP Three-Way Handshake
- M.06.02 — TCP & UDP Ports
- M.06.03 — TCP Flags
- M.06.04 — Host Discovery Methods (Nmap)
- M.06.05 — TCP Connect Scan
- M.06.06 — TCP SYN Scan
- M.06.07 — UDP Scan
- M.06.08 — Advanced Port Scans & Limitations
- M.06.09 — Port States & Packet Interpretation
- M.06.10 — Scope, Scan Performance & Safety
- M.06.11 — Service & Version Detection
- M.06.12 — Nmap Scripting Engine (authorized checks)
- M.06.13 — Output Interpretation & Corroboration
- M.06.14 — Enumeration Evidence & Results
- M.06.15 — Integrative Enumeration Lab

**Entregable:** Tabla de hosts, puertos, protocolos y estados.

### M.07 — Technology Identification

**Competencia:** Identificar productos, versiones y dependencias con grado de confianza.

- M.07.01 — Technology Fingerprinting
- M.07.02 — Service Banners & Version Confidence
- M.07.03 — Operating System Identification
- M.07.04 — HTTP, TLS & Web Technologies
- M.07.05 — Frameworks, CMS & Dependencies
- M.07.06 — Network Services & Remote Access Technologies
- M.07.07 — Cloud & Container Technologies
- M.07.08 — Technology Inventory & Verification

**Entregable:** Inventario tecnológico contrastado.

### M.08 — Vulnerability Assessment

**Competencia:** Identificar candidatos y distinguir vulnerabilidad, configuración insegura y exposición.

- M.08.01 — Vulnerability Types & Misconfigurations
- M.08.02 — CVE, CWE & Vulnerability Advisories
- M.08.03 — CVSS, EPSS & Known Exploited Vulnerabilities
- M.08.04 — Vulnerability Scanning: authenticated vs unauthenticated
- M.08.05 — Network & Host Vulnerability Assessment
- M.08.06 — Web Application & API Security / OWASP
- M.08.07 — Identity & Access Misconfigurations
- M.08.08 — Cloud & Dependency Assessment
- M.08.09 — False Positives, Confidence & Coverage
- M.08.10 — Candidate Finding Register

**Entregable:** Registro de candidatos con referencias y evidencias iniciales.

### M.09 — Manual Validation

**Competencia:** Comprobar hallazgos de forma controlada y reproducible.

- M.09.01 — Validation Strategy & Preconditions
- M.09.02 — Hypothesis, Reproduction & Evidence
- M.09.03 — Safe Proof of Concept in Authorized Labs
- M.09.04 — Web & API Validation
- M.09.05 — Authentication & Access Control Validation
- M.09.06 — Host & Service Configuration Validation
- M.09.07 — Privilege & Attack Path Validation in Labs
- M.09.08 — False Positives & Unverified Findings
- M.09.09 — Impact Demonstration & Cleanup

**Entregable:** Registro de hallazgos confirmados, descartados o no verificables.

### M.10 — Risk Assessment

**Competencia:** Contextualizar severidad, probabilidad, impacto y riesgo residual.

- M.10.01 — Technical Severity vs Business Risk
- M.10.02 — Likelihood, Impact & Asset Criticality
- M.10.03 — CVSS Interpretation & Contextual Prioritization
- M.10.04 — Threat Exploitability & Exposure
- M.10.05 — Risk Matrix & Scoring
- M.10.06 — Attack Path Impact & Compensating Controls
- M.10.07 — Inherent & Residual Risk
- M.10.08 — Risk Register & Treatment Decisions

**Entregable:** Registro de riesgos y prioridades justificadas.

### M.11 — Remediation

**Competencia:** Proponer medidas proporcionadas y criterios verificables.

- M.11.01 — Risk Treatment Options
- M.11.02 — Root Cause Analysis
- M.11.03 — Patching, Hardening & Configuration
- M.11.04 — Identity & Access Remediation
- M.11.05 — Network, Web & Cloud Controls
- M.11.06 — Compensating Controls & Trade-offs
- M.11.07 — Remediation Roadmap & Acceptance Criteria

**Entregable:** Plan de remediación con responsables y prioridades.

### M.12 — Retest

**Competencia:** Verificar la eficacia de las medidas y registrar pendientes.

- M.12.01 — Retest Scope & Preconditions
- M.12.02 — Reproducing the Original Validation
- M.12.03 — Verifying Fixes & Regression Risks
- M.12.04 — Remediated, Partially Remediated & Open Findings
- M.12.05 — Residual Risk & Closure Evidence

**Entregable:** Informe de retest y riesgo actualizado.

### M.13 — Final Report

**Competencia:** Comunicar resultados técnicos y ejecutivos de manera trazable.

- M.13.01 — Report Structure & Audience
- M.13.02 — Executive Summary
- M.13.03 — Scope, Methodology & Limitations
- M.13.04 — Technical Finding: Description, Evidence & Impact
- M.13.05 — Risk Rating & Remediation Recommendations
- M.13.06 — Appendices, Evidence References & Retest
- M.13.07 — Quality Review, Sanitization & Delivery

**Entregable:** Informe final ejecutivo y técnico.

### M.99 — Evidence Management

**Competencia:** Mantener trazabilidad, integridad y privacidad desde el primer ejercicio.

- M.99.01 — Evidence Types, IDs & Naming
- M.99.02 — Capture, Context, Timestamps & Tool Versions
- M.99.03 — Evidence Integrity & Hashing
- M.99.04 — Facts, Hypotheses & Findings
- M.99.05 — Evidence-to-Finding Traceability
- M.99.06 — Secure Storage, Data Minimization & Sanitization
- M.99.07 — Evidence Register & Quality Review

**Entregable:** Repositorio de evidencia original y copias saneadas.

## 6. Toolbox — Índice de módulos y temas

**15 módulos y 61 temas iniciales propuestos.** Orden orientativo de uso y revisión de acuerdo con el tipo de encargo. El estudio de una herramienta comprende funcionamiento, opciones pertinentes, interpretación, limitaciones, seguridad, evidencias y práctica autorizada. Las herramientas agrupadas podrán desglosarse en unidades o temas individualizados.

### T.01 — Nmap

**Competencia:** Descubrimiento, enumeración y análisis de resultados.

- T.01.01 — Nmap Fundamentals & Authorized Scope
- T.01.02 — Host Discovery & Scan Types
- T.01.03 — Port States, Service & Version Detection
- T.01.04 — NSE, Output Formats & Safe Scan Configuration
- T.01.05 — Results Interpretation & Evidence

### T.02 — Wireshark / tcpdump

**Competencia:** Captura y análisis de comunicaciones.

- T.02.01 — Packet Capture Fundamentals & Capture Scope
- T.02.02 — Capture vs Display Filters
- T.02.03 — Protocol Analysis & TCP Flows
- T.02.04 — Traffic Interpretation & Evidence

### T.03 — cURL / wget

**Competencia:** Interacción con servicios y recursos web.

- T.03.01 — HTTP Requests & Responses
- T.03.02 — Headers, Methods & Authentication
- T.03.03 — TLS, Downloads & File Integrity
- T.03.04 — Output Handling & Evidence

### T.04 — Netcat / Socat

**Competencia:** Comprobación de comunicaciones y servicios en entornos autorizados.

- T.04.01 — Sockets & Connections
- T.04.02 — TCP vs UDP & Service Connectivity
- T.04.03 — Safe Lab Communication & Data Handling
- T.04.04 — Troubleshooting & Evidence

### T.05 — Burp Suite

**Competencia:** Evaluación de aplicaciones web y API.

- T.05.01 — Project Setup, Proxy & Scope
- T.05.02 — HTTP Messages & History
- T.05.03 — Request Analysis & Controlled Reproduction
- T.05.04 — Test Coverage, Validation & Reporting

### T.06 — Git

**Competencia:** Control de versiones y trazabilidad.

- T.06.01 — Repositories & Commits
- T.06.02 — Branches, Diffs & History
- T.06.03 — Remotes, Tags & Collaboration
- T.06.04 — Secret Hygiene & Evidence Versioning

### T.07 — CyberChef

**Competencia:** Transformación e interpretación de datos.

- T.07.01 — Recipes & Data Formats
- T.07.02 — Encoding, Decoding & Escaping
- T.07.03 — Hashes, Parsing & Extraction
- T.07.04 — Reproducible Data Transformations

### T.08 — Gobuster / ffuf

**Competencia:** Descubrimiento de recursos autorizados.

- T.08.01 — Discovery Fundamentals & Scope
- T.08.02 — Wordlists & Test Configuration
- T.08.03 — Response Filtering & Coverage
- T.08.04 — Results Validation & Evidence

### T.09 — Maltego

**Competencia:** OSINT y representación de relaciones.

- T.09.01 — Entities, Links & Graphs
- T.09.02 — Seeds, Sources & Transforms
- T.09.03 — Correlation, Verification & Confidence
- T.09.04 — Graph Refinement & Sanitization

### T.10 — Greenbone / OpenVAS

**Competencia:** Evaluación de vulnerabilidades.

- T.10.01 — Scanner Architecture & Setup
- T.10.02 — Target Scope & Scan Configuration
- T.10.03 — Scan Results, CVEs & Prioritization
- T.10.04 — False Positives, Validation & Reporting

### T.11 — Nessus

**Competencia:** Evaluación de vulnerabilidades.

- T.11.01 — Scanner Fundamentals & Scope
- T.11.02 — Policies & Authenticated Assessment
- T.11.03 — Plugins, Results & Prioritization
- T.11.04 — Validation & Reporting

### T.12 — Metasploit Framework

**Competencia:** Validación controlada en laboratorios autorizados.

- T.12.01 — Framework Architecture & Module Types
- T.12.02 — Lab Setup, Preconditions & Authorization
- T.12.03 — Interpreting Module Documentation & Results
- T.12.04 — Evidence, Safety & Cleanup

### T.13 — John the Ripper / Hashcat

**Competencia:** Evaluación autorizada de contraseñas y hashes.

- T.13.01 — Password Storage & Hash Formats
- T.13.02 — Approved Offline Assessment & Test Data
- T.13.03 — Results Interpretation & Password Policy
- T.13.04 — Safe Handling, Reporting & Remediation

### T.14 — BloodHound

**Competencia:** Evaluación de relaciones y privilegios en sistemas de identidad.

- T.14.01 — Identity Graphs & Relationships
- T.14.02 — Authorized Collection & Data Privacy
- T.14.03 — Privilege Relationships & Exposure Analysis
- T.14.04 — Findings, Confidence & Remediation

### T.15 — Impacket

**Competencia:** Comprensión y evaluación autorizada de servicios Windows/AD.

- T.15.01 — Windows Network Protocols & Library Concepts
- T.15.02 — Authorized Lab Setup & Scope
- T.15.03 — Protocol Interaction & Diagnostic Interpretation
- T.15.04 — Evidence & Safe Data Handling


## 7. Programming & Scripting — Índice de módulos y temas

**12 módulos y 57 temas iniciales propuestos.** No se pretende impartir carreras completas de programación: el contenido se adapta a las capacidades operativas, analíticas, de lectura de código y automatización necesarias para una auditora.

### P.01 — Bash / Linux CLI

**Competencia:** Operación y automatización en Linux.

- P.01.01 — Shell, Terminal & Command Syntax
- P.01.02 — Filesystem, Navigation & Permissions
- P.01.03 — Pipes, Redirections & Text Processing
- P.01.04 — Processes, Environment & Networking Commands
- P.01.05 — Variables, Conditions, Loops & Functions
- P.01.06 — Script Safety, Error Handling & Logs

### P.02 — PowerShell / Windows CLI

**Competencia:** Operación y automatización en Windows.

- P.02.01 — Shell, Cmdlets & Object Pipeline
- P.02.02 — Windows Files, Users & Permissions
- P.02.03 — Objects, Filtering & Formatting
- P.02.04 — Processes, Services & Network Diagnostics
- P.02.05 — Variables, Conditions, Functions & Scripts
- P.02.06 — Error Handling, Logging & Safe Administration

### P.03 — Regular Expressions

**Competencia:** Búsqueda, filtrado y extracción de datos.

- P.03.01 — Patterns, Character Classes & Anchors
- P.03.02 — Quantifiers, Groups & Alternation
- P.03.03 — Matching, Capture & Replacement
- P.03.04 — Logs, CLI Tools & Validation

### P.04 — Python

**Competencia:** Scripting, automatización y desarrollo de herramientas.

- P.04.01 — Environment, Syntax & Data Types
- P.04.02 — Control Flow, Functions & Modules
- P.04.03 — Files, Exceptions & Logging
- P.04.04 — Data Structures, CSV & JSON
- P.04.05 — HTTP/API Clients & Networking in Labs
- P.04.06 — Automation, Testing & Reusable Tools

### P.05 — JSON, XML & YAML

**Competencia:** Interpretación e intercambio de datos estructurados.

- P.05.01 — Structured Data & Serialization
- P.05.02 — JSON Objects, Arrays & Schema
- P.05.03 — XML Structure & Parsing
- P.05.04 — YAML Configuration & Safe Parsing
- P.05.05 — Data Validation & Transformation

### P.06 — HTML & CSS

**Competencia:** Comprensión de interfaces web.

- P.06.01 — HTML Structure & Semantic Elements
- P.06.02 — Forms, Inputs & HTTP Context
- P.06.03 — CSS Selectors, Layout & Rendering
- P.06.04 — DOM Structure & Client-Side Inspection

### P.07 — JavaScript

**Competencia:** Comprensión de lógica y aplicaciones web.

- P.07.01 — Syntax, Variables & Types
- P.07.02 — Control Flow, Functions & Objects
- P.07.03 — DOM, Events & Forms
- P.07.04 — Asynchronous JavaScript & Fetch
- P.07.05 — Client–Server Boundaries & Defensive Code Review

### P.08 — SQL

**Competencia:** Comprensión y consulta de bases de datos.

- P.08.01 — Relational Data & Schema
- P.08.02 — Queries, Filtering & Joins
- P.08.03 — Data Modification & Transactions
- P.08.04 — Permissions & Parameterized Queries
- P.08.05 — Safe Lab Data Analysis & Defensive Review

### P.09 — Java

**Competencia:** Comprensión de aplicaciones empresariales.

- P.09.01 — Java Syntax, Types & Control Flow
- P.09.02 — Classes, Objects & Exceptions
- P.09.03 — Dependencies, JVM & Build Concepts
- P.09.04 — Web Applications & Defensive Code Review

### P.10 — PHP

**Competencia:** Comprensión de aplicaciones web del lado servidor.

- P.10.01 — PHP Syntax & Data Types
- P.10.02 — Requests, Forms & Sessions
- P.10.03 — Database Access & Parameterization
- P.10.04 — Dependencies, Configuration & Defensive Review

### P.11 — C / C++

**Competencia:** Comprensión de sistemas y memoria.

- P.11.01 — Compilation, Types & Control Flow
- P.11.02 — Pointers, Arrays & Memory
- P.11.03 — Structs, Functions & Resource Lifetime
- P.11.04 — Memory Safety, Debugging & Defensive Review

### P.12 — Assembly

**Competencia:** Comprensión del código de bajo nivel.

- P.12.01 — CPU, Registers & Memory
- P.12.02 — Instruction Set & Addressing Concepts
- P.12.03 — Stack, Calling Conventions & Control Flow
- P.12.04 — Disassembly Reading & Safe Lab Analysis


## 8. AI-Assisted Security Auditing — Índice de módulos y temas

**14 módulos aprobados. 42 temas iniciales propuestos para revisión.**

AI for Security: utilizar IA para asistir auditorías autorizadas. Security for AI: auditar sistemas de IA, materia especializada de Methodology. El objetivo es cooperación humano–IA, no delegación de responsabilidad ni autonomía sin límites. No se envían datos del cliente a proveedores externos sin autorización expresa; los resultados, fuentes y evidencias se validan de forma independiente. Las herramientas y agentes operan dentro del Scope y RoE, con permisos mínimos, registro de acciones, aprobación humana y condiciones de parada.

### A.00 — AI Fundamentals for Cybersecurity

**Competencia:** Comprender capacidades, límites y riesgos de la IA.

- A.00.01 — AI, Machine Learning & LLM Fundamentals
- A.00.02 — Capabilities, Limitations & Hallucinations
- A.00.03 — Human–AI Collaborative Auditing

### A.01 — Prompt Engineering & Context Management

**Competencia:** Estructurar consultas, contexto y resultados reproducibles.

- A.01.01 — Prompt Structure & Task Definition
- A.01.02 — Context, Grounding & Source Verification
- A.01.03 — Structured Outputs & Evaluation

### A.02 — AI Models, Tools & Platforms

**Competencia:** Seleccionar modelos e instrumentos según necesidades y restricciones.

- A.02.01 — Model Selection & Evaluation
- A.02.02 — AI Interfaces, APIs & Tool Integration
- A.02.03 — Cost, Privacy & Deployment Trade-offs

### A.03 — AI-Assisted Planning, Scope & RoE

**Competencia:** Formalizar alcance y autorización con supervisión humana.

- A.03.01 — Scope & Asset Inventory Assistance
- A.03.02 — Rules of Engagement & Approval Gates
- A.03.03 — Audit Planning & Traceability

### A.04 — AI-Assisted Reconnaissance & OSINT

**Competencia:** Organizar fuentes autorizadas y contrastar resultados.

- A.04.01 — Source Evaluation & OSINT Planning
- A.04.02 — Entity Correlation & Visual Maps
- A.04.03 — Privacy, Provenance & OSINT Validation

### A.05 — AI-Assisted Enumeration & Attack Surface Analysis

**Competencia:** Interpretar inventarios y visualizar exposición.

- A.05.01 — Interpreting Authorized Inventory & Scan Results
- A.05.02 — Attack Surface Mapping & Correlation
- A.05.03 — Coverage, False Positives & Verification

### A.06 — AI-Assisted Vulnerability Analysis

**Competencia:** Contrastar hallazgos, fuentes y evidencias.

- A.06.01 — Vulnerability Data & Source Verification
- A.06.02 — Finding Triage & Prioritization
- A.06.03 — False Positives & Evidence Validation

### A.07 — AI-Assisted Pentesting

**Competencia:** Asistir pruebas autorizadas, con límites y validación humana.

- A.07.01 — Test Planning within Authorized Scope
- A.07.02 — Lab-based Validation & Safe Evidence Collection
- A.07.03 — Human Review & Stop Conditions

### A.08 — AI-Assisted Threat Modeling & Risk Assessment

**Competencia:** Modelar sistemas, fronteras y riesgos verificables.

- A.08.01 — Architecture, DFDs & Trust Boundaries
- A.08.02 — Threat Modeling Assistance & Coverage
- A.08.03 — Risk Analysis & Residual Risk Review

### A.09 — AI-Assisted Reporting & Remediation

**Competencia:** Construir informes verificables y propuestas de remediación.

- A.09.01 — Findings, Evidence & Report Structure
- A.09.02 — Remediation Recommendations & Review
- A.09.03 — Retest, Executive Summary & Communication

### A.10 — AI-Assisted Scripting & Automation

**Competencia:** Diseñar y revisar automatizaciones con pruebas y restricciones.

- A.10.01 — Script Design & Code Review
- A.10.02 — Testing, Input Validation & Error Handling
- A.10.03 — Controlled Automation & Reproducibility

### A.11 — AI Agents, MCP & Agentic Workflows

**Competencia:** Diseñar agentes y conexiones con permisos mínimos.

- A.11.01 — Agent Architecture & MCP Fundamentals
- A.11.02 — Tool Permissions, Approval & Sandboxing
- A.11.03 — Workflow Evaluation, Audit Logs & Stop Controls

### A.12 — Local LLMs & Private AI Environments

**Competencia:** Evaluar y operar modelos locales con protección de datos.

- A.12.01 — Local Inference & Model Selection
- A.12.02 — Isolation, Data Handling & Resource Limits
- A.12.03 — Local Evaluation & Reproducibility

### A.13 — AI Security, Governance & Human Oversight

**Competencia:** Gobernar el uso de IA en auditorías con control humano.

- A.13.01 — AI Use Policy, Authorization & Data Minimization
- A.13.02 — Prompt Injection, Untrusted Inputs & Output Review
- A.13.03 — Human Oversight, Auditability & Incident Handling

## 9. Referencias cruzadas entre áreas

| Tema de Methodology | Toolbox | Programming |
|---|---|---|
| M.03.07 OSINT Graphs & Maltego | T.09 Maltego | P.03 RegEx, P.04 Python, P.05 datos estructurados |
| M.06.03 TCP Flags | T.02 Wireshark / tcpdump | P.01 Bash, P.02 PowerShell cuando corresponda |
| M.06.06 TCP SYN Scan | T.01 Nmap, T.02 Wireshark / tcpdump | P.01 Bash, P.04 Python, P.05 datos estructurados |
| M.08.06 Web Application & API Security / OWASP | T.03 cURL / wget, T.05 Burp Suite | P.06 HTML/CSS, P.07 JavaScript, P.08 SQL |
| M.09.03 Safe Proof of Concept in Authorized Labs | T.12 Metasploit Framework cuando esté autorizado | P.01 Bash, P.02 PowerShell, P.04 Python según necesidad |
| M.99.03 Evidence Integrity & Hashing | T.06 Git, T.07 CyberChef | P.01 Bash, P.02 PowerShell, P.04 Python |

La nueva área A se conecta con las fases correspondientes de Methodology y con Toolbox y Programming. La vinculación puede ser requisito previo, consulta de apoyo o aplicación práctica. No obliga a recorrer toda Toolbox o Programming antes de realizar una unidad metodológica.

## 10. Selección contextual de marcos — módulos M.01 y M.02

Los marcos no se aplican todos a la vez. Se seleccionan y documentan según el alcance contractual, los activos, el objetivo, el sector, la jurisdicción y las restricciones del cliente y sus proveedores. Un marco o estándar no constituye por sí mismo autorización para probar un activo. La legislación y las condiciones contractuales y operativas aplicables se verifican para cada encargo.

| Tipo de encargo | Referencias a estudiar | Implicación para Scope y RoE |
|---|---|---|
| Evaluación de vulnerabilidades o pentest general | NIST SP 800-115; PTES; OSSTMM; guía CREST | Objetivos, límites, métodos, planificación, aprobación y condiciones de parada. |
| Web / API | OWASP WSTG; ASVS; OWASP API Security Top 10 como referencia de riesgos | Aplicaciones, API, endpoints, roles, entorno, cobertura y datos de prueba. ASVS define requisitos; WSTG orienta las pruebas; Top 10 no es un plan completo. |
| Mobile | OWASP MASVS / MASTG | Plataformas, builds, dispositivos, servicios asociados, controles y pruebas. |
| Configuración técnica / auditoría de controles | CIS Benchmarks; NIST SP 800-53A | Tecnología, perfil de configuración, controles y procedimientos de verificación acordados. |
| Auditoría de SGSI | ISO/IEC 27001; ISO 19011 | Límites del SGSI, criterios de auditoría, evidencia y competencias; no equivale por sí misma a un pentest. |
| Entorno de tarjetas de pago | PCI DSS | Entorno de datos de titulares, sistemas relevantes, segmentación, tipo de prueba y criterios de cobertura según requisito aplicable. |
| Sector público español y proveedores incluidos | ENS | Sistema y categoría aplicables, medidas y evidencias; no asumir que todo contrato público exige el mismo tipo de prueba. |
| Red Team / TLPT financiero | TIBER-EU y DORA TLPT cuando corresponda | Funciones críticas, gobierno del ejercicio, equipos, escenarios acordados y límites de seguridad. |
| Cloud / SaaS | Políticas de pruebas del proveedor (p. ej. AWS, Azure), responsabilidad compartida | Servicios y tenants propios, permisos de terceros, actividades permitidas y restricciones específicas. |
| OT / ICS | NIST SP 800-82; IEC 62443 como referencia sectorial | Seguridad física, continuidad, ventanas y salvaguardas; priorizar técnicas no intrusivas según autorización. |
| Privacidad y regulación transversal | RGPD, NIS2 y normativa aplicable | Identificar obligaciones relevantes y acordar minimización, tratamiento, retención, comunicación y gestión de incidentes. No sustituye una revisión jurídica. |

### Matriz de trazabilidad de alcance y autorización

Cada fila se vincula a una versión del marco y a un requisito o criterio: referencia → requisito → objetivo/activo incluido o excluido → método autorizado → condición/restricción → evidencia esperada → responsable de aprobación. Una condición no autorizada permanece fuera del Scope o del RoE hasta su resolución y aprobación expresa.

### Referencias de consulta

- [NIST SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final)
- [PTES — Pre-engagement](https://github.com/pentest-standard/docs/blob/master/preengagement_interactions.rst)
- [OSSTMM](https://www.isecom.org/osstmm/)
- [OWASP WSTG](https://wstg.owasp.org/) · [ASVS](https://asvs.owasp.org/) · [Mobile Application Security](https://mas.owasp.org/)
- [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks)
- [ISO/IEC 27001](https://www.iso.org/standard/27001) · [ISO 19011](https://www.iso.org/standard/19011)
- [PCI SSC](https://www.pcisecuritystandards.org/)
- [ENS — RD 311/2022, texto consolidado](https://www.boe.es/eli/es/rd/2022/05/03/311/con)
- [TIBER-EU](https://www.ecb.europa.eu/paym/cyber-resilience/tiber-eu/html/index.en.html)
- [AWS — Penetration Testing Policy](https://aws.amazon.com/security/penetration-testing/)
- [NIST SP 800-82](https://csrc.nist.gov/pubs/sp/800/82/r3/final)
- [CREST](https://www.crest-approved.org/)

## 11. Implementación progresiva

1. Validación del programa curricular: completada.
2. Adaptar el prototipo aprobado al árbol área → módulo → tema → unidad, conservar diseño responsive, plantilla, ejercicios, pistas, corrección y persistencia local. Migrar TCP Flags a M.06.03.01 y sus referencias y progreso local cuando sea posible.
3. Crear el contenido base. El índice mostrará los temas disponibles y los que estén en preparación; no se requiere redactar todas las unidades antes de iniciar el curso. Comenzar por M.00.01 y las unidades instrumentales que hagan falta; preparar M.99 antes de las prácticas y cerrar Scope y RoE antes de cualquier prueba activa.
4. Distribuir el contenido base mediante GitHub Pages y verificar navegación y acceso multidispositivo.
5. Añadir unidades progresivamente, manteniendo sus códigos estables y las referencias cruzadas. Estudiarlas, practicar y validar competencias; generar entregables y evidencias saneadas para el portfolio.

**Punto de cierre de esta fase:** aprobación de la arquitectura curricular y del índice base. La elaboración completa de todas las unidades no es requisito previo de publicación.