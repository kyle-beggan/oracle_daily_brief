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
import { AGENCY_LOGO_SPECS } from './download-all-logos';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function makeMap(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

const JACKIE_IDS = new Set(['usda', 'doi', 'neca', 'fcc', 'fca']);

const JACKIE_TERRITORIES = [
  {
    id: 'usda',
    name: "U.S. Department of Agriculture (USDA)",
    logo: "/logos/usda.png",
    mission:
      "Provide leadership on food, agriculture, natural resources, rural development, nutrition, and related issues based on public policy, the best available science, and effective management.",
    tech_priorities: [
      "One Farmer, One File Unified Producer Data Modernization (FPAC)",
      "Enterprise Multi-Cloud Consolidation & DISC Infrastructure Modernization",
      "Zero Trust Cybersecurity Across 29 USDA Agencies & Field Offices",
      "SNAP, Food Safety & Rural Broadband Grants Analytics",
      "Forest Service Geospatial Wildfire & Tactical Edge IT"
    ],
    prime_contractors: [
      "General Dynamics Information Technology (GDIT)",
      "Accenture Federal Services",
      "Leidos",
      "CGI Federal"
    ],
    leadership: {
      "Secretary of Agriculture": { name: "Brooke L. Rollins", url: makeSalesNavUrl("Brooke Rollins", "USDA") },
      "Acting CIO": { name: "Anthony Brannum", url: makeSalesNavUrl("Anthony Brannum", "USDA") },
      "Lead, One Farmer, One File Modernization": { name: "Sam Berry", url: makeSalesNavUrl("Sam Berry", "USDA") }
    },
    locations: [
      { name: "USDA Jamie L. Whitten Building (HQ)", address: "1400 Independence Ave SW, Washington, DC 20250", map_url: makeMap("1400 Independence Ave SW, Washington, DC 20250") }
    ],
    newsKeywords: ["usda", "department of agriculture", "forest service", "farm service"]
  },
  {
    id: 'doi',
    name: "U.S. Department of the Interior (DOI)",
    logo: "/logos/doi.png",
    mission:
      "Conserve and manage the Nation's natural resources and cultural heritage for the benefit and enjoyment of the American people, supply scientific data on Earth and water resources, and honor trust responsibilities to American Indians and Alaska Natives.",
    tech_priorities: [
      "Foundation Cloud Hosting Services (FCHS2) Multi-Cloud Modernization",
      "Interior Business Center (IBC) Shared Services ERP & Database Modernization",
      "USGS & BLM Geospatial, Energy Permitting & Water Resource AI Analytics",
      "Zero Trust Cybersecurity & Critical Water/Energy OT Defense"
    ],
    prime_contractors: [
      "General Dynamics Information Technology (GDIT)",
      "Leidos",
      "Peraton",
      "Booz Allen Hamilton"
    ],
    leadership: {
      "Secretary of the Interior": { name: "Doug Burgum", url: makeSalesNavUrl("Doug Burgum", "Department of the Interior") },
      "CIO": { name: "Eric Sidle", url: makeSalesNavUrl("Eric Sidle", "Department of the Interior") },
      "Deputy CIO": { name: "Matt Luby", url: makeSalesNavUrl("Matt Luby", "Department of the Interior") }
    },
    locations: [
      { name: "DOI Stewart Lee Udall Building (HQ)", address: "1849 C St NW, Washington, DC 20240", map_url: makeMap("1849 C St NW, Washington, DC 20240") }
    ],
    newsKeywords: ["department of the interior", "doi ", "usgs", "bureau of land management", "national park service"]
  },
  {
    id: 'neca',
    name: "National Exchange Carrier Association (NECA)",
    logo: "/logos/neca.svg",
    mission:
      "Administer interstate access tariffs, revenue pooling, and rural telecommunications settlements for small, rural local exchange carriers, supporting reliable broadband and communications connectivity across rural America.",
    tech_priorities: [
      "Access Tariff & Rural Carrier Revenue Settlement Platform Modernization",
      "Automated FCC Universal Service & Broadband Compliance Analytics",
      "AI Semantic Search Over Regulatory Rulings & Cost Studies",
      "Cloud Security Modernization & High-Availability Transactional Databases"
    ],
    prime_contractors: ["Accenture", "Deloitte"],
    leadership: {
      "President & CEO": { name: "Bill Hegmann", url: makeSalesNavUrl("Bill Hegmann", "National Exchange Carrier Association") },
      "IT & Tariff Operations Leadership": { name: "NECA IT & Systems Leadership", url: makeSalesNavUrl("Information Technology", "National Exchange Carrier Association") }
    },
    locations: [
      { name: "NECA Headquarters", address: "80 S Jefferson Rd, Whippany, NJ 07981", map_url: makeMap("80 S Jefferson Rd, Whippany, NJ 07981") }
    ],
    newsKeywords: ["national exchange carrier association", "neca ", "universal service fund"]
  },
  {
    id: 'fcc',
    name: "Federal Communications Commission (FCC)",
    logo: "/logos/fcc.png",
    mission:
      "Regulate interstate and international communications by radio, television, wire, satellite, and cable across all 50 states, D.C., and U.S. territories to promote broadband connectivity, competition, and public safety.",
    tech_priorities: [
      "National Broadband Map & Location-Level Geospatial Data Collection (BDC)",
      "Universal Licensing System (ULS) & Wireless Spectrum Auction Modernization",
      "AI Public Comment Triage & ECFS Regulatory Proceeding Analytics",
      "Hybrid Cloud Optimization & Zero Trust Cybersecurity"
    ],
    prime_contractors: [
      "Accenture Federal Services",
      "General Dynamics Information Technology (GDIT)",
      "Deloitte"
    ],
    leadership: {
      "Chairman": { name: "Brendan Carr", url: makeSalesNavUrl("Brendan Carr", "Federal Communications Commission") },
      "CIO": { name: "Farhan Khan", url: makeSalesNavUrl("Farhan Khan", "Federal Communications Commission") }
    },
    locations: [
      { name: "FCC Headquarters", address: "45 L St NE, Washington, DC 20554", map_url: makeMap("45 L St NE, Washington, DC 20554") }
    ],
    newsKeywords: ["fcc", "federal communications commission", "broadband map", "spectrum auction"]
  },
  {
    id: 'fca',
    name: "Farm Credit Administration (FCA)",
    logo: "/logos/fca.png",
    mission:
      "Ensure a safe, sound, and dependable source of credit and related services for agriculture and rural America through independent examination and regulation of Farm Credit System institutions and Farmer Mac.",
    tech_priorities: [
      "Agricultural Credit Risk Surveillance & Call Report AI Analytics",
      "Cloud Examination Workpapers & Automated Stress Testing",
      "Zero Trust Cybersecurity & Automated FISMA Compliance"
    ],
    prime_contractors: [
      "Deloitte",
      "General Dynamics Information Technology (GDIT)"
    ],
    leadership: {
      "Chairman & CEO": { name: "Jeffery S. Hall", url: makeSalesNavUrl("Jeffery Hall", "Farm Credit Administration") },
      "CIO & Director, Office of Information Technology": { name: "Jerry Versace", url: makeSalesNavUrl("Jerry Versace", "Farm Credit Administration") }
    },
    locations: [
      { name: "FCA Headquarters", address: "1501 Farm Credit Dr, McLean, VA 22102", map_url: makeMap("1501 Farm Credit Dr, McLean, VA 22102") }
    ],
    newsKeywords: ["farm credit administration", "fca ", "farm credit system"]
  }
];

async function fetchWikimediaThumbUrl(filename: string): Promise<string | null> {
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(
    filename
  )}&prop=imageinfo&iiprop=url&iiurlwidth=512&format=json`;
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': 'OracleDailyBrief/1.0 (https://oracle.sleepyhollows.com)' }
  });
  if (!res.ok) return null;
  const json = await res.json();
  const pages = json?.query?.pages || {};
  for (const page of Object.values(pages) as Array<{ imageinfo?: Array<{ thumburl?: string; url?: string }> }>) {
    const info = page?.imageinfo?.[0];
    if (info?.thumburl) return info.thumburl;
    if (info?.url && info.url.toLowerCase().endsWith('.png')) return info.url;
  }
  return null;
}

function makeFallbackBadgeSvg(abbr: string, bg: string, accent: string): string {
  const fontSize = abbr.length >= 5 ? 36 : abbr.length === 4 ? 44 : 54;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="#09192B"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="94" fill="url(#g)" stroke="${accent}" stroke-width="6"/>
  <circle cx="100" cy="100" r="82" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="100" y="102" text-anchor="middle" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="${fontSize}" fill="#FFFFFF" letter-spacing="1.5">${abbr}</text>
</svg>`;
}

