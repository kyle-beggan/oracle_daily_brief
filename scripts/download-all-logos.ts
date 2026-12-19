import fs from 'fs/promises';
import path from 'path';

interface AgencyLogoSpec {
  id: string;
  territoryName: string;
  file: string;
  commonsFiles: string[];
  badgeFallback?: { abbr: string; bg: string; accent: string };
}

export const AGENCY_LOGO_SPECS: AgencyLogoSpec[] = [
  // Glenn Scott (7) - replacing broken SVGs with crisp 512px Wikimedia rendered PNGs
  {
    id: 'cms',
    territoryName: 'Centers for Medicare & Medicaid Services (CMS)',
    file: 'cms.png',
    commonsFiles: [
      'Centers_for_Medicare_and_Medicaid_Services_logo.svg',
      'Centers_for_Medicare_and_Medicaid_Services_logo.png'
    ]
  },
  {
    id: 'fda',
    territoryName: 'Food and Drug Administration (FDA)',
    file: 'fda.png',
    commonsFiles: [
      'Logo_of_the_United_States_Food_and_Drug_Administration.svg',
      'US-FDA-Logo.svg',
      'Food_and_Drug_Administration_logo.svg'
    ]
  },
  {
    id: 'cdc',
    territoryName: 'Centers for Disease Control and Prevention (CDC)',
    file: 'cdc.png',
    commonsFiles: [
      'US_CDC_logo.svg',
      'Centers_for_Disease_Control_and_Prevention_logo.svg'
    ]
  },
  {
    id: 'nih',
    territoryName: 'National Institutes of Health (NIH)',
    file: 'nih.png',
    commonsFiles: [
      'NIH_2013_logo_vertical.svg',
      'NIH_Master_Logo_Vertical_2Color.png',
      'National_Institutes_of_Health_logo.svg'
    ]
  },
  {
    id: 'ihs',
    territoryName: 'Indian Health Service (IHS)',
    file: 'ihs.png',
    commonsFiles: [
      'Indian_Health_Service_Logo.svg',
      'Indian_Health_Service_seal.png'
    ]
  },
  {
    id: 'hhs',
    territoryName: 'U.S. Department of Health and Human Services (HHS)',
    file: 'hhs.png',
    commonsFiles: [
      'Seal_of_the_United_States_Department_of_Health_and_Human_Services.svg',
      'US_Department_of_Health_and_Human_Services_seal.svg'
    ]
  },
  {
    id: 'ssa',
    territoryName: 'Social Security Administration (SSA)',
    file: 'ssa.png',
    commonsFiles: [
      'US-SocialSecurityAdmin-Seal.svg',
      'Seal_of_the_United_States_Social_Security_Administration.svg'
    ]
  },

  // Vince Antonelli (5)
  {
    id: 'doe',
    territoryName: 'U.S. Department of Energy (DOE)',
    file: 'doe.png',
    commonsFiles: [
      'Seal_of_the_United_States_Department_of_Energy.svg',
      'US-DeptOfEnergy-Seal.svg'
    ]
  },
  {
    id: 'nasa',
    territoryName: 'National Aeronautics and Space Administration (NASA)',
    file: 'nasa.png',
    commonsFiles: [
      'NASA_logo.svg',
      'NASA_seal.svg'
    ]
  },
  {
    id: 'un',
    territoryName: 'United Nations (UN)',
    file: 'un.png',
    commonsFiles: [
      'Emblem_of_the_United_Nations.svg',
      'Emblem_of_the_United_Nations_(blue).svg'
    ]
  },
  {
    id: 'worldbank',
    territoryName: 'World Bank Group (World Bank)',
    file: 'worldbank.png',
    commonsFiles: [
      'World_Bank_Group_logo.svg',
      'World_Bank_logo.svg',
      'The_World_Bank_logo.svg'
    ],
    badgeFallback: { abbr: 'WBG', bg: '#002244', accent: '#009FDA' }
  },
  {
    id: 'imf',
    territoryName: 'International Monetary Fund (IMF)',
    file: 'imf.png',
    commonsFiles: [
      'IMF-Seal_ENG_RGB.svg',
      'International_Monetary_Fund_initials.png'
    ],
    badgeFallback: { abbr: 'IMF', bg: '#004C97', accent: '#60A5FA' }
  },

  // Alina Clark (13)
  {
    id: 'irs',
    territoryName: 'Internal Revenue Service (IRS)',
    file: 'irs.png',
    commonsFiles: [
      'Seal_of_the_Internal_Revenue_Service.svg',
      'Internal_Revenue_Service_logo.svg',
      'US-InternalRevenueService-Seal.svg'
    ]
  },
  {
    id: 'fhlb',
    territoryName: 'Federal Home Loan Banks (FHLBanks)',
    file: 'fhlb.png',
    commonsFiles: [
      'Federal_Home_Loan_Banks_logo.svg',
      'FHLBanks_logo.png',
      'Seal_of_the_Federal_Housing_Finance_Agency.svg'
    ],
    badgeFallback: { abbr: 'FHLB', bg: '#0F3D5E', accent: '#38BDF8' }
  },
  {
    id: 'gsa',
    territoryName: 'General Services Administration (GSA)',
    file: 'gsa.png',
    commonsFiles: [
      'US-GeneralServicesAdministration-Logo.svg',
      'GSA_Star_Mark.svg',
      'Seal_of_the_United_States_General_Services_Administration.svg'
    ]
  },
  {
    id: 'sec',
    territoryName: 'U.S. Securities and Exchange Commission (SEC)',
    file: 'sec.png',
    commonsFiles: [
      'Seal_of_the_United_States_Securities_and_Exchange_Commission.svg',
      'US-SEC-Seal.svg'
    ]
  },
  {
    id: 'ncua',
    territoryName: 'National Credit Union Administration (NCUA)',
    file: 'ncua.png',
    commonsFiles: [
      'NCUA_official_seal.svg',
      'US-NationalCreditUnionAdmin-Seal.svg'
    ]
  },
  {
    id: 'fdic',
    territoryName: 'Federal Deposit Insurance Corporation (FDIC)',
    file: 'fdic.png',
    commonsFiles: [
      'FDIC_logo.svg',
      'Seal_of_the_Federal_Deposit_Insurance_Corporation.svg',
      'US-FDIC-Seal.svg'
    ]
  },
  {
    id: 'fmcs',
    territoryName: 'Federal Mediation and Conciliation Service (FMCS)',
    file: 'fmcs.png',
    commonsFiles: [
      'Seal_of_the_Federal_Mediation_and_Conciliation_Service.svg',
      'US-FMCS-Seal.svg',
      'FMCS_logo.png'
    ],
    badgeFallback: { abbr: 'FMCS', bg: '#1E3A5F', accent: '#60A5FA' }
  },
  {
    id: 'pcaob',
    territoryName: 'Public Company Accounting Oversight Board (PCAOB)',
    file: 'pcaob.png',
    commonsFiles: [
      'Logo-pcaob.svg',
      '2020-PCAOB-Logo_2750X900.png'
    ],
    badgeFallback: { abbr: 'PCAOB', bg: '#102A43', accent: '#38BDF8' }
  },
  {
    id: 'msrb',
    territoryName: 'Municipal Securities Rulemaking Board (MSRB)',
    file: 'msrb.png',
    commonsFiles: [
      'MSRB_logo.svg',
      'Municipal_Securities_Rulemaking_Board_logo.svg',
      'MSRB_logo.png'
    ],
    badgeFallback: { abbr: 'MSRB', bg: '#1B365D', accent: '#38BDF8' }
  },
  {
    id: 'cfpb',
    territoryName: 'Consumer Financial Protection Bureau (CFPB)',
    file: 'cfpb.png',
    commonsFiles: [
      'Seal_of_the_Consumer_Financial_Protection_Bureau.svg',
      'CFPB_logo.svg',
      'Consumer_Financial_Protection_Bureau_logo.svg'
    ]
  },
  {
    id: 'rrb',
    territoryName: 'U.S. Railroad Retirement Board (RRB)',
    file: 'rrb.png',
    commonsFiles: [
      'US_Railroad_Retirement_Board_seal.svg',
      'US_RR_Retirement_Board_Seal_(2017).png'
    ],
    badgeFallback: { abbr: 'RRB', bg: '#1E3A8A', accent: '#93C5FD' }
  },
  {
    id: 'gao',
    territoryName: 'U.S. Government Accountability Office (GAO)',
    file: 'gao.png',
    commonsFiles: [
      'Seal_of_the_United_States_Government_Accountability_Office.svg',
      'US-GAO-Seal.svg',
      'GAO_Seal.svg'
    ]
  },
  {
    id: 'gpo',
    territoryName: 'U.S. Government Publishing Office (GPO)',
    file: 'gpo.png',
    commonsFiles: [
      'Government_Publishing_Office_seal.png',
      'Logo_of_the_United_States_Government_Publishing_Office.svg',
      'Seal_of_the_United_States_Government_Printing_Office.svg'
    ],
    badgeFallback: { abbr: 'GPO', bg: '#1E293B', accent: '#38BDF8' }
  },

  // Jackie Bruner (5)
  {
    id: 'usda',
    territoryName: 'U.S. Department of Agriculture (USDA)',
    file: 'usda.png',
    commonsFiles: [
      'Seal_of_the_U.S._Department_of_Agriculture.svg',
      'Logo_of_the_United_States_Department_of_Agriculture.svg'
    ]
  },
  {
    id: 'doi',
    territoryName: 'U.S. Department of the Interior (DOI)',
    file: 'doi.png',
    commonsFiles: [
      'Seal_of_the_United_States_Department_of_the_Interior.svg'
    ]
  },
  {
    id: 'neca',
    territoryName: 'National Exchange Carrier Association (NECA)',
    file: 'neca.png',
    commonsFiles: [
      'National_Exchange_Carrier_Association_logo.svg'
    ],
    badgeFallback: { abbr: 'NECA', bg: '#0C3559', accent: '#38BDF8' }
  },
  {
    id: 'fcc',
    territoryName: 'Federal Communications Commission (FCC)',
    file: 'fcc.png',
    commonsFiles: [
      'Seal_of_the_Federal_Communications_Commission.svg'
    ]
  },
  {
    id: 'fca',
    territoryName: 'Farm Credit Administration (FCA)',
    file: 'fca.png',
    commonsFiles: [
      'Seal_of_the_Farm_Credit_Administration.svg',
      'Farm_Credit_Administration_Seal_(USA).png'
    ]
  },

  // Ashtin Sack (3)
  {
    id: 'doj',
    territoryName: 'Department of Justice',
    file: 'doj.png',
    commonsFiles: [
      'Seal_of_the_United_States_Department_of_Justice.svg'
    ]
  },
  {
    id: 'frb',
    territoryName: 'Federal Reserve Board',
    file: 'frb.png',
    commonsFiles: [
      'Seal_of_the_United_States_Federal_Reserve_Board.svg',
      'Seal_of_the_United_States_Federal_Reserve_System.svg'
    ]
  },
  {
    id: 'dot',
    territoryName: 'Department of Transportation',
    file: 'dot.png',
    commonsFiles: [
      'Seal_of_the_United_States_Department_of_Transportation.svg'
    ]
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

export async function downloadAllAgencyLogos(): Promise<Record<string, string>> {
  const logosDir = path.join(process.cwd(), 'public', 'logos');
  await fs.mkdir(logosDir, { recursive: true });

  const resolvedMap: Record<string, string> = {};

  for (const spec of AGENCY_LOGO_SPECS) {
    let savedPath: string | null = null;

    for (const candidate of spec.commonsFiles) {
      try {
        const thumbUrl = await fetchWikimediaThumbUrl(candidate);
        if (!thumbUrl) continue;
        const imgRes = await fetch(thumbUrl, {
          headers: { 'User-Agent': 'OracleDailyBrief/1.0 (https://oracle.sleepyhollows.com)' }
        });
        if (!imgRes.ok) {
          console.warn(`  HTTP ${imgRes.status} downloading ${thumbUrl}`);
          continue;
        }
        const buf = Buffer.from(await imgRes.arrayBuffer());
        // Verify PNG magic header (89 50 4E 47)
        if (buf.length > 500 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
          await fs.writeFile(path.join(logosDir, spec.file), buf);
          savedPath = `/logos/${spec.file}`;
          console.log(`OK [PNG] ${spec.id} -> ${spec.file} (${buf.length} bytes, via ${candidate})`);
          break;
        }
      } catch (err) {
        console.warn(`  Error for ${candidate}:`, err);
      }
      // Small delay to be polite to Wikimedia API
      await new Promise((r) => setTimeout(r, 150));
    }

    if (!savedPath) {
      const fb = spec.badgeFallback || {
        abbr: spec.id.toUpperCase().slice(0, 5),
        bg: '#0F2942',
        accent: '#38BDF8'
      };
      const svgName = `${spec.id}.svg`;
      await fs.writeFile(path.join(logosDir, svgName), makeFallbackBadgeSvg(fb.abbr, fb.bg, fb.accent), 'utf-8');
      savedPath = `/logos/${svgName}`;
      console.log(`FALLBACK [SVG BADGE] ${spec.id} -> ${svgName}`);
    }

    resolvedMap[spec.territoryName] = savedPath;
  }

  return resolvedMap;
}

if (require.main === module) {
  downloadAllAgencyLogos()
    .then((m) => console.log('Finished downloading logos:', Object.keys(m).length))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
