export interface SalesPlayItem {
  title: string;
  source_type: "Current Event" | "Technology Roadmap" | "Acquisition Forecast";
  problem_or_focus_area: string;
  oracle_solution: string;
  value_proposition: string;
  target_contact_name: string;
  target_contact_role: string;
  target_contact_sales_nav_url: string;
}

export function makeSalesNavUrl(name: string, agency: string): string {
  const cleanName = name.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  return `https://www.linkedin.com/sales/search/people?query=(keywords%3A${encodeURIComponent(
    cleanName + " " + agency
  )})`;
}

export const FALLBACK_SALES_PLAYS_BY_TERRITORY: Record<string, SalesPlayItem[]> = {
  "U.S. Department of Homeland Security Headquarters": [
    {
      title: "Enterprise AI Governance & Cross-Component Vector Search",
      source_type: "Current Event",
      problem_or_focus_area:
        "DHS OCIO and the Chief AI Officer are scaling department-wide generative AI pilots while enforcing strict zero-trust data boundaries across HQ and component repositories. Agencies struggle with data duplication and security drift when moving sensitive mission records into standalone vector databases.",
      oracle_solution:
        "Oracle Database 26ai with AI Vector Search & OCI Generative AI Service (FedRAMP High)",
      value_proposition:
        "Oracle 26ai lets DHS run semantic vector search and retrieval-augmented generation (RAG) directly inside the converged database alongside existing relational security controls, eliminating separate vector database sprawl and keeping sensitive homeland security data within accredited enclaves.",
      target_contact_name: "Kyle Schutt",
      target_contact_role: "Acting CIO & Chief AI Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Kyle Schutt", "Department of Homeland Security")
    },
    {
      title: "Multi-Cloud Data Center & Cloud Optimization (DCCO) Cost Reduction",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Under the DHS Data Center and Cloud Optimization (DCCO) roadmap, DHS HQ operates hybrid and multi-cloud workloads across AWS, Azure, and Stennis DC1, facing rising data egress fees and database licensing overhead on third-party clouds.",
      oracle_solution:
        "Oracle Cloud Infrastructure (OCI) Government Cloud & Oracle Interconnect for Azure / AWS",
      value_proposition:
        "OCI delivers predictable government cloud pricing with zero network egress fees via dedicated low-latency multi-cloud interconnects, allowing DHS to run heavy database and analytics tiers on OCI Exadata while keeping front-end apps in Azure or AWS.",
      target_contact_name: "Rear Admiral Christopher Bartz",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Christopher Bartz", "Department of Homeland Security")
    },
    {
      title: "Department-Wide Data Mesh & Automated Data Lineage",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "The DHS Chief Data Officer is driving real-time cross-component data sharing for border, cyber, and emergency operations, but legacy ETL batch jobs create latency and inconsistent schemas across directorates.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle GoldenGate Stream Analytics",
      value_proposition:
        "GoldenGate provides real-time change data capture across heterogeneous component databases into an Autonomous Data Warehouse with built-in JSON, graph, and spatial analytics, giving leadership a live executive decision-support fabric.",
      target_contact_name: "Mike Horton",
      target_contact_role: "Chief Data Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Mike Horton", "Department of Homeland Security")
    },
    {
      title: "Zero-Trust Database Security & Automated Compliance Auditing",
      source_type: "Current Event",
      problem_or_focus_area:
        "Federal zero-trust mandates (OMB M-22-09 and CISA BODs) require continuous encryption, privileged user auditing, and automated threat detection down to the data layer across all DHS HQ mission systems.",
      oracle_solution:
        "Oracle Data Safe, Database Vault & OCI Maximum Security Zones",
      value_proposition:
        "Database Vault enforces mandatory Separation of Duties so even privileged DBAs cannot view sensitive mission data, while Data Safe automates continuous compliance auditing and data masking across hybrid and cloud databases.",
      target_contact_name: "Paul Boscacci",
      target_contact_role: "CISO",
      target_contact_sales_nav_url: makeSalesNavUrl("Paul Boscacci", "Department of Homeland Security")
    }
  ],

  "Federal Emergency Management Agency (FEMA)": [
    {
      title: "Elastic Disaster Surge Scaling for Survivor Assistance & NFIP",
      source_type: "Current Event",
      problem_or_focus_area:
        "During concurrent major hurricane and wildfire declarations, FEMA's survivor registration, Individual Assistance, and National Flood Insurance Program (NFIP) databases experience massive 10x–20x transaction spikes that strain legacy architectures.",
      oracle_solution:
        "Oracle Autonomous Database on Exadata Cloud Infrastructure (OCI FedRAMP High)",
      value_proposition:
        "Autonomous Database dynamically auto-scales compute and I/O online with zero downtime during disaster surge events and scales back down post-incident, ensuring 99.995% availability while preventing over-provisioned cloud spend.",
      target_contact_name: "Steven McAndrews",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Steven McAndrews", "FEMA")
    },
    {
      title: "Enterprise Data & Analytics Modernization (EDAM) & Grants Consolidation",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "FEMA's technology roadmap prioritizes unifying fragmented preparedness, hazard mitigation, and public assistance grant systems (FEMA GO / GMM) with real-time logistics and financial ledgers to eliminate manual reconciliation.",
      oracle_solution:
        "Oracle Database 26ai JSON Relational Duality & Oracle Analytics Cloud",
      value_proposition:
        "JSON Relational Duality allows FEMA's Agile microservices teams to build modern document-based grant intake APIs while storing data as normalized relational tables for instant financial reconciliation and fraud analytics.",
      target_contact_name: "Zeke Maldonado",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Zeke Maldonado", "FEMA")
    },
    {
      title: "Geospatial Flood Risk Modeling & Real-Time Supply Chain Tracking",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "FEMA requires high-speed geospatial analytics to correlate Risk Rating 2.0 flood models, critical infrastructure vulnerability maps, and real-time emergency commodity movements in the Logistics Supply Chain Management System (LSCMS).",
      oracle_solution:
        "Oracle Spatial & Graph in Oracle 26ai + OCI AI Agents",
      value_proposition:
        "Native Oracle Spatial processing and AI Vector Search allow incident commanders to query geospatial hazard zones alongside unstructured situation reports and live logistics telemetry in a single sub-second SQL query.",
      target_contact_name: "Bobby McCandlish",
      target_contact_role: "Chief Technology Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Bobby McCandlish", "FEMA")
    }
  ],

  "Homeland Security Operational Analysis Center (HSOAC) & Homeland Security Systems Engineering and Development Institute (HSSEDI)": [
    {
      title: "High-Performance AI Simulation & Sensor Validation Testbed",
      source_type: "Current Event",
      problem_or_focus_area:
        "HSOAC and HSSEDI are evaluating AI model assurance, biometric accuracy, and non-intrusive inspection algorithms across DHS components, requiring high-density GPU clusters with deterministic network latency.",
      oracle_solution:
        "OCI Supercluster & Bare Metal GPU Instances with RDMA Cluster Networking",
      value_proposition:
        "OCI's non-oversubscribed RDMA cluster networking and bare-metal NVIDIA GPU shapes deliver superior price-performance and predictable low latency for training, red-teaming, and benchmarking homeland security AI models.",
      target_contact_name: "Kerry Buckley",
      target_contact_role: "HSSEDI Director (MITRE)",
      target_contact_sales_nav_url: makeSalesNavUrl("Kerry Buckley", "MITRE HSSEDI")
    },
    {
      title: "Cross-Component Cloud Reference Architecture & Interoperability",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "HSSEDI's systems engineering roadmap focuses on eliminating data silos and standardizing multi-cloud interoperability across CBP, ICE, USCIS, and CISA without forcing costly application rewrites.",
      oracle_solution:
        "Oracle Database 26ai Converged Architecture & OCI Multi-Cloud Interconnect",
      value_proposition:
        "A converged Oracle 26ai data tier supports relational, JSON, vector, graph, and spatial workloads through standard APIs, giving MITRE and DHS S&T a unified reference architecture that bridges multiple commercial clouds.",
      target_contact_name: "Nabajyoti Barkakati",
      target_contact_role: "DHS S&T CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Nabajyoti Barkakati", "Department of Homeland Security")
    },
    {
      title: "Operational Analysis & Acquisition Cost-Benefit Modeling Platform",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "RAND HSOAC conducts complex Monte Carlo simulations, workforce readiness modeling, and border policy evaluations across massive multi-year DHS datasets.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle Machine Learning (OML)",
      value_proposition:
        "In-database machine learning (OML4Py / OML4R) allows RAND researchers to run statistical and predictive models directly where the data resides without exporting sensitive DHS datasets to external workstations.",
      target_contact_name: "Eric Landree",
      target_contact_role: "HSOAC Director (RAND)",
      target_contact_sales_nav_url: makeSalesNavUrl("Eric Landree", "RAND HSOAC")
    }
  ],

  "U.S. Secret Service (USSS)": [
    {
      title: "Cryptocurrency & Financial Cyber Crime Graph Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "The Secret Service Cyber Investigative Section faces exploding transaction volumes in transnational ransomware, illicit cryptocurrency laundering, and wire fraud investigations that overwhelm traditional relational queries.",
      oracle_solution:
        "Oracle Database 26ai Property Graph & AI Vector Search on OCI",
      value_proposition:
        "Built-in SQL Property Graph and AI Vector Search allow cyber investigators to trace multi-hop illicit financial networks and correlate unstructured forensic evidence in real time within a single hardened database.",
      target_contact_name: "Chris Kraft",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Chris Kraft", "Secret Service")
    },
    {
      title: "Resilient Hybrid Cloud for National Special Security Events (NSSE)",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "With upcoming major National Special Security Events (FIFA World Cup, America250, and dignitary summits), USSS requires zero-downtime protective intelligence databases and deployable tactical edge computing.",
      oracle_solution:
        "Oracle Exadata Cloud@Customer & OCI Roving Edge Infrastructure",
      value_proposition:
        "OCI Roving Edge devices bring ruggedized compute, GPU video analytics, and local Oracle database synchronization directly to NSSE mobile command posts, seamlessly replicating back to USSS headquarters cloud enclaves.",
      target_contact_name: "Susan Palmer",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Susan Palmer", "Secret Service")
    },
    {
      title: "Classified Protective Intelligence Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "USSS is modernizing legacy protective intelligence and venue access vetting applications while maintaining strict air-gapped and classified data sovereignty requirements.",
      oracle_solution:
        "OCI National Security Regions & Oracle Autonomous Database",
      value_proposition:
        "OCI's accredited government and national security regions provide complete architectural parity with commercial cloud, enabling USSS to modernize protective vetting databases with automated patching and zero-trust encryption.",
      target_contact_name: "Matthew Quinn",
      target_contact_role: "Deputy Director",
      target_contact_sales_nav_url: makeSalesNavUrl("Matthew Quinn", "Secret Service")
    }
  ],

  "DHS Office of Intelligence & Analysis (I&A)": [
    {
      title: "High-Side Multi-INT RAG & Entity Resolution on Classified Cloud",
      source_type: "Current Event",
      problem_or_focus_area:
        "DHS I&A analysts must correlate high volumes of unstructured OSINT, classified intelligence cables, and state/local fusion center reports across HSDN and Top Secret enclaves to detect emerging homeland threats.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Property Graph in OCI Classified Regions",
      value_proposition:
        "Combining AI Vector Search with Property Graph inside accredited OCI national security enclaves lets analysts semantically search millions of intelligence reports and automatically uncover hidden entity relationships without data leaving high-side boundaries.",
      target_contact_name: "Ken Massey",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Ken Massey", "Department of Homeland Security")
    },
    {
      title: "Real-Time Cross-Component Intelligence Data Mesh",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "I&A's data strategy focuses on breaking down silos between CBP, ICE, USCG, and fusion center threat repositories while enforcing strict need-to-know row-level and label-based access controls.",
      oracle_solution:
        "Oracle Label Security (OLS) & Oracle GoldenGate on Autonomous Database",
      value_proposition:
        "Oracle Label Security natively enforces classification markings and compartmented access at the individual row level, enabling a unified intelligence data lake that safely serves users across multiple clearance tiers.",
      target_contact_name: "Robert Wood",
      target_contact_role: "Chief Data Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Robert Wood", "Department of Homeland Security")
    },
    {
      title: "Fusion Center Information Sharing Portal Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Modernizing intelligence dissemination workflows across 80+ state and major urban area fusion centers requires low-latency API gateways, automated threat indicator triage, and zero-trust identity federation.",
      oracle_solution:
        "OCI Application Development (APEX) & Oracle Autonomous JSON Database",
      value_proposition:
        "Oracle APEX and Autonomous Database allow I&A engineering teams to rapidly deploy secure, FedRAMP High/classified intelligence sharing portals and STIX/TAXII threat feeds with minimal custom middleware.",
      target_contact_name: "Jennifer Jones",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Jennifer Jones", "Department of Homeland Security")
    }
  ],

  "Transportation Security Administration (TSA)": [
    {
      title: "Secure Flight & CAT-2 Biometric Vetting Latency Optimization",
      source_type: "Current Event",
      problem_or_focus_area:
        "As TSA expands Credential Authentication Technology (CAT-2) facial biometrics and Digital ID verification across 430+ airports, passenger vetting databases must handle sub-second real-time matching against millions of daily flight manifests.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle Database 26ai True Cache",
      value_proposition:
        "Oracle 26ai True Cache and Exadata's RDMA smart storage deliver microsecond query latency and active-active fault tolerance for Secure Flight and biometric credential validation during peak holiday travel surges.",
      target_contact_name: "Balaji V. Subramaniam",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Balaji Subramaniam", "TSA")
    },
    {
      title: "Open-Architecture Checkpoint CT Telemetry & Predictive Maintenance",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "TSA's checkpoint modernization roadmap connects thousands of 3D Computed Tomography (CT) baggage scanners and Automated Target Recognition (ATR) systems to the cloud to predict hardware faults before lanes go offline.",
      oracle_solution:
        "OCI Streaming, Oracle Autonomous Data Warehouse & OCI AI Services",
      value_proposition:
        "OCI ingests high-frequency IoT telemetry from airport screening lanes at a fraction of hyperscaler ingestion costs, using in-database machine learning to predict equipment maintenance windows and maximize lane availability.",
      target_contact_name: "David Earle",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("David Earle", "TSA")
    },
    {
      title: "Enterprise Passenger Wait-Time & Workforce Allocation Analytics",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "TSA's Chief Data Officer is integrating airline reservation feeds, real-time checkpoint throughput, and TSO scheduling datasets to reduce passenger wait times and optimize staffing across nationwide airports.",
      oracle_solution:
        "Oracle Analytics Cloud (OAC) & Oracle Autonomous Database",
      value_proposition:
        "Provides a unified, governed enterprise data platform that combines live operational streaming data with historical flight models, empowering Federal Security Directors with AI-driven staffing forecasts.",
      target_contact_name: "Mike Karas",
      target_contact_role: "Chief Data Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Mike Karas", "TSA")
    }
  ],

  "U.S. Coast Guard (USCG)": [
    {
      title: "Disconnected Cutter Tactical Edge Cloud & C5ISR Data Sync",
      source_type: "Current Event",
      problem_or_focus_area:
        "National Security Cutters and Offshore Patrol Cutters operate in contested or bandwidth-constrained maritime environments where intermittent SATCOM links disrupt cloud application access and sensor data synchronization.",
      oracle_solution:
        "OCI Roving Edge Infrastructure & Oracle GoldenGate Asynchronous Replication",
      value_proposition:
        "OCI Roving Edge nodes run containerized C5I applications, AI computer vision for UAS video feeds, and local Oracle databases aboard cutters at sea, automatically synchronizing compressed deltas to shore cloud enclaves when SATCOM links restore.",
      target_contact_name: "Scott St. Pierre",
      target_contact_role: "Assistant Commandant for C5I & CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Scott St. Pierre", "Coast Guard")
    },
    {
      title: "Fleet Logistics & Condition-Based Maintenance Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "USCG's systems modernization roadmap focuses on unifying aviation (ALMIS) and surface fleet logistics databases to eliminate maintenance backlogs and improve cutter/aircraft operational availability.",
      oracle_solution:
        "Oracle Database 26ai & Oracle Fusion Cloud Supply Chain / Asset Management",
      value_proposition:
        "Consolidates fragmented hull, mechanical, electrical, and avionics maintenance records into an AI-enabled converged database that predicts part failures and automates supply chain requisitioning across shore depots.",
      target_contact_name: "Rear Admiral Jon P. Hickey",
      target_contact_role: "Deputy Commandant for Systems",
      target_contact_sales_nav_url: makeSalesNavUrl("Jon Hickey", "Coast Guard")
    },
    {
      title: "Maritime Domain Awareness & Illicit Trafficking Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "Correlating AIS vessel transponders, dark-ship satellite radar detections, and interagency counter-narcotics intelligence requires high-speed spatial and graph analytics across massive maritime datasets.",
      oracle_solution:
        "Oracle Spatial & Property Graph in Oracle Autonomous Database (DISA IL5)",
      value_proposition:
        "Enables Coast Guard Maritime Intelligence Fusion Centers to fuse live geospatial vessel tracks with vessel ownership graphs to flag anomalous maritime behavior in real time.",
      target_contact_name: "Vice Admiral Thomas G. Allan Jr.",
      target_contact_role: "Vice Commandant",
      target_contact_sales_nav_url: makeSalesNavUrl("Thomas Allan", "Coast Guard")
    }
  ],

  "U.S. Citizenship and Immigration Services (USCIS)": [
    {
      title: "AI-Assisted Adjudication Backlog Reduction & Document Processing",
      source_type: "Current Event",
      problem_or_focus_area:
        "USCIS processes millions of immigration benefit applications and digitized A-Files annually in ELIS, seeking to accelerate case adjudication and reduce backlogs using secure generative AI and intelligent document processing.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Document Understanding",
      value_proposition:
        "Allows USCIS to extract, embed, and semantically search unstructured case files alongside structured ELIS relational data inside one database, enabling AI-assisted case summaries without moving PII to external AI tools.",
      target_contact_name: "Andrew Vanjani",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Andrew Vanjani", "USCIS")
    },
    {
      title: "High-Throughput E-Verify, SAVE & Person Centric Query Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "USCIS's Verification Information System (E-Verify / SAVE) and Person Centric Query Service (PCQS) handle tens of millions of real-time eligibility queries across federal and state partners, requiring extreme concurrency and zero downtime.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle 26ai JSON Relational Duality",
      value_proposition:
        "Delivers linear scalability, active-active high availability, and sub-millisecond API response times for identity verification microservices while reducing multi-cloud database hosting costs.",
      target_contact_name: "Dave Bottom",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Dave Bottom", "USCIS")
    },
    {
      title: "Benefit Fraud Detection & Entity Resolution Graph Analytics",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "The Chief Data & AI Officer and the Fraud Detection and National Security (FDNS) Directorate need to identify complex, coordinated immigration benefit fraud rings hidden across millions of filings.",
      oracle_solution:
        "Oracle Database 26ai Property Graph & Oracle Machine Learning",
      value_proposition:
        "Native graph analytics uncovers shared addresses, shell petitioners, financial anomalies, and document patterns directly on live transactional data without slow ETL transfers to third-party graph engines.",
      target_contact_name: "Steve Yonkers",
      target_contact_role: "Chief Data & AI Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Steve Yonkers", "USCIS")
    }
  ],

  "U.S. Customs and Border Protection (CBP)": [
    {
      title: "ACE 2.0 Trade Modernization & Supply Chain Fentanyl Targeting",
      source_type: "Current Event",
      problem_or_focus_area:
        "CBP OIT is modernizing the Automated Commercial Environment (ACE) and National Targeting Center (NTC) analytics to screen billions of de minimis shipments and cargo manifests for fentanyl precursors and forced-labor violations.",
      oracle_solution:
        "Oracle Database 26ai Converged Database (Vector + Graph + JSON) on OCI",
      value_proposition:
        "Correlates multi-hop global shell-company graphs with unstructured shipping manifests and radiography anomaly embeddings in real time, giving CBP targeting officers immediate actionable risk scores at ports of entry.",
      target_contact_name: "Sanjeev \"Sonny\" Bhagowalia",
      target_contact_role: "CIO & Assistant Commissioner (OIT)",
      target_contact_sales_nav_url: makeSalesNavUrl("Sanjeev Bhagowalia", "Customs and Border Protection")
    },
    {
      title: "Biometric Entry-Exit (TVS) & Multi-Cloud Database Optimization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "CBP operates one of the largest multi-cloud footprints in federal government under the BEAGLE and cloud hosting contracts, facing massive compute and data transfer demands for the Traveler Verification Service (TVS).",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle Interconnect for AWS / Azure",
      value_proposition:
        "Consolidates high-throughput mission databases onto OCI Exadata with direct ultra-low-latency interconnect to CBP's existing cloud application tiers, cutting database infrastructure costs by up to 40% while boosting IOPS.",
      target_contact_name: "Jay Alalasundaram",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Jay Alalasundaram", "Customs and Border Protection")
    },
    {
      title: "Autonomous Border Tower & Non-Intrusive Inspection (NII) Edge AI",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "CBP's CTO is evaluating generative AI and edge computer vision to process terabytes of X-ray cargo scans and autonomous surveillance tower feeds at remote southwest and northern border sectors.",
      oracle_solution:
        "OCI Roving Edge Infrastructure & OCI Bare Metal GPU Clusters",
      value_proposition:
        "Deploys ruggedized GPU edge inference nodes directly at ports of entry and sector command posts to process high-resolution NII radiography and sensor fusion locally while streaming prioritized alerts to CBP cloud data lakes.",
      target_contact_name: "Sunil Madhugiri",
      target_contact_role: "CTO",
      target_contact_sales_nav_url: makeSalesNavUrl("Sunil Madhugiri", "Customs and Border Protection")
    }
  ],

  "U.S. Immigration and Customs Enforcement (ICE)": [
    {
      title: "HSI Transnational Crime & Illicit Network Link Analysis",
      source_type: "Current Event",
      problem_or_focus_area:
        "Homeland Security Investigations (HSI) agents need to fuse fragmented investigative case files, financial wires, dark-web cyber evidence, and cross-border trafficking records across legacy case management systems.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & SQL Property Graph on OCI",
      value_proposition:
        "Replaces costly, proprietary data-silo platforms with open standard SQL Property Graph and vector search directly inside Oracle 26ai, enabling HSI analysts to query unstructured case narratives and criminal networks simultaneously.",
      target_contact_name: "Dustin Goetz",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Dustin Goetz", "Immigration and Customs Enforcement")
    },
    {
      title: "ERO Case Management & Interagency Docket Synchronization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "ICE OCIO is modernizing Enforcement and Removal Operations (ERO) docket tracking and Alternatives to Detention (ATD) telemetry, requiring real-time, fault-tolerant data synchronization with CBP, USCIS, and DOJ immigration courts.",
      oracle_solution:
        "Oracle GoldenGate & Oracle Autonomous Transaction Processing (ATP)",
      value_proposition:
        "Delivers guaranteed, zero-data-loss real-time replication across interagency immigration databases with automated scaling and immutable audit trails for federal court compliance.",
      target_contact_name: "Rob Thorne",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Rob Thorne", "Immigration and Customs Enforcement")
    },
    {
      title: "Modern Microservices & API Gateway Architecture for Law Enforcement Apps",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "ICE's CTO is leading the transition from monolithic legacy applications to containerized cloud microservices and mobile field tools for law enforcement personnel.",
      oracle_solution:
        "Oracle Database 26ai JSON Relational Duality & OCI Kubernetes Engine (OKE)",
      value_proposition:
        "Lets mobile and microservices developers read and write JSON documents effortlessly while maintaining full ACID relational integrity and enterprise reporting consistency under the hood.",
      target_contact_name: "Christopher Chilbert",
      target_contact_role: "CTO",
      target_contact_sales_nav_url: makeSalesNavUrl("Christopher Chilbert", "Immigration and Customs Enforcement")
    }
  ],

  "Cybersecurity and Infrastructure Security Agency (CISA)": [
    {
      title: "CDM Dashboard & National Cyber Telemetry Analytics Scaling",
      source_type: "Current Event",
      problem_or_focus_area:
        "CISA's Continuous Diagnostics and Mitigation (CDM) program and Cyber Analytics and Data System (CADS) ingest billions of daily endpoint, vulnerability, and zero-trust telemetry events from across all federal civilian (.gov) agencies.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & OCI High-Performance Object Storage",
      value_proposition:
        "Provides massive parallel query performance and automated columnar compression for federal-wide cyber telemetry at significantly lower total cost of ownership than consumption-heavy cloud data warehouses.",
      target_contact_name: "Preston Werntz",
      target_contact_role: "Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Preston Werntz", "CISA")
    },
    {
      title: "CIRCIA Cyber Incident Reporting & AI Threat Triage",
      source_type: "Current Event",
      problem_or_focus_area:
        "With mandatory Cyber Incident Reporting for Critical Infrastructure Act (CIRCIA) submissions ramping up, CISA must ingest, deduplicate, and triage thousands of unstructured incident and ransomware reports within hours.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI Agents",
      value_proposition:
        "Automatically generates vector embeddings for incoming CIRCIA incident narratives to correlate new attacks against Known Exploited Vulnerabilities (KEV) and historical threat actor TTPs in real time.",
      target_contact_name: "Chris Butera",
      target_contact_role: "Acting EAD for Cybersecurity",
      target_contact_sales_nav_url: makeSalesNavUrl("Chris Butera", "CISA")
    },
    {
      title: "Critical Infrastructure Dependency Graph & Zero-Trust Registry",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "CISA's technology roadmap includes modeling cascading cyber-physical risks across the 16 critical infrastructure sectors and hardening internal OCIO mission portals to Federal Zero Trust Architecture standards.",
      oracle_solution:
        "Oracle Spatial & Property Graph in Oracle 26ai + OCI Maximum Security Zones",
      value_proposition:
        "Models multi-sector infrastructure interdependencies (energy, water, communications, financial) as a live geospatial property graph while protecting sensitive vulnerability registries inside hardware-isolated security zones.",
      target_contact_name: "Lytwaive Hutchinson",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Lytwaive Hutchinson", "CISA")
    }
  ],

  "Centers for Medicare & Medicaid Services (CMS)": [
    {
      title: "Medicare & Medicaid Claims Fraud Detection via Converged Graph + AI",
      source_type: "Current Event",
      problem_or_focus_area:
        "CMS processes over a billion Medicare and Medicaid claims annually through the Integrated Data Repository (IDR) and faces intense Congressional and executive pressure to detect improper payments and organized billing fraud rings before funds are disbursed.",
      oracle_solution:
        "Oracle Database 26ai Property Graph & AI Vector Search on OCI FedRAMP High",
      value_proposition:
        "Allows CMS fraud analytics teams to run multi-hop provider-beneficiary graph analysis and semantic clinical note search directly inside a converged database without copying sensitive PHI/PII across third-party point tools.",
      target_contact_name: "Mark Plaugher",
      target_contact_role: "Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Mark Plaugher", "Centers for Medicare and Medicaid Services")
    },
    {
      title: "Multi-Cloud Claims Modernization & Egress Cost Elimination",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "CMS operates one of the largest multi-cloud footprints in federal government across AWS, Azure, and legacy mainframe systems supporting Healthcare.gov and MAC claims processing, driving high cross-cloud data transfer and database licensing costs.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle Interconnect for AWS / Azure",
      value_proposition:
        "Consolidates high-concurrency claims and enrollment databases onto OCI Exadata with zero network egress fees to existing CMS AWS/Azure application tiers, delivering superior IOPS and up to 40% lower total cloud cost.",
      target_contact_name: "George Hoffmann",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("George Hoffmann", "Centers for Medicare and Medicaid Services")
    },
    {
      title: "Zero-Trust PHI/PII Data Protection & Continuous FISMA Compliance",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Securing sensitive beneficiary health records across CMS hybrid cloud enclaves and Medicare Administrative Contractors (MACs) requires automated encryption, privileged user isolation, and continuous compliance auditing.",
      oracle_solution:
        "Oracle Data Safe, Database Vault & OCI Maximum Security Zones",
      value_proposition:
        "Enforces strict separation of duties at the database kernel so privileged operators cannot view raw beneficiary health records, while automating HIPAA and FISMA High security posture assessments.",
      target_contact_name: "Keith Busby",
      target_contact_role: "CISO",
      target_contact_sales_nav_url: makeSalesNavUrl("Keith Busby", "Centers for Medicare and Medicaid Services")
    }
  ],

  "Food and Drug Administration (FDA)": [
    {
      title: "AI-Accelerated Drug, Biologic & Medical Device Submission Review",
      source_type: "Current Event",
      problem_or_focus_area:
        "FDA's new Office of Technology and AI is focused on accelerating scientific review timelines across CDER, CBER, and CDRH, where reviewers must synthesize thousands of pages of unstructured clinical trial and adverse event submissions.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI Service (FedRAMP High)",
      value_proposition:
        "Enables secure retrieval-augmented generation (RAG) over proprietary sponsor dossiers and historical FDA regulatory precedents directly inside accredited cloud boundaries without exposing confidential commercial data to public LLMs.",
      target_contact_name: "Jared Seehafer",
      target_contact_role: "Deputy Commissioner for Technology and AI",
      target_contact_sales_nav_url: makeSalesNavUrl("Jared Seehafer", "Food and Drug Administration")
    },
    {
      title: "Enterprise Data Modernization & Adverse Event Surveillance (FAERS / Sentinel)",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "FDA's Office of Data, Analytics, and Research (ODAR) is unifying post-market pharmacovigilance, food safety recall tracking, and import screening data across fragmented center-specific databases.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle GoldenGate Stream Analytics",
      value_proposition:
        "Delivers real-time change data capture from center operational systems into an Autonomous Data Warehouse with built-in machine learning and JSON Relational Duality, enabling near-real-time safety signal detection.",
      target_contact_name: "Ram C. Iyer",
      target_contact_role: "Chief Data Officer (ODAR)",
      target_contact_sales_nav_url: makeSalesNavUrl("Ram Iyer", "Food and Drug Administration")
    },
    {
      title: "Office of Digital Transformation (ODT) Cloud Consolidation",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "FDA's Technology Modernization Action Plan (TMAP) seeks to retire legacy on-premises databases and consolidate shared IT infrastructure across scientific centers to reduce O&M overhead.",
      oracle_solution:
        "Oracle Autonomous Database & OCI Government Cloud",
      value_proposition:
        "Automates patching, tuning, and elastic scaling across FDA's shared services data tier, freeing ODT engineering staff from routine database maintenance to focus on mission-critical digital transformation.",
      target_contact_name: "Sanjay Sahoo",
      target_contact_role: "Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Sanjay Sahoo", "Food and Drug Administration")
    }
  ],

  "Centers for Disease Control and Prevention (CDC)": [
    {
      title: "Public Health Data Modernization Initiative (DMI) & Real-Time Disease Surveillance",
      source_type: "Current Event",
      problem_or_focus_area:
        "CDC's Office of Public Health Data, Surveillance, and Technology (OPHDST) is modernizing electronic case reporting (eCR) and syndromic surveillance pipelines ingesting millions of real-time records from state, local, and hospital systems.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse, OCI Streaming & Oracle Database 26ai JSON Relational Duality",
      value_proposition:
        "Ingests HL7/FHIR JSON payloads natively while exposing them as normalized relational tables for instant epidemiological SQL analytics, eliminating fragile ETL bottlenecks during outbreak surges.",
      target_contact_name: "Matthew Ritchey",
      target_contact_role: "OPHDST Data & Surveillance Lead",
      target_contact_sales_nav_url: makeSalesNavUrl("Matthew Ritchey", "Centers for Disease Control")
    },
    {
      title: "Elastic Surge Cloud Architecture & Multi-Cloud Cost Governance",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "CDC requires cloud infrastructure capable of handling sudden nationwide public health emergencies and high-volume laboratory genomic sequencing workloads without maintaining expensive idle capacity year-round.",
      oracle_solution:
        "Oracle Cloud Infrastructure (OCI) Autonomous Database & Bare Metal HPC / GPU Clusters",
      value_proposition:
        "Provides online auto-scaling for surveillance databases and high-throughput RDMA bare-metal compute for genomic sequencing and outbreak forecasting at significantly lower price-performance than legacy hyperscalers.",
      target_contact_name: "Steve Warren",
      target_contact_role: "CTO / Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Steve Warren", "Centers for Disease Control")
    },
    {
      title: "AI-Driven Outbreak Forecasting & Interagency Public Health Intelligence",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "CDC leadership is prioritizing faster national threat detection by fusing clinical lab feeds, wastewater telemetry, and global epidemiological literature into actionable public health briefings.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Oracle Spatial Analytics",
      value_proposition:
        "Combines geospatial outbreak mapping with semantic vector search over unstructured epidemiological bulletins in a single FedRAMP High database, giving public health analysts unified situational awareness.",
      target_contact_name: "Dr. Erica Schwartz",
      target_contact_role: "Director",
      target_contact_sales_nav_url: makeSalesNavUrl("Erica Schwartz", "Centers for Disease Control")
    }
  ],

  "National Institutes of Health (NIH)": [
    {
      title: "High-Performance Biomedical AI & Genomic Research Compute (STRIDES)",
      source_type: "Current Event",
      problem_or_focus_area:
        "Across NIH's 27 Institutes and Centers, biomedical researchers training large protein-folding, imaging, and multi-omics AI models face GPU bottlenecks and steep cloud data egress charges when collaborating across academic institutions.",
      oracle_solution:
        "OCI Supercluster Bare Metal GPU Clusters & Zero-Egress Research Object Storage",
      value_proposition:
        "OCI delivers non-oversubscribed RDMA GPU cluster networking and generous free data egress for federated biomedical datasets, allowing NIH grant budgets to fund far more scientific compute per dollar.",
      target_contact_name: "Dr. Sean Mooney",
      target_contact_role: "Director, Center for Information Technology (CIT)",
      target_contact_sales_nav_url: makeSalesNavUrl("Sean Mooney", "National Institutes of Health")
    },
    {
      title: "Enterprise IT Consolidation & Zero-Trust Governance Across 27 Institutes",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "NIH's OCIO oversees a ~$1.9B IT portfolio spanning 27 decentralized Institutes and Centers, seeking standardized zero-trust security controls, database consolidation, and automated compliance monitoring.",
      oracle_solution:
        "Oracle Autonomous Database, Oracle Data Safe & OCI Landing Zones",
      value_proposition:
        "Provides centrally governed, hardware-isolated cloud compartments and self-securing databases that enforce uniform FISMA/Zero-Trust policies while preserving scientific agility for individual Institutes.",
      target_contact_name: "Maureen Falvella",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Maureen Falvella", "National Institutes of Health")
    },
    {
      title: "AI-Powered Clinical Research & Grant Portfolio Analytics",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "NIH leadership is focused on increasing research transparency, reproducibility, and cross-institute grant overlap analysis across hundreds of thousands of funded biomedical proposals and clinical trials.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Oracle Analytics Cloud",
      value_proposition:
        "Enables semantic similarity search across grant abstracts, clinical protocols, and published outcomes directly inside the enterprise database to rapidly identify research gaps and eliminate duplication.",
      target_contact_name: "Dr. Jay Bhattacharya",
      target_contact_role: "Director",
      target_contact_sales_nav_url: makeSalesNavUrl("Jay Bhattacharya", "National Institutes of Health")
    }
  ],

  "Indian Health Service (IHS)": [
    {
      title: "Enterprise EHR Modernization (PATH EHR) Cloud Resilience & Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "IHS is actively deploying its multi-billion-dollar Health IT Modernization Program (PATH EHR, powered by Oracle Health) across tribal and federal clinics nationwide to replace the 40-year-old legacy RPMS system.",
      oracle_solution:
        "Oracle Cloud Infrastructure (OCI) FedRAMP High & Oracle Health Data Intelligence",
      value_proposition:
        "Pairs the PATH EHR rollout with native OCI cloud infrastructure, automated disaster recovery, and population health analytics to give clinicians seamless patient records across federal, tribal, and urban Indian health facilities.",
      target_contact_name: "Mitchell Thornbrugh",
      target_contact_role: "CIO & Director of OIT",
      target_contact_sales_nav_url: makeSalesNavUrl("Mitchell Thornbrugh", "Indian Health Service")
    },
    {
      title: "Disconnected & Low-Bandwidth Rural Clinic Edge Resilience",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Many IHS clinics and hospitals serve remote rural and tribal reservations with unreliable commercial WAN connectivity, requiring resilient local clinical operations and secure cloud synchronization.",
      oracle_solution:
        "OCI Roving Edge Infrastructure & Oracle GoldenGate Replication",
      value_proposition:
        "Delivers ruggedized local compute and database continuity at remote clinical sites that seamlessly synchronize encrypted patient and billing updates back to central OCI enclaves whenever network connectivity is restored.",
      target_contact_name: "Jeanette Kompkoff",
      target_contact_role: "Director, Health IT Modernization & Operations (DHITMO)",
      target_contact_sales_nav_url: makeSalesNavUrl("Jeanette Kompkoff", "Indian Health Service")
    },
    {
      title: "Legacy RPMS Data Migration & Tribal Interoperability Hub",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Migrating decades of historical clinical, pharmacy, and billing data from legacy RPMS instances into modern FHIR-compliant cloud platforms requires zero-data-loss transformation and strong tribal data sovereignty.",
      oracle_solution:
        "Oracle Database 26ai JSON Relational Duality & Oracle Data Integrator",
      value_proposition:
        "Streamlines legacy clinical schema conversion into standardized FHIR JSON and relational analytics views with row-level sovereignty controls, accelerating site-by-site clinic go-lives.",
      target_contact_name: "Andrea J. Scott",
      target_contact_role: "Deputy CIO & Deputy Director of OIT",
      target_contact_sales_nav_url: makeSalesNavUrl("Andrea Scott", "Indian Health Service")
    }
  ],

  "U.S. Department of Health and Human Services (HHS)": [
    {
      title: "Unified OCIO Enterprise AI, Data & Cloud Governance Realignment",
      source_type: "Current Event",
      problem_or_focus_area:
        "Following HHS's 2026 reorganization placing the CTO, CDO, and Chief AI Officer functions back under the enterprise OCIO, HHS HQ is consolidating redundant department-wide cloud contracts, data lakes, and AI platforms across all Operating Divisions.",
      oracle_solution:
        "Oracle Database 26ai Converged Platform & OCI Generative AI (FedRAMP High)",
      value_proposition:
        "Gives HHS OCIO a single enterprise data and AI foundation that eliminates redundant vector, JSON, and analytics point solutions across OpDivs while providing unified zero-trust governance and predictable government pricing.",
      target_contact_name: "David Hong",
      target_contact_role: "Acting CIO & Principal Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("David Hong", "Department of Health and Human Services")
    },
    {
      title: "Department-Wide Grants, Financial & Acquisition Data Consolidation",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "HHS administers over $1.7 trillion annually across Medicare, Medicaid, and biomedical/public health grants, requiring real-time enterprise visibility into grant obligations, improper payment risk, and contractor performance.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle Fusion Cloud ERP / Analytics",
      value_proposition:
        "Unifies cross-division grant and financial telemetry into an AI-ready enterprise analytics warehouse, enabling real-time oversight, automated audit readiness, and fraud anomaly detection.",
      target_contact_name: "David Hong",
      target_contact_role: "Acting CIO & Principal Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("David Hong", "Department of Health and Human Services")
    },
    {
      title: "Healthcare Sector Cyber Defense & Zero-Trust Data Layer Hardening",
      source_type: "Current Event",
      problem_or_focus_area:
        "As healthcare remains the top target for federal and critical-infrastructure ransomware attacks, HHS's Office of Information Security (OIS) is mandating zero-trust data encryption, continuous threat telemetry, and rapid incident containment.",
      oracle_solution:
        "Oracle Data Safe, Database Vault & OCI Cloud Guard / Maximum Security Zones",
      value_proposition:
        "Protects sensitive health and human services data directly inside the database engine with immutable auditing, automated vulnerability remediation, and hardware-enforced cloud security zones.",
      target_contact_name: "Chris Serviss",
      target_contact_role: "Acting CISO",
      target_contact_sales_nav_url: makeSalesNavUrl("Chris Serviss", "Department of Health and Human Services")
    }
  ],

  "Social Security Administration (SSA)": [
    {
      title: "Core Mainframe & COBOL Benefit Systems Modernization Without Disruption",
      source_type: "Current Event",
      problem_or_focus_area:
        "SSA is accelerating modernization of its decades-old core COBOL/mainframe retirement, survivor, and disability payment databases serving over 70 million Americans while maintaining zero-downtime monthly benefit accuracy.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle GoldenGate Zero-Downtime Migration",
      value_proposition:
        "GoldenGate replicates live mainframe and legacy database transactions in real time into OCI Exadata, allowing SSA to incrementally modernize benefit and earnings microservices without risking payment interruptions.",
      target_contact_name: "Michael L. Russo",
      target_contact_role: "Co-CIO (Core Business Solutions & IT Operations)",
      target_contact_sales_nav_url: makeSalesNavUrl("Michael Russo", "Social Security Administration")
    },
    {
      title: "AI-Assisted Disability Claim Adjudication & Customer Experience",
      source_type: "Current Event",
      problem_or_focus_area:
        "SSA faces persistent disability determination backlogs and surging beneficiary call volumes, needing secure generative AI and intelligent medical-record summarization to accelerate case reviews and improve digital self-service.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI Agents (FedRAMP High)",
      value_proposition:
        "Enables examiners to semantically search and summarize dense medical evidence records alongside structured beneficiary histories inside one accredited database, dramatically reducing claim processing times while protecting PII.",
      target_contact_name: "Aram Moghaddassi",
      target_contact_role: "Co-CIO (Technology & Customer Products)",
      target_contact_sales_nav_url: makeSalesNavUrl("Aram Moghaddassi", "Social Security Administration")
    },
    {
      title: "Improper Payment Prevention & Identity Fraud Graph Analytics",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "SSA's AI and IT strategy prioritizes stopping synthetic identity theft, direct-deposit hijacking, and death-record improper payments across high-volume online and field-office transactions.",
      oracle_solution:
        "Oracle Database 26ai Property Graph & Oracle Machine Learning",
      value_proposition:
        "Evaluates anomalous account changes, shared banking routes, and identity verification graphs directly on live transactional data in milliseconds to block fraudulent disbursements before funds leave Treasury.",
      target_contact_name: "Brian Peltier",
      target_contact_role: "Deputy CIO (Strategy) & Chief AI Officer",
      target_contact_sales_nav_url: makeSalesNavUrl("Brian Peltier", "Social Security Administration")
    },
    {
      title: "Hybrid Cloud Infrastructure Modernization & Data Center Optimization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Modernizing SSA's National Support Center (NSC) and enterprise infrastructure requires predictable government cloud economics, automated disaster recovery, and high-throughput networking.",
      oracle_solution:
        "Oracle Cloud Infrastructure (OCI) Government Cloud & Exadata Cloud@Customer",
      value_proposition:
        "Brings autonomous cloud database automation both in OCI FedRAMP High regions and on-premises at SSA data centers, lowering infrastructure TCO while achieving five-nines operational availability.",
      target_contact_name: "Wayne Lemon",
      target_contact_role: "Deputy CIO (Infrastructure)",
      target_contact_sales_nav_url: makeSalesNavUrl("Wayne Lemon", "Social Security Administration")
    }
  ],

  // Vince Antonelli (5 Territories)
  "U.S. Department of Energy (DOE)": [
    {
      title: "AI Supercomputing & National Lab Scientific Data Fabric",
      source_type: "Current Event",
      problem_or_focus_area:
        "DOE and its 17 National Laboratories are scaling exascale AI research for nuclear energy, grid resilience, and materials discovery, requiring ultra-low-latency GPU clusters and zero-egress cloud collaboration.",
      oracle_solution:
        "OCI Supercluster Bare Metal GPU Clusters & Oracle Autonomous Data Warehouse",
      value_proposition:
        "OCI's non-oversubscribed RDMA cluster networking and bare-metal NVIDIA GPUs complement on-premises national lab supercomputers for burst AI training without steep hyperscaler data egress penalties.",
      target_contact_name: "Dawn Zimmer",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Dawn Zimmer", "Department of Energy")
    },
    {
      title: "Zero-Trust Cyber Resilience for Energy Grid & Classified Enclaves",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Protecting DOE enterprise IT, Power Marketing Administrations, and NNSA mission databases from nation-state cyber threats requires strict data-layer isolation and automated continuous compliance.",
      oracle_solution:
        "OCI National Security Regions, Oracle Database Vault & Oracle Data Safe",
      value_proposition:
        "Enforces mandatory Separation of Duties inside the database kernel and provides full commercial-to-classified architectural parity across FedRAMP High, IL5, and air-gapped national security enclaves.",
      target_contact_name: "Dawn Zimmer",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Dawn Zimmer", "Department of Energy")
    }
  ],

  "National Aeronautics and Space Administration (NASA)": [
    {
      title: "Artemis & Earth Science Petabyte Telemetry Analytics in Multi-Cloud",
      source_type: "Current Event",
      problem_or_focus_area:
        "NASA's science and human spaceflight missions generate petabytes of satellite Earth-observation and Artemis telemetry data, incurring massive cloud data egress fees when researchers and international partners access datasets.",
      oracle_solution:
        "OCI Object Storage, Autonomous Data Warehouse & OCI Bare Metal HPC",
      value_proposition:
        "OCI's zero-to-minimal egress pricing and high-throughput RDMA bare-metal clusters let NASA centers scale Earth science AI models and flight simulations while dramatically reducing annual cloud transfer bills.",
      target_contact_name: "Sean Gallagher",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Sean Gallagher", "NASA")
    },
    {
      title: "Enterprise Mission Support & AI Engineering Knowledge Search",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "NASA OCIO is consolidating center-specific IT portfolios and unlocking decades of unstructured mission engineering anomalies, safety lessons-learned, and procurement records with secure AI.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI (FedRAMP High)",
      value_proposition:
        "Allows NASA engineers to run semantic RAG search across historical flight telemetry and technical specs directly inside a converged database with strict ITAR/EAR access governance.",
      target_contact_name: "Sean Gallagher",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Sean Gallagher", "NASA")
    }
  ],

  "United Nations (UN)": [
    {
      title: "Sovereign Multi-Region Cloud for Global Peacekeeping & Humanitarian Ops",
      source_type: "Current Event",
      problem_or_focus_area:
        "The UN Office of Information and Communications Technology (OICT) operates across 190+ countries and faces strict data sovereignty, diplomatic immunity, and field-connectivity challenges across Umoja ERP and humanitarian logistics.",
      oracle_solution:
        "Oracle Sovereign Cloud, OCI Dedicated Region & OCI Roving Edge",
      value_proposition:
        "Gives the UN complete operational and data residency sovereignty across EU and global regions while deploying ruggedized edge compute for disconnected peacekeeping and disaster relief missions.",
      target_contact_name: "Bernardo Mariano Jr.",
      target_contact_role: "Assistant Secretary-General & CITO",
      target_contact_sales_nav_url: makeSalesNavUrl("Bernardo Mariano", "United Nations")
    },
    {
      title: "Multilingual AI Policy Search & Cross-Agency Data Hub",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Harmonizing humanitarian aid tracking, climate data, and multilingual UN resolutions across dozens of specialized agencies requires open-standard AI search without vendor lock-in.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Oracle Analytics Cloud",
      value_proposition:
        "Enables instant multilingual semantic retrieval across UN policy archives and real-time donor funding analytics within one converged, cost-predictable cloud platform.",
      target_contact_name: "Bernardo Mariano Jr.",
      target_contact_role: "Assistant Secretary-General & CITO",
      target_contact_sales_nav_url: makeSalesNavUrl("Bernardo Mariano", "United Nations")
    }
  ],

  "World Bank Group (World Bank)": [
    {
      title: "Global Development Knowledge Bank & Sovereign AI Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "The World Bank's Evolution Roadmap emphasizes faster lending cycles, climate finance tracking, and making decades of global economic research instantly searchable by country teams and borrowing governments.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Oracle Autonomous Data Warehouse",
      value_proposition:
        "Unifies structured sovereign lending portfolios with unstructured country economic reports in a single AI-ready database, accelerating project appraisal and portfolio risk insights.",
      target_contact_name: "Amy Doherty",
      target_contact_role: "VP & CIO, Information and Technology Solutions",
      target_contact_sales_nav_url: makeSalesNavUrl("Amy Doherty", "World Bank")
    },
    {
      title: "Multi-Cloud Financial Core & Global Data Center Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Running high-availability treasury, loan disbursement, and global financial accounting systems across multi-cloud environments demands deterministic database performance and low-latency interconnect.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle Interconnect for Azure / AWS",
      value_proposition:
        "Delivers mission-critical Exadata performance and automated disaster recovery with private zero-egress cloud interconnects into the World Bank's existing Azure and AWS ecosystems.",
      target_contact_name: "Amy Doherty",
      target_contact_role: "VP & CIO, Information and Technology Solutions",
      target_contact_sales_nav_url: makeSalesNavUrl("Amy Doherty", "World Bank")
    }
  ],

  "International Monetary Fund (IMF)": [
    {
      title: "Macroeconomic Forecasting & Cross-Border Financial Risk AI Platform",
      source_type: "Current Event",
      problem_or_focus_area:
        "IMF economists analyze massive real-time sovereign debt, inflation, and global banking datasets for Article IV consultations and World Economic Outlook modeling, requiring secure enterprise AI over sensitive member-country data.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse, Oracle 26ai AI Vector Search & OCI Generative AI",
      value_proposition:
        "Lets IMF economists combine quantitative time-series data with semantic search over confidential country memos inside a strictly isolated sovereign cloud enclave.",
      target_contact_name: "Shirin Hamid",
      target_contact_role: "CIO & Director, Information Technology Department",
      target_contact_sales_nav_url: makeSalesNavUrl("Shirin Hamid", "International Monetary Fund")
    },
    {
      title: "Zero-Trust Protection for Confidential Sovereign Financial Data",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Safeguarding non-public central bank and member-state fiscal telemetry demands ironclad encryption, privileged-access isolation, and global cloud resilience.",
      oracle_solution:
        "Oracle Database Vault, Oracle Data Safe & OCI Maximum Security Zones",
      value_proposition:
        "Prevents unauthorized privileged access at the database layer while delivering automated security posture monitoring and high-availability global failover.",
      target_contact_name: "Shirin Hamid",
      target_contact_role: "CIO & Director, Information Technology Department",
      target_contact_sales_nav_url: makeSalesNavUrl("Shirin Hamid", "International Monetary Fund")
    }
  ],

  // Alina Clark (13 Territories)
  "Internal Revenue Service (IRS)": [
    {
      title: "Individual Master File (IMF) Mainframe Modernization & Filing Surge Scaling",
      source_type: "Current Event",
      problem_or_focus_area:
        "IRS is accelerating modernization of its 60-year-old Individual and Business Master Files while handling extreme tax-season transaction spikes across hundreds of millions of taxpayer filings.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure, Autonomous Database & Oracle GoldenGate",
      value_proposition:
        "Enables zero-downtime real-time replication off legacy mainframes into auto-scaling FedRAMP High Exadata clusters that handle April filing peaks effortlessly without year-round over-provisioning.",
      target_contact_name: "Kaschit Pandya",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Kaschit Pandya", "Internal Revenue Service")
    },
    {
      title: "Tax Fraud Ring & Complex Pass-Through Graph Analytics",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Uncovering layered partnership tax shelters, identity-theft refund rings, and digital asset evasion requires high-speed multi-hop graph analysis over billions of tax filings.",
      oracle_solution:
        "Oracle Database 26ai SQL Property Graph & AI Vector Search",
      value_proposition:
        "Runs graph link analysis and AI anomaly scoring directly on governed taxpayer databases without moving sensitive FTI (Federal Tax Information) to external analytics silos.",
      target_contact_name: "Kaschit Pandya",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Kaschit Pandya", "Internal Revenue Service")
    }
  ],

  "Federal Home Loan Banks (FHLBanks)": [
    {
      title: "Consolidated Debt Issuance & Real-Time Liquidity Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "The FHLBank Office of Finance issues hundreds of billions in consolidated obligations for the 11 Federal Home Loan Banks, requiring ultra-low-latency market risk, collateral, and treasury analytics.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Oracle Autonomous Data Warehouse",
      value_proposition:
        "Delivers microsecond transactional reliability and real-time liquidity stress-testing across multi-bank funding operations with predictable cloud economics.",
      target_contact_name: "Madhu Chalamani",
      target_contact_role: "CIO, Office of Finance",
      target_contact_sales_nav_url: makeSalesNavUrl("Madhu Chalamani", "Federal Home Loan Banks")
    },
    {
      title: "Multi-Cloud Treasury Resilience & Automated Regulatory Reporting",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Coordinating financial reporting, FHFA compliance, and active-active business continuity across distributed banking operations demands zero-data-loss database replication.",
      oracle_solution:
        "Oracle Active Data Guard & OCI Financial Services Cloud",
      value_proposition:
        "Guarantees zero-data-loss failover across geographically separated cloud regions while supporting live read-only regulatory reporting on standby replicas.",
      target_contact_name: "Aparna Ramesh",
      target_contact_role: "CEO, Office of Finance",
      target_contact_sales_nav_url: makeSalesNavUrl("Aparna Ramesh", "Federal Home Loan Banks")
    }
  ],

  "General Services Administration (GSA)": [
    {
      title: "SAM.gov, Login.gov & Shared Services Multi-Cloud Database Consolidation",
      source_type: "Current Event",
      problem_or_focus_area:
        "GSA operates government-wide shared platforms (SAM.gov, Login.gov, Federal Acquisition Service, and Public Buildings Service) facing pressure to cut cloud spend and modernize acquisition data workflows.",
      oracle_solution:
        "Oracle Autonomous Database & OCI Government Cloud (FedRAMP High)",
      value_proposition:
        "Consolidates disparate acquisition, leasing, and identity databases onto self-patching Autonomous Databases with predictable pricing and zero cross-cloud egress fees.",
      target_contact_name: "David Shive",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("David Shive", "General Services Administration")
    },
    {
      title: "AI-Powered Federal Acquisition & Contract Pricing Intelligence",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "GSA's Federal Acquisition Service (FAS) is adopting AI to streamline MAS schedule contract reviews, detect pricing anomalies, and improve federal buyer search across millions of catalog items.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI Agents",
      value_proposition:
        "Combines structured CLIN pricing tables with semantic vector search over solicitation documents in a single SQL query, accelerating acquisition reviews and government-wide savings.",
      target_contact_name: "David Shive",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("David Shive", "General Services Administration")
    }
  ],

  "U.S. Securities and Exchange Commission (SEC)": [
    {
      title: "EDGAR Next Modernization & High-Frequency Market Surveillance Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "SEC ingests billions of daily equity/options market events and EDGAR corporate filings, needing scalable real-time analytics to detect market manipulation, insider trading, and disclosure anomalies.",
      oracle_solution:
        "Oracle Database 26ai (Vector + Property Graph + JSON) on OCI Exadata",
      value_proposition:
        "Unifies XBRL/JSON corporate disclosures with entity-relationship graphs and semantic search inside Exadata, letting examiners spot anomalous trading patterns in seconds.",
      target_contact_name: "Jed Hickman",
      target_contact_role: "Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Jed Hickman", "Securities and Exchange Commission")
    },
    {
      title: "Zero-Trust Protection for Non-Public Enforcement & Market Data",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Protecting market-moving EDGAR pre-filings and enforcement investigation records requires stringent privileged-access controls and immutable audit logging.",
      oracle_solution:
        "Oracle Database Vault, Data Safe & OCI Maximum Security Zones",
      value_proposition:
        "Enforces cryptographic isolation and continuous compliance monitoring across all SEC financial data tiers with full FedRAMP High accreditation.",
      target_contact_name: "Jed Hickman",
      target_contact_role: "Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Jed Hickman", "Securities and Exchange Commission")
    }
  ],

  "National Credit Union Administration (NCUA)": [
    {
      title: "MERIT Examination Modernization & Credit Union Risk AI Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "NCUA examiners evaluate the safety and soundness of over 4,500 federally insured credit unions, needing faster risk-modeling over quarterly Call Reports and supervisory exam files.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle Database 26ai AI Vector Search",
      value_proposition:
        "Automates early-warning liquidity and credit-risk scoring across nationwide Call Reports while letting examiners semantically search historical exam findings in seconds.",
      target_contact_name: "Amber Gravius",
      target_contact_role: "Acting CIO & Director, Office of Business Innovation",
      target_contact_sales_nav_url: makeSalesNavUrl("Amber Gravius", "National Credit Union Administration")
    },
    {
      title: "Zero-Trust Cloud Infrastructure & Cyber Resilience",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Modernizing NCUA's supervisory systems while hardening sensitive financial institution examination records against cyber threats.",
      oracle_solution:
        "OCI Government Cloud & Oracle Data Safe",
      value_proposition:
        "Reduces IT operational overhead via self-patching autonomous cloud databases with built-in FISMA compliance auditing and transparent pricing.",
      target_contact_name: "Amber Gravius",
      target_contact_role: "Acting CIO & Director, Office of Business Innovation",
      target_contact_sales_nav_url: makeSalesNavUrl("Amber Gravius", "National Credit Union Administration")
    }
  ],

  "Federal Deposit Insurance Corporation (FDIC)": [
    {
      title: "Bank Failure Resolution Surge Readiness & Real-Time Risk Surveillance",
      source_type: "Current Event",
      problem_or_focus_area:
        "FDIC must continuously monitor systemic liquidity risk across thousands of insured banks and rapidly ingest massive deposit ledgers during weekend bank resolutions.",
      oracle_solution:
        "Oracle Autonomous Database on Exadata Cloud Infrastructure (OCI FedRAMP High)",
      value_proposition:
        "Auto-scales compute instantaneously during emergency bank resolution weekends to reconcile millions of insured depositor accounts accurately, then scales back down to control costs.",
      target_contact_name: "Zachary N. Brown",
      target_contact_role: "CIO & Director, Division of IT",
      target_contact_sales_nav_url: makeSalesNavUrl("Zachary Brown", "FDIC")
    },
    {
      title: "FDITECH Supervisory Data & AI Document Triage Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Modernizing bank examination reporting, Call Report ingestion, and unstructured supervisory document analysis across FDIC's Division of IT.",
      oracle_solution:
        "Oracle Database 26ai JSON Relational Duality & AI Vector Search",
      value_proposition:
        "Simplifies financial reporting APIs while enabling secure RAG-powered search over supervisory letters and bank risk profiles inside one governed database.",
      target_contact_name: "Zachary N. Brown",
      target_contact_role: "CIO & Director, Division of IT",
      target_contact_sales_nav_url: makeSalesNavUrl("Zachary Brown", "FDIC")
    }
  ],

  "Federal Mediation and Conciliation Service (FMCS)": [
    {
      title: "Cloud Case Management & Dispute Resolution Knowledge AI",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "FMCS mediators handle thousands of collective bargaining and labor-management disputes nationwide, needing streamlined digital case intake, arbitration scheduling, and confidential precedent search.",
      oracle_solution:
        "Oracle APEX on Autonomous Database & Oracle 26ai AI Vector Search",
      value_proposition:
        "Delivers rapid low-code case management modernization on FedRAMP High Autonomous Database with minimal IT staffing overhead and strong confidentiality controls.",
      target_contact_name: "Anna M. Davis",
      target_contact_role: "Performing the Duties of the Director & General Counsel",
      target_contact_sales_nav_url: makeSalesNavUrl("Anna Davis", "Federal Mediation and Conciliation Service")
    }
  ],

  "Public Company Accounting Oversight Board (PCAOB)": [
    {
      title: "AI-Assisted Public Company Audit Inspection & Risk Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "PCAOB inspects audits of thousands of public companies and broker-dealers, needing advanced AI and analytics to flag high-risk audit deficiencies across dense financial statements and workpapers.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Oracle Autonomous Data Warehouse",
      value_proposition:
        "Enables inspectors to run semantic retrieval over unstructured audit workpapers alongside quantitative financial risk indicators inside a single hardened cloud enclave.",
      target_contact_name: "Randy L. Thornton",
      target_contact_role: "Chief Operating Officer (Overseeing Office of Technology)",
      target_contact_sales_nav_url: makeSalesNavUrl("Randy Thornton", "PCAOB")
    }
  ],

  "Municipal Securities Rulemaking Board (MSRB)": [
    {
      title: "EMMA Market Transparency Platform & Real-Time Trade Data Scaling",
      source_type: "Current Event",
      problem_or_focus_area:
        "MSRB's Electronic Municipal Market Access (EMMA) platform serves as the official public repository for $4 trillion in municipal bonds, requiring high-throughput real-time trade ingestion and AI-enabled disclosure search.",
      oracle_solution:
        "Oracle Autonomous Database, Oracle 26ai AI Vector Search & OCI Streaming",
      value_proposition:
        "Ingests live municipal bond trades and official PDF/JSON disclosures with sub-second search and elastic cloud scaling at significantly lower operating cost.",
      target_contact_name: "John Toye",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("John Toye", "Municipal Securities Rulemaking Board")
    }
  ],

  "Consumer Financial Protection Bureau (CFPB)": [
    {
      title: "Consumer Complaint Analytics & Financial Market Data Governance",
      source_type: "Current Event",
      problem_or_focus_area:
        "CFPB manages millions of consumer financial complaints, HMDA mortgage datasets, and supervisory records, needing streamlined cloud cost efficiency and automated AI trend clustering.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle 26ai AI Vector Search",
      value_proposition:
        "Automates clustering and semantic trend detection across unstructured complaint narratives while consolidating fragmented cloud analytics tooling to reduce IT spend.",
      target_contact_name: "Chris Chilbert",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Chris Chilbert", "Consumer Financial Protection Bureau")
    }
  ],

  "U.S. Railroad Retirement Board (RRB)": [
    {
      title: "Legacy Mainframe Benefit Modernization & Zero-Downtime Cloud Migration",
      source_type: "Current Event",
      problem_or_focus_area:
        "RRB is executing a multi-year IT modernization effort to transition legacy COBOL/mainframe railroad retirement, survivor, and unemployment benefit systems onto modern cloud architectures.",
      oracle_solution:
        "Oracle Autonomous Database, Oracle GoldenGate & Oracle APEX on OCI",
      value_proposition:
        "Enables phased, zero-downtime replication off legacy mainframes while accelerating citizen self-service and claims examiner portal delivery on FedRAMP High cloud infrastructure.",
      target_contact_name: "Bob De Luca",
      target_contact_role: "CIO (Bureau of Information Services)",
      target_contact_sales_nav_url: makeSalesNavUrl("Bob De Luca", "Railroad Retirement Board")
    }
  ],

  "U.S. Government Accountability Office (GAO)": [
    {
      title: "AI-Powered Federal Audit Evidence Analysis & Cross-Agency Data Hub",
      source_type: "Current Event",
      problem_or_focus_area:
        "GAO auditors ingest massive financial, acquisition, and programmatic datasets across every federal agency to identify waste, fraud, and improper payments for Congress.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search, Property Graph & Autonomous Data Warehouse",
      value_proposition:
        "Allows GAO's Science, Technology Assessment, and Analytics (STAA) and audit teams to correlate structured agency spending with unstructured testimony and audit reports in one secure cloud platform.",
      target_contact_name: "Beth Killoran",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Beth Killoran", "Government Accountability Office")
    }
  ],

  "U.S. Government Publishing Office (GPO)": [
    {
      title: "GovInfo Digital Preservation & Next-Gen Secure Credential Systems",
      source_type: "Current Event",
      problem_or_focus_area:
        "GPO operates GovInfo (preserving millions of official federal legislative, executive, and judicial publications) alongside secure credential production (U.S. ePassports and Smart Cards), requiring ultra-reliable cloud databases and AI search.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Government Cloud",
      value_proposition:
        "Upgrades GovInfo with semantic natural-language search across millions of federal documents while providing hardware-isolated, high-availability infrastructure for mission-critical publishing and credential workflows.",
      target_contact_name: "Dr. Sam Musa",
      target_contact_role: "CIO & Director of Administrative Services",
      target_contact_sales_nav_url: makeSalesNavUrl("Sam Musa", "Government Publishing Office")
    }
  ],

  // Jackie Bruner (5 Territories)
  "U.S. Department of Agriculture (USDA)": [
    {
      title: "\"One Farmer, One File\" Unified Producer Data Platform",
      source_type: "Current Event",
      problem_or_focus_area:
        "USDA is prioritizing its flagship 'One Farmer, One File' modernization initiative to unify fragmented producer records across FSA, NRCS, and RMA so American farmers don't submit identical data to multiple legacy agency silos.",
      oracle_solution:
        "Oracle Database 26ai JSON Relational Duality & Oracle GoldenGate on OCI FedRAMP High",
      value_proposition:
        "Synchronizes legacy agency farm-loan, crop-insurance, and conservation databases in real time into one converged data tier, allowing modern citizen portals and analytics to share a single governed source of truth.",
      target_contact_name: "Sam Berry",
      target_contact_role: "Lead, One Farmer, One File Modernization",
      target_contact_sales_nav_url: makeSalesNavUrl("Sam Berry", "USDA")
    },
    {
      title: "Zero-Trust Cloud Consolidation Across 29 USDA Agencies (DISC)",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "USDA's OCIO is consolidating legacy data centers and optimizing multi-cloud spend across 29 mission agencies while enforcing OMB zero-trust mandates and protecting critical food-supply and SNAP benefit systems.",
      oracle_solution:
        "Oracle Autonomous Database, Oracle Data Safe & OCI Government Cloud",
      value_proposition:
        "Delivers automated patching, built-in separation-of-duties encryption, and zero cross-cloud network egress via Oracle Interconnect for Azure/AWS, cutting enterprise cloud O&M overhead.",
      target_contact_name: "Anthony Brannum",
      target_contact_role: "Acting CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Anthony Brannum", "USDA")
    }
  ],

  "U.S. Department of the Interior (DOI)": [
    {
      title: "FCHS2 Multi-Cloud Geospatial, Energy & Water Resource Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "DOI bureaus (USGS, BLM, Bureau of Reclamation, NPS) manage petabytes of geospatial, energy permitting, wildfire, and western water-resource datasets under the Foundation Cloud Hosting Services (FCHS2) roadmap.",
      oracle_solution:
        "Oracle Spatial & AI Vector Search in Oracle 26ai + OCI Object Storage",
      value_proposition:
        "Combines native geospatial processing with semantic AI search over NEPA environmental assessments and energy lease records in one FedRAMP High database, avoiding steep hyperscaler egress charges.",
      target_contact_name: "Eric Sidle",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Eric Sidle", "Department of the Interior")
    },
    {
      title: "Interior Business Center (IBC) Shared Services ERP & Database Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "DOI's Interior Business Center delivers shared financial, payroll, and HR services to dozens of federal agencies and must continuously improve database throughput, security, and cloud cost efficiency.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure & Autonomous Database",
      value_proposition:
        "Provides extreme OLTP performance and automated high availability for federal shared-service workloads while lowering total database infrastructure costs by up to 40%.",
      target_contact_name: "Matt Luby",
      target_contact_role: "Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Matt Luby", "Department of the Interior")
    }
  ],

  "National Exchange Carrier Association (NECA)": [
    {
      title: "Rural Telecom Access Tariff & Settlement Pool Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "NECA administers complex interstate access tariffs, cost studies, and multi-billion-dollar revenue settlement pools for hundreds of small rural exchange carriers, requiring ultra-accurate transactional databases and automated regulatory analytics.",
      oracle_solution:
        "Oracle Autonomous Transaction Processing (ATP) & Oracle Analytics Cloud",
      value_proposition:
        "Automates database tuning, patching, and high-availability disaster recovery while providing member carriers with real-time settlement transparency and AI-assisted tariff filing validation.",
      target_contact_name: "Bill Hegmann",
      target_contact_role: "President & CEO",
      target_contact_sales_nav_url: makeSalesNavUrl("Bill Hegmann", "National Exchange Carrier Association")
    },
    {
      title: "AI Regulatory Compliance Search & Carrier Data Governance",
      source_type: "Current Event",
      problem_or_focus_area:
        "Keeping member rural broadband carriers compliant with evolving FCC Universal Service Fund (USF) and BEAD broadband reporting rules requires rapid analysis across dense regulatory orders and tariff schedules.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI",
      value_proposition:
        "Enables secure semantic search over FCC tariff rulings and historical cost filings directly inside NECA's private database environment without exposing confidential carrier financial data.",
      target_contact_name: "Bill Hegmann",
      target_contact_role: "President & CEO",
      target_contact_sales_nav_url: makeSalesNavUrl("Bill Hegmann", "National Exchange Carrier Association")
    }
  ],

  "Federal Communications Commission (FCC)": [
    {
      title: "National Broadband Map Geospatial Scaling & Spectrum Auction Resilience",
      source_type: "Current Event",
      problem_or_focus_area:
        "FCC maintains the National Broadband Map (tracking over 114 million fabric locations) alongside high-stakes wireless spectrum auctions and the Universal Licensing System (ULS), requiring massive geospatial query performance and zero downtime.",
      oracle_solution:
        "Oracle Spatial & Exadata Cloud Infrastructure (OCI FedRAMP High)",
      value_proposition:
        "Accelerates parcel-level broadband coverage queries and active-active spectrum auction transactions with predictable government pricing and zero data egress fees for public challenge datasets.",
      target_contact_name: "Farhan Khan",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Farhan Khan", "Federal Communications Commission")
    },
    {
      title: "AI Public Comment Triage & Regulatory Proceeding Analytics (ECFS)",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Major FCC rulemakings generate millions of unstructured public filings in the Electronic Comment Filing System (ECFS), making manual deduplication, bot detection, and policy synthesis slow and resource-intensive.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & OCI Generative AI Agents",
      value_proposition:
        "Automatically embeds, clusters, and summarizes millions of regulatory filings directly inside Oracle 26ai so policy staff can separate unique substantive comments from mass form campaigns in minutes.",
      target_contact_name: "Farhan Khan",
      target_contact_role: "CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Farhan Khan", "Federal Communications Commission")
    }
  ],

  "Farm Credit Administration (FCA)": [
    {
      title: "Agricultural Credit Risk Surveillance & Early-Warning AI Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "FCA examines and regulates the Farm Credit System's $500B+ agricultural lending portfolio, needing real-time stress-testing analytics across quarterly Call Reports, commodity cycles, and institution exam files.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse & Oracle Database 26ai AI Vector Search",
      value_proposition:
        "Combines quantitative loan-portfolio stress modeling with semantic search over historical examination reports in one self-securing FedRAMP High database, freeing FCA's lean IT team from routine maintenance.",
      target_contact_name: "Jerry Versace",
      target_contact_role: "CIO & Director, Office of Information Technology",
      target_contact_sales_nav_url: makeSalesNavUrl("Jerry Versace", "Farm Credit Administration")
    },
    {
      title: "Zero-Trust Cloud Security & Automated FISMA Compliance",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Protecting confidential financial examination records across hybrid cloud environments requires continuous database auditing, privileged-access isolation, and predictable IT budgets.",
      oracle_solution:
        "Oracle Data Safe, Database Vault & OCI Maximum Security Zones",
      value_proposition:
        "Automates continuous compliance scoring and enforces strict database-layer separation of duties at a lower total cost of ownership than piecemeal third-party cloud security stacks.",
      target_contact_name: "Jerry Versace",
      target_contact_role: "CIO & Director, Office of Information Technology",
      target_contact_sales_nav_url: makeSalesNavUrl("Jerry Versace", "Farm Credit Administration")
    }
  ],

  "Department of Justice": [
    {
      title: "Investigative Case Evidence & eDiscovery AI Vector Search",
      source_type: "Current Event",
      problem_or_focus_area:
        "DOJ litigating divisions, FBI, DEA, and U.S. Attorneys manage billions of unstructured case documents, wiretap transcripts, and digital evidence files across siloed repositories where moving sensitive law enforcement records into standalone vector databases creates chain-of-custody and CJIS compliance risks.",
      oracle_solution:
        "Oracle Database 26ai with AI Vector Search & OCI Generative AI Service (FedRAMP High / Top Secret)",
      value_proposition:
        "Oracle 26ai executes semantic vector search and retrieval-augmented generation (RAG) directly alongside structured case metadata inside one accredited converged database, accelerating litigation discovery and cross-case investigative correlation while preserving strict evidentiary security controls.",
      target_contact_name: "Nikki Collier",
      target_contact_role: "CIO & Deputy Assistant Attorney General for IRM",
      target_contact_sales_nav_url: makeSalesNavUrl("Nikki Collier", "Department of Justice")
    },
    {
      title: "Unified Financial Management System (UFMS) & Enterprise Cloud Modernization",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "DOJ's Justice Management Division (JMD) operates mission-critical financial, procurement, and grant systems across 40+ components facing rising legacy database licensing overhead and unpredictable multi-cloud data egress costs.",
      oracle_solution:
        "Oracle Exadata Cloud Infrastructure on OCI Government Cloud & Oracle Interconnect for Azure / AWS",
      value_proposition:
        "OCI delivers up to 50% lower TCO for Oracle ERP and relational database workloads with zero cross-cloud egress charges via low-latency interconnects, letting DOJ modernize UFMS and ITSS-5 workloads without disruptive application rewrites.",
      target_contact_name: "Nikki Collier",
      target_contact_role: "CIO & Deputy Assistant Attorney General for IRM",
      target_contact_sales_nav_url: makeSalesNavUrl("Nikki Collier", "Department of Justice")
    },
    {
      title: "Zero-Trust Law Enforcement Data Protection & JSOC Compliance Automation",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Protecting CJIS, national security, and grand jury records under federal zero-trust mandates requires kernel-level separation of duties, real-time privileged-access auditing, and automated vulnerability remediation across hybrid enclaves.",
      oracle_solution:
        "Oracle Database Vault, Oracle Data Safe & OCI Maximum Security Zones",
      value_proposition:
        "Database Vault blocks unauthorized privileged access—even from DBAs—while Data Safe and OCI Maximum Security Zones enforce continuous zero-trust security posture and automated compliance auditing across DOJ's unclassified and classified cloud footprints.",
      target_contact_name: "Vu T. Nguyen",
      target_contact_role: "Chief Information Security Officer (CISO)",
      target_contact_sales_nav_url: makeSalesNavUrl("Vu Nguyen", "Department of Justice")
    }
  ],

  "Federal Reserve Board": [
    {
      title: "High-Availability Payment & Real-Time Financial Data Resilience",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "As the Federal Reserve System scales 24x7x365 instant payment infrastructure (FedNow) and mission-critical financial settlement services, even millisecond latency spikes or planned maintenance windows are unacceptable for U.S. banking system stability.",
      oracle_solution:
        "Oracle Exadata Cloud@Customer / OCI Dedicated Region & Oracle GoldenGate Active-Active",
      value_proposition:
        "Brings full OCI cloud automation and Exadata extreme IOPS directly inside Federal Reserve controlled data centers with active-active zero-downtime replication, guaranteeing sovereign data residency and sub-millisecond transaction resilience.",
      target_contact_name: "Jeff Riedel",
      target_contact_role: "Director & CIO, Division of Information Technology",
      target_contact_sales_nav_url: makeSalesNavUrl("Jeff Riedel", "Federal Reserve Board")
    },
    {
      title: "Supervisory Bank Stress Testing & Monetary Research AI Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "Board economists and bank supervisors analyze massive quarterly Call Reports, liquidity filings, and unstructured supervisory exam narratives for CCAR/DFAST stress testing and systemic risk detection across fragmented analytical silos.",
      oracle_solution:
        "Oracle Database 26ai AI Vector Search & Oracle Autonomous Data Warehouse",
      value_proposition:
        "Unifies quantitative balance-sheet time series with semantic AI search over regulatory filings and exam reports inside a single self-tuning, self-securing database—cutting research data preparation cycles without exposing market-sensitive data to external AI endpoints.",
      target_contact_name: "Jeff Riedel",
      target_contact_role: "Director & CIO, Division of Information Technology",
      target_contact_sales_nav_url: makeSalesNavUrl("Jeff Riedel", "Federal Reserve Board")
    },
    {
      title: "Zero-Trust Protection for Market-Sensitive FOMC & Supervisory Data",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Safeguarding embargoed monetary policy briefings, bank examination records, and critical payment networks against nation-state adversaries requires defense-in-depth at the data tier with strict cryptographic isolation.",
      oracle_solution:
        "Oracle Database Vault, Oracle Data Safe & OCI Sovereign Security Controls",
      value_proposition:
        "Enforces cryptographic separation of duties, real-time SQL firewalling, and automated insider-threat monitoring directly inside the database kernel, aligning with Federal Reserve System CISO zero-trust and operational resilience directives.",
      target_contact_name: "Tammy Hornsby-Fink",
      target_contact_role: "Federal Reserve System CISO",
      target_contact_sales_nav_url: makeSalesNavUrl("Tammy Hornsby-Fink", "Federal Reserve")
    }
  ],

  "Department of Transportation": [
    {
      title: "NextGen Aviation Telemetry & Multimodal Safety AI Analytics",
      source_type: "Current Event",
      problem_or_focus_area:
        "FAA, NHTSA, FMCSA, and FRA collect massive streams of flight telemetry, runway safety reports, vehicle crash records, and commercial carrier inspections that remain siloed across operating administrations, slowing predictive hazard detection.",
      oracle_solution:
        "Oracle Database 26ai (Spatial, Graph & AI Vector Search) + OCI High-Performance Compute",
      value_proposition:
        "Oracle 26ai combines native geospatial indexing, graph relationship analysis, and AI Vector Search over unstructured incident narratives in one FedRAMP High database, enabling DOT safety analysts to correlate multimodal anomalies in real time.",
      target_contact_name: "Jack Albright",
      target_contact_role: "Acting Chief Digital & Information Officer (CDIO) / Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Jack Albright", "Department of Transportation")
    },
    {
      title: "IIJA Infrastructure Grants & Operating Administration Data Consolidation (DESTINY)",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Managing hundreds of billions in Bipartisan Infrastructure Law (IIJA) grants across FHWA, FTA, FRA, and MARAD strains legacy financial and grant tracking databases while driving high multi-cloud storage and egress fees.",
      oracle_solution:
        "Oracle Autonomous Data Warehouse, Oracle Analytics Cloud & OCI Interconnect for Azure / AWS",
      value_proposition:
        "Consolidates multi-modal grant, financial, and geospatial project data into an auto-scaling Autonomous Data Warehouse with predictable government cloud pricing and zero cross-cloud network egress fees.",
      target_contact_name: "Jack Albright",
      target_contact_role: "Acting Chief Digital & Information Officer (CDIO) / Deputy CIO",
      target_contact_sales_nav_url: makeSalesNavUrl("Jack Albright", "Department of Transportation")
    },
    {
      title: "Zero-Trust Cyber Defense for Aviation & Surface Transportation Systems",
      source_type: "Technology Roadmap",
      problem_or_focus_area:
        "Defending National Airspace System (NAS) interfaces, rail/pipeline safety databases, and shared DESTINY cloud services against ransomware and supply-chain threats requires continuous zero-trust enforcement and automated FISMA compliance.",
      oracle_solution:
        "Oracle Data Safe, Database Vault & OCI Maximum Security Zones",
      value_proposition:
        "Provides automated security configuration enforcement, continuous database patching, and strict privileged-access controls across DOT's hybrid and cloud infrastructure at lower operational overhead for the OCISO team.",
      target_contact_name: "Laks Prabhala",
      target_contact_role: "Chief Information Security Officer (CISO)",
      target_contact_sales_nav_url: makeSalesNavUrl("Laks Prabhala", "Department of Transportation")
    }
  ]
};