async function downloadJackieLogos(): Promise<Record<string, string>> {
  const logosDir = path.join(process.cwd(), 'public', 'logos');
  await fs.mkdir(logosDir, { recursive: true });
  const resolved: Record<string, string> = {};

  for (const spec of AGENCY_LOGO_SPECS.filter((s) => JACKIE_IDS.has(s.id))) {
    let savedPath: string | null = null;
    for (const candidate of spec.commonsFiles) {
      try {
        const thumbUrl = await fetchWikimediaThumbUrl(candidate);
        if (!thumbUrl) continue;
        const imgRes = await fetch(thumbUrl, {
          headers: { 'User-Agent': 'OracleDailyBrief/1.0 (https://oracle.sleepyhollows.com)' }
        });
        if (!imgRes.ok) continue;
        const buf = Buffer.from(await imgRes.arrayBuffer());
        if (buf.length > 500 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
          await fs.writeFile(path.join(logosDir, spec.file), buf);
          savedPath = `/logos/${spec.file}`;
          console.log(`OK [PNG] ${spec.id} -> ${spec.file} (${buf.length} bytes, via ${candidate})`);
          break;
        }
      } catch (err) {
        console.warn(`  Error for ${candidate}:`, err);
      }
    }
    if (!savedPath) {
      const fb = spec.badgeFallback || { abbr: spec.id.toUpperCase(), bg: '#0C3559', accent: '#38BDF8' };
      const svgName = `${spec.id}.svg`;
      await fs.writeFile(path.join(logosDir, svgName), makeFallbackBadgeSvg(fb.abbr, fb.bg, fb.accent), 'utf-8');
      savedPath = `/logos/${svgName}`;
      console.log(`FALLBACK [SVG BADGE] ${spec.id} -> ${svgName}`);
    }
    resolved[spec.id] = savedPath;
  }
  return resolved;
}

