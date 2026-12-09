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

interface LogoSpec {
  file: string;
  urls: string[];
}

const LOGOS_TO_DOWNLOAD: Record<string, LogoSpec> = {
  "Centers for Medicare & Medicaid Services (CMS)": {
    file: "cms.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/Centers_for_Medicare_and_Medicaid_Services_logo.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/US-DeptOfHHS-Logo.svg"
    ]
  },
  "Food and Drug Administration (FDA)": {
    file: "fda.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/Logo_of_the_United_States_Food_and_Drug_Administration.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/Food_and_Drug_Administration_logo.svg"
    ]
  },
  "Centers for Disease Control and Prevention (CDC)": {
    file: "cdc.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/CDC_logo.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/US_CDC_logo.svg"
    ]
  },
  "National Institutes of Health (NIH)": {
    file: "nih.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/NIH_logo.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/NIH_2013_logo_vertical.svg"
    ]
  },
  "Indian Health Service (IHS)": {
    file: "ihs.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/Indian_Health_Service_Logo.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/US-DeptOfHHS-Logo.svg"
    ]
  },
  "U.S. Department of Health and Human Services (HHS)": {
    file: "hhs.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/US-DeptOfHHS-Logo.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/US_Department_of_Health_and_Human_Services_seal.svg"
    ]
  },
  "Social Security Administration (SSA)": {
    file: "ssa.svg",
    urls: [
      "https://en.wikipedia.org/wiki/Special:FilePath/US-SocialSecurityAdmin-Seal.svg",
      "https://en.wikipedia.org/wiki/Special:FilePath/Seal_of_the_United_States_Social_Security_Administration.svg"
    ]
  }
};