export function getFallbackSalesPlaysForTerritory(territoryName: string): SalesPlayItem[] {
  if (FALLBACK_SALES_PLAYS_BY_TERRITORY[territoryName]) {
    return FALLBACK_SALES_PLAYS_BY_TERRITORY[territoryName];
  }
  const norm = territoryName.trim().toLowerCase();
  for (const [key, plays] of Object.entries(FALLBACK_SALES_PLAYS_BY_TERRITORY)) {
    const keyNorm = key.trim().toLowerCase();
    if (keyNorm === norm || keyNorm.includes(norm) || norm.includes(keyNorm)) {
      return plays;
    }
  }
  return [];
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<code>[\s\S]*?<\/code>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildSalesPlaysFromBriefTerritory(
  territoryName: string,
  newsHtmlItems: string[] = []
): SalesPlayItem[] {
  const baseline = getFallbackSalesPlaysForTerritory(territoryName);
  const dynamicEventPlays: SalesPlayItem[] = [];

  const defaultContact = baseline[0] || {
    target_contact_name: "Kyle Schutt",
    target_contact_role: "Acting CIO & Chief AI Officer",
    target_contact_sales_nav_url: makeSalesNavUrl("Kyle Schutt", territoryName)
  };
  const secondaryContact = baseline[1] || defaultContact;

  for (let i = 0; i < Math.min(newsHtmlItems.length, 2); i++) {
    const cleanText = stripHtmlTags(newsHtmlItems[i]);
    if (!cleanText || cleanText.length < 30) continue;

    const lower = cleanText.toLowerCase();
    let solution = "Oracle Database 26ai & OCI Government Cloud (FedRAMP High)";
    let valueProp =
      "Provides a unified, zero-trust data and cloud foundation with built-in AI Vector Search, automated scaling, and predictable pricing without data egress fees.";
    let contact = defaultContact;
    let playTitle = "Strategic Mission & Cloud Modernization Play";

    if (lower.includes("ai") || lower.includes("artificial intelligence") || lower.includes("data") || lower.includes("analytics")) {
      playTitle = "Current Event Play: Mission AI & Converged Data Acceleration";
      solution = "Oracle Database 26ai with AI Vector Search & OCI Generative AI Agents";
      valueProp =
        "Allows the agency to run retrieval-augmented generation (RAG) and semantic search directly on mission data in place without duplicating records into standalone vector databases or compromising zero-trust boundaries.";
    } else if (lower.includes("cyber") || lower.includes("zero trust") || lower.includes("security") || lower.includes("vulnerability")) {
      playTitle = "Current Event Play: Zero-Trust Data Centric Security & Cyber Telemetry";
      solution = "Oracle Autonomous Database, Database Vault & OCI Maximum Security Zones";
      valueProp =
        "Enforces separation of duties, automated patching, and continuous compliance monitoring at the database kernel level while ingesting high-volume cyber telemetry at lower TCO.";
      contact = secondaryContact;
    } else if (lower.includes("border") || lower.includes("biometric") || lower.includes("tactical") || lower.includes("sensor") || lower.includes("cutter")) {
      playTitle = "Current Event Play: Tactical Edge AI & Real-Time Sensor Fusion";
      solution = "OCI Roving Edge Infrastructure & Oracle GoldenGate Stream Analytics";
      valueProp =
        "Brings ruggedized GPU compute and local Oracle database processing to tactical field and port environments, synchronizing real-time operational intelligence back to headquarters cloud enclaves.";
      contact = secondaryContact;
    } else if (lower.includes("cloud") || lower.includes("contract") || lower.includes("modernization") || lower.includes("procurement")) {
      playTitle = "Current Event Play: Multi-Cloud Modernization & Cost Optimization";
      solution = "Oracle Exadata Cloud Infrastructure & Oracle Interconnect for Azure / AWS";
      valueProp =
        "Accelerates legacy database and application modernization with highest IOPS performance, active-active availability, and zero cross-cloud network egress fees.";
    }

    dynamicEventPlays.push({
      title: playTitle,
      source_type: "Current Event",
      problem_or_focus_area: cleanText,
      oracle_solution: solution,
      value_proposition: valueProp,
      target_contact_name: contact.target_contact_name,
      target_contact_role: contact.target_contact_role,
      target_contact_sales_nav_url: contact.target_contact_sales_nav_url
    });
  }

  return [...dynamicEventPlays, ...baseline].slice(0, 5);
}
