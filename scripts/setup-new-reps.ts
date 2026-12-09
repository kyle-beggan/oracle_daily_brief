import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import {
  fetchUpdatedPrimeContractsMap,
  getPrimeContractsForTerritory,
  PrimeContractItem
} from '../src/lib/primeContracts';
import {
  buildSalesPlaysFromBriefTerritory,
  makeSalesNavUrl
} from '../src/lib/salesPlays';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function makeMap(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

const GLENN_LOGO_FIXES: Record<string, string> = {
  "Centers for Medicare & Medicaid Services (CMS)": "/logos/cms.png",
  "Food and Drug Administration (FDA)": "/logos/fda.png",
  "Centers for Disease Control and Prevention (CDC)": "/logos/cdc.png",
  "National Institutes of Health (NIH)": "/logos/nih.png",
  "Indian Health Service (IHS)": "/logos/ihs.png",
  "U.S. Department of Health and Human Services (HHS)": "/logos/hhs.png",
  "Social Security Administration (SSA)": "/logos/ssa.png"
};

interface TerritorySeed {
  name: string;
  logo: string;
  mission: string;
  tech_priorities: string[];
  prime_contractors: string[];
  leadership: Record<string, { name: string; url: string }>;
  locations: Array<{ name: string; address: string; map_url: string }>;
  newsKeywords: string[];
}

const VINCE_TERRITORIES: TerritorySeed[] = [
  {
    name: "U.S. Department of Energy (DOE)",
    logo: "/logos/doe.png",
    mission:
      "Ensure America's security and prosperity by addressing its energy, environmental, and nuclear challenges through transformative science and technology solutions across 17 National Laboratories.",
    tech_priorities: [
      "Exascale Scientific Computing & AI/ML Supercomputing Burst",
      "Energy Grid Modernization & Critical Infrastructure Cyber Resilience",
      "Zero Trust Architecture Across Unclassified & NNSA Classified Enclaves",
      "Enterprise Cloud Consolidation & National Lab Data Sharing",
      "Financial, Grants & Clean Energy Loan Program IT Modernization"
    ],
    prime_contractors: [
      "Leidos",
      "General Dynamics Information Technology (GDIT)",
      "Peraton",
      "Accenture Federal Services"
    ],
    leadership: {
      "Secretary of Energy": { name: "Chris Wright", url: makeSalesNavUrl("Chris Wright", "Department of Energy") },
      "CIO": { name: "Dawn Zimmer", url: makeSalesNavUrl("Dawn Zimmer", "Department of Energy") }
    },
    locations: [
      { name: "DOE Forrestal Building (HQ)", address: "1000 Independence Ave SW, Washington, DC 20585", map_url: makeMap("1000 Independence Ave SW, Washington, DC 20585") }
    ],
    newsKeywords: ["department of energy", "doe ", "nnsa", "national lab"]
  },
  {
    name: "National Aeronautics and Space Administration (NASA)",
    logo: "/logos/nasa.png",
    mission:
      "Explore the unknown in air and space, innovate for the benefit of humanity, and inspire the world through discovery across human spaceflight, Earth science, aeronautics, and deep-space missions.",
    tech_priorities: [
      "Petabyte Earth Science & Artemis Telemetry Multi-Cloud Analytics",
      "High-Performance Computing (HPC) & AI Flight Simulation",
      "Enterprise IT Consolidation & Center-Wide Shared Cloud Services",
      "Zero Trust Cybersecurity & Space Network Modernization",
      "Generative AI Engineering Knowledge & Safety Data Search"
    ],
    prime_contractors: [
      "Leidos",
      "SAIC",
      "Peraton",
      "Booz Allen Hamilton"
    ],
    leadership: {
      "Administrator": { name: "Jared Isaacman", url: makeSalesNavUrl("Jared Isaacman", "NASA") },
      "CIO": { name: "Sean Gallagher", url: makeSalesNavUrl("Sean Gallagher", "NASA") }
    },
    locations: [
      { name: "NASA Headquarters", address: "300 E St SW, Washington, DC 20546", map_url: makeMap("300 E St SW, Washington, DC 20546") },
      { name: "NASA Goddard Space Flight Center", address: "8800 Greenbelt Rd, Greenbelt, MD 20771", map_url: makeMap("8800 Greenbelt Rd, Greenbelt, MD 20771") }
    ],
    newsKeywords: ["nasa", "artemis", "spaceflight"]
  },
  {
    name: "United Nations (UN)",
    logo: "/logos/un.png",
    mission:
      "Maintain international peace and security, protect human rights, deliver humanitarian aid, promote sustainable development, and uphold international law across 193 Member States.",
    tech_priorities: [
      "Sovereign Multi-Region Cloud & Data Residency Compliance",
      "Global ERP (Umoja) Modernization & Cross-Agency Data Interoperability",
      "Tactical Edge Cloud for Disconnected Peacekeeping & Humanitarian Missions",
      "Multilingual Generative AI Policy & Resolution Search",
      "Global Cybersecurity Defense & Diplomatic Data Protection"
    ],
    prime_contractors: ["Accenture", "Deloitte", "IBM"],
    leadership: {
      "Assistant Secretary-General & CITO": { name: "Bernardo Mariano Jr.", url: makeSalesNavUrl("Bernardo Mariano", "United Nations") }
    },
    locations: [
      { name: "United Nations Headquarters", address: "405 E 42nd St, New York, NY 10017", map_url: makeMap("405 E 42nd St, New York, NY 10017") }
    ],
    newsKeywords: ["united nations", "un oict", "un news"]
  },
  {
    name: "World Bank Group (World Bank)",
    logo: "/logos/worldbank.png",
    mission:
      "End extreme poverty and boost shared prosperity on a livable planet by providing financing, policy advice, and technical assistance to developing countries worldwide.",
    tech_priorities: [
      "Global Knowledge Bank AI Search & Economic Research Analytics",
      "Multi-Cloud Core Banking, Treasury & Sovereign Lending Modernization",
      "Climate Finance & Portfolio Risk Data Warehousing",
      "Zero Trust Cybersecurity & Global Country Office Resilience",
      "Enterprise Data Governance & Open Development Data APIs"
    ],
    prime_contractors: ["Accenture", "Deloitte", "IBM"],
    leadership: {
      "VP & CIO, Information and Technology Solutions": { name: "Amy Doherty", url: makeSalesNavUrl("Amy Doherty", "World Bank") }
    },
    locations: [
      { name: "World Bank Headquarters", address: "1818 H St NW, Washington, DC 20433", map_url: makeMap("1818 H St NW, Washington, DC 20433") }
    ],
    newsKeywords: ["world bank", "ibrd", "ifc "]
  },
  {
    name: "International Monetary Fund (IMF)",
    logo: "/logos/imf.png",
    mission:
      "Foster global monetary cooperation, secure financial stability, facilitate international trade, promote high employment and sustainable economic growth, and reduce poverty around the world.",
    tech_priorities: [
      "Macroeconomic Surveillance AI & Forecasting Data Platforms",
      "Sovereign Cloud Data Isolation for Confidential Member-State Records",
      "Zero Trust Database Security & Global Disaster Recovery",
      "Hybrid Cloud Modernization & Financial Analytics Automation"
    ],
    prime_contractors: ["Deloitte", "Accenture", "Booz Allen Hamilton"],
    leadership: {
      "CIO & Director, Information Technology Department": { name: "Shirin Hamid", url: makeSalesNavUrl("Shirin Hamid", "International Monetary Fund") }
    },
    locations: [
      { name: "IMF Headquarters", address: "700 19th St NW, Washington, DC 20431", map_url: makeMap("700 19th St NW, Washington, DC 20431") }
    ],
    newsKeywords: ["international monetary fund", "imf "]
  }
];

const ALINA_TERRITORIES: TerritorySeed[] = [
  {
    name: "Internal Revenue Service (IRS)",
    logo: "/logos/irs.png",
    mission:
      "Provide America's taxpayers top-quality service by helping them understand and meet their tax responsibilities and enforce the law with integrity and fairness to all.",
    tech_priorities: [
      "Individual Master File (IMF) & Core Mainframe Modernization",
      "Elastic Cloud Scaling for Peak Tax Filing Season Surges",
      "AI/ML & Graph Analytics for Tax Fraud and Pass-Through Compliance",
      "Enterprise Case Management (ECM) & Taxpayer Digital Experience",
      "Zero Trust Protection for Federal Tax Information (FTI)"
    ],
    prime_contractors: [
      "Booz Allen Hamilton",
      "Accenture Federal Services",
      "IBM",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Chief Executive Officer": { name: "Frank J. Bisignano", url: makeSalesNavUrl("Frank Bisignano", "Internal Revenue Service") },
      "CIO": { name: "Kaschit Pandya", url: makeSalesNavUrl("Kaschit Pandya", "Internal Revenue Service") }
    },
    locations: [
      { name: "IRS Headquarters", address: "1111 Constitution Ave NW, Washington, DC 20224", map_url: makeMap("1111 Constitution Ave NW, Washington, DC 20224") }
    ],
    newsKeywords: ["irs", "internal revenue service", "taxpayer"]
  },
  {
    name: "Federal Home Loan Banks (FHLBanks)",
    logo: "/logos/fhlb.svg",
    mission:
      "Provide reliable liquidity and funding to member financial institutions across the United States to support housing finance, community lending, and economic development.",
    tech_priorities: [
      "Real-Time Capital Markets & Consolidated Debt Issuance Analytics",
      "Multi-Cloud Treasury Resilience & Zero-Data-Loss Failover",
      "Automated FHFA Regulatory Reporting & Collateral Risk Modeling",
      "Enterprise Cybersecurity & Financial Data Governance"
    ],
    prime_contractors: ["Deloitte", "Accenture"],
    leadership: {
      "CEO, Office of Finance": { name: "Aparna Ramesh", url: makeSalesNavUrl("Aparna Ramesh", "Federal Home Loan Banks") },
      "CIO, Office of Finance": { name: "Madhu Chalamani", url: makeSalesNavUrl("Madhu Chalamani", "Federal Home Loan Banks") }
    },
    locations: [
      { name: "FHLBanks Office of Finance", address: "1818 Library St, Reston, VA 20190", map_url: makeMap("1818 Library St, Reston, VA 20190") }
    ],
    newsKeywords: ["fhlb", "federal home loan bank"]
  },
  {
    name: "General Services Administration (GSA)",
    logo: "/logos/gsa.png",
    mission:
      "Deliver the best customer experience and value in real estate, acquisition, and technology services to the federal government and the American people.",
    tech_priorities: [
      "SAM.gov, Login.gov & Shared Services Multi-Cloud Modernization",
      "AI-Powered Federal Acquisition, MAS Pricing & Contract Analytics",
      "FedRAMP Modernization & Government-Wide Cloud Cost Optimization",
      "Zero Trust Architecture & Enterprise Data Consolidation"
    ],
    prime_contractors: [
      "Accenture Federal Services",
      "General Dynamics Information Technology (GDIT)",
      "ICF"
    ],
    leadership: {
      "Administrator": { name: "Edward Forst", url: makeSalesNavUrl("Edward Forst", "General Services Administration") },
      "CIO": { name: "David Shive", url: makeSalesNavUrl("David Shive", "General Services Administration") }
    },
    locations: [
      { name: "GSA Headquarters", address: "1800 F St NW, Washington, DC 20405", map_url: makeMap("1800 F St NW, Washington, DC 20405") }
    ],
    newsKeywords: ["gsa", "general services administration", "fedramp", "sam.gov"]
  },
  {
    name: "U.S. Securities and Exchange Commission (SEC)",
    logo: "/logos/sec.png",
    mission:
      "Protect investors, maintain fair, orderly, and efficient markets, and facilitate capital formation across U.S. securities exchanges and public companies.",
    tech_priorities: [
      "EDGAR Next Modernization & High-Frequency Market Surveillance",
      "AI/ML & Graph Analytics for Enforcement and Insider Trading Detection",
      "Enterprise Cloud Scaling & Data Warehouse Performance (DERA)",
      "Zero Trust Protection for Non-Public Market & Enforcement Data"
    ],
    prime_contractors: [
      "Attain / Maximus",
      "General Dynamics Information Technology (GDIT)",
      "Leidos"
    ],
    leadership: {
      "Chairman": { name: "Paul S. Atkins", url: makeSalesNavUrl("Paul Atkins", "Securities and Exchange Commission") },
      "Acting CIO": { name: "Jed Hickman", url: makeSalesNavUrl("Jed Hickman", "Securities and Exchange Commission") }
    },
    locations: [
      { name: "SEC Headquarters", address: "100 F St NE, Washington, DC 20549", map_url: makeMap("100 F St NE, Washington, DC 20549") }
    ],
    newsKeywords: ["sec ", "securities and exchange commission", "edgar"]
  },
  {
    name: "National Credit Union Administration (NCUA)",
    logo: "/logos/ncua.png",
    mission:
      "Protect the system of cooperative credit and its member-owners through effective chartering, supervision, regulation, and insurance of federally insured credit unions.",
    tech_priorities: [
      "MERIT Examination Platform & Call Report Analytics Modernization",
      "AI Early-Warning Credit & Liquidity Risk Modeling",
      "Cloud Infrastructure Consolidation & Zero Trust Cybersecurity"
    ],
    prime_contractors: [
      "Deloitte",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Chairman": { name: "John Crews", url: makeSalesNavUrl("John Crews", "National Credit Union Administration") },
      "Acting CIO & Director, Office of Business Innovation": { name: "Amber Gravius", url: makeSalesNavUrl("Amber Gravius", "National Credit Union Administration") }
    },
    locations: [
      { name: "NCUA Headquarters", address: "1775 Duke St, Alexandria, VA 22314", map_url: makeMap("1775 Duke St, Alexandria, VA 22314") }
    ],
    newsKeywords: ["ncua", "national credit union"]
  },
  {
    name: "Federal Deposit Insurance Corporation (FDIC)",
    logo: "/logos/fdic.png",
    mission:
      "Maintain stability and public confidence in the nation's financial system by insuring deposits, examining and supervising financial institutions, and managing bank receiverships.",
    tech_priorities: [
      "Elastic Cloud Scaling for Weekend Bank Failure Resolutions",
      "FDITECH Supervisory Data Modernization & AI Risk Surveillance",
      "Call Report Ingestion & Unstructured Document Triage AI",
      "Zero Trust Cybersecurity & Hybrid Cloud Infrastructure"
    ],
    prime_contractors: ["Booz Allen Hamilton", "Peraton", "Deloitte"],
    leadership: {
      "Chairman": { name: "Travis Hill", url: makeSalesNavUrl("Travis Hill", "FDIC") },
      "CIO & Director, Division of IT": { name: "Zachary N. Brown", url: makeSalesNavUrl("Zachary Brown", "FDIC") }
    },
    locations: [
      { name: "FDIC Headquarters", address: "550 17th St NW, Washington, DC 20429", map_url: makeMap("550 17th St NW, Washington, DC 20429") },
      { name: "FDIC Virginia Square", address: "3501 Fairfax Dr, Arlington, VA 22226", map_url: makeMap("3501 Fairfax Dr, Arlington, VA 22226") }
    ],
    newsKeywords: ["fdic", "federal deposit insurance"]
  },
  {
    name: "Federal Mediation and Conciliation Service (FMCS)",
    logo: "/logos/fmcs.svg",
    mission:
      "Preserve and promote labor-management peace and cooperation across the United States through dispute mediation, arbitration, and conflict resolution services.",
    tech_priorities: [
      "Cloud Case Management & Dispute Resolution Portal Modernization",
      "Secure Confidential Knowledge Search & Low-Code Application Delivery",
      "FISMA Cloud Compliance & Zero Trust Endpoint Security"
    ],
    prime_contractors: ["CGI Federal"],
    leadership: {
      "Performing the Duties of Director & General Counsel": { name: "Anna M. Davis", url: makeSalesNavUrl("Anna Davis", "Federal Mediation and Conciliation Service") }
    },
    locations: [
      { name: "FMCS Headquarters", address: "250 E St SW, Washington, DC 20427", map_url: makeMap("250 E St SW, Washington, DC 20427") }
    ],
    newsKeywords: ["fmcs", "federal mediation and conciliation"]
  },
  {
    name: "Public Company Accounting Oversight Board (PCAOB)",
    logo: "/logos/pcaob.png",
    mission:
      "Protect investors and further the public interest in the preparation of informative, accurate, and independent audit reports through oversight of public company auditors.",
    tech_priorities: [
      "AI-Assisted Audit Inspection & Financial Risk Analytics",
      "Secure Cloud Data Warehousing for Audit Workpapers",
      "Zero Trust Cybersecurity & Regulatory Technology Modernization"
    ],
    prime_contractors: ["Deloitte", "Accenture"],
    leadership: {
      "Chairman": { name: "Demetrios (Jim) Logothetis", url: makeSalesNavUrl("Jim Logothetis", "PCAOB") },
      "COO (Overseeing Office of Technology)": { name: "Randy L. Thornton", url: makeSalesNavUrl("Randy Thornton", "PCAOB") }
    },
    locations: [
      { name: "PCAOB Headquarters", address: "1666 K St NW, Washington, DC 20006", map_url: makeMap("1666 K St NW, Washington, DC 20006") }
    ],
    newsKeywords: ["pcaob", "public company accounting oversight"]
  },
  {
    name: "Municipal Securities Rulemaking Board (MSRB)",
    logo: "/logos/msrb.png",
    mission:
      "Protect and strengthen the municipal bond market, enabling access to capital, economic growth, and societal progress in U.S. communities through market transparency and regulation.",
    tech_priorities: [
      "EMMA Market Transparency Platform & Real-Time Trade Data Scaling",
      "AI Semantic Search Over Municipal Bond Disclosures",
      "Cloud Cost Optimization & High-Availability Streaming Data"
    ],
    prime_contractors: ["Accenture"],
    leadership: {
      "President & CEO": { name: "Mark T. Kim", url: makeSalesNavUrl("Mark Kim", "Municipal Securities Rulemaking Board") },
      "CIO": { name: "John Toye", url: makeSalesNavUrl("John Toye", "Municipal Securities Rulemaking Board") }
    },
    locations: [
      { name: "MSRB Headquarters", address: "1300 I St NW, Washington, DC 20005", map_url: makeMap("1300 I St NW, Washington, DC 20005") }
    ],
    newsKeywords: ["msrb", "municipal securities rulemaking", "emma "]
  },
  {
    name: "Consumer Financial Protection Bureau (CFPB)",
    logo: "/logos/cfpb.png",
    mission:
      "Regulate the offering and provision of consumer financial products and services under federal consumer financial laws and ensure fair, transparent, and competitive financial markets.",
    tech_priorities: [
      "Consumer Complaint & HMDA Mortgage Data Analytics Consolidation",
      "AI Trend Clustering & Cloud Cost Optimization",
      "Zero Trust Data Governance & Enterprise IT Efficiency"
    ],
    prime_contractors: [
      "Booz Allen Hamilton",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Acting Director": { name: "Mark Paoletta", url: makeSalesNavUrl("Mark Paoletta", "Consumer Financial Protection Bureau") },
      "CIO": { name: "Chris Chilbert", url: makeSalesNavUrl("Chris Chilbert", "Consumer Financial Protection Bureau") }
    },
    locations: [
      { name: "CFPB Headquarters", address: "1700 G St NW, Washington, DC 20552", map_url: makeMap("1700 G St NW, Washington, DC 20552") }
    ],
    newsKeywords: ["cfpb", "consumer financial protection"]
  },
  {
    name: "U.S. Railroad Retirement Board (RRB)",
    logo: "/logos/rrb.png",
    mission:
      "Administer comprehensive retirement, survivor, unemployment, and sickness benefit programs for the nation's railroad workers and their families.",
    tech_priorities: [
      "Legacy COBOL & Mainframe Benefit Systems Cloud Modernization",
      "Zero-Downtime Database Replication & Citizen Portal Modernization",
      "FISMA Cybersecurity & Enterprise Infrastructure Modernization"
    ],
    prime_contractors: [
      "Accenture Federal Services",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "CIO (Bureau of Information Services)": { name: "Bob De Luca", url: makeSalesNavUrl("Bob De Luca", "Railroad Retirement Board") }
    },
    locations: [
      { name: "RRB Headquarters", address: "844 N Rush St, Chicago, IL 60611", map_url: makeMap("844 N Rush St, Chicago, IL 60611") }
    ],
    newsKeywords: ["railroad retirement board", "rrb "]
  },
  {
    name: "U.S. Government Accountability Office (GAO)",
    logo: "/logos/gao.png",
    mission:
      "Support Congress in meeting its constitutional responsibilities and help improve the performance and ensure the accountability of the federal government for the benefit of the American people.",
    tech_priorities: [
      "AI-Assisted Federal Audit Evidence & Improper Payment Graph Analytics",
      "Science, Technology Assessment, and Analytics (STAA) Cloud Platforms",
      "Enterprise Application Modernization & Zero Trust Data Security"
    ],
    prime_contractors: [
      "CGI Federal",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Comptroller General Nominee": { name: "Eric Ueland", url: makeSalesNavUrl("Eric Ueland", "Government Accountability Office") },
      "CIO": { name: "Beth Killoran", url: makeSalesNavUrl("Beth Killoran", "Government Accountability Office") }
    },
    locations: [
      { name: "GAO Headquarters", address: "441 G St NW, Washington, DC 20548", map_url: makeMap("441 G St NW, Washington, DC 20548") }
    ],
    newsKeywords: ["gao", "government accountability office"]
  },
  {
    name: "U.S. Government Publishing Office (GPO)",
    logo: "/logos/gpo.png",
    mission:
      "Keep America Informed as the official, digital, secure resource for producing, procuring, cataloging, indexing, authenticating, disseminating, and preserving the official information products of the U.S. Government.",
    tech_priorities: [
      "GovInfo Cloud Digital Preservation & AI Semantic Search",
      "High-Availability Secure Credential (U.S. ePassport) Database Systems",
      "Enterprise Cloud Modernization & Zero Trust Cybersecurity"
    ],
    prime_contractors: [
      "Leidos",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Director": { name: "Hugh Nathanial Halpern", url: makeSalesNavUrl("Hugh Halpern", "Government Publishing Office") },
      "CIO & Director of Administrative Services": { name: "Dr. Sam Musa", url: makeSalesNavUrl("Sam Musa", "Government Publishing Office") }
    },
    locations: [
      { name: "GPO Headquarters", address: "732 N Capitol St NW, Washington, DC 20401", map_url: makeMap("732 N Capitol St NW, Washington, DC 20401") }
    ],
    newsKeywords: ["gpo", "government publishing office", "govinfo"]
  }
];

async function upsertRepAndSeedBrief(
  repName: string,
  homeAddress: string,
  territories: TerritorySeed[],
  primeContractsMap: Record<string, Record<string, PrimeContractItem[]>>,
  recentArticles: Array<{ id: string; source_id: string; url: string; title: string; content: string; published_at: string }>,
  sourceMap: Map<string, string>,
  latestWeather: string,
  latestCommute: string
) {
  const { error: userErr } = await supabase
    .from('oracle_users')
    .upsert({ name: repName, home_address: homeAddress }, { onConflict: 'name' });
  if (userErr) throw new Error(`Failed to upsert ${repName}: ${userErr.message}`);

  const { data: userRow, error: fetchErr } = await supabase
    .from('oracle_users')
    .select('*')
    .eq('name', repName)
    .single();
  if (fetchErr || !userRow) throw new Error(`Failed to load ${repName}: ${fetchErr?.message}`);
  console.log(`\nRep ${repName} user_id: ${userRow.id}`);

  for (const t of territories) {
    const { error: tErr } = await supabase
      .from('oracle_territories')
      .upsert(
        {
          user_id: userRow.id,
          name: t.name,
          logo: t.logo,
          mission: t.mission,
          html: '',
          tech_priorities: t.tech_priorities,
          prime_contractors: t.prime_contractors,
          leadership: t.leadership,
          locations: t.locations
        },
        { onConflict: 'name' }
      );
    if (tErr) {
      console.error(`  Error upserting ${t.name}:`, tErr);
    } else {
      console.log(`  Upserted territory: ${t.name} (${t.logo})`);
    }
  }

  const mergedTerritories = territories.map((t) => {
    const matchedNews: string[] = [];
    const seenUrls = new Set<string>();
    for (const art of recentArticles) {
      if (matchedNews.length >= 5) break;
      if (!art.url || seenUrls.has(art.url)) continue;
      const haystack = `${art.title || ''} ${(art.content || '').slice(0, 600)}`.toLowerCase();
      if (t.newsKeywords.some((kw) => haystack.includes(kw))) {
        seenUrls.add(art.url);
        const pubDate = art.published_at
          ? new Date(art.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
          : 'Recent';
        const srcName = sourceMap.get(art.source_id) || 'Federal News';
        const cleanTitle = String(art.title || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        matchedNews.push(
          `<strong>${pubDate}</strong> - ${cleanTitle} <code>(${srcName} - <a href="${art.url}" target="_blank" rel="noopener noreferrer">link</a>)</code>`
        );
      }
    }

    const territoryPrimeContracts: Record<string, PrimeContractItem[]> = {};
    for (const primeName of t.prime_contractors) {
      territoryPrimeContracts[primeName] = getPrimeContractsForTerritory(
        t.name,
        primeName,
        undefined,
        primeContractsMap
      );
    }

    return {
      name: t.name,
      logo: t.logo,
      news: matchedNews,
      sales_plays: buildSalesPlaysFromBriefTerritory(t.name, matchedNews),
      acquisition_forecast: [],
      mission: t.mission,
      tech_priorities: t.tech_priorities,
      prime_contractors: t.prime_contractors,
      prime_contracts: territoryPrimeContracts,
      leadership: t.leadership,
      locations: t.locations
    };
  });

  const firstName = repName.split(' ')[0];
  const { error: briefErr } = await supabase.from('oracle_daily_briefs').insert({
    user_id: userRow.id,
    date: new Date().toISOString(),
    weather: latestWeather,
    commute: latestCommute,
    territories: mergedTerritories,
    podcast_script: `Good morning, ${firstName}. Welcome to your Oracle Daily Brief. Your territories, leadership contacts, prime contracts, and strategic Oracle sales plays are ready on the dashboard, and your full AI-narrated morning podcast will automatically refresh on the next daily pipeline run.`
  });

  if (briefErr) {
    console.error(`  Failed to insert initial brief for ${repName}:`, briefErr);
  } else {
    console.log(`  Created initial daily brief for ${repName} (${mergedTerritories.length} territories).`);
  }
}

async function main() {
  console.log('=== Fixing Glenn Scott seals & Setting up Vince Antonelli + Alina Clark ===');

  // 1. Update Glenn Scott's 7 territories in oracle_territories to use crisp PNG seals
  for (const [name, logo] of Object.entries(GLENN_LOGO_FIXES)) {
    const { error } = await supabase
      .from('oracle_territories')
      .update({ logo })
      .eq('name', name);
    if (error) console.error(`Failed updating logo for ${name}:`, error);
    else console.log(`Updated Glenn territory logo: ${name} -> ${logo}`);
  }

  // Update Glenn Scott's existing oracle_daily_briefs so his seals fix immediately
  const { data: glennUser } = await supabase
    .from('oracle_users')
    .select('id')
    .eq('name', 'Glenn Scott')
    .single();
  if (glennUser) {
    const { data: glennBriefs } = await supabase
      .from('oracle_daily_briefs')
      .select('id, territories')
      .eq('user_id', glennUser.id);
    for (const b of glennBriefs || []) {
      if (!Array.isArray(b.territories)) continue;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const updated = b.territories.map((t: any) => ({
        ...t,
        logo: GLENN_LOGO_FIXES[t.name] || t.logo
      }));
      await supabase.from('oracle_daily_briefs').update({ territories: updated }).eq('id', b.id);
      console.log(`Updated Glenn brief ${b.id} logos to PNGs`);
    }
  }

  // 2. Refresh public/data/prime_contracts.json for all reps' agencies
  console.log('\nRefreshing public/data/prime_contracts.json across DHS, HHS, SSA, DOE, NASA, Treasury/IRS, GSA, SEC, FDIC, GAO...');
  const primeContractsMap = await fetchUpdatedPrimeContractsMap();
  const publicDataDir = path.join(process.cwd(), 'public', 'data');
  await fs.mkdir(publicDataDir, { recursive: true });
  await fs.writeFile(
    path.join(publicDataDir, 'prime_contracts.json'),
    JSON.stringify(primeContractsMap, null, 2)
  );
  console.log('Saved public/data/prime_contracts.json');

  // 3. Load recent articles & sources for initial news matching
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const { data: recentArticles } = await supabase
    .from('oracle_articles')
    .select('id, source_id, url, title, content, published_at')
    .gte('published_at', thirtyDaysAgo)
    .order('published_at', { ascending: false })
    .limit(1000);

  const { data: sources } = await supabase.from('oracle_sources').select('id, name');
  const sourceMap = new Map((sources || []).map((s: { id: string; name: string }) => [s.id, s.name]));

  const { data: latestBrief } = await supabase
    .from('oracle_daily_briefs')
    .select('weather, commute')
    .order('date', { ascending: false })
    .limit(1)
    .single();

  const weather = latestBrief?.weather || 'Weather will refresh on the next scheduled daily brief run.';
  const commute = latestBrief?.commute || 'Commute time will refresh on the next scheduled daily brief run.';

  // 4. Register Vince Antonelli and Alina Clark
  await upsertRepAndSeedBrief(
    'Vince Antonelli',
    'Washington, DC',
    VINCE_TERRITORIES,
    primeContractsMap,
    recentArticles || [],
    sourceMap,
    weather,
    commute
  );

  await upsertRepAndSeedBrief(
    'Alina Clark',
    'Washington, DC',
    ALINA_TERRITORIES,
    primeContractsMap,
    recentArticles || [],
    sourceMap,
    weather,
    commute
  );

  console.log('\n=== All reps and territories ready ===');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