const GLENN_TERRITORIES = [
  {
    name: "Centers for Medicare & Medicaid Services (CMS)",
    logo: "/logos/cms.png",
    mission:
      "Serve the public as a trusted partner and steward, dedicated to advancing health equity, expanding coverage, and improving health outcomes across Medicare, Medicaid, CHIP, and the Health Insurance Marketplace.",
    tech_priorities: [
      "Multi-Cloud Claims & Enrollment Modernization (AWS, Azure, Hybrid Cloud)",
      "AI/ML Improper Payment & Fraud Prevention Analytics",
      "Integrated Data Repository (IDR) & FHIR Interoperability",
      "Zero Trust Architecture & PHI/PII Data Protection",
      "Beneficiary Digital Experience & Contact Center AI"
    ],
    prime_contractors: [
      "General Dynamics Information Technology (GDIT)",
      "Accenture Federal Services",
      "Deloitte",
      "Booz Allen Hamilton",
      "Maximus"
    ],
    leadership: {
      "Administrator": { name: "Dr. Mehmet Oz", url: makeSalesNavUrl("Mehmet Oz", "Centers for Medicare and Medicaid Services") },
      "Acting CIO": { name: "Mark Plaugher", url: makeSalesNavUrl("Mark Plaugher", "Centers for Medicare and Medicaid Services") },
      "Deputy CIO": { name: "George Hoffmann", url: makeSalesNavUrl("George Hoffmann", "Centers for Medicare and Medicaid Services") },
      "CISO": { name: "Keith Busby", url: makeSalesNavUrl("Keith Busby", "Centers for Medicare and Medicaid Services") },
      "Acting Deputy CISO": { name: "Leslie Nettles", url: makeSalesNavUrl("Leslie Nettles", "Centers for Medicare and Medicaid Services") }
    },
    locations: [
      { name: "CMS Headquarters", address: "7500 Security Blvd, Baltimore, MD 21244", map_url: makeMap("7500 Security Blvd, Baltimore, MD 21244") },
      { name: "CMS Hubert H. Humphrey Building", address: "200 Independence Ave SW, Washington, DC 20201", map_url: makeMap("200 Independence Ave SW, Washington, DC 20201") }
    ],
    newsKeywords: ["cms", "medicare", "medicaid", "healthcare.gov"]
  },
  {
    name: "Food and Drug Administration (FDA)",
    logo: "/logos/fda.png",
    mission:
      "Protect the public health by ensuring the safety, efficacy, and security of human and veterinary drugs, biological products, medical devices, our nation's food supply, cosmetics, and products that emit radiation.",
    tech_priorities: [
      "Technology Modernization Action Plan (TMAP) & Shared Cloud Infrastructure",
      "Generative AI & NLP for Regulatory Submission Reviews",
      "Enterprise Data Modernization & Adverse Event Surveillance (FAERS / Sentinel)",
      "Real-World Evidence (RWE) & Supply Chain Risk Analytics",
      "Zero Trust Cybersecurity & Scientific Computing Consolidation"
    ],
    prime_contractors: [
      "Deloitte",
      "Accenture Federal Services",
      "IBM",
      "Leidos",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Acting Commissioner": { name: "Dr. Sara Brenner", url: makeSalesNavUrl("Sara Brenner", "Food and Drug Administration") },
      "Deputy Commissioner for Technology & AI": { name: "Jared Seehafer", url: makeSalesNavUrl("Jared Seehafer", "Food and Drug Administration") },
      "Acting CIO (Office of Digital Transformation)": { name: "Sanjay Sahoo", url: makeSalesNavUrl("Sanjay Sahoo", "Food and Drug Administration") },
      "Chief Data Officer (ODAR)": { name: "Ram C. Iyer", url: makeSalesNavUrl("Ram Iyer", "Food and Drug Administration") }
    },
    locations: [
      { name: "FDA White Oak Campus", address: "10903 New Hampshire Ave, Silver Spring, MD 20993", map_url: makeMap("10903 New Hampshire Ave, Silver Spring, MD 20993") }
    ],
    newsKeywords: ["fda", "food and drug administration"]
  },
  {
    name: "Centers for Disease Control and Prevention (CDC)",
    logo: "/logos/cdc.png",
    mission:
      "Equitably protect health, safety, and security of America from health, safety, and security threats both foreign and in the U.S. through cutting-edge public health science, surveillance, and rapid response.",
    tech_priorities: [
      "Public Health Data Modernization Initiative (DMI) & Cloud Surveillance",
      "Real-Time Electronic Case Reporting (eCR) & FHIR Data Interoperability",
      "Outbreak Forecasting, Genomic Sequencing HPC & AI Analytics",
      "Elastic Cloud Surge Architecture & Multi-Cloud Cost Optimization",
      "Zero Trust Cybersecurity & Laboratory Systems Integration"
    ],
    prime_contractors: [
      "Deloitte",
      "General Dynamics Information Technology (GDIT)",
      "Booz Allen Hamilton",
      "Peraton",
      "Leidos"
    ],
    leadership: {
      "Director": { name: "Dr. Erica Schwartz", url: makeSalesNavUrl("Erica Schwartz", "Centers for Disease Control") },
      "CTO / Acting CIO": { name: "Steve Warren", url: makeSalesNavUrl("Steve Warren", "Centers for Disease Control") },
      "OPHDST Data & Surveillance Lead": { name: "Matthew Ritchey", url: makeSalesNavUrl("Matthew Ritchey", "Centers for Disease Control") }
    },
    locations: [
      { name: "CDC Roybal Campus (HQ)", address: "1600 Clifton Rd, Atlanta, GA 30329", map_url: makeMap("1600 Clifton Rd, Atlanta, GA 30329") },
      { name: "CDC Washington Office", address: "395 E St SW, Washington, DC 20024", map_url: makeMap("395 E St SW, Washington, DC 20024") }
    ],
    newsKeywords: ["cdc", "centers for disease control"]
  },
  {
    name: "National Institutes of Health (NIH)",
    logo: "/logos/nih.png",
    mission:
      "Seek fundamental knowledge about the nature and behavior of living systems and apply that knowledge to enhance health, lengthen life, and reduce illness and disability across 27 Institutes and Centers.",
    tech_priorities: [
      "Biomedical AI, Multi-Omics & High-Performance GPU Research Compute",
      "STRIDES Multi-Cloud Research Data Commons & Zero-Egress Sharing",
      "Enterprise IT Consolidation & Zero Trust Governance Across 27 Institutes",
      "Electronic Research Administration (eRA) Grants Modernization",
      "Clinical Center Translational Data & Precision Medicine Analytics"
    ],
    prime_contractors: [
      "Leidos Biomedical Research",
      "General Dynamics Information Technology (GDIT)",
      "Deloitte",
      "Accenture Federal Services",
      "ICF"
    ],
    leadership: {
      "Director": { name: "Dr. Jay Bhattacharya", url: makeSalesNavUrl("Jay Bhattacharya", "National Institutes of Health") },
      "CIO": { name: "Maureen Falvella", url: makeSalesNavUrl("Maureen Falvella", "National Institutes of Health") },
      "Director, Center for Information Technology (CIT)": { name: "Dr. Sean Mooney", url: makeSalesNavUrl("Sean Mooney", "National Institutes of Health") }
    },
    locations: [
      { name: "NIH Main Campus", address: "9000 Rockville Pike, Bethesda, MD 20892", map_url: makeMap("9000 Rockville Pike, Bethesda, MD 20892") }
    ],
    newsKeywords: ["nih", "national institutes of health"]
  },
  {
    name: "Indian Health Service (IHS)",
    logo: "/logos/ihs.png",
    mission:
      "Raise the physical, mental, social, and spiritual health of American Indians and Alaska Natives to the highest level through a comprehensive health service delivery system.",
    tech_priorities: [
      "Health IT Modernization Program (PATH EHR powered by Oracle Health)",
      "Legacy RPMS Decommissioning & Clinical Data Migration",
      "Rural & Tribal Clinic Tactical Edge / Disconnected WAN Resilience",
      "Federal & Tribal Health Information Exchange (FHIR Interoperability)",
      "Healthcare Ransomware Defense, HIPAA Compliance & Zero Trust"
    ],
    prime_contractors: [
      "General Dynamics Information Technology (GDIT)",
      "Leidos",
      "Cherokee Federal",
      "Accenture Federal Services",
      "Peraton"
    ],
    leadership: {
      "Director": { name: "Mark Cruz", url: makeSalesNavUrl("Mark Cruz", "Indian Health Service") },
      "CIO & Director of OIT": { name: "Mitchell Thornbrugh", url: makeSalesNavUrl("Mitchell Thornbrugh", "Indian Health Service") },
      "Deputy CIO & Deputy Director of OIT": { name: "Andrea J. Scott", url: makeSalesNavUrl("Andrea Scott", "Indian Health Service") },
      "Director, Health IT Modernization & Operations (DHITMO)": { name: "Jeanette Kompkoff", url: makeSalesNavUrl("Jeanette Kompkoff", "Indian Health Service") }
    },
    locations: [
      { name: "IHS Headquarters", address: "5600 Fishers Ln, Rockville, MD 20857", map_url: makeMap("5600 Fishers Ln, Rockville, MD 20857") }
    ],
    newsKeywords: ["indian health service", "path ehr", "ihs "]
  },
  {
    name: "U.S. Department of Health and Human Services (HHS)",
    logo: "/logos/hhs.png",
    mission:
      "Enhance the health and well-being of all Americans by providing for effective health and human services and by fostering sound, sustained advances in the sciences underlying medicine, public health, and social services.",
    tech_priorities: [
      "Unified Enterprise OCIO, CTO, CDO & CAIO Governance Consolidation",
      "Cross-OpDiv Cloud Cost Optimization & Shared Data Platforms",
      "Enterprise Grants & Unified Financial Management (UFMS / Oracle) Modernization",
      "Healthcare Sector Cybersecurity Defense & Zero Trust Data Layer",
      "Responsible Generative AI & Automated Improper Payment Oversight"
    ],
    prime_contractors: [
      "Accenture Federal Services",
      "General Dynamics Information Technology (GDIT)",
      "Deloitte",
      "Booz Allen Hamilton",
      "Leidos"
    ],
    leadership: {
      "Secretary of HHS": { name: "Robert F. Kennedy Jr.", url: makeSalesNavUrl("Robert F. Kennedy Jr.", "Department of Health and Human Services") },
      "Acting CIO & Principal Deputy CIO": { name: "David Hong", url: makeSalesNavUrl("David Hong", "Department of Health and Human Services") },
      "Acting CISO": { name: "Chris Serviss", url: makeSalesNavUrl("Chris Serviss", "Department of Health and Human Services") }
    },
    locations: [
      { name: "HHS Hubert H. Humphrey Building", address: "200 Independence Ave SW, Washington, DC 20201", map_url: makeMap("200 Independence Ave SW, Washington, DC 20201") }
    ],
    newsKeywords: ["hhs", "health and human services"]
  },
  {
    name: "Social Security Administration (SSA)",
    logo: "/logos/ssa.png",
    mission:
      "Deliver Social Security services that meet the changing needs of the public, providing financial protection through retirement, disability, and survivor benefits for over 70 million Americans.",
    tech_priorities: [
      "Core COBOL & Mainframe Benefit Systems Modernization",
      "AI-Assisted Disability Adjudication & Medical Record Summarization",
      "Identity Fraud, Direct-Deposit Hijacking & Improper Payment Prevention",
      "my Social Security Digital Customer Experience & Omnichannel Contact Center",
      "Hybrid Cloud Infrastructure & National Support Center (NSC) Optimization"
    ],
    prime_contractors: [
      "Leidos",
      "General Dynamics Information Technology (GDIT)",
      "Peraton",
      "IBM",
      "Accenture Federal Services"
    ],
    leadership: {
      "Commissioner": { name: "Frank J. Bisignano", url: makeSalesNavUrl("Frank Bisignano", "Social Security Administration") },
      "Co-CIO (Technology & Customer Products)": { name: "Aram Moghaddassi", url: makeSalesNavUrl("Aram Moghaddassi", "Social Security Administration") },
      "Co-CIO (Core Business Solutions & IT Operations)": { name: "Michael L. Russo", url: makeSalesNavUrl("Michael Russo", "Social Security Administration") },
      "Deputy CIO (Strategy) & Chief AI Officer": { name: "Brian Peltier", url: makeSalesNavUrl("Brian Peltier", "Social Security Administration") },
      "Deputy CIO (Infrastructure)": { name: "Wayne Lemon", url: makeSalesNavUrl("Wayne Lemon", "Social Security Administration") },
      "Deputy CIO (Implementation & Delivery)": { name: "Michelle Minton", url: makeSalesNavUrl("Michelle Minton", "Social Security Administration") }
    },
    locations: [
      { name: "SSA Headquarters (Altmeyer Building)", address: "6401 Security Blvd, Woodlawn, MD 21235", map_url: makeMap("6401 Security Blvd, Woodlawn, MD 21235") }
    ],
    newsKeywords: ["ssa", "social security administration", "social security"]
  }
];

