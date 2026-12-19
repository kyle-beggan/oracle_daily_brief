import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import Parser from 'rss-parser';
import {
  fetchUpdatedPrimeContractsMap,
  getPrimeContractsForTerritory,
  PrimeContractItem
} from '../src/lib/primeContracts';
import {
  buildSalesPlaysFromBriefTerritory,
  makeSalesNavUrl
} from '../src/lib/salesPlays';
import { isTechRelatedApfsRecord } from '../src/lib/apfs';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'application/rss+xml, application/rdf+xml;q=0.8, application/atom+xml;q=0.6, application/xml;q=0.4, text/xml;q=0.4'
  }
});

function makeMap(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

const ASHTIN_TERRITORIES = [
  {
    name: "Department of Justice",
    logo: "/logos/doj.png",
    mission:
      "Enforce the law and defend the interests of the United States according to the law; ensure public safety against threats foreign and domestic; provide federal leadership in preventing and controlling crime; and ensure fair and impartial administration of justice for all Americans.",
    tech_priorities: [
      "Enterprise Multi-Cloud Consolidation & ITSS-5 Data Center Modernization (JMD)",
      "AI-Powered eDiscovery, Investigative Evidence Correlation & Case Management (FBI / Litigating Divisions)",
      "Unified Financial Management System (UFMS) & Enterprise ERP Cloud Modernization",
      "Zero Trust Cybersecurity, CJIS Data Protection & JSOC Continuous Monitoring",
      "Cross-Component Biometric, Forensic & Law Enforcement Data Sharing"
    ],
    prime_contractors: [
      "Leidos",
      "General Dynamics Information Technology (GDIT)",
      "CACI",
      "Booz Allen Hamilton",
      "Accenture Federal Services"
    ],
    leadership: {
      "Attorney General": { name: "Todd Blanche", url: makeSalesNavUrl("Todd Blanche", "Department of Justice") },
      "CIO & Deputy Assistant Attorney General for IRM": { name: "Nikki Collier", url: makeSalesNavUrl("Nikki Collier", "Department of Justice") },
      "Chief Information Security Officer (CISO)": { name: "Vu T. Nguyen", url: makeSalesNavUrl("Vu Nguyen", "Department of Justice") }
    },
    locations: [
      { name: "Robert F. Kennedy Department of Justice Building (HQ)", address: "950 Pennsylvania Ave NW, Washington, DC 20530", map_url: makeMap("950 Pennsylvania Ave NW, Washington, DC 20530") },
      { name: "FBI Headquarters (J. Edgar Hoover Building)", address: "935 Pennsylvania Ave NW, Washington, DC 20535", map_url: makeMap("935 Pennsylvania Ave NW, Washington, DC 20535") }
    ],
    newsKeywords: ["department of justice", "doj", "fbi", "dea", "atf", "u.s. marshals", "bureau of prisons", "justice department"]
  },
  {
    name: "Federal Reserve Board",
    logo: "/logos/frb.png",
    mission:
      "Conduct the nation's monetary policy, promote the stability of the financial system, supervise and regulate individual financial institutions, foster payment and settlement system safety and efficiency, and promote consumer protection and community development.",
    tech_priorities: [
      "24x7x365 Real-Time Payment Infrastructure Resilience & FedNow Ecosystem Scaling",
      "Supervisory Bank Stress Testing (CCAR/DFAST) & Quantitative Economic AI Analytics",
      "Hybrid Cloud Modernization & Mission-Critical Sovereign Database Operations",
      "Zero Trust Cyber Resilience & Cryptographic Protection for Market-Sensitive FOMC Data"
    ],
    prime_contractors: [
      "Deloitte",
      "Accenture",
      "IBM",
      "Booz Allen Hamilton"
    ],
    leadership: {
      "Chair of the Federal Reserve Board": { name: "Kevin Warsh", url: makeSalesNavUrl("Kevin Warsh", "Federal Reserve") },
      "Director & CIO, Division of Information Technology": { name: "Jeff Riedel", url: makeSalesNavUrl("Jeff Riedel", "Federal Reserve Board") },
      "Federal Reserve System CISO": { name: "Tammy Hornsby-Fink", url: makeSalesNavUrl("Tammy Hornsby-Fink", "Federal Reserve") },
      "Deputy CISO, Federal Reserve Board": { name: "Tannaz Haddadi", url: makeSalesNavUrl("Tannaz Haddadi", "Federal Reserve Board") }
    },
    locations: [
      { name: "Eccles Building (Federal Reserve Board HQ)", address: "20th St & Constitution Ave NW, Washington, DC 20551", map_url: makeMap("20th St and Constitution Ave NW, Washington, DC 20551") }
    ],
    newsKeywords: ["federal reserve", "fednow", "fomc", "board of governors"]
  },
  {
    name: "Department of Transportation",
    logo: "/logos/dot.png",
    mission:
      "Deliver the world's leading transportation system, serving the American people and economy through the safe, efficient, sustainable, and equitable movement of people and goods across aviation, highways, rail, transit, maritime, and pipelines.",
    tech_priorities: [
      "FAA NextGen Air Traffic Control Modernization (ERAM / TFDM) & Aviation Telemetry Analytics",
      "USDOT Enterprise IT Shared Services (DESTINY) & Multi-Cloud Consolidation",
      "IIJA Bipartisan Infrastructure Law Grants, Financial & Geospatial Data Consolidation",
      "Multimodal Safety AI Analytics (FAA, NHTSA, FMCSA, FRA)",
      "Zero Trust Cybersecurity & Critical Aviation / Surface Transportation OT Defense"
    ],
    prime_contractors: [
      "Leidos",
      "General Dynamics Information Technology (GDIT)",
      "SAIC",
      "Accenture Federal Services",
      "Booz Allen Hamilton"
    ],
    leadership: {
      "Secretary of Transportation": { name: "Sean Duffy", url: makeSalesNavUrl("Sean Duffy", "Department of Transportation") },
      "Acting Chief Digital & Information Officer (CDIO) / Deputy CIO": { name: "Jack Albright", url: makeSalesNavUrl("Jack Albright", "Department of Transportation") },
      "Chief Information Security Officer (CISO)": { name: "Laks Prabhala", url: makeSalesNavUrl("Laks Prabhala", "Department of Transportation") }
    },
    locations: [
      { name: "USDOT Headquarters", address: "1200 New Jersey Ave SE, Washington, DC 20590", map_url: makeMap("1200 New Jersey Ave SE, Washington, DC 20590") },
      { name: "FAA Headquarters", address: "800 Independence Ave SW, Washington, DC 20591", map_url: makeMap("800 Independence Ave SW, Washington, DC 20591") }
    ],
    newsKeywords: ["department of transportation", "usdot", "faa", "federal aviation", "fhwa", "federal highway", "fmcsa", "nhtsa", "air traffic"]
  }
];

async function ingestAshtinSourcesAndSam(): Promise<void> {
  const newSources = [
    {
      id: 'source-doj-news',
      name: 'DOJ News',
      url: 'https://www.justice.gov/news/rss?m=1',
      tier: 1,
      type: 'rss',
      is_active: true
    },
    {
      id: 'source-fed-press',
      name: 'Federal Reserve Press Releases',
      url: 'https://www.federalreserve.gov/feeds/press_all.xml',
      tier: 1,
      type: 'rss',
      is_active: true
    }
  ];

  await supabase.from('oracle_sources').upsert(newSources, { onConflict: 'id' });

  // Load existing URLs from the last 60 days to avoid duplicates
  const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString();
  const { data: existingRows } = await supabase
    .from('oracle_articles')
    .select('url')
    .gte('published_at', sixtyDaysAgo)
    .limit(5000);
  const existingUrls = new Set((existingRows || []).map((r: { url: string }) => r.url));

  const toInsert: Array<{
    id: string;
    source_id: string;
    url: string;
    title: string;
    content: string;
    published_at: string;
    ingested_at: string;
  }> = [];
  const now = new Date().toISOString();

  // 1. Fetch new DOJ and Federal Reserve RSS feeds
  for (const src of newSources) {
    try {
      console.log(`Fetching RSS feed: ${src.name} (${src.url})`);
      const feed = await parser.parseURL(src.url);
      let count = 0;
      for (const item of feed.items.slice(0, 30)) {
        if (!item.link || existingUrls.has(item.link)) continue;
        existingUrls.add(item.link);
        toInsert.push({
          id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
          source_id: src.id,
          url: item.link,
          title: item.title || 'Untitled',
          content: item.contentSnippet || item.content || '',
          published_at: item.isoDate || now,
          ingested_at: now
        });
        count++;
      }
      console.log(`  Queued ${count} new items from ${src.name}`);
    } catch (err) {
      console.warn(`  Could not fetch RSS for ${src.name}:`, err);
    }
  }

  // 2. Fetch SAM.gov SGS opportunities for DOJ, Federal Reserve, and DOT
  const samUrls = [
    'https://sam.gov/api/prod/sgs/v1/search/?index=opp&page=0&mode=search&size=100&is_active=true&sort=-modifiedDate&q=%22Department+of+Justice%22+OR+DOJ+OR+FBI+OR+DEA+OR+ATF',
    'https://sam.gov/api/prod/sgs/v1/search/?index=opp&page=0&mode=search&size=100&is_active=true&sort=-modifiedDate&q=%22Federal+Reserve%22+OR+%22Department+of+Transportation%22+OR+FAA+OR+FHWA'
  ];

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 14);
  const allowedNoticeCodes = new Set(['r', 's', 'p', 'o', 'k']);
  let samCount = 0;

  for (const sgsUrl of samUrls) {
    try {
      const response = await fetch(sgsUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/hal+json, application/json, */*'
        }
      });
      if (!response.ok) continue;
      const data = await response.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const results: any[] = data?._embedded?.results || [];
      for (const opp of results) {
        if (opp.isCanceled || opp.isActive === false) continue;
        const hierarchy: Array<{ level?: number; name?: string }> = Array.isArray(opp.organizationHierarchy)
          ? opp.organizationHierarchy
          : [];
        const isAshtinAgency = hierarchy.some((h) => {
          const upper = String(h.name || '').toUpperCase();
          return (
            upper.includes('JUSTICE, DEPARTMENT OF') ||
            upper.includes('DEPARTMENT OF JUSTICE') ||
            upper.includes('FEDERAL RESERVE') ||
            upper.includes('TRANSPORTATION, DEPARTMENT OF') ||
            upper.includes('DEPARTMENT OF TRANSPORTATION')
          );
        });
        if (!isAshtinAgency) continue;

        const typeCode = String(opp.type?.code || '').toLowerCase();
        const typeLabel = String(opp.type?.value || 'Opportunity');
        if (typeCode && !allowedNoticeCodes.has(typeCode)) continue;

        const pubDateStr = opp.modifiedDate || opp.publishDate;
        const pubDate = pubDateStr ? new Date(pubDateStr) : new Date();
        if (!isNaN(pubDate.getTime()) && pubDate < cutoff) continue;

        const subAgency =
          hierarchy.find((h) => h.level === 2)?.name ||
          hierarchy[0]?.name ||
          'Federal Agency';
        const orgPath = hierarchy.map((h) => h.name).filter(Boolean).join(' > ');
        const rawDescHtml =
          Array.isArray(opp.descriptions) && opp.descriptions.length > 0
            ? String(opp.descriptions[0].content || '')
            : '';
        const cleanDesc = rawDescHtml
          .replace(/<[^>]+>/g, ' ')
          .replace(/&nbsp;/gi, ' ')
          .replace(/&rsquo;/gi, "'")
          .replace(/&ldquo;|&rdquo;/gi, '"')
          .replace(/&amp;/gi, '&')
          .replace(/\s+/g, ' ')
          .trim();

        const isRfiOrSpecialNotice = typeCode === 'r' || typeCode === 's';
        if (
          !isRfiOrSpecialNotice &&
          !isTechRelatedApfsRecord({
            id: 0,
            requirements_title: `${opp.title || ''} ${cleanDesc}`,
            requirement: cleanDesc
          })
        ) {
          continue;
        }

        const noticeId = opp._id || opp.noticeId;
        if (!noticeId) continue;
        const url = `https://sam.gov/opp/${noticeId}/view`;
        if (existingUrls.has(url)) continue;
        existingUrls.add(url);

        toInsert.push({
          id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
          source_id: 'source-sam-gov',
          url,
          title: `[${subAgency} - ${typeLabel}] ${opp.title || 'Untitled Opportunity'}`,
          content: `Organization: ${orgPath || subAgency}\nNotice Type: ${typeLabel}\nSolicitation Number: ${String(opp.solicitationNumber || 'N/A').trim()}\nResponse Deadline: ${opp.responseDate || 'TBD'}\nDescription: ${cleanDesc || 'No description available'}`,
          published_at: !isNaN(pubDate.getTime()) ? pubDate.toISOString() : now,
          ingested_at: now
        });
        samCount++;
      }
    } catch (err) {
      console.warn('SAM.gov SGS fetch error:', err);
    }
  }
  console.log(`Queued ${samCount} new DOJ/Fed/DOT SAM.gov opportunities.`);

  if (toInsert.length > 0) {
    const batchSize = 100;
    for (let i = 0; i < toInsert.length; i += batchSize) {
      const { error } = await supabase.from('oracle_articles').insert(toInsert.slice(i, i + batchSize));
      if (error) console.error('Error inserting articles:', error);
    }
    console.log(`Inserted ${toInsert.length} total new articles into oracle_articles.`);
  }
}

async function main() {
  console.log('=== Setting up pipeline & data for Ashtin Sack ===');

  // 1. Load Ashtin Sack from oracle_users
  const { error: userErr } = await supabase
    .from('oracle_users')
    .upsert({ name: 'Ashtin Sack', home_address: 'Washington, DC' }, { onConflict: 'name' });
  if (userErr) throw new Error(`Failed to upsert Ashtin Sack: ${userErr.message}`);

  const { data: ashtinUser, error: fetchErr } = await supabase
    .from('oracle_users')
    .select('*')
    .eq('name', 'Ashtin Sack')
    .single();
  if (fetchErr || !ashtinUser) throw new Error(`Failed to load Ashtin Sack: ${fetchErr?.message}`);
  console.log(`Ashtin Sack user_id: ${ashtinUser.id}`);

  // 2. Update Ashtin's 3 territories in oracle_territories (preserving existing IDs & names)
  for (const t of ASHTIN_TERRITORIES) {
    const { error: tErr } = await supabase
      .from('oracle_territories')
      .upsert(
        {
          user_id: ashtinUser.id,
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
    if (tErr) console.error(`  Error upserting ${t.name}:`, tErr);
    else console.log(`  Updated territory: ${t.name} (${t.logo})`);
  }

  // 3. Ingest DOJ/Fed RSS + SAM.gov DOJ/Fed/DOT opportunities right now
  await ingestAshtinSourcesAndSam();

  // 4. Refresh public/data/prime_contracts.json across all agencies (including DOJ & DOT)
  console.log('Refreshing public/data/prime_contracts.json...');
  const primeContractsMap = await fetchUpdatedPrimeContractsMap();
  const publicDataDir = path.join(process.cwd(), 'public', 'data');
  await fs.mkdir(publicDataDir, { recursive: true });
  await fs.writeFile(
    path.join(publicDataDir, 'prime_contracts.json'),
    JSON.stringify(primeContractsMap, null, 2)
  );
  console.log('Saved public/data/prime_contracts.json');

  // 5. Build and insert fresh daily brief for Ashtin Sack
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const { data: recentArticles } = await supabase
    .from('oracle_articles')
    .select('id, source_id, url, title, content, published_at')
    .gte('published_at', thirtyDaysAgo)
    .order('published_at', { ascending: false })
    .limit(1500);

  const { data: sources } = await supabase.from('oracle_sources').select('id, name');
  const sourceMap = new Map((sources || []).map((s: { id: string; name: string }) => [s.id, s.name]));

  const { data: latestBrief } = await supabase
    .from('oracle_daily_briefs')
    .select('weather, commute')
    .order('date', { ascending: false })
    .limit(1)
    .single();

  const mergedTerritories = ASHTIN_TERRITORIES.map((t) => {
    const matchedNews: string[] = [];
    const seenUrls = new Set<string>();

    // Prefer tech/cyber/AI/cloud/acquisition items first, then general agency items
    const scoredArticles = (recentArticles || [])
      .filter((art) => {
        if (!art.url) return false;
        const haystack = `${art.title || ''} ${(art.content || '').slice(0, 600)}`.toLowerCase();
        return t.newsKeywords.some((kw) => haystack.includes(kw));
      })
      .map((art) => {
        const haystack = `${art.title || ''} ${(art.content || '').slice(0, 600)}`.toLowerCase();
        const isTech = /(cloud|cyber|ai|artificial intelligence|data|moderniz|rfi|rfp|solicitation|sources sought|software|oracle|it |technology|fednow|nextgen|air traffic|system|network|digital)/.test(haystack);
        return { art, score: isTech ? 2 : 1 };
      })
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return new Date(b.art.published_at || 0).getTime() - new Date(a.art.published_at || 0).getTime();
      });

    for (const { art } of scoredArticles) {
      if (matchedNews.length >= 5) break;
      if (!art.url || seenUrls.has(art.url)) continue;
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

    const territoryPrimeContracts: Record<string, PrimeContractItem[]> = {};
    for (const primeName of t.prime_contractors) {
      territoryPrimeContracts[primeName] = getPrimeContractsForTerritory(
        t.name,
        primeName,
        undefined,
        primeContractsMap
      );
    }

    console.log(`  Brief territory "${t.name}": ${matchedNews.length} news items, ${t.prime_contractors.length} primes`);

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
    user_id: ashtinUser.id,
    date: new Date().toISOString(),
    weather: latestBrief?.weather || 'Weather will refresh on the next scheduled daily brief run.',
    commute: latestBrief?.commute || 'Commute time will refresh on the next scheduled daily brief run.',
    territories: mergedTerritories,
    podcast_script: `Good morning, Ashtin. Welcome to your Oracle Daily Brief covering the Department of Justice, the Federal Reserve Board, and the Department of Transportation. Your territories, leadership contacts, prime contracts, recent news, and strategic Oracle sales plays are ready on the dashboard, and your full AI-narrated morning podcast will automatically refresh on the next daily pipeline run.`
  });

  if (briefErr) console.error('Failed to insert daily brief for Ashtin Sack:', briefErr);
  else console.log('Successfully created populated daily brief for Ashtin Sack!');

  console.log('=== Ashtin Sack setup complete ===');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
