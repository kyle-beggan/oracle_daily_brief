export interface PrimeContractItem {
  contract_name: string;
  description: string;
  start_date: string;
  end_date: string;
}

export const PRIME_CONTRACTS_BY_TERRITORY: Record<string, Record<string, PrimeContractItem[]>> = {
  "U.S. Department of Homeland Security Headquarters": {
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "DHS Data Center and Cloud Optimization (DCCO) Support Services",
        description:
          "Provides enterprise hybrid cloud engineering, data center consolidation, and mission-critical application migration across DHS Headquarters and component environments. GDIT manages core infrastructure operations, cloud landing zones, and automated DevSecOps pipelines supporting department-wide IT modernization.",
        start_date: "Oct 2021",
        end_date: "Sep 2028"
      },
      {
        contract_name: "DHS Enterprise Network & Security Operations (Stennis SOC / NOC)",
        description:
          "Delivers 24x7x365 enterprise network operations, cybersecurity monitoring, and incident response across the DHS OneNet backbone. The vehicle covers zero-trust network architecture enforcement, cloud security telemetry integration, and high-availability mission communications.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "DHS Office of Biometric Identity Management (OBIM) HART System Integration",
        description:
          "Supports the Homeland Advanced Recognition Technology (HART) cloud platform, providing multimodal biometric matching, database scalability, and high-availability identity services. Work includes integrating facial, iris, and fingerprint records across DHS and interagency law enforcement partners.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS HQ Enterprise Identity, Credential, and Access Management (ICAM)",
        description:
          "Engineers and sustains department-wide zero-trust identity federation, privileged access management, and PIV credentialing workflows across unclassified and classified enclaves. The platform enforces fine-grained access control for cloud-hosted applications and enterprise databases.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "DHS OCIO Enterprise Cloud FinOps & Multi-Cloud Brokerage Services",
        description:
          "Provides cloud cost optimization, license management, and automated provisioning governance across DHS commercial and government cloud enclaves. GDIT assists program offices in migrating legacy relational databases and containerized workloads into FedRAMP High cloud regions.",
        start_date: "Jun 2023",
        end_date: "Jun 2028"
      }
    ],
    "Leidos": [
      {
        contract_name: "DHS Enterprise IT Operations & End-User Services (EITOS)",
        description:
          "Supports DHS Headquarters Office of the Chief Information Officer (OCIO) with enterprise service desk, digital workplace engineering, and unified endpoint management. Leidos modernizes identity access management, cloud collaboration tooling, and automated IT service workflows across HQ directorates.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "DHS OCIO Enterprise Architecture & Cloud Governance IDIQ",
        description:
          "Provides systems engineering, enterprise architecture governance, and multi-cloud integration advisory for DHS mission systems. Work includes evaluating AI readiness, rationalizing legacy database workloads, and establishing zero-trust reference architectures.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "DHS Countering Weapons of Mass Destruction (CWMD) Information Architecture",
        description:
          "Develops and maintains cloud-hosted sensor data aggregation, chem-bio situational awareness portals, and mobile field detection databases for the DHS CWMD office. The contract enables real-time telemetry sharing with port-of-entry and local first-responder networks.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS National Operations Center (NOC) Common Operating Picture Modernization",
        description:
          "Integrates real-time incident feeds, geospatial crisis overlays, and cross-component operational reporting into the DHS Headquarters National Operations Center. Leidos engineers resilient cloud data pipelines and role-based executive briefing dashboards.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      }
    ],
    "Peraton": [
      {
        contract_name: "DHS Data Center 1 (DC1) Hybrid Cloud & Managed Infrastructure",
        description:
          "Operates and modernizes DHS enterprise data center infrastructure and hybrid cloud interconnection services at Stennis Space Center and commercial cloud regions. Peraton leads workload migration, high-availability database hosting, and disaster recovery automation for Tier-1 national security applications.",
        start_date: "Dec 2020",
        end_date: "Nov 2027"
      },
      {
        contract_name: "DHS Homeland Security Information Network (HSIN) Modernization",
        description:
          "Maintains and modernizes the department's primary sensitive-but-unclassified information sharing portal connecting federal, state, local, and tribal partners. The contract encompasses cloud-native platform re-architecture, secure identity federation, and real-time analytics integration.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "DHS HQ Classified Network & High-Side Cloud Enclave Engineering",
        description:
          "Delivers secure systems engineering, cross-domain transfer solutions, and classified cloud hosting operations for DHS Headquarters executive and national security offices. Peraton maintains continuous monitoring and ICD 503 compliance across Top Secret and Secret environments.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "DHS Enterprise Communications & Tactical Interoperability Support",
        description:
          "Provides resilient satellite, microwave, and software-defined wide-area network interconnects linking DHS Headquarters Continuity of Operations (COOP) sites with component command centers.",
        start_date: "Aug 2021",
        end_date: "Aug 2026"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "DHS Enterprise Cyber & Zero Trust Modernization Task Order",
        description:
          "Delivers enterprise zero-trust engineering, continuous diagnostics, and AI-enabled threat analytics for the DHS Office of the CISO and OCIO. Booz Allen integrates cross-component security telemetry, automates compliance monitoring, and secures multi-cloud data enclaves.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "DHS Chief Data Officer (CDO) Enterprise Data & AI Strategy Support",
        description:
          "Supports the DHS CDO and CAIO with enterprise data mesh governance, AI pilot engineering, and cross-component data standards. Work focuses on preparing structured and unstructured agency data assets for secure generative AI and decision-support analytics.",
        start_date: "Mar 2024",
        end_date: "Mar 2029"
      },
      {
        contract_name: "DHS Office of Program Accountability and Risk Management (PARM) Analytics",
        description:
          "Provides acquisition lifecycle data analytics, technical baseline assessments, and cloud modernization oversight for DHS Major Acquisition Programs (Level 1 and Level 2). Booz Allen builds predictive cost, schedule, and cyber-risk models for executive decision gates.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS Office of Strategy, Policy, and Plans Border & Immigration Data Modeling",
        description:
          "Develops integrated statistical forecasting models and cloud data pipelines that correlate border encounters, adjudication backlogs, and detention capacity across DHS operational components.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "DHS Enterprise DevSecOps & Software Supply Chain Security Framework",
        description:
          "Establishes automated software bill of materials (SBOM) verification, container security scanning, and standardized CI/CD pipelines across DHS Headquarters application portfolios.",
        start_date: "Jul 2023",
        end_date: "Jul 2028"
      }
    ],
    "CACI": [
      {
        contract_name: "DHS Financial Systems Modernization (FSM) & Enterprise Business Systems",
        description:
          "Provides Agile software engineering, systems integration, and cloud hosting support for DHS core financial, acquisition, and enterprise resource planning systems. CACI modernizes back-office data pipelines, audit readiness reporting, and automated procurement interfaces across headquarters components.",
        start_date: "Jul 2021",
        end_date: "Jul 2026"
      },
      {
        contract_name: "DHS Enterprise Network Modernization & Secure Communications (OneNet)",
        description:
          "Delivers wide-area network engineering, software-defined networking (SD-WAN), and encrypted cloud interconnects for DHS Headquarters facilities. The vehicle ensures resilient, low-latency connectivity between DHS operations centers and commercial/government cloud regions.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      },
      {
        contract_name: "DHS Office of the Chief Security Officer (OCSO) Personnel Vetting Modernization",
        description:
          "Modernizes enterprise security clearance tracking, continuous evaluation interfaces, and insider threat analytics systems for DHS Headquarters and component security offices. Work transitions legacy case repositories into secure cloud database architectures.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "DHS Chief Human Capital Officer (OCHCO) Workforce Analytics & HR IT Modernization",
        description:
          "Integrates department-wide human capital datasets, recruitment workflows, and law enforcement readiness metrics into a centralized cloud reporting environment supporting 260,000+ DHS personnel.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ]
  },

  "Homeland Security Operational Analysis Center (HSOAC) & Homeland Security Systems Engineering and Development Institute (HSSEDI)": {
    "RAND Corporation (HSOAC)": [
      {
        contract_name: "Homeland Security Operational Analysis Center (HSOAC) FFRDC Core IDIQ",
        description:
          "Operates DHS Science & Technology Directorate's Federally Funded Research and Development Center dedicated to operational analysis, policy evaluation, and acquisition studies. RAND delivers independent cost-benefit modeling, AI governance studies, and operational technology assessments across all DHS components.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS S&T Artificial Intelligence & Emerging Threat Risk Assessment Task Orders",
        description:
          "Conducts specialized analytical studies on border technology efficacy, critical infrastructure resilience, and responsible AI deployment across homeland security missions. Work informs executive investment decisions and multi-year acquisition forecasts.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "DHS Component Acquisition Analysis & Alternatives of Analysis (AoA) Support",
        description:
          "Provides independent Analysis of Alternatives (AoA), lifecycle cost estimation, and technical feasibility modeling for major IT, cloud, and sensor procurements at CBP, TSA, USCG, and FEMA.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "MITRE Corporation (HSSEDI)": [
      {
        contract_name: "Homeland Security Systems Engineering & Development Institute (HSSEDI) FFRDC",
        description:
          "Serves as DHS's primary systems engineering FFRDC, providing independent technical architecture, test and evaluation, and prototype engineering across DHS components. MITRE leads cloud reference architecture design, zero-trust validation, and AI model assurance for mission-critical DHS programs.",
        start_date: "May 2020",
        end_date: "May 2027"
      },
      {
        contract_name: "DHS Cross-Component Cloud & Interoperability Engineering Support",
        description:
          "Provides technical systems engineering to align data schemas, API gateways, and multi-cloud security controls across CBP, ICE, USCIS, and CISA. The vehicle accelerates technology transition from R&D prototypes into operational production environments.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CISA & DHS S&T ATT&CK Cyber Threat Modeling & Zero Trust Architecture Testbed",
        description:
          "Develops adversarial cyber emulation frameworks, automated vulnerability correlation models, and zero-trust reference implementations for federal civilian networks and critical infrastructure operators.",
        start_date: "Feb 2022",
        end_date: "Feb 2027"
      },
      {
        contract_name: "DHS Biometrics & Autonomous Systems Test and Evaluation Engineering",
        description:
          "Conducts independent algorithmic fairness, accuracy, and latency benchmarking for facial recognition, non-intrusive inspection, and counter-UAS sensor platforms at the Maryland Test Facility (MdTF).",
        start_date: "Aug 2023",
        end_date: "Aug 2028"
      }
    ],
    "Johns Hopkins APL": [
      {
        contract_name: "DHS S&T National Security & Autonomous Systems R&D Indefinite Delivery Vehicle",
        description:
          "Executes applied research, sensor fusion prototyping, and autonomous maritime/aerial domain awareness engineering for DHS S&T and operational components. APL develops advanced machine learning algorithms, cyber-physical defense tools, and chem-bio detection architectures.",
        start_date: "Jun 2021",
        end_date: "Jun 2026"
      },
      {
        contract_name: "DHS Critical Infrastructure Cyber Resilience & AI Assurance Program",
        description:
          "Designs automated cyber defense frameworks and resilient command-and-control architectures for homeland security critical infrastructure. Work includes adversarial AI testing and real-time operational technology (OT) telemetry analytics.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "CISA Integrated Adaptive Cyber Defense (IACD) Automation Engineering",
        description:
          "Engineers security orchestration, automation, and response (SOAR) playbooks and cloud-native threat telemetry standards adopted by federal agencies and financial/energy sector ISACs.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Pacific Northwest National Laboratory": [
      {
        contract_name: "DHS S&T Advanced Data Analytics, Chem-Bio & Border Sensor Engineering",
        description:
          "Operates under a DOE/DHS interagency laboratory agreement delivering high-performance data analytics, non-intrusive inspection algorithms, and radiation/nuclear detection systems. PNNL builds scalable scientific computing models and AI-driven anomaly detection tools for border and port security.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS Grid Modernization & Cyber-Physical Vulnerability Analysis Vehicle",
        description:
          "Supports DHS S&T and CISA with predictive modeling of national energy infrastructure, supply chain risk analytics, and automated incident simulation. The vehicle transitions lab-grade analytics into cloud-deployable operational dashboards.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CBP & DHS S&T Non-Intrusive Inspection (NII) X-Ray Anomaly Detection AI",
        description:
          "Develops deep-learning computer vision models trained on millions of cargo and vehicle radiography scans to automatically flag contraband and anomalies at land and sea ports of entry.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ],
    "Sandia National Laboratories": [
      {
        contract_name: "DHS S&T Systems Analysis, Physical Security & Sensor Testbed Agreement",
        description:
          "Provides national laboratory engineering for border surveillance sensors, aviation screening technology validation, and critical infrastructure threat modeling. Sandia conducts rigorous red-teaming, hardware-in-the-loop simulation, and high-consequence systems engineering for DHS.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS Secure Microelectronics & High-Assurance Cloud Cryptography R&D",
        description:
          "Researches post-quantum cryptography readiness, trusted edge computing hardware, and secure communications protocols for homeland security field operations. Deliverables guide technical requirements for major component procurement vehicles.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "TSA & DHS S&T Explosive Detection Systems (EDS) Algorithm Validation",
        description:
          "Performs physical and computational testing of computed tomography (CT) and millimeter-wave passenger/baggage screening algorithms to reduce false alarms and accelerate checkpoint throughput.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ]
  },

  "Federal Emergency Management Agency (FEMA)": {
    "IBM": [
      {
        contract_name: "FEMA National Flood Insurance Program (NFIP) Pivot & Legacy Modernization",
        description:
          "Modernizes core NFIP policy, claims, and financial data management systems transitioning from legacy mainframe architectures to cloud-hosted database environments. IBM provides enterprise data integration, actuarial analytics support, and high-availability transaction processing.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "FEMA Enterprise Cloud & Hybrid Database Infrastructure Support",
        description:
          "Supports FEMA OCIO in managing mission-critical enterprise databases, disaster recovery replication, and automated cloud scaling during surge response events. The vehicle ensures continuous availability for emergency declaration and financial tracking systems.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "FEMA Risk Rating 2.0 Actuarial Data & Geospatial Calculation Engine",
        description:
          "Sustains and optimizes the cloud computing and database engine powering FEMA's Risk Rating 2.0 flood risk pricing methodology across millions of U.S. properties. Work includes high-concurrency batch processing, API integration with Write-Your-Own insurers, and audit controls.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "FEMA OCIO Enterprise Middleware & Integration Services (EMIS)",
        description:
          "Provides containerized middleware, enterprise service bus modernization, and secure API gateway management connecting FEMA legacy databases with modern cloud SaaS and mobile field applications.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "FEMA Enterprise Data & Analytics Modernization (EDAM)",
        description:
          "Designs and operates FEMA's unified cloud data platform, integrating disaster response, logistics, and recovery datasets into a centralized enterprise analytics environment. Accenture modernizes data ingestion pipelines, real-time situational awareness dashboards, and AI-enabled resource forecasting.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "FEMA Grants Management Modernization (GMM) Agile Delivery",
        description:
          "Provides human-centered design, cloud-native microservices development, and systems integration to unify FEMA's multi-billion-dollar preparedness and hazard mitigation grant programs. The platform streamlines applicant intake, automated eligibility validation, and financial closeout.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      },
      {
        contract_name: "FEMA GO (Grants Outcomes) Platform Operations & Cloud Engineering",
        description:
          "Delivers DevSecOps, cloud database administration, and feature development for the FEMA GO platform used by state, local, tribal, and territorial governments to apply for and manage federal disaster and resilience grants.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "FEMA Contact Center & AI Virtual Agent Surge Modernization",
        description:
          "Implements cloud contact center routing, natural language interactive voice response, and AI-assisted agent knowledge tools to handle massive survivor call volume spikes immediately following major hurricane and wildfire declarations.",
        start_date: "Sep 2023",
        end_date: "Sep 2028"
      }
    ],
    "Deloitte": [
      {
        contract_name: "FEMA Recovery Technology & Individual Assistance System Modernization",
        description:
          "Supports the modernization of disaster survivor registration, case management, and automated assistance adjudication platforms. Deloitte delivers cloud application engineering, mobile field inspection tools, and fraud-prevention analytics across FEMA Recovery directorates.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "FEMA OCIO Cyber Risk Management & Zero Trust Implementation",
        description:
          "Provides continuous security authorization (ATO), identity governance, and cloud security posture management across FEMA's enterprise IT portfolio. Work ensures disaster response applications meet federal zero-trust and FedRAMP High standards.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "FEMA Public Assistance (PA) Grants Portal & Workflow Modernization",
        description:
          "Enhances and maintains the cloud-hosted Public Assistance Grants Portal used to process billions of dollars in emergency debris removal and critical infrastructure reconstruction reimbursements.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "FEMA Federal Insurance and Mitigation Administration (FIMA) Data Analytics",
        description:
          "Delivers predictive flood loss modeling, community resilience analytics, and cloud data warehouse engineering to measure return on investment for pre-disaster mitigation projects.",
        start_date: "May 2023",
        end_date: "May 2028"
      }
    ],
    "CGI Federal": [
      {
        contract_name: "FEMA Financial Management & Momentum ERP Cloud Modernization",
        description:
          "Maintains and modernizes FEMA's core financial management systems (WebIFMIS / Momentum), supporting disaster relief fund accounting and real-time obligation tracking. CGI Federal leads database performance tuning, cloud hosting migration, and automated federal financial reporting.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "FEMA Logistics Supply Chain Management System (LSCMS) O&M and Modernization",
        description:
          "Operates and enhances FEMA's enterprise supply chain tracking system responsible for mobilizing emergency commodities and equipment nationwide. The contract covers cloud infrastructure optimization, mobile barcode/RFID integration, and real-time inventory analytics.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "FEMA Disaster Relief Fund (DRF) Automated Reconciliation & Audit Support",
        description:
          "Provides automated data integration between FEMA grant adjudication systems, logistics databases, and core financial ledgers to ensure real-time funds control during concurrent national emergencies.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ],
    "Palantir": [
      {
        contract_name: "FEMA Operational Readiness & Disaster Situational Awareness Platform",
        description:
          "Provides an integrated operational data ontology that fuses weather telemetry, critical infrastructure status, supply chain readiness, and survivor assistance metrics during national emergencies. The platform enables real-time executive decision-making and cross-agency incident coordination.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "FEMA National Response Coordination Center (NRCC) Common Operating Picture",
        description:
          "Delivers AI-assisted data fusion and geospatial analytics for the NRCC and regional operations centers. Work focuses on rapid ingestion of multi-source field data and predictive modeling for post-disaster resource allocation.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      },
      {
        contract_name: "FEMA Incident Workforce Deployment & Readiness Optimization Engine",
        description:
          "Correlates responder qualifications, deployment availability, and real-time disaster staffing requirements across FEMA's Cadre of On-Call Response/Recovery Employees (CORE) to accelerate field mobilization.",
        start_date: "Jul 2023",
        end_date: "Jul 2028"
      }
    ]
  },

  "U.S. Immigration and Customs Enforcement (ICE)": {
    "Palantir": [
      {
        contract_name: "ICE Investigative Case Management (ICM) & FALCON Analytics Support",
        description:
          "Provides enterprise software engineering, data integration, and analytical platform support for Homeland Security Investigations (HSI) criminal and transnational threat investigations. The vehicle connects disparate law enforcement databases into a unified link-analysis and case management environment.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "ICE Enforcement and Removal Operations (ERO) Operational Data Integration",
        description:
          "Supports ICE OCIO and ERO with real-time case tracking, docket analytics, and cross-system data synchronization across field offices. Work emphasizes cloud scalability, role-based access security, and high-concurrency query performance.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "ICE HSI Transnational Crime, Trade Fraud & Illicit Finance Analytics",
        description:
          "Fuses global trade manifest records, financial intelligence, and cross-border supply chain data to support HSI investigations into fentanyl precursor trafficking, customs fraud, and forced labor networks.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "ICE Enterprise Data Ontology & Cross-Component Vetting Integration",
        description:
          "Provides high-speed API and data layer interoperability between ICE case management systems and CBP, USCIS, and DOJ Executive Office for Immigration Review (EOIR) repositories.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ],
    "Geo Group": [
      {
        contract_name: "ICE Intensive Supervision Appearance Program (ISAP IV) BI Incorporated Vehicle",
        description:
          "Operates ICE's nationwide Alternatives to Detention (ATD) technology and case management program through its BI Incorporated subsidiary. The contract covers GPS telemetry, biometric mobile check-in applications, secure cloud data hosting, and participant compliance reporting.",
        start_date: "Mar 2020",
        end_date: "Jul 2026"
      },
      {
        contract_name: "ICE Detention Management, Secure Transportation & Facility IT Operations",
        description:
          "Provides turnkey facility management, secure detainee intake systems, electronic health/detention records integration, and regional transport logistics across multiple ICE Area of Responsibility (AOR) contracts.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "ICE ERO SmartLINK Biometric Mobile Reporting & Telemetry Platform",
        description:
          "Sustains the cloud backend, facial verification algorithms, and automated docket notification services used by hundreds of thousands of non-detained individuals enrolled in ICE supervision programs.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "CoreCivic": [
      {
        contract_name: "ICE Processing Center Operations & Integrated Facility Management Vehicles",
        description:
          "Manages multi-site detention and processing facilities supporting ICE Enforcement and Removal Operations with integrated intake processing, video teleconferencing (VTC) court infrastructure, and facility security technology.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      },
      {
        contract_name: "ICE Regional Custody & Secure Digital Communications Support",
        description:
          "Provides operational support, detainee records administration, and network connectivity infrastructure linking regional processing centers with ICE headquarters and federal immigration court systems.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "ICE ERO Dedicated Detention & Virtual Legal Visitation Infrastructure",
        description:
          "Operates secure tablet, kiosk, and high-bandwidth video teleconferencing networks across processing centers to support remote immigration hearings, translation services, and electronic document exchange.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ]
  },

  "DHS Office of Intelligence & Analysis (I&A)": {
    "SAIC": [
      {
        contract_name: "DHS I&A Enterprise IT & Classified Cloud Engineering (HSDN / C2S)",
        description:
          "Delivers full-lifecycle systems engineering, classified cloud migration, and cross-domain solution maintenance for the Homeland Security Data Network (HSDN) and Intelligence Community cloud enclaves. SAIC supports high-side database modernization and zero-trust identity controls.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "DHS I&A Intelligence Mission Applications & DevSecOps Support",
        description:
          "Develops and sustains custom intelligence dissemination portals, automated threat alerting workflows, and secure API integrations connecting DHS I&A with state and local fusion centers.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "DHS State and Local Fusion Center Classified Connectivity (HSIN-Intel / HSDN)",
        description:
          "Manages secure network deployment, cryptographic hardware lifecycle, and cloud-hosted collaboration tools across 80+ state and major urban area fusion centers nationwide.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS I&A High-Side Database Consolidation & Cloud Migration",
        description:
          "Migrates legacy on-premises intelligence relational and document databases into accredited Intelligence Community commercial cloud regions with automated failover and audit logging.",
        start_date: "Jun 2023",
        end_date: "Jun 2028"
      }
    ],
    "BAE Systems": [
      {
        contract_name: "DHS I&A All-Source Intelligence Analysis & Threat Production Vehicle",
        description:
          "Provides specialized intelligence engineering, open-source/classified data fusion, and counterterrorism analytical support across DHS I&A mission centers. BAE Systems integrates geospatial, cyber, and border intelligence streams into high-side analytical repositories.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS High-Side Cross-Domain Data Transfer & Security Engineering",
        description:
          "Maintains accredited cross-domain guards and automated data sanitization pipelines that allow DHS intelligence analysts to move threat indicators securely between Top Secret, Secret (HSDN), and unclassified networks.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "DHS I&A Geospatial Intelligence (GEOINT) & Critical Infrastructure Mapping",
        description:
          "Delivers cloud-hosted geospatial data lakes, satellite imagery processing workflows, and automated change-detection analytics supporting homeland threat assessments and border security operations.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "ManTech": [
      {
        contract_name: "DHS I&A Data Analytics, AI/ML & Intelligence Systems Modernization",
        description:
          "Engineers advanced data analytics pipelines, natural language processing models, and cloud-native data lakes for the DHS Office of Intelligence and Analysis. ManTech modernizes legacy intelligence repositories to enable rapid multi-INT search and entity resolution.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "DHS I&A Security Engineering & Continuous Monitoring (ISSO/ISSM Support)",
        description:
          "Provides cybersecurity engineering, ICD 503 accreditation support, and continuous threat monitoring across DHS classified intelligence networks and partner fusion center nodes.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "DHS Counter-Intelligence & Insider Threat Data Analytics Platform",
        description:
          "Develops behavioral analytics, audit log correlation engines, and automated case management workflows protecting classified DHS intelligence equities and personnel.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "DHS I&A Cloud Data Mesh & Automated Ingestion Engineering",
        description:
          "Builds high-throughput streaming data pipelines that normalize structured and unstructured intelligence reports from CBP, ICE, USCG, and IC partners into a unified queryable data layer.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ],
    "CACI": [
      {
        contract_name: "DHS I&A Signals, Cyber & Counter-Network Intelligence Technical Support",
        description:
          "Delivers specialized data science, dark-web/cyber threat intelligence tooling, and mission application engineering for I&A's Cyber and Transnational Threat mission centers. CACI automates ingestion of high-volume threat telemetry into structured analytical databases.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DHS Intelligence Training, Tradecraft & Knowledge Management Systems",
        description:
          "Supports the DHS Intelligence Enterprise with secure learning management platforms, intelligence tradecraft standardization, and collaborative knowledge bases across component intelligence offices.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "DHS I&A Economic Security & Supply Chain Threat Intelligence Analytics",
        description:
          "Provides cloud-hosted graph databases and entity-link analytics to map foreign adversarial investments, critical technology supply chain vulnerabilities, and transnational criminal networks.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "Novetta (Accenture)": [
      {
        contract_name: "DHS I&A Entity Resolution & Multi-INT Data Fusion Platform",
        description:
          "Provides large-scale identity resolution, machine learning analytics, and cloud data engineering to correlate fragmented threat records across DHS and Intelligence Community datasets. The platform accelerates watchlisting, vetting, and transnational network discovery.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      },
      {
        contract_name: "DHS Open Source Intelligence (OSINT) & Automated AI Triage Pipeline",
        description:
          "Designs and operates secure cloud collection, multilingual translation, and AI summarization pipelines that process unstructured global data streams for homeland security analysts.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "DHS I&A Biometric & Identity Intelligence Correlation Engine",
        description:
          "Integrates biographical watchlists with biometric encounter records across DHS screening systems to surface aliases, travel patterns, and high-priority national security threats in real time.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ]
  },

  "U.S. Coast Guard (USCG)": {
    "Lockheed Martin": [
      {
        contract_name: "USCG Command, Control and Communications Engineering Center (C3CEN) & SeaWatch",
        description:
          "Develops, integrates, and sustains the Coast Guard's maritime command-and-control software baseline, navigation systems, and tactical C5I suite aboard National Security Cutters and shore command centers. Work includes modernizing shipboard computing and shore-to-cloud tactical data sync.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "USCG MH-60T & Aviation Mission Systems Logistics and Data Integration",
        description:
          "Provides avionics modernization, sensor integration, and predictive maintenance analytics for the Coast Guard rotary-wing fleet, interfacing directly with USCG aviation logistics and readiness databases.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "USCG Minotaur Mission System Architecture & ISR Sensor Fusion",
        description:
          "Integrates radar, electro-optical/infrared, and automatic identification system (AIS) feeds aboard fixed-wing HC-130J and HC-27J aircraft, streaming maritime domain awareness data to shore cloud enclaves.",
        start_date: "Jan 2022",
        end_date: "Dec 2026"
      },
      {
        contract_name: "USCG Cyber Command & Tactical Network Modernization Support",
        description:
          "Delivers zero-trust network engineering, ship-to-shore SATCOM optimization, and cybersecurity monitoring for Coast Guard operational and enterprise IT networks.",
        start_date: "May 2023",
        end_date: "May 2028"
      }
    ],
    "Huntington Ingalls": [
      {
        contract_name: "USCG Legend-Class National Security Cutter (NSC) & C5ISR Integration",
        description:
          "Serves as prime shipbuilder and systems integrator for the Legend-class NSC fleet, including hull, mechanical, electrical, and integrated shipboard C5ISR network infrastructure. HII also delivers lifecycle engineering, cyber hardening of shipboard control systems, and fleet sustainment data services.",
        start_date: "May 2021",
        end_date: "May 2028"
      },
      {
        contract_name: "USCG Surface Fleet Hull, Mechanical & Electrical (HM&E) Modernization IDIQ",
        description:
          "Provides engineering, condition-based maintenance analytics, and shipboard network upgrades across Coast Guard cutters to extend service life and improve operational readiness at sea.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "USCG Offshore Patrol Cutter (OPC) & Cutter Fleet Digital Readiness Support",
        description:
          "Supports digital twin engineering, technical data package modernization, and automated maintenance tracking integrated with the Coast Guard Surface Forces Logistics Center (SFLC).",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      }
    ],
    "Boeing": [
      {
        contract_name: "USCG Long Range Unmanned Aircraft System (UAS) / ScanEagle ISR Services",
        description:
          "Provides shipboard unmanned aerial intelligence, surveillance, and reconnaissance (ISR) operations through its Insitu subsidiary across the National Security Cutter fleet. The contract covers real-time full-motion video processing, tactical edge computing, and maritime target tracking.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "USCG Maritime Domain Awareness & Tactical Data Link Engineering",
        description:
          "Supports integration of airborne and surface sensor feeds into Coast Guard C5I networks, enabling automated vessel tracking for drug interdiction and search-and-rescue operations.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "USCG Automated Video Analytics & Edge AI Target Classification",
        description:
          "Deploys computer vision algorithms at the tactical edge to automatically detect go-fast smuggling vessels, dark ships, and persons in the water from cutter-launched UAS video feeds.",
        start_date: "Aug 2023",
        end_date: "Aug 2028"
      }
    ]
  },

  "U.S. Citizenship and Immigration Services (USCIS)": {
    "Accenture": [
      {
        contract_name: "USCIS Electronic Immigration System (ELIS) & Core Case Management Agile Delivery",
        description:
          "Provides scaled Agile software development, cloud-native microservices engineering, and DevSecOps automation for USCIS's primary digital benefit adjudication platform. Accenture supports high-volume applicant portals, automated background check orchestration, and database modernization.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "USCIS Enterprise Data Warehouse & AI/ML Analytics Modernization (RAPID / DBIS)",
        description:
          "Modernizes USCIS enterprise analytics, reporting pipelines, and AI-assisted fraud detection models. Work includes migrating legacy analytical workloads to scalable cloud database architectures and building real-time adjudication backlog dashboards.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "USCIS myUSCIS Digital Customer Experience & Online Filing Modernization",
        description:
          "Develops and scales public-facing cloud web portals, secure document upload repositories, and AI-assisted applicant self-service tools used by millions of immigration benefit petitioners annually.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "USCIS Fraud Detection and National Security (FDNS) Data Systems",
        description:
          "Engineers cloud-hosted case management, link-analysis, and automated vetting integration tools supporting FDNS officers in identifying systematic benefit fraud and national security concerns.",
        start_date: "Jun 2023",
        end_date: "Jun 2028"
      }
    ],
    "IBM": [
      {
        contract_name: "USCIS Verification Information System (VIS) / E-Verify & SAVE Modernization",
        description:
          "Develops and operates the mission-critical E-Verify and SAVE platforms that process tens of millions of employment eligibility and benefit verification queries annually. IBM delivers cloud architecture modernization, high-throughput database engineering, and automated identity verification workflows.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "USCIS Enterprise Cloud Platform & Mainframe Decommissioning Support",
        description:
          "Supports USCIS OCIO in refactoring legacy mainframe and monolithic database dependencies into resilient, multi-region cloud environments with automated disaster recovery.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "USCIS Person Centric Query Service (PCQS) & Enterprise API Integration",
        description:
          "Maintains and modernizes thefederated query and API brokerage layer allowing adjudicators to retrieve consolidated applicant histories across USCIS, CBP, ICE, and Department of State databases in sub-second response times.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "USCIS Records Digitization & Intelligent Document Processing (IDP) Pipeline",
        description:
          "Implements optical character recognition (OCR), automated form classification, and cloud archival databases to convert paper A-Files into searchable digital case records.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "GDIT": [
      {
        contract_name: "USCIS Enterprise Infrastructure Operations & End-User Support (NEON / SPARC)",
        description:
          "Manages enterprise IT infrastructure, cloud networking, unified communications, and nationwide field office technology operations for more than 20,000 USCIS personnel. GDIT enforces zero-trust endpoint security, cloud interconnectivity, and automated service desk operations.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "USCIS Biometrics & Identity Management Systems Integration (CPMS)",
        description:
          "Provides systems engineering and cloud integration for USCIS Customer Profile Management System (CPMS), biometric capture at Application Support Centers, and multimodal identity matching with DHS HART and FBI databases.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      },
      {
        contract_name: "USCIS Cyber Security Defense & Continuous Diagnostics Operations (CSDS)",
        description:
          "Delivers 24x7 cloud security operations, zero-trust telemetry monitoring, automated threat containment, and FedRAMP/FISMA compliance engineering across USCIS cloud enclaves.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      },
      {
        contract_name: "USCIS Asylum & Refugee Case Processing Modernization Support",
        description:
          "Supports secure mobile field kits, remote video interview infrastructure, and cloud database synchronization for domestic asylum offices and international refugee processing circuit rides.",
        start_date: "Aug 2023",
        end_date: "Aug 2028"
      }
    ]
  },

  "U.S. Customs and Border Protection (CBP)": {
    "Palantir": [
      {
        contract_name: "CBP National Targeting Center (NTC) Analytical & Data Fusion Platform",
        description:
          "Provides high-scale data integration, entity resolution, and real-time risk scoring across global passenger, cargo, and border crossing datasets for the CBP National Targeting Center. The platform fuses multi-agency intelligence to identify high-risk travelers, illicit fentanyl supply chains, and transnational threats prior to arrival.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CBP Border Enforcement & Common Operating Picture Data Ontology",
        description:
          "Supports CBP Office of Information and Technology (OIT) with real-time operational data pipelines correlating autonomous tower telemetry, port-of-entry inspections, and field enforcement records.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "CBP Cargo Supply Chain Risk & Fentanyl Interdiction Analytics",
        description:
          "Integrates commercial shipping manifests, air cargo advance screening (ACAS) filings, and non-intrusive inspection results to flag anomalous consignments and shell-company networks in real time.",
        start_date: "Jul 2023",
        end_date: "Jul 2028"
      }
    ],
    "Anduril": [
      {
        contract_name: "CBP Autonomous Surveillance Towers (AST) Program of Record",
        description:
          "Deploys and sustains solar-powered Autonomous Surveillance Towers equipped with edge AI computer vision, radar, and thermal optics along the southwest and northern borders. Anduril's Lattice platform automatically detects, classifies, and tracks items of interest at the tactical edge without requiring continuous human monitoring.",
        start_date: "Jul 2020",
        end_date: "Jul 2027"
      },
      {
        contract_name: "CBP Counter-UAS & Tactical Edge Sensor Integration IDIQ",
        description:
          "Provides automated sensor fusion, counter-drone detection, and ruggedized edge computing nodes that stream real-time situational awareness data into CBP sector command centers and cloud repositories.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "CBP Border Patrol Mobile Lattice Command & Control Integration",
        description:
          "Delivers tactical mobile applications and satellite/mesh backhaul integration that push automated sensor alerts and geospatial tracks directly to Border Patrol agents in austere field environments.",
        start_date: "May 2023",
        end_date: "May 2028"
      }
    ],
    "CACI": [
      {
        contract_name: "CBP BEAGLE (Border Enforcement Applications for Government Leading-Edge Information Technology)",
        description:
          "Serves as CBP's flagship Agile software development and systems integration contract supporting hundreds of mission-critical applications across Border Patrol, Field Operations, and Trade. CACI modernizes the Automated Commercial Environment (ACE), Traveler Verification Service (TVS), and mobile officer applications in the cloud.",
        start_date: "Apr 2019",
        end_date: "Apr 2027"
      },
      {
        contract_name: "CBP Enterprise Network, Tactical Communications & Cloud Engineering",
        description:
          "Supports CBP OIT in modernizing high-throughput database backends, API gateways, and secure cloud connectivity for land, air, and sea ports of entry nationwide.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CBP Biometric Entry-Exit & Traveler Verification Service (TVS) Cloud Scaling",
        description:
          "Engineers high-speed cloud facial comparison workflows, airline/airport partner API gateways, and privacy-compliant biometric matching for international air, sea, and pedestrian border crossings.",
        start_date: "Feb 2022",
        end_date: "Feb 2027"
      },
      {
        contract_name: "CBP Automated Commercial Environment (ACE) 2.0 Trade Modernization",
        description:
          "Modernizes the core U.S. import/export processing system handling trillions of dollars in annual trade volume, refactoring legacy database schemas into scalable cloud microservices.",
        start_date: "Jun 2023",
        end_date: "Jun 2028"
      }
    ]
  },

  "U.S. Secret Service (USSS)": {
    "Peraton": [
      {
        contract_name: "USSS Enterprise IT Infrastructure & Classified Network Modernization",
        description:
          "Provides enterprise network engineering, hybrid cloud hosting, and secure communications support across Secret Service headquarters and domestic/international field offices. Peraton manages high-availability database infrastructure, zero-trust access controls, and protective intelligence systems.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "USSS Cyber Fraud & Financial Crimes Analytical Platform Support",
        description:
          "Supports the Secret Service Cyber Investigative Section with large-scale digital forensics storage, blockchain/financial transaction analytics, and cloud data engineering.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      },
      {
        contract_name: "USSS Protective Mission Command Center & Cloud Continuity Engineering",
        description:
          "Maintains redundant data centers, encrypted cloud failover enclaves, and real-time operational tracking systems supporting continuous Presidential and Vice Presidential protection operations.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "GDIT": [
      {
        contract_name: "USSS Information Technology Support Services (ITSS) & Application Modernization",
        description:
          "Delivers full-lifecycle application development, cloud migration, and cybersecurity operations for Secret Service protective and investigative mission systems. GDIT modernizes legacy databases, field agent mobile platforms, and National Special Security Event (NSSE) coordination portals.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "USSS Zero Trust Architecture & Endpoint Security Operations",
        description:
          "Provides 24x7 security operations center (SOC) engineering, identity credentialing integration, and cloud workload protection across Secret Service unclassified and classified enclaves.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "USSS Enterprise Data Management & Investigative Case System Modernization",
        description:
          "Refactors legacy investigative case files, counterfeit currency tracking databases, and protective venue survey repositories into a unified, cloud-hosted relational and vector data architecture.",
        start_date: "Aug 2023",
        end_date: "Aug 2028"
      },
      {
        contract_name: "USSS Uniformed Division & Access Control Credential Vetting Platform",
        description:
          "Supports high-availability background vetting interfaces and real-time credential validation systems for visitors, press, and staff entering the White House Complex and Naval Observatory.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ],
    "Motorola Solutions": [
      {
        contract_name: "USSS Protective Mission Tactical Communications & P25 Radio Modernization",
        description:
          "Supplies and sustains encrypted land mobile radio (LMR) networks, tactical mesh communications, and unified command-center dispatch systems for Presidential and dignitary protection details. The vehicle integrates secure voice, video, and GPS telemetry across fixed and deployable protective packages.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "USSS National Special Security Event (NSSE) Deployable Comms Support",
        description:
          "Provides rapid-deployment encrypted communications kits, interoperability gateways, and real-time situational awareness software linking federal, state, and local law enforcement during major national events.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "USSS Next-Generation Broadband Push-to-Talk & Tactical Video Integration",
        description:
          "Integrates LTE/5G mission-critical push-to-talk (MCPTT) and encrypted body/vehicle video feeds with traditional P25 radio channels for protective advance teams.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ],
    "Science Applications International Corp (SAIC)": [
      {
        contract_name: "USSS Protective Intelligence & Threat Assessment Systems Engineering",
        description:
          "Engineers and sustains mission-critical protective intelligence databases, threat tracking workflows, and multi-agency vetting interfaces for the Secret Service OCIO. SAIC leads cloud readiness refactoring, automated data ingestion, and high-availability disaster recovery.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "USSS Operational Technology & Counter-Surveillance Systems Integration",
        description:
          "Provides systems integration, sensor data fusion, and secure cloud backhaul for physical and electronic security systems protecting the White House Complex and protected residences.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "USSS Open Source & Protective Threat Triage AI Analytics",
        description:
          "Develops natural language processing and geospatial correlation pipelines to help protective intelligence agents identify, prioritize, and investigate emerging threats against protectees and major venues.",
        start_date: "Jul 2023",
        end_date: "Jul 2028"
      }
    ],
    "Dell Federal": [
      {
        contract_name: "USSS Enterprise Compute, Ruggedized Edge & Storage Infrastructure Vehicle",
        description:
          "Supplies high-density enterprise storage, hyperconverged private cloud appliances, and ruggedized field workstations supporting Secret Service digital forensics labs and protective command posts. Work includes hardware lifecycle modernization and high-speed storage for cyber crime investigations.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "USSS National Computer Forensics Institute (NCFI) Lab Infrastructure",
        description:
          "Provides specialized compute clusters, high-IOPS storage arrays, and virtualization platforms used to train law enforcement and process massive evidentiary datasets.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "USSS Electronic Crimes Task Force (ECTF) High-Performance Forensics Storage",
        description:
          "Deploys petabyte-scale encrypted storage and GPU-accelerated decryption/forensic workstations across domestic and international Electronic Crimes Task Force field hubs.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      }
    ]
  },

  "Transportation Security Administration (TSA)": {
    "Leidos": [
      {
        contract_name: "TSA Checkpoint Property Screening System (CPSS) & Integrated Logistics",
        description:
          "Deploys, integrates, and maintains computed tomography (CT) 3D baggage screening systems, automated screening lanes, and open-architecture threat detection software across hundreds of U.S. airports. Leidos connects checkpoint hardware telemetry to TSA cloud analytics for predictive maintenance and real-time operational monitoring.",
        start_date: "Sep 2021",
        end_date: "Sep 2027"
      },
      {
        contract_name: "TSA Biometric & Credential Authentication Technology (CAT-2) Integration",
        description:
          "Supports engineering and airport deployment of next-generation identity verification podiums that match live traveler facial biometrics against digital credentials and Secure Flight manifests.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "TSA Checked Baggage Explosive Detection System (EDS) Maintenance & Telemetry",
        description:
          "Provides nationwide lifecycle maintenance, software configuration management, and cloud operational availability analytics for inline checked-baggage screening networks at Category X through IV airports.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "TSA Open Architecture & Automated Target Recognition (ATR) Testing",
        description:
          "Integrates third-party AI/ML threat detection algorithms onto standardized checkpoint screening hardware to enable rapid software updates against emerging concealed threats.",
        start_date: "Aug 2023",
        end_date: "Aug 2028"
      }
    ],
    "Peraton": [
      {
        contract_name: "TSA IMPACT (Information Technology Management, Performance Analysis, and Collaborative Technologies)",
        description:
          "Serves as TSA's primary enterprise IT infrastructure and operational support vehicle, managing networks, cloud interconnects, cybersecurity operations, and end-user computing across 430+ federalized airports and headquarters. Peraton modernizes core data center workloads, zero-trust network access, and 24x7 mission service desk operations.",
        start_date: "Aug 2021",
        end_date: "Aug 2026"
      },
      {
        contract_name: "TSA Enterprise Cloud & Hybrid Network Modernization Task Order",
        description:
          "Provides cloud migration engineering, high-availability database administration, and SD-WAN connectivity linking airport screening checkpoints to TSA enterprise cloud environments.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      },
      {
        contract_name: "TSA Security Operations Center (SOC) & Airport Cyber Defense",
        description:
          "Delivers continuous cybersecurity monitoring, zero-trust microsegmentation, and incident response across TSA headquarters, federal air marshal offices, and airport checkpoint networks.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      }
    ],
    "General Dynamics": [
      {
        contract_name: "TSA Secure Flight & Traveler Vetting Application Modernization",
        description:
          "Develops, enhances, and operates TSA's mission-critical Secure Flight passenger prescreening and watchlisting platform processing millions of daily aviation reservations. GDIT leads cloud-native refactoring, high-concurrency database optimization, and real-time risk-based vetting analytics.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "TSA Transportation Threat Assessment & Credentialing (TTAC) Systems",
        description:
          "Modernizes the enrollment, background vetting, and credential management systems supporting TSA PreCheck, TWIC, and Hazardous Materials Endorsement programs.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "TSA Technology Infrastructure Modernization (TIM) Vetting Database Engineering",
        description:
          "Designs and maintains fault-tolerant, active-active cloud database clusters and high-speed message queues that match airline passenger manifests against federal watchlists in milliseconds.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "TSA Enterprise Data & Wait-Time Predictive Analytics Platform",
        description:
          "Fuses historical flight schedules, real-time checkpoint lane throughput, and Transportation Security Officer staffing data in the cloud to forecast airport congestion and optimize lane allocation.",
        start_date: "Jul 2023",
        end_date: "Jul 2028"
      }
    ]
  },

  "Cybersecurity and Infrastructure Security Agency (CISA)": {
    "Booz Allen Hamilton": [
      {
        contract_name: "CISA Continuous Diagnostics and Mitigation (CDM) DEFEND & Dashboard Ecosystem",
        description:
          "Serves as a lead prime integrator on CISA's flagship CDM program, deploying automated asset discovery, identity governance, and cloud security posture tools across federal civilian executive branch (.gov) agencies. Booz Allen also engineers the federal-wide CDM cybersecurity analytics dashboard and zero-trust telemetry pipelines.",
        start_date: "Aug 2020",
        end_date: "Aug 2027"
      },
      {
        contract_name: "CISA Cyber Analytics and Data System (CADS) & Threat Hunting Support",
        description:
          "Builds and operates high-scale cloud data lakes and AI/ML analytical workbenches that fuse national cyber sensor telemetry, vulnerability disclosures, and incident response data for CISA threat hunters.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "CISA Joint Cyber Defense Collaborative (JCDC) Threat Intelligence Engineering",
        description:
          "Provides cloud collaboration platforms, automated indicator sharing (AIS) pipelines, and cross-sector cyber operational planning support connecting CISA with hyperscalers, telecom providers, and critical infrastructure defenders.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "CISA Vulnerability Management & Known Exploited Vulnerabilities (KEV) Automation",
        description:
          "Engineers automated attack-surface scanning, internet-exposed asset discovery, and ransomware pre-attack notification workflows that alert critical infrastructure entities before exploitation occurs.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CISA Zero Trust Maturity Model & Cloud Security Technical Assistance",
        description:
          "Delivers hands-on cloud architecture assessments, identity pillar engineering, and purple-team validation exercises assisting federal agencies in meeting OMB M-22-09 zero-trust mandates.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ],
    "CGI Federal": [
      {
        contract_name: "CISA CDM DEFEND Group Integrator & Federal Agency Cyber Modernization",
        description:
          "Delivers enterprise cybersecurity architecture, cloud boundary protection, and automated vulnerability management across multiple federal agency groups under CISA's CDM DEFEND vehicle. CGI Federal integrates agency-level security feeds into CISA's centralized situational awareness platform.",
        start_date: "Jan 2021",
        end_date: "Jan 2027"
      },
      {
        contract_name: "CISA OCIO Enterprise Application & Cloud Database Modernization",
        description:
          "Supports CISA's internal Office of the CIO in modernizing critical infrastructure information-sharing portals, vulnerability management databases, and zero-trust identity services.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CISA Chemical Security Assessment Tool (CSAT) & Infrastructure Registry Cloud",
        description:
          "Maintains and secures the high-assurance cloud applications and encrypted databases used by high-risk facilities to submit security vulnerability assessments and site security plans.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "CISA Cyber Incident Reporting for Critical Infrastructure Act (CIRCIA) Intake Architecture",
        description:
          "Provides Agile software engineering and high-availability cloud database design for CISA's unified cyber incident and ransomware payment reporting portal.",
        start_date: "Aug 2023",
        end_date: "Aug 2028"
      }
    ],
    "SAIC": [
      {
        contract_name: "CISA Integrated Operations & National Infrastructure Simulation / Risk Analytics",
        description:
          "Provides cloud systems engineering, geospatial risk modeling, and critical infrastructure dependency analytics for CISA's National Risk Management Center and Integrated Operations Division. SAIC modernizes data pipelines that correlate cyber threats with physical infrastructure impact across the 16 critical infrastructure sectors.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "CISA Emergency Communications & Secure Cloud Engineering Support",
        description:
          "Supports CISA's Emergency Communications Division and OCIO with resilient cloud architecture, priority telecommunications engineering, and automated DevSecOps delivery.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "CISA Industrial Control Systems (ICS) & Operational Technology Cyber Defense",
        description:
          "Develops specialized ICS/SCADA threat detection analytics, virtualized OT testbeds, and incident response deployment kits protecting national water, energy, and transportation control systems.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      },
      {
        contract_name: "CISA Regional Operations & Protective Security Advisor (PSA) Field Data Platform",
        description:
          "Sustains mobile inspection applications, GIS vulnerability mapping, and cloud data synchronization used by CISA field personnel across all 10 CISA regions.",
        start_date: "May 2023",
        end_date: "May 2028"
      }
    ]
  },

  "Centers for Medicare & Medicaid Services (CMS)": {
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "CMS Beneficiaries and Family Centered Care & Contact Center Operations (CCO)",
        description:
          "Operates CMS's nationwide multi-channel beneficiary contact center and cloud telephony infrastructure supporting 1-800-MEDICARE and the Federal Health Insurance Marketplace. GDIT manages high-volume peak open-enrollment scaling, AI-assisted routing, and CRM database modernization.",
        start_date: "Jun 2022",
        end_date: "Jun 2029"
      },
      {
        contract_name: "CMS Enterprise Portal & Identity Management (IDM) Modernization",
        description:
          "Engineers and sustains CMS's centralized identity federation, role-based access control, and single sign-on portal serving hundreds of thousands of healthcare providers, states, and Medicare Advantage partners.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CMS Virtual Data Center (VDC) & Hybrid Cloud Infrastructure Hosting",
        description:
          "Provides mission-critical claims processing infrastructure, mainframe-to-cloud migration engineering, and high-availability database administration supporting Medicare Fee-for-Service workloads.",
        start_date: "Jan 2022",
        end_date: "Dec 2026"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "CMS Federally Facilitated Exchange (FFE) / HealthCare.gov Platform Delivery",
        description:
          "Serves as a lead systems integrator for HealthCare.gov, delivering cloud-native microservices, eligibility verification APIs, and surge-ready enrollment databases handling millions of concurrent Open Enrollment transactions.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "CMS Integrated Data Repository (IDR) Cloud Data Warehouse Modernization",
        description:
          "Modernizes CMS's flagship enterprise data warehouse storing billions of Medicare and Medicaid claims, provider registries, and beneficiary clinical datasets in scalable FedRAMP High cloud environments.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "CMS Quality Payment Program (QPP) & Clinical Data Analytics",
        description:
          "Provides Agile software delivery, FHIR API engineering, and automated scoring analytics supporting value-based care reporting for over a million clinicians nationwide.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ],
    "Deloitte": [
      {
        contract_name: "CMS Center for Program Integrity (CPI) Fraud Prevention System (FPS) Analytics",
        description:
          "Builds and operates predictive AI/ML fraud modeling, network link analytics, and real-time pre-payment screening pipelines that identify organized Medicare and Medicaid billing fraud before claims are paid.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CMS Transformed Medicaid Statistical Information System (T-MSIS) Modernization",
        description:
          "Supports state Medicaid data ingestion, automated data quality validation, and cloud analytics engineering uniting Medicaid and CHIP claims across all 50 states and territories.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      },
      {
        contract_name: "CMS Office of Information Technology (OIT) Zero Trust & Cyber Risk Support",
        description:
          "Delivers continuous ATO automation, cloud security posture management, and DevSecOps security controls across CMS AWS, Azure, and hybrid data enclaves.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "CMS Cybersecurity Integration Center (CCIC) & 24x7 SOC Operations",
        description:
          "Operates CMS's enterprise cybersecurity defense center, providing threat hunting, vulnerability management, and zero-trust security telemetry across all CMS cloud platforms and Medicare Administrative Contractors.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "CMS Enterprise Cloud Platform Engineering & Multi-Cloud FinOps (Cloudtamer)",
        description:
          "Supports CMS OIT with automated cloud landing zones, multi-cloud governance, containerized platform engineering, and FinOps cost optimization across agency product teams.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "CMS Medicare Plan Finder & Beneficiary Digital Experience Modernization",
        description:
          "Develops cloud-native consumer web tools and real-time drug/plan pricing APIs helping tens of millions of seniors compare Medicare Advantage and Part D plans.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "Maximus": [
      {
        contract_name: "CMS Contact Center Operations (CCO) & Marketplace Eligibility Support",
        description:
          "Delivers large-scale citizen engagement, cloud contact center administration, and eligibility appeals processing supporting Medicare and Affordable Care Act beneficiaries nationwide.",
        start_date: "Jun 2022",
        end_date: "Jun 2031"
      },
      {
        contract_name: "CMS Medicare Administrative Contractor (MAC) & Claims Appeals Automation",
        description:
          "Provides workflow modernization, intelligent document processing, and cloud case management platforms handling independent Medicare Part A/B and Part C/D reconsiderations.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ]
  },

  "Food and Drug Administration (FDA)": {
    "Deloitte": [
      {
        contract_name: "FDA Office of Digital Transformation (ODT) Enterprise Cloud & Data Modernization",
        description:
          "Supports FDA's Technology Modernization Action Plan (TMAP) by architecting enterprise cloud platforms, zero-trust controls, and unified data lakes spanning CDER, CBER, CDRH, and Foods programs.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "FDA Center for Drug Evaluation and Research (CDER) Regulatory Review Modernization",
        description:
          "Delivers cloud application modernization, AI-assisted submission triage, and enterprise workflow automation to accelerate new drug and generic drug regulatory evaluations.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "FDA Adverse Event Reporting System (FAERS II) Analytics & Integration",
        description:
          "Modernizes post-market pharmacovigilance data ingestion, automated safety signal detection pipelines, and public safety reporting databases.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "FDA Enterprise Data & Analytics Platform (EDAP / ODAR) Modernization",
        description:
          "Engineers enterprise data mesh architectures, AI/ML analytics workbenches, and governed data sharing portals for FDA's Office of Data, Analytics, and Research.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "FDA Center for Devices and Radiological Health (CDRH) Digital Transformation",
        description:
          "Modernizes pre-market medical device submission portals, electronic review tools, and real-world evidence databases tracking connected and AI-enabled medical devices.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      }
    ],
    "IBM": [
      {
        contract_name: "FDA Enterprise Middleware, Legacy Database & Scientific Computing Support",
        description:
          "Sustains and modernizes FDA core enterprise databases, legacy mainframe interfaces, and high-availability transaction processing systems supporting regulatory submissions and inspections.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "FDA PREDICT & Import Food/Drug Risk Screening Analytics",
        description:
          "Supports automated risk-scoring models and high-throughput trade data integration screening millions of imported food, drug, and medical device shipments at U.S. ports of entry.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      }
    ],
    "Leidos": [
      {
        contract_name: "FDA Enterprise IT Operations, Scientific Computing & Cloud Infrastructure",
        description:
          "Manages enterprise IT infrastructure, high-performance scientific computing clusters, and hybrid cloud network operations supporting FDA laboratories and White Oak headquarters.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "FDA National Center for Toxicological Research (NCTR) Bioinformatics & AI Support",
        description:
          "Delivers GPU-accelerated bioinformatics pipelines, toxicology data repositories, and AI modeling platforms evaluating drug and food safety.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "FDA Enterprise Cybersecurity Operations & Zero Trust Architecture (OCIO/OIS)",
        description:
          "Provides 24x7 security operations, continuous diagnostics, and cloud security engineering safeguarding sensitive clinical trial data and intellectual property across FDA systems.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "FDA Unified Inspection & Compliance Case Management Modernization",
        description:
          "Modernizes domestic and foreign facility inspection tracking databases, mobile field investigator applications, and automated recall notification portals.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ]
  },

  "Centers for Disease Control and Prevention (CDC)": {
    "Deloitte": [
      {
        contract_name: "CDC Public Health Data Modernization Initiative (DMI) Enterprise Architecture",
        description:
          "Supports CDC's Office of Public Health Data, Surveillance, and Technology (OPHDST) in building unified cloud data ingestion, FHIR/HL7 electronic case reporting pipelines, and national outbreak dashboards.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "CDC Center for Forecasting and Outbreak Analytics (CFA) Cloud Modeling",
        description:
          "Delivers scalable cloud data lakes, epidemiological forecasting pipelines, and AI-enabled decision support tools helping federal and state leaders respond to emerging infectious diseases.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "CDC Enterprise IT Infrastructure, Cloud Hosting & End-User Services",
        description:
          "Operates core enterprise data center, hybrid cloud infrastructure, and scientific computing support across CDC Atlanta campuses and global field stations.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "CDC Immunization Data Lake & Vaccine Distribution Systems Support",
        description:
          "Maintains high-availability cloud databases and secure API exchanges connecting state immunization registries with national vaccine tracking and analytics systems.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "CDC National Syndromic Surveillance Program (NSSP) & BioSense Cloud Platform",
        description:
          "Engineers and sustains CDC's real-time cloud surveillance platform ingesting emergency department and clinical encounter data from thousands of U.S. hospitals for early outbreak detection.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CDC Office of Advanced Molecular Detection (AMD) Genomic Cloud Pipelines",
        description:
          "Provides bioinformatics engineering, pathogen genomic database scaling, and cloud HPC workflow automation for nationwide wastewater and clinical sequencing.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ],
    "Peraton": [
      {
        contract_name: "CDC Cybersecurity Operations, Continuous Monitoring & Zero Trust Engineering",
        description:
          "Delivers enterprise SOC operations, cloud security posture automation, and identity governance protecting sensitive national public health surveillance and laboratory systems.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "CDC Emergency Operations Center (EOC) Communications & Situational Awareness",
        description:
          "Maintains resilient emergency communications, geospatial crisis mapping, and real-time incident management databases for the CDC EOC.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ],
    "Leidos": [
      {
        contract_name: "CDC National Center for Health Statistics (NCHS) Data Modernization",
        description:
          "Modernizes vital statistics ingestion, statistical disclosure control databases, and cloud analytics platforms supporting national public health surveys and real-time mortality/natality reporting.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "CDC Laboratory Information Management Systems (LIMS) & Cloud Integration",
        description:
          "Integrates infectious disease reference laboratory workflows with automated cloud reporting databases to accelerate diagnostic turnaround times.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ]
  },

  "National Institutes of Health (NIH)": {
    "Leidos Biomedical Research": [
      {
        contract_name: "NIH National Cancer Institute (NCI) Frederick National Laboratory FFRDC",
        description:
          "Operates NIH's premier biomedical FFRDC delivering high-performance computational biology, AI-driven cancer genomics platforms, clinical trial data management, and cloud research infrastructure.",
        start_date: "Sep 2021",
        end_date: "Sep 2028"
      },
      {
        contract_name: "NIH Cancer Research Data Commons (CRDC) Cloud Ecosystem",
        description:
          "Engineers federated petabyte-scale cloud data repositories and AI analytics workspaces enabling global researchers to query multi-omics, imaging, and clinical oncology datasets.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "NIH Center for Information Technology (CIT) Enterprise Cloud & Network Operations",
        description:
          "Supports NIH's core enterprise network (NIHnet), hybrid cloud engineering, and high-availability database services serving 27 Institutes and Centers across Bethesda and nationwide campuses.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "NIH Electronic Research Administration (eRA) Grants Systems Support",
        description:
          "Maintains and modernizes the mission-critical eRA database and web portal administering tens of billions of dollars in extramural biomedical research grants annually.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ],
    "Deloitte": [
      {
        contract_name: "NIH All of Us Research Program Data & Cloud Analytics Platform",
        description:
          "Supports cloud data curation, privacy-preserving genomic analytics, and scalable researcher workbenches powering NIH's flagship precision medicine cohort of one million participants.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "NIH OCIO Zero Trust Architecture & Enterprise IT Governance",
        description:
          "Assists the NIH CIO in standardizing cybersecurity frameworks, cloud FinOps governance, and FISMA compliance automation across decentralized Institute IT portfolios.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "NIH Clinical Center Biomedical Translational Research Information System (BTRIS)",
        description:
          "Modernizes clinical research data warehouses, electronic health record integrations, and AI-assisted patient cohort discovery tools for the NIH Clinical Center.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "NIH STRIDES Multi-Cloud Research Enablement & Data Science Support",
        description:
          "Provides cloud architecture engineering, automated workspace provisioning, and biomedical AI pipeline optimization across NIH Institutes participating in the STRIDES Initiative.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "ICF": [
      {
        contract_name: "NIH National Library of Medicine (NLM) / PubMed & NCBI Data Modernization",
        description:
          "Supports cloud migration, search indexing modernization, and AI-ready biomedical literature and genomic sequence repositories serving millions of global clinicians and researchers daily.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "NIH Institute Digital Transformation & Scientific Grants Analytics",
        description:
          "Delivers Agile application engineering, portfolio analytics databases, and public health research portals across NIAID, NHLBI, and NCI.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ]
  },

  "Indian Health Service (IHS)": {
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "IHS Health IT Modernization Program (PATH EHR) Enterprise Integration & Hosting",
        description:
          "Serves as the prime systems integrator for IHS's multi-billion-dollar PATH EHR modernization (powered by Oracle Health), delivering cloud enclave engineering, legacy RPMS data migration, site deployment, and 24x7 clinical operations across federal and tribal facilities.",
        start_date: "Nov 2023",
        end_date: "Nov 2033"
      },
      {
        contract_name: "IHS Office of Information Technology (OIT) Enterprise Network & Cyber Operations",
        description:
          "Provides nationwide WAN/SD-WAN connectivity, zero-trust cybersecurity monitoring, and IT service desk operations linking IHS headquarters with 12 Area Offices and remote rural hospitals.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "Leidos": [
      {
        contract_name: "IHS Clinical Systems Interoperability & Federal EHR Exchange Support",
        description:
          "Supports clinical data exchange interfaces connecting IHS healthcare facilities with VA, DoD, CMS, and regional Health Information Exchanges (HIEs) using FHIR standards.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "IHS Legacy RPMS Sustainment & Cloud Transition Support",
        description:
          "Provides database administration, cybersecurity patching, and transitional operational support for legacy Resource and Patient Management System (RPMS) sites migrating onto PATH EHR.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ],
    "Cherokee Federal": [
      {
        contract_name: "IHS Tribal & Rural Health IT Field Deployment and Change Management",
        description:
          "Delivers on-site clinical workflow readiness, tribal stakeholder engagement, hardware refresh, and training support across IHS Area Offices adopting the enterprise EHR platform.",
        start_date: "Jan 2024",
        end_date: "Jan 2029"
      },
      {
        contract_name: "IHS Purchased/Referred Care (PRC) & Revenue Cycle Data Modernization",
        description:
          "Modernizes third-party billing, Medicare/Medicaid reimbursement tracking databases, and automated eligibility workflows for tribal and federal health centers.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "IHS Enterprise Data Warehouse & Population Health Analytics Modernization",
        description:
          "Modernizes the IHS National Data Warehouse (NDW) in the cloud to provide real-time chronic disease surveillance, clinical quality metrics, and GPRA performance reporting.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "IHS Financial & Supply Chain Management Systems Support",
        description:
          "Supports cloud ERP integration, medical supply inventory analytics, and automated grant/financial reporting across IHS regional service units.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      }
    ],
    "Peraton": [
      {
        contract_name: "IHS Cybersecurity Defense, HIPAA Compliance & Continuous Diagnostics",
        description:
          "Delivers vulnerability management, ransomware resilience engineering, and endpoint detection across IHS hospitals, clinics, and biomedical IoT devices.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ]
  },

  "U.S. Department of Health and Human Services (HHS)": {
    "Accenture Federal Services": [
      {
        contract_name: "HHS Accelerate & Enterprise Acquisition / Financial Modernization",
        description:
          "Applies AI, cloud data lakes, and modern microservices to unify HHS's multi-billion-dollar acquisition, contract writing, and financial management data across all Operating Divisions.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "HHS GrantSolutions & Enterprise Grants Management Cloud Platform",
        description:
          "Modernizes HHS's shared-service grants management platform supporting hundreds of billions in federal health and human services awards with scalable cloud databases and automated compliance workflows.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "HHS OCIO Enterprise Infrastructure, Hybrid Cloud & NextGen IT Services",
        description:
          "Operates HHS Headquarters shared cloud hosting, enterprise network backbone, unified communications, and Tier-3 database administration supporting the Office of the Secretary and StaffDivs.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "HHS Administration for Strategic Preparedness and Response (ASPR) Cloud Data",
        description:
          "Sustains high-availability cloud databases and supply chain analytics platforms managing the Strategic National Stockpile (SNS) and emergency medical deployments.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "Deloitte": [
      {
        contract_name: "HHS OCIO Enterprise Data, AI Strategy & Cloud Governance Support",
        description:
          "Supports HHS's consolidated OCIO/CDO/CAIO organization with enterprise AI governance frameworks, cross-OpDiv data sharing standards, and cloud FinOps modernization.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "HHS Administration for Children and Families (ACF) Case Management Cloud",
        description:
          "Modernizes national child welfare, refugee assistance, and Head Start grant monitoring platforms into FedRAMP High cloud architectures.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "HHS Computer Security Incident Response Center (CSIRC) & Zero Trust",
        description:
          "Provides 24x7 department-wide cyber threat intelligence, Health Sector Cybersecurity Coordination Center (HC3) analytics, and zero-trust architecture enforcement across HHS Operating Divisions.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "HHS Office of Inspector General (OIG) Fraud & Audit Data Analytics",
        description:
          "Engineers advanced AI/ML anomaly detection and enterprise graph analytics platforms identifying healthcare billing fraud, grant waste, and improper payments across HHS programs.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "Leidos": [
      {
        contract_name: "HHS Unified Financial Management System (UFMS) & Oracle ERP Modernization",
        description:
          "Operates, tunes, and modernizes HHS's department-wide Unified Financial Management System (built on Oracle E-Business Suite/Database), supporting core accounting, audit readiness, and cloud migration.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "HHS Enterprise Identity, Credential, and Access Management (ICAM)",
        description:
          "Maintains HHS-wide zero-trust identity federation and privileged access governance covering over 85,000 federal employees and contractors.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      }
    ]
  },

  "Social Security Administration (SSA)": {
    "Leidos": [
      {
        contract_name: "SSA ITSSC II (Information Technology Support Services Contract)",
        description:
          "Serves as SSA's flagship multi-billion-dollar application development and modernization contract supporting retirement, disability, and earnings software systems across mainframe and cloud platforms. Leidos leads Agile DevSecOps, legacy COBOL modernization, and high-volume database engineering.",
        start_date: "Sep 2021",
        end_date: "Sep 2028"
      },
      {
        contract_name: "SSA Disability Case Processing System (DCPS) Modernization",
        description:
          "Enhances and scales the unified cloud-enabled disability adjudication platform used by state Disability Determination Services (DDS) offices nationwide to evaluate millions of claims.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "SSA Enterprise Infrastructure, National Support Center (NSC) & Cloud Hosting",
        description:
          "Supports core data center operations, hybrid cloud migration, mainframe-to-cloud storage integration, and disaster recovery engineering at SSA's National Support Center.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "SSA National 800 Number & Omnichannel Cloud Contact Center Modernization",
        description:
          "Modernizes SSA's enterprise telephony, AI virtual assistant routing, and cloud CRM integrations serving tens of millions of beneficiary calls annually.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "Peraton": [
      {
        contract_name: "SSA Cybersecurity Operations, Continuous Monitoring & Zero Trust Engineering",
        description:
          "Delivers 24x7 SOC monitoring, identity verification security, and zero-trust network microsegmentation protecting SSA's Master Beneficiary Record (MBR) and Numident databases.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      },
      {
        contract_name: "SSA Enterprise Network Modernization & Field Office Connectivity",
        description:
          "Manages resilient wide-area networking and encrypted cloud interconnects linking SSA Baltimore headquarters with over 1,200 field offices and hearing centers nationwide.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "IBM": [
      {
        contract_name: "SSA Core Mainframe Systems Engineering & Hybrid Cloud Integration",
        description:
          "Provides systems engineering, z/OS performance optimization, API enablement, and real-time data replication connecting SSA's core legacy benefit payment systems with modern cloud microservices.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      },
      {
        contract_name: "SSA Intelligent Document Processing & Medical Evidence AI Analytics",
        description:
          "Implements OCR, natural language processing, and AI summarization tools to help disability examiners rapidly review hundreds of pages of unstructured clinical records.",
        start_date: "Jul 2023",
        end_date: "Jul 2028"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "SSA my Social Security Digital Customer Experience & API Modernization",
        description:
          "Develops cloud-native citizen portals, secure Login.gov/ID.me identity integration, and self-service digital benefit management applications used by over 80 million registered Americans.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "SSA Enterprise Data Analytics & Anti-Fraud Detection Modernization",
        description:
          "Builds scalable cloud analytics repositories and predictive fraud models to prevent synthetic identity theft, improper payments, and unauthorized direct-deposit changes.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ]
  },

  // Vince Antonelli (5 Territories)
  "U.S. Department of Energy (DOE)": {
    "Leidos": [
      {
        contract_name: "DOE Enterprise IT & Cybersecurity Support Services (EITSS / OCIO)",
        description:
          "Provides enterprise IT infrastructure, hybrid cloud operations, and 24x7 cybersecurity engineering supporting DOE Headquarters and field offices nationwide.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "DOE Office of Science & Energy Grid Data Analytics Support",
        description:
          "Delivers scalable cloud data platforms, grid modernization modeling, and high-performance scientific computing support across DOE energy programs.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "DOE NNSA Enterprise Classified IT & Network Modernization",
        description:
          "Manages high-assurance classified networks, cloud enclave hosting, and zero-trust identity controls supporting National Nuclear Security Administration missions.",
        start_date: "Oct 2021",
        end_date: "Sep 2027"
      }
    ],
    "Peraton": [
      {
        contract_name: "DOE Cyber Security & Joint Cybersecurity Coordination Center (JC3)",
        description:
          "Operates threat intelligence fusion, incident response automation, and continuous diagnostics monitoring across DOE headquarters, national labs, and power marketing administrations.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "DOE Enterprise Financial, Grants & Clean Energy Loan Program Systems",
        description:
          "Modernizes enterprise ERP, clean energy financing portals, and cloud data warehouses supporting DOE Loan Programs Office and Office of the CFO.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ]
  },

  "National Aeronautics and Space Administration (NASA)": {
    "Leidos": [
      {
        contract_name: "NASA AEGIS (Advanced Enterprise Global Information Technology Solutions)",
        description:
          "Serves as NASA's enterprise communications, network engineering, and cloud connectivity contract supporting all NASA centers, mission control facilities, and global ground stations.",
        start_date: "May 2022",
        end_date: "May 2031"
      },
      {
        contract_name: "NASA End-User Services & Technologies (NEST)",
        description:
          "Manages enterprise digital workplace, zero-trust endpoint security, and cloud collaboration infrastructure for NASA's nationwide civil servant and contractor workforce.",
        start_date: "Sep 2021",
        end_date: "Sep 2029"
      }
    ],
    "SAIC": [
      {
        contract_name: "NASA EAST2 (Enterprise Applications Service Technologies 2)",
        description:
          "Provides Agile application development, cloud migration, enterprise database administration, and ERP/SAP modernization across NASA's mission support and business systems.",
        start_date: "Oct 2021",
        end_date: "Sep 2028"
      }
    ],
    "Peraton": [
      {
        contract_name: "NASA Space Exploration Network Services and Evolution (SENSE)",
        description:
          "Operates and modernizes ground network communications, mission telemetry data routing, and high-availability systems supporting Artemis and deep space missions.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "NASA Cyberservices (CyS) & Enterprise Security Operations Center (SOC)",
        description:
          "Delivers 24x7 cybersecurity operations, cloud security posture management, and zero-trust architecture engineering across NASA's science and flight networks.",
        start_date: "Jan 2022",
        end_date: "Dec 2027"
      }
    ]
  },

  "United Nations (UN)": {
    "Accenture": [
      {
        contract_name: "UN Umoja Global ERP & Cloud Digital Transformation Support",
        description:
          "Supports global enterprise resource planning, financial analytics, and cloud modernization connecting UN Secretariat headquarters with peacekeeping and field missions worldwide.",
        start_date: "Jan 2022",
        end_date: "Dec 2026"
      }
    ],
    "Deloitte": [
      {
        contract_name: "UN OICT Global Data Governance, AI Strategy & Cybersecurity Advisory",
        description:
          "Assists UN agencies with sovereign cloud reference architectures, humanitarian data interoperability, and enterprise cyber risk frameworks.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "IBM": [
      {
        contract_name: "UN Global Hybrid Cloud & Enterprise Systems Integration Vehicle",
        description:
          "Provides hybrid cloud hosting, enterprise middleware modernization, and AI-enabled multilingual analytics supporting UN Secretariat and specialized agencies.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ]
  },

  "World Bank Group (World Bank)": {
    "Accenture": [
      {
        contract_name: "World Bank ITS Global Cloud & Core Banking Systems Modernization",
        description:
          "Supports enterprise lending platforms, sovereign financial reporting modernization, and multi-cloud data engineering for World Bank Information and Technology Solutions.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ],
    "Deloitte": [
      {
        contract_name: "World Bank Enterprise Risk, Treasury & Data Analytics Modernization",
        description:
          "Delivers global financial risk data warehouses, climate finance tracking platforms, and AI-assisted economic research tooling across IBRD, IDA, and IFC.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ],
    "IBM": [
      {
        contract_name: "World Bank Hybrid Cloud Infrastructure & Security Operations Support",
        description:
          "Provides enterprise database engineering, high-availability disaster recovery, and zero-trust security operations for global country offices.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      }
    ]
  },

  "International Monetary Fund (IMF)": {
    "Deloitte": [
      {
        contract_name: "IMF Economic Data & AI Research Platform Modernization",
        description:
          "Modernizes macroeconomic surveillance databases, member-country reporting portals, and secure cloud analytics workbenches supporting IMF Article IV missions.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "Accenture": [
      {
        contract_name: "IMF Enterprise Cloud Migration & Core Financial Systems Support",
        description:
          "Supports hybrid cloud migration, enterprise ERP modernization, and zero-trust identity federation for the IMF Information Technology Department.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "IMF Cybersecurity Operations & Sovereign Data Protection Engineering",
        description:
          "Delivers threat intelligence, cloud security posture management, and data-layer encryption governance protecting confidential member-state fiscal records.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ]
  },

  // Alina Clark (13 Territories)
  "Internal Revenue Service (IRS)": {
    "Booz Allen Hamilton": [
      {
        contract_name: "IRS Enterprise Development, Operations Services (EDOS) & Modernization",
        description:
          "Supports core tax processing modernization, cloud microservices engineering, and taxpayer digital experience initiatives under the IRS EDOS multi-billion-dollar BPA.",
        start_date: "Apr 2023",
        end_date: "Apr 2030"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "IRS Enterprise Case Management (ECM) & Taxpayer Digital Modernization",
        description:
          "Consolidates dozens of legacy audit, collections, and taxpayer service systems into a unified cloud-hosted Enterprise Case Management platform.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "IBM": [
      {
        contract_name: "IRS Individual Master File (IMF) & Core Mainframe Modernization",
        description:
          "Provides mission-critical mainframe engineering, database modernization, and phased cloud migration supporting hundreds of millions of annual tax filings.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "IRS Enterprise Operations, Cloud Infrastructure & Cybersecurity Support",
        description:
          "Manages enterprise hosting, network modernization, and zero-trust data protection safeguarding Federal Tax Information (FTI) nationwide.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ]
  },

  "Federal Home Loan Banks (FHLBanks)": {
    "Deloitte": [
      {
        contract_name: "FHLBank Office of Finance Capital Markets & Cloud Risk Modernization",
        description:
          "Supports consolidated debt issuance systems, real-time liquidity risk analytics, and multi-cloud regulatory compliance engineering.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "Accenture": [
      {
        contract_name: "FHLBank Core Treasury & Financial Data Warehouse Engineering",
        description:
          "Modernizes enterprise accounting, collateral management databases, and automated investor reporting platforms for the Federal Home Loan Bank System.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ]
  },

  "General Services Administration (GSA)": {
    "Accenture Federal Services": [
      {
        contract_name: "GSA Integrated Award Environment (IAE) / SAM.gov Modernization",
        description:
          "Develops and sustains SAM.gov cloud microservices, federal entity registration databases, and acquisition reporting APIs serving the entire federal procurement ecosystem.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "GSA Enterprise Infrastructure, Cloud Hosting & Cybersecurity Support",
        description:
          "Operates GSA OCIO shared cloud platforms, zero-trust security operations, and enterprise database administration for FAS and PBS.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "ICF": [
      {
        contract_name: "GSA Digital Experience, TTS & Acquisition Data Analytics Modernization",
        description:
          "Provides Agile software delivery, AI search modernization, and enterprise data platform engineering across GSA's Federal Acquisition Service.",
        start_date: "Oct 2022",
        end_date: "Sep 2027"
      }
    ]
  },

  "U.S. Securities and Exchange Commission (SEC)": {
    "Attain / Maximus": [
      {
        contract_name: "SEC ONE OIT Enterprise IT & EDGAR Modernization Delivery",
        description:
          "Delivers Agile software engineering, cloud database scaling, and market data analytics supporting EDGAR Next and SEC's Division of Economic and Risk Analysis.",
        start_date: "Sep 2021",
        end_date: "Sep 2028"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "SEC Enterprise Cloud Infrastructure & Cybersecurity Operations (ONE OIT)",
        description:
          "Manages hybrid cloud hosting, 24x7 SOC defense, and zero-trust data protection for non-public market surveillance and enforcement repositories.",
        start_date: "Oct 2021",
        end_date: "Sep 2028"
      }
    ],
    "Leidos": [
      {
        contract_name: "SEC Market Surveillance, Data Engineering & AI Analytics Support",
        description:
          "Engineers high-throughput cloud data pipelines processing billions of daily equity and options trading events for automated anomaly detection.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ]
  },

  "National Credit Union Administration (NCUA)": {
    "Deloitte": [
      {
        contract_name: "NCUA MERIT Examination Platform & Supervisory Data Modernization",
        description:
          "Enhances NCUA's cloud-based credit union examination platform, Call Report data ingestion, and automated financial risk analytics.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "NCUA Enterprise IT Operations, Cloud Hosting & Cyber Defense",
        description:
          "Provides enterprise infrastructure management, zero-trust security monitoring, and database administration across NCUA headquarters and regional offices.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ]
  },

  "Federal Deposit Insurance Corporation (FDIC)": {
    "Booz Allen Hamilton": [
      {
        contract_name: "FDIC Enterprise Cloud, Data Modernization & AI Risk Analytics",
        description:
          "Supports FDIC's Division of IT with cloud data platform engineering, automated bank surveillance analytics, and FDITECH modernization pilots.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Peraton": [
      {
        contract_name: "FDIC Enterprise Infrastructure, Network & Cybersecurity Operations",
        description:
          "Manages mission-critical data center, hybrid cloud hosting, and 24x7 cybersecurity monitoring supporting bank supervision and resolution readiness.",
        start_date: "Oct 2021",
        end_date: "Sep 2027"
      }
    ],
    "Deloitte": [
      {
        contract_name: "FDIC Bank Resolution Data & Financial Claims Systems Modernization",
        description:
          "Modernizes high-surge insured deposit reconciliation databases, claims processing portals, and enterprise financial reporting systems.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      }
    ]
  },

  "Federal Mediation and Conciliation Service (FMCS)": {
    "CGI Federal": [
      {
        contract_name: "FMCS Enterprise Case Management & Cloud IT Operations Support",
        description:
          "Supports cloud-hosted mediation case tracking, arbitrator roster databases, and FISMA cybersecurity operations for FMCS headquarters and field mediators.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ]
  },

  "Public Company Accounting Oversight Board (PCAOB)": {
    "Deloitte": [
      {
        contract_name: "PCAOB Audit Inspection Data Platform & Cloud Analytics Support",
        description:
          "Supports cloud data engineering, inspection workflow automation, and secure analytics repositories covering registered public accounting firms.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "Accenture": [
      {
        contract_name: "PCAOB Enterprise IT Modernization & Cybersecurity Architecture",
        description:
          "Provides cloud infrastructure modernization, zero-trust identity controls, and document analytics engineering for PCAOB's Office of Technology.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ]
  },

  "Municipal Securities Rulemaking Board (MSRB)": {
    "Accenture": [
      {
        contract_name: "MSRB EMMA Cloud Platform & Real-Time Market Data Modernization",
        description:
          "Modernizes the Electronic Municipal Market Access (EMMA) public transparency portal, streaming trade ingestion pipelines, and cloud search indexing.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ]
  },

  "Consumer Financial Protection Bureau (CFPB)": {
    "Booz Allen Hamilton": [
      {
        contract_name: "CFPB Enterprise Data Platform, HMDA Analytics & Cloud Engineering",
        description:
          "Engineers scalable cloud data pipelines and analytics workbenches supporting Home Mortgage Disclosure Act (HMDA) reporting and consumer complaint datasets.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "CFPB Enterprise IT Infrastructure & Cybersecurity Support",
        description:
          "Delivers cloud hosting governance, continuous security monitoring, and enterprise database administration for CFPB's Office of Technology and Innovation.",
        start_date: "Nov 2021",
        end_date: "Nov 2026"
      }
    ]
  },

  "U.S. Railroad Retirement Board (RRB)": {
    "Accenture Federal Services": [
      {
        contract_name: "RRB Legacy Mainframe & Benefit Systems IT Modernization",
        description:
          "Leads multi-year modernization of RRB's legacy COBOL retirement and unemployment benefit calculation systems onto modern cloud database and microservices platforms.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "RRB Enterprise Infrastructure, Network & Cybersecurity Support",
        description:
          "Supports core data center operations, hybrid cloud migration, and FISMA cybersecurity controls across RRB's Chicago headquarters and field offices.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ]
  },

  "U.S. Government Accountability Office (GAO)": {
    "CGI Federal": [
      {
        contract_name: "GAO Enterprise Application Modernization & Financial Management Support",
        description:
          "Modernizes GAO's internal audit engagement tracking, financial management systems, and cloud-hosted research databases.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "GAO Enterprise IT Infrastructure, Cloud & Cybersecurity Operations",
        description:
          "Operates GAO's secure cloud infrastructure, zero-trust endpoint protection, and high-availability analytics environments supporting STAA and audit mission teams.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ]
  },

  "U.S. Government Publishing Office (GPO)": {
    "Leidos": [
      {
        contract_name: "GPO Enterprise IT Modernization, GovInfo Cloud & Security Support",
        description:
          "Supports cloud infrastructure engineering, GovInfo digital preservation scaling, and zero-trust cybersecurity operations for GPO's publishing and credentialing systems.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "GPO Secure Credential Production & Enterprise Database Support",
        description:
          "Provides high-availability database administration and secure IT operations supporting U.S. ePassport and federal smart-card production workflows.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      }
    ]
  },

  // Jackie Bruner (5 Territories)
  "U.S. Department of Agriculture (USDA)": {
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "USDA Digital Infrastructure Services Center (DISC) Cloud & Hosting",
        description:
          "Operates USDA's enterprise data center and multi-cloud hosting infrastructure supporting Farm Production and Conservation (FPAC), Forest Service, and Food and Nutrition Service mission workloads.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      },
      {
        contract_name: "USDA Enterprise Cybersecurity Operations & Zero Trust Engineering",
        description:
          "Delivers 24x7 SOC monitoring, continuous diagnostics, and cloud security posture governance across USDA's 29 agencies and nationwide field offices.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "USDA One Farmer, One File & FPAC Customer Experience Modernization",
        description:
          "Modernizes farm loan, crop insurance, and conservation program databases across FSA, NRCS, and RMA into a unified, cloud-hosted producer record platform.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Leidos": [
      {
        contract_name: "USDA Enterprise Network Services & Forest Service Tactical IT Support",
        description:
          "Manages enterprise wide-area networking, cloud interconnects, and ruggedized wildfire/forestry field communications supporting over 100,000 USDA personnel.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "CGI Federal": [
      {
        contract_name: "USDA Financial Management Modernization Initiative (FMMI) Support",
        description:
          "Maintains and modernizes USDA's core financial management, grants accounting, and federal audit reporting systems transitioning to cloud infrastructure.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      }
    ]
  },

  "U.S. Department of the Interior (DOI)": {
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "DOI Foundation Cloud Hosting Services (FCHS2) & Enterprise IT",
        description:
          "Provides multi-cloud landing zones, migration engineering, and managed FedRAMP High infrastructure across DOI bureaus including USGS, BLM, National Park Service, and Bureau of Reclamation.",
        start_date: "Aug 2023",
        end_date: "Aug 2033"
      }
    ],
    "Leidos": [
      {
        contract_name: "DOI Interior Business Center (IBC) Shared Services & Cloud Modernization",
        description:
          "Supports shared-service payroll, HR, financial management, and Oracle/ERP database modernization for DOI and dozens of federal customer agencies.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "Peraton": [
      {
        contract_name: "DOI Enterprise Cybersecurity, SOC & Zero Trust Network Modernization",
        description:
          "Delivers enterprise threat monitoring, continuous diagnostics, and secure cloud interconnects protecting critical water, energy, and public lands operational technology.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "USGS & DOI Geospatial Data Science, Energy & Water Analytics Support",
        description:
          "Engineers cloud geospatial data lakes, satellite remote sensing pipelines, and predictive water/wildfire modeling platforms across Interior science bureaus.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      }
    ]
  },

  "National Exchange Carrier Association (NECA)": {
    "Accenture": [
      {
        contract_name: "NECA Access Tariff & Rural Carrier Settlement Platform Modernization",
        description:
          "Modernizes NECA's core telecommunications access tariff filing, revenue pooling, and rural broadband settlement calculation databases supporting hundreds of member exchange carriers.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      }
    ],
    "Deloitte": [
      {
        contract_name: "NECA Cloud Security, Regulatory Data & Analytics Transformation",
        description:
          "Provides enterprise cloud governance, zero-trust security modernization, and automated FCC compliance data reporting analytics.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      }
    ]
  },

  "Federal Communications Commission (FCC)": {
    "Accenture Federal Services": [
      {
        contract_name: "FCC National Broadband Map & Broadband Data Collection (BDC) Platform",
        description:
          "Builds and scales the nationwide location-level geospatial broadband availability database and cloud challenge portal supporting billions in federal rural broadband allocations.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "FCC Enterprise IT Infrastructure, Cloud Hosting & Cybersecurity (ITSS)",
        description:
          "Manages FCC's hybrid cloud enclaves, spectrum auction platform infrastructure, and 24x7 zero-trust cybersecurity operations.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "Deloitte": [
      {
        contract_name: "FCC Universal Licensing System (ULS) & Electronic Filing Modernization",
        description:
          "Modernizes legacy spectrum licensing, ECFS public comment ingestion, and automated regulatory workflow databases onto cloud-native architectures.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      }
    ]
  },

  "Farm Credit Administration (FCA)": {
    "Deloitte": [
      {
        contract_name: "FCA Examination Data Analytics & Agricultural Credit Risk Modernization",
        description:
          "Modernizes Call Report ingestion, stress-testing analytics, and cloud examination workpapers overseeing the Farm Credit System's $500B+ agricultural lending portfolio.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "FCA Enterprise IT Operations, Cloud Infrastructure & FISMA Security",
        description:
          "Provides cloud infrastructure administration, zero-trust endpoint defense, and enterprise database operations for FCA's Office of Information Technology.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ]
  },

  "Department of Justice": {
    "Leidos": [
      {
        contract_name: "DOJ Information Technology Support Services-5 (ITSS-5) Enterprise Operations",
        description:
          "Delivers enterprise cloud engineering, systems modernization, and mission IT support across DOJ litigating divisions and Justice Management Division (JMD) components. Leidos supports multi-cloud workload transitions, application sustainment, and zero-trust security integration.",
        start_date: "Jan 2022",
        end_date: "Jan 2027"
      },
      {
        contract_name: "FBI Criminal Justice Information Services (CJIS) & Sentinel Case Modernization",
        description:
          "Provides software engineering, high-availability database operations, and cloud modernization for FBI investigative case management and national criminal justice information sharing platforms.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "DEA & ATF Enterprise Cloud & Law Enforcement Mission IT Support",
        description:
          "Supports secure enterprise cloud hosting, data integration, and investigative analytics infrastructure for DOJ law enforcement components operating across domestic and international field divisions.",
        start_date: "Jun 2023",
        end_date: "Jun 2028"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "DOJ JMD Enterprise Cloud Hosting & Data Center Consolidation",
        description:
          "Manages DOJ enterprise data center modernization, hybrid cloud landing zones, and FedRAMP High infrastructure operations for Justice Management Division and component agencies.",
        start_date: "Oct 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "FBI Next Generation Identification (NGI) & Biometric Services Support",
        description:
          "Operates and modernizes high-throughput biometric matching, latent fingerprint analytics, and mission-critical database infrastructure supporting federal, state, and local law enforcement.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "U.S. Marshals Service (USMS) Enterprise IT & Cloud Modernization",
        description:
          "Delivers enterprise network operations, cloud application migration, and judicial security information system sustainment for USMS headquarters and district offices nationwide.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "CACI": [
      {
        contract_name: "DOJ Automated Litigation Support (ALS / Mega 5) & eDiscovery Modernization",
        description:
          "Provides large-scale electronic discovery, digital evidence ingestion, AI-assisted document review, and secure litigation database hosting for DOJ Civil, Criminal, and Antitrust Divisions.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "DOJ Unified Financial Management System (UFMS) Sustainment & Modernization",
        description:
          "Supports department-wide core financial management, procurement integration, and enterprise ERP database modernization across DOJ bureaus and litigating offices.",
        start_date: "Mar 2021",
        end_date: "Sep 2026"
      },
      {
        contract_name: "FBI Enterprise Network Engineering & Investigative Analytics Support",
        description:
          "Delivers mission systems engineering, secure network modernization, and high-speed analytical data pipeline support across classified and unclassified FBI enclaves.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "DOJ Enterprise Zero-Trust Cybersecurity & JSOC Modernization",
        description:
          "Provides enterprise cybersecurity engineering, continuous diagnostics, and threat hunting for the Justice Security Operations Center (JSOC) and Office of the CISO.",
        start_date: "May 2022",
        end_date: "May 2027"
      },
      {
        contract_name: "DOJ & FBI Enterprise Data Science, AI Assurance & Threat Analytics",
        description:
          "Supports AI model governance, cross-component investigative data fabrics, and secure analytics modernization across DOJ law enforcement and national security divisions.",
        start_date: "Feb 2023",
        end_date: "Feb 2028"
      },
      {
        contract_name: "DOJ Office of Justice Programs (OJP) Grants & Cloud Digital Modernization",
        description:
          "Modernizes federal law enforcement grant management workflows, data analytics reporting, and cloud-hosted stakeholder portals under OJP's JustGrants ecosystem.",
        start_date: "Sep 2022",
        end_date: "Sep 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "DOJ Enterprise ERP Modernization & Financial Analytics Services",
        description:
          "Advises and engineers cloud-based financial systems modernization, automated audit readiness, and enterprise data platform integration for DOJ management divisions.",
        start_date: "Oct 2022",
        end_date: "Oct 2027"
      },
      {
        contract_name: "Federal Bureau of Prisons (BOP) & U.S. Attorneys Digital Modernization",
        description:
          "Delivers case workflow modernization, cloud platform architecture, and enterprise human capital and operational data modernization across DOJ field components.",
        start_date: "Apr 2023",
        end_date: "Apr 2028"
      }
    ]
  },

  "Federal Reserve Board": {
    "Deloitte": [
      {
        contract_name: "Federal Reserve Board Supervisory Data Analytics & Stress Testing Modernization",
        description:
          "Provides enterprise data platform engineering, quantitative supervisory risk analytics, and cloud architecture modernization supporting bank holding company stress tests (CCAR/DFAST) and financial stability monitoring.",
        start_date: "Jan 2023",
        end_date: "Dec 2027"
      },
      {
        contract_name: "Board Division of Information Technology Cloud Governance & Risk Advisory",
        description:
          "Supports multi-cloud security governance, AI model risk management, and enterprise IT resilience modernization across Board of Governors mission and research environments.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      }
    ],
    "Accenture": [
      {
        contract_name: "Federal Reserve System Payment Modernization & FedNow Ecosystem Support",
        description:
          "Delivers core payment systems integration, cloud-native microservices engineering, and high-availability operational readiness supporting instant payment settlement infrastructure.",
        start_date: "Mar 2022",
        end_date: "Mar 2027"
      },
      {
        contract_name: "Federal Reserve Board Enterprise Application & Data Modernization",
        description:
          "Modernizes regulatory reporting portals, internal research collaboration platforms, and automated data pipelines for Board economists and supervisory examiners.",
        start_date: "Sep 2023",
        end_date: "Sep 2028"
      }
    ],
    "IBM": [
      {
        contract_name: "Federal Reserve Hybrid Cloud & Mission-Critical Core Infrastructure Engineering",
        description:
          "Provides high-availability transaction processing architecture, legacy mainframe integration, and hybrid cloud resilience engineering for core central banking data systems.",
        start_date: "Oct 2021",
        end_date: "Oct 2026"
      },
      {
        contract_name: "Federal Reserve System Enterprise Security & Financial Resilience Services",
        description:
          "Supports continuous cryptographic compliance, privileged access modernization, and disaster recovery automation across interconnected Federal Reserve data centers.",
        start_date: "May 2023",
        end_date: "May 2028"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "Federal Reserve System Zero-Trust Cybersecurity & Threat Intelligence Engineering",
        description:
          "Delivers advanced cyber threat hunting, zero-trust architecture engineering, and national financial sector cyber resilience operations supporting System CISO priorities.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "Federal Reserve Board AI Governance & Quantitative Data Platform Advisory",
        description:
          "Assists Board technology leadership with secure generative AI evaluation, automated regulatory text analytics, and high-performance research data enclave design.",
        start_date: "Jan 2024",
        end_date: "Jan 2029"
      }
    ]
  },

  "Department of Transportation": {
    "Leidos": [
      {
        contract_name: "FAA En Route Automation Modernization (ERAM) & NextGen ATC Sustainment",
        description:
          "Maintains and modernizes the core En Route Automation Modernization platform governing high-altitude U.S. airspace, delivering continuous software upgrades, high-availability telemetry processing, and NextGen flight data modernization.",
        start_date: "Jan 2022",
        end_date: "Dec 2028"
      },
      {
        contract_name: "FAA Terminal Flight Data Manager (TFDM) & Surface Operations Modernization",
        description:
          "Deploys real-time airport surface management, electronic flight strips, and collaborative decision-making databases across major U.S. airports to reduce runway congestion and delays.",
        start_date: "Oct 2021",
        end_date: "Sep 2027"
      },
      {
        contract_name: "USDOT Enterprise IT Shared Services (DESTINY) Cloud & Infrastructure Support",
        description:
          "Supports USDOT Office of the CIO shared IT services, multi-cloud hosting governance, and enterprise digital workplace modernization across DOT operating administrations.",
        start_date: "May 2022",
        end_date: "May 2027"
      }
    ],
    "General Dynamics Information Technology (GDIT)": [
      {
        contract_name: "FAA Enterprise Network Services & Cybersecurity Operations Support",
        description:
          "Delivers resilient aviation communications networking, zero-trust security monitoring, and cloud infrastructure engineering supporting FAA mission and administrative enclaves.",
        start_date: "Jul 2022",
        end_date: "Jul 2027"
      },
      {
        contract_name: "USDOT OCIO Enterprise Cloud Migration & Data Center Modernization",
        description:
          "Provides cloud migration factory engineering, database consolidation, and FedRAMP High operations across FHWA, FMCSA, FTA, and headquarters program offices.",
        start_date: "Mar 2023",
        end_date: "Mar 2028"
      },
      {
        contract_name: "FMCSA Commercial Motor Carrier Safety IT & Data Modernization",
        description:
          "Modernizes Unified Registration System (URS) databases, roadside inspection telemetry pipelines, and motor carrier safety analytics platforms.",
        start_date: "Sep 2021",
        end_date: "Sep 2026"
      }
    ],
    "SAIC": [
      {
        contract_name: "FAA Air Traffic Controller Training & Mission Systems Engineering",
        description:
          "Provides mission systems engineering, high-fidelity simulation platforms, and operational readiness analytics supporting FAA air traffic control modernization nationwide.",
        start_date: "Feb 2022",
        end_date: "Feb 2027"
      },
      {
        contract_name: "USDOT Enterprise DevSecOps & Application Modernization Support",
        description:
          "Delivers Agile software development, cloud-native containerization, and automated CI/CD security testing across USDOT surface and aviation transportation systems.",
        start_date: "Aug 2022",
        end_date: "Aug 2027"
      }
    ],
    "Accenture Federal Services": [
      {
        contract_name: "USDOT Infrastructure Investment (IIJA) Grants & Financial Analytics Modernization",
        description:
          "Modernizes discretionary and formula grant lifecycle tracking, geospatial infrastructure project dashboards, and federal financial oversight across FHWA, FTA, and FRA.",
        start_date: "Jun 2022",
        end_date: "Jun 2027"
      },
      {
        contract_name: "NHTSA & FAA Safety Data Integration & Predictive AI Analytics",
        description:
          "Integrates vehicle crash telemetry, recall databases, and aviation safety incident repositories into modern cloud analytics pipelines for proactive hazard detection.",
        start_date: "Nov 2022",
        end_date: "Nov 2027"
      }
    ],
    "Booz Allen Hamilton": [
      {
        contract_name: "USDOT Enterprise Zero-Trust Cybersecurity & Critical Transportation OT Defense",
        description:
          "Supports the USDOT CISO with zero-trust maturity implementation, continuous diagnostics, and cyber resilience across aviation, rail, maritime, and pipeline operational technology.",
        start_date: "Apr 2022",
        end_date: "Apr 2027"
      },
      {
        contract_name: "FAA & NHTSA AI Safety Assurance & Autonomous Mobility Data Strategy",
        description:
          "Provides AI governance frameworks, sensor data modeling, and safety risk analytics for unmanned aircraft systems (UAS), advanced air mobility, and automated driving systems.",
        start_date: "Jan 2023",
        end_date: "Jan 2028"
      }
    ]
  }
};

export function getPrimeContractsForTerritory(
  territoryName: string,
  primeName: string,
  territoryPrimeContracts?: Record<string, PrimeContractItem[]>,
  globalPrimeContracts?: Record<string, Record<string, PrimeContractItem[]>>
): PrimeContractItem[] {
  const normPrime = primeName.trim().toLowerCase();

  // 1. Check territory-level prime_contracts (from oracle_daily_briefs)
  if (territoryPrimeContracts) {
    if (territoryPrimeContracts[primeName]?.length) {
      return territoryPrimeContracts[primeName].slice(0, 5);
    }
    for (const [pKey, contracts] of Object.entries(territoryPrimeContracts)) {
      const pKeyNorm = pKey.trim().toLowerCase();
      if (
        (pKeyNorm === normPrime || pKeyNorm.includes(normPrime) || normPrime.includes(pKeyNorm)) &&
        contracts?.length
      ) {
        return contracts.slice(0, 5);
      }
    }
  }

  // 2. Check global map (from /data/prime_contracts.json or PRIME_CONTRACTS_BY_TERRITORY)
  const sourceMap = globalPrimeContracts || PRIME_CONTRACTS_BY_TERRITORY;
  const exactTerritory = sourceMap[territoryName] || PRIME_CONTRACTS_BY_TERRITORY[territoryName];
  if (exactTerritory && exactTerritory[primeName]) {
    return exactTerritory[primeName].slice(0, 5);
  }

  const normTerritory = territoryName.trim().toLowerCase();

  for (const mapToSearch of [sourceMap, PRIME_CONTRACTS_BY_TERRITORY]) {
    for (const [tKey, primesMap] of Object.entries(mapToSearch)) {
      const tKeyNorm = tKey.trim().toLowerCase();
      if (tKeyNorm === normTerritory || tKeyNorm.includes(normTerritory) || normTerritory.includes(tKeyNorm)) {
        for (const [pKey, contracts] of Object.entries(primesMap)) {
          const pKeyNorm = pKey.trim().toLowerCase();
          if (pKeyNorm === normPrime || pKeyNorm.includes(normPrime) || normPrime.includes(pKeyNorm)) {
            return contracts.slice(0, 5);
          }
        }
      }
    }
  }

  return [];
}

const TERRITORY_SUBAGENCY_HINTS: Record<string, string[]> = {
  "U.S. Department of Homeland Security Headquarters": ["Department of Homeland Security", "Office of the Chief Information Officer", "Office of the Secretary"],
  "Homeland Security Operational Analysis Center (HSOAC) & Homeland Security Systems Engineering and Development Institute (HSSEDI)": ["Science and Technology", "Department of Homeland Security"],
  "Federal Emergency Management Agency (FEMA)": ["Federal Emergency Management Agency"],
  "U.S. Immigration and Customs Enforcement (ICE)": ["Immigration and Customs Enforcement"],
  "DHS Office of Intelligence & Analysis (I&A)": ["Intelligence and Analysis", "Department of Homeland Security"],
  "U.S. Coast Guard (USCG)": ["U.S. Coast Guard", "Coast Guard"],
  "U.S. Citizenship and Immigration Services (USCIS)": ["Citizenship and Immigration Services"],
  "U.S. Customs and Border Protection (CBP)": ["Customs and Border Protection"],
  "U.S. Secret Service (USSS)": ["U.S. Secret Service", "Secret Service"],
  "Transportation Security Administration (TSA)": ["Transportation Security Administration"],
  "Cybersecurity and Infrastructure Security Agency (CISA)": ["Cybersecurity and Infrastructure Security Agency"],
  "Centers for Medicare & Medicaid Services (CMS)": ["Centers for Medicare and Medicaid Services", "Medicare"],
  "Food and Drug Administration (FDA)": ["Food and Drug Administration"],
  "Centers for Disease Control and Prevention (CDC)": ["Centers for Disease Control and Prevention", "Centers for Disease Control"],
  "National Institutes of Health (NIH)": ["National Institutes of Health"],
  "Indian Health Service (IHS)": ["Indian Health Service"],
  "U.S. Department of Health and Human Services (HHS)": ["Office of the Secretary", "Office of Assistant Secretary", "Health and Human Services", "Administration for Children", "Administration for Strategic Preparedness"],
  "Social Security Administration (SSA)": ["Social Security Administration"],
  "U.S. Department of Energy (DOE)": ["Department of Energy", "National Nuclear Security", "Office of Science"],
  "National Aeronautics and Space Administration (NASA)": ["National Aeronautics and Space Administration"],
  "Internal Revenue Service (IRS)": ["Internal Revenue Service"],
  "General Services Administration (GSA)": ["General Services Administration", "Federal Acquisition Service", "Public Buildings Service"],
  "U.S. Securities and Exchange Commission (SEC)": ["Securities and Exchange Commission"],
  "National Credit Union Administration (NCUA)": ["National Credit Union Administration"],
  "Federal Deposit Insurance Corporation (FDIC)": ["Federal Deposit Insurance Corporation"],
  "Federal Mediation and Conciliation Service (FMCS)": ["Federal Mediation and Conciliation Service"],
  "Consumer Financial Protection Bureau (CFPB)": ["Consumer Financial Protection Bureau"],
  "U.S. Railroad Retirement Board (RRB)": ["Railroad Retirement Board"],
  "U.S. Government Accountability Office (GAO)": ["Government Accountability Office"],
  "U.S. Government Publishing Office (GPO)": ["Government Publishing Office"],
  "U.S. Department of Agriculture (USDA)": ["Department of Agriculture", "Forest Service", "Farm Service Agency", "Natural Resources Conservation", "Food and Nutrition Service", "Animal and Plant Health"],
  "U.S. Department of the Interior (DOI)": ["Department of the Interior", "Geological Survey", "Bureau of Land Management", "National Park Service", "Bureau of Reclamation", "Fish and Wildlife Service"],
  "Federal Communications Commission (FCC)": ["Federal Communications Commission"],
  "Farm Credit Administration (FCA)": ["Farm Credit Administration"],
  "Department of Justice": ["Department of Justice", "Federal Bureau of Investigation", "Drug Enforcement Administration", "Bureau of Prisons", "United States Marshals", "Bureau of Alcohol, Tobacco", "Office of Justice Programs", "Executive Office for United States Attorneys"],
  "Federal Reserve Board": ["Federal Reserve"],
  "Department of Transportation": ["Department of Transportation", "Federal Aviation Administration", "Federal Highway Administration", "Federal Motor Carrier Safety", "National Highway Traffic Safety", "Federal Transit Administration", "Federal Railroad Administration", "Maritime Administration", "Pipeline and Hazardous Materials"]
};

function formatAwardMonthYear(dateStr?: string | null): string {
  if (!dateStr) return "Active";
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

function cleanPrimeQueryName(primeName: string): string {
  return primeName
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/\b(Corporation|Corp|Incorporated|Inc|Federal Services|Federal)\b/gi, "")
    .trim();
}

export async function fetchUpdatedPrimeContractsMap(): Promise<
  Record<string, Record<string, PrimeContractItem[]>>
> {
  const merged: Record<string, Record<string, PrimeContractItem[]>> = JSON.parse(
    JSON.stringify(PRIME_CONTRACTS_BY_TERRITORY)
  );

  const todayIso = new Date().toISOString().split("T")[0];
  const threeYearsAgoIso = new Date(Date.now() - 3 * 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const toptierAgencies = [
    { name: "Department of Homeland Security", short: "DHS" },
    { name: "Department of Health and Human Services", short: "HHS" },
    { name: "Social Security Administration", short: "SSA" },
    { name: "Department of Energy", short: "DOE" },
    { name: "National Aeronautics and Space Administration", short: "NASA" },
    { name: "Department of the Treasury", short: "Treasury/IRS" },
    { name: "General Services Administration", short: "GSA" },
    { name: "Securities and Exchange Commission", short: "SEC" },
    { name: "Federal Deposit Insurance Corporation", short: "FDIC" },
    { name: "Government Accountability Office", short: "GAO" },
    { name: "Department of Agriculture", short: "USDA" },
    { name: "Department of the Interior", short: "DOI" },
    { name: "Federal Communications Commission", short: "FCC" },
    { name: "Farm Credit Administration", short: "FCA" },
    { name: "Department of Justice", short: "DOJ" },
    { name: "Department of Transportation", short: "DOT" }
  ];

  for (const agency of toptierAgencies) {
    try {
      // Query USAspending.gov for recent active contract awards to refresh prime vehicle dates & descriptions
      const response = await fetch("https://api.usaspending.gov/api/v2/search/spending_by_award/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "OracleDailyBrief/1.0"
        },
        body: JSON.stringify({
          fields: [
            "Award ID",
            "Recipient Name",
            "Start Date",
            "End Date",
            "Award Amount",
            "Awarding Sub Agency",
            "Description"
          ],
          filters: {
            time_period: [{ start_date: threeYearsAgoIso, end_date: todayIso }],
            award_type_codes: ["A", "B", "C", "D"],
            agencies: [
              {
                type: "awarding",
                tier: "toptier",
                name: agency.name
              }
            ]
          },
          limit: 100,
          page: 1,
          sort: "Award Amount",
          order: "desc"
        })
      });

      if (response.ok) {
        const payload = await response.json();
        const results: Array<Record<string, unknown>> = Array.isArray(payload?.results)
          ? payload.results
          : [];

        for (const row of results) {
          const recipient = String(row["Recipient Name"] || "").trim();
          const subAgency = String(row["Awarding Sub Agency"] || "").trim();
          const awardId = String(row["Award ID"] || "").trim();
          const rawDesc = String(row["Description"] || "").trim();
          const startDate = formatAwardMonthYear(row["Start Date"] as string);
          const endDate = formatAwardMonthYear(row["End Date"] as string);

          if (!recipient || !awardId || !rawDesc) continue;

          // Match territory by sub-agency hint
          for (const [territoryName, primesMap] of Object.entries(merged)) {
            const hints = TERRITORY_SUBAGENCY_HINTS[territoryName] || [];
            const matchesSubAgency = hints.some((h) =>
              subAgency.toLowerCase().includes(h.toLowerCase())
            );
            if (!matchesSubAgency) continue;

            for (const [primeName, existingList] of Object.entries(primesMap)) {
              const cleanPrime = cleanPrimeQueryName(primeName).toLowerCase();
              if (cleanPrime && recipient.toLowerCase().includes(cleanPrime)) {
                const alreadyExists = existingList.some((c) =>
                  c.contract_name.toLowerCase().includes(awardId.toLowerCase())
                );
                if (!alreadyExists && existingList.length < 5) {
                  const readableDesc =
                    rawDesc.charAt(0).toUpperCase() + rawDesc.slice(1).toLowerCase();
                  existingList.push({
                    contract_name: `${primeName} — ${agency.short} Award ${awardId}`,
                    description: `${readableDesc}. Awarded by ${subAgency || agency.short} under federal contract vehicle ${awardId} supporting agency operational and technology requirements.`,
                    start_date: startDate,
                    end_date: endDate
                  });
                }
              }
            }
          }
        }
      }
    } catch (err) {
      console.warn(`Could not fetch live USAspending prime contract updates for ${agency.short}, using baseline:`, err);
    }
  }

  // Ensure each prime list is capped at 5 contracts
  for (const territoryName of Object.keys(merged)) {
    for (const primeName of Object.keys(merged[territoryName])) {
      merged[territoryName][primeName] = merged[territoryName][primeName].slice(0, 5);
    }
  }

  return merged;
}