async function downloadLogos() {
  const logosDir = path.join(process.cwd(), 'public', 'logos');
  await fs.mkdir(logosDir, { recursive: true });

  for (const [name, spec] of Object.entries(LOGOS_TO_DOWNLOAD)) {
    const filePath = path.join(logosDir, spec.file);
    let saved = false;
    for (const url of spec.urls) {
      try {
        console.log(`Downloading ${spec.file} from ${url}...`);
        const res = await fetch(url, {
          headers: {
            'User-Agent': 'OracleDailyBrief/1.0 (https://oracle.com)'
          }
        });
        if (!res.ok) {
          console.warn(`  HTTP ${res.status} for ${url}`);
          continue;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        const textPreview = buf.toString('utf-8', 0, 200).toLowerCase();
        if (buf.length > 200 && (textPreview.includes('<svg') || textPreview.includes('<?xml') || textPreview.includes('png'))) {
          await fs.writeFile(filePath, buf);
          console.log(`  Saved ${spec.file} (${buf.length} bytes) for ${name}`);
          saved = true;
          break;
        } else {
          console.warn(`  Unexpected file content for ${url} (${buf.length} bytes)`);
        }
      } catch (err) {
        console.warn(`  Error fetching ${url}:`, err);
      }
    }
    if (!saved) {
      console.error(`  WARNING: Could not download valid logo for ${name}`);
    }
  }
}

async function main() {
  console.log('=== Setting up new sales rep: Glenn Scott ===');

  await downloadLogos();

  // 1. Upsert Glenn Scott in oracle_users
  const { error: upsertUserErr } = await supabase
    .from('oracle_users')
    .upsert({ name: 'Glenn Scott', home_address: 'Washington, DC' }, { onConflict: 'name' });
  if (upsertUserErr) {
    throw new Error(`Failed to upsert Glenn Scott: ${upsertUserErr.message}`);
  }

  const { data: glennUser, error: fetchUserErr } = await supabase
    .from('oracle_users')
    .select('*')
    .eq('name', 'Glenn Scott')
    .single();
  if (fetchUserErr || !glennUser) {
    throw new Error(`Failed to load Glenn Scott user row: ${fetchUserErr?.message}`);
  }
  console.log(`Glenn Scott user_id: ${glennUser.id}`);

  // 2. Upsert Glenn's 7 territories in oracle_territories
  for (const t of GLENN_TERRITORIES) {
    const row = {
      user_id: glennUser.id,
      name: t.name,
      logo: t.logo,
      mission: t.mission,
      html: '',
      tech_priorities: t.tech_priorities,
      prime_contractors: t.prime_contractors,
      leadership: t.leadership,
      locations: t.locations
    };

    const { error: tErr } = await supabase
      .from('oracle_territories')
      .upsert(row, { onConflict: 'name' });

    if (tErr) {
      console.error(`Error upserting territory ${t.name}:`, tErr);
    } else {
      console.log(`Upserted territory: ${t.name}`);
    }
  }

  // 3. Refresh public/data/prime_contracts.json including HHS & SSA awards
  console.log('Refreshing public/data/prime_contracts.json...');
  const primeContractsMap = await fetchUpdatedPrimeContractsMap();
  const publicDataDir = path.join(process.cwd(), 'public', 'data');
  await fs.mkdir(publicDataDir, { recursive: true });
  await fs.writeFile(
    path.join(publicDataDir, 'prime_contracts.json'),
    JSON.stringify(primeContractsMap, null, 2)
  );
  console.log('Saved updated public/data/prime_contracts.json');

  // 4. Pull recent articles from last 30 days to seed initial news for Glenn's territories
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const { data: recentArticles } = await supabase
    .from('oracle_articles')
    .select('id, source_id, url, title, content, published_at')
    .gte('published_at', thirtyDaysAgo)
    .order('published_at', { ascending: false })
    .limit(500);

  const { data: sources } = await supabase.from('oracle_sources').select('id, name');
  const sourceMap = new Map((sources || []).map((s: { id: string; name: string }) => [s.id, s.name]));

  // Pull latest weather from most recent brief so Glenn's dashboard isn't blank
  const { data: latestBrief } = await supabase
    .from('oracle_daily_briefs')
    .select('weather, commute')
    .order('date', { ascending: false })
    .limit(1)
    .single();

  const mergedTerritories = GLENN_TERRITORIES.map((t) => {
    const matchedNews: string[] = [];
    const seenUrls = new Set<string>();
    for (const art of recentArticles || []) {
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

  // 5. Insert initial daily brief for Glenn Scott
  const briefPayload = {
    user_id: glennUser.id,
    date: new Date().toISOString(),
    weather: latestBrief?.weather || 'Weather will refresh on the next scheduled daily brief run.',
    commute: latestBrief?.commute || 'Commute time will refresh on the next scheduled daily brief run.',
    territories: mergedTerritories,
    podcast_script: `Good morning, Glenn. Welcome to your Oracle Federal Daily Brief covering CMS, FDA, CDC, NIH, Indian Health Service, HHS, and the Social Security Administration. Your full AI-narrated morning podcast will automatically generate during the next daily pipeline refresh.`
  };

  const { error: briefErr } = await supabase.from('oracle_daily_briefs').insert(briefPayload);
  if (briefErr) {
    console.error('Failed to insert initial brief for Glenn Scott:', briefErr);
  } else {
    console.log('Successfully created initial daily brief for Glenn Scott!');
  }

  console.log('=== Glenn Scott setup complete ===');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