async function main() {
  console.log('=== Setting up new sales rep: Jackie Bruner ===');

  const logoPaths = await downloadJackieLogos();

  // 1. Upsert Jackie Bruner in oracle_users
  const { error: userErr } = await supabase
    .from('oracle_users')
    .upsert({ name: 'Jackie Bruner', home_address: 'Washington, DC' }, { onConflict: 'name' });
  if (userErr) throw new Error(`Failed to upsert Jackie Bruner: ${userErr.message}`);

  const { data: jackieUser, error: fetchErr } = await supabase
    .from('oracle_users')
    .select('*')
    .eq('name', 'Jackie Bruner')
    .single();
  if (fetchErr || !jackieUser) throw new Error(`Failed to load Jackie Bruner: ${fetchErr?.message}`);
  console.log(`Jackie Bruner user_id: ${jackieUser.id}`);

  // 2. Upsert Jackie's 5 territories in oracle_territories
  for (const t of JACKIE_TERRITORIES) {
    const resolvedLogo = logoPaths[t.id] || t.logo;
    t.logo = resolvedLogo;
    const { error: tErr } = await supabase
      .from('oracle_territories')
      .upsert(
        {
          user_id: jackieUser.id,
          name: t.name,
          logo: resolvedLogo,
          mission: t.mission,
          html: '',
          tech_priorities: t.tech_priorities,
          prime_contractors: t.prime_contractors,
          leadership: t.leadership,
          locations: t.locations
        },
        { onConflict: 'name' }
      );
    if (tErr) console.error(`  Error upserting ${t.name}:`, tErr);
    else console.log(`  Upserted territory: ${t.name} (${resolvedLogo})`);
  }

  // 3. Refresh public/data/prime_contracts.json across all agencies (including USDA, DOI, FCC, FCA)
  console.log('Refreshing public/data/prime_contracts.json...');
  const primeContractsMap = await fetchUpdatedPrimeContractsMap();
  const publicDataDir = path.join(process.cwd(), 'public', 'data');
  await fs.mkdir(publicDataDir, { recursive: true });
  await fs.writeFile(
    path.join(publicDataDir, 'prime_contracts.json'),
    JSON.stringify(primeContractsMap, null, 2)
  );
  console.log('Saved public/data/prime_contracts.json');

  // 4. Seed initial brief for Jackie Bruner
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

  const mergedTerritories = JACKIE_TERRITORIES.map((t) => {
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

  const { error: briefErr } = await supabase.from('oracle_daily_briefs').insert({
    user_id: jackieUser.id,
    date: new Date().toISOString(),
    weather: latestBrief?.weather || 'Weather will refresh on the next scheduled daily brief run.',
    commute: latestBrief?.commute || 'Commute time will refresh on the next scheduled daily brief run.',
    territories: mergedTerritories,
    podcast_script: `Good morning, Jackie. Welcome to your Oracle Daily Brief covering USDA, DOI, National Exchange Carrier Association, FCC, and the Farm Credit Administration. Your territories, leadership contacts, prime contracts, and strategic Oracle sales plays are ready on the dashboard, and your full AI-narrated morning podcast will automatically refresh on the next daily pipeline run.`
  });

  if (briefErr) console.error('Failed to insert initial brief for Jackie Bruner:', briefErr);
  else console.log('Successfully created initial daily brief for Jackie Bruner!');

  console.log('=== Jackie Bruner setup complete ===');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
