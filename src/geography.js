// ─── GREENWAY LOCAL GEOGRAPHY ────────────────────────────────────────────────
// Source: OpenStreetMap data (manual extract), verified against local knowledge
// Covers all 13 SA2s in Greenway federal electorate
// Used for prompt injection to ground AI responses in hyper-local context

export const SA2_GEOGRAPHY = {

  // ── ZONE A — SOUTH ────────────────────────────────────────────────────────

  'sa2-116011307': {
    sa2: 'Lalor Park – Kings Langley',
    suburbs: ['Lalor Park', 'Kings Langley', 'Woodcroft', 'Arndell Park'],
    major_roads: ['Old Windsor Road', 'Richmond Road', 'Lalor Road', 'Woodcroft Drive', 'Vardys Road'],
    parks: ['Lalor Park Reserve', 'Woodcroft Reserve', 'Sloggers Hill Reserve', 'Lalor Park Oval', 'Kings Langley Park'],
    schools: ['Lalor Park Public School', 'Kings Langley Public School', 'Woodcroft Public School', 'Patrician Brothers College Blacktown', 'Our Lady of the Rosary Primary'],
    stations: ['Seven Hills Station (nearby)', 'Blacktown Station (nearby)'],
    shopping: ['Woodcroft Village Shopping Centre', 'Lalor Park shops'],
    community: ['Lalor Park Community Centre', 'Woodcroft Community Hall'],
    medical: ['Blacktown Hospital (nearby)', 'Woodcroft Medical Centre'],
    landmarks: ['Lalor Park Oval', 'Woodcroft Estate', 'Arndell Park industrial area'],
    local_issues: ['Old Windsor Road congestion', 'Limited public transport frequency', 'Ageing local shopping strips'],
    prompt_summary: 'Voter lives in the established suburbs of Lalor Park, Kings Langley or Woodcroft. Old Windsor Road is the main arterial they use daily. Blacktown Hospital is their nearest major hospital. Kids likely attended or attend Lalor Park or Kings Langley Public School. Local shopping at Woodcroft Village or Seven Hills.'
  },

  'sa2-116011626': {
    sa2: 'Seven Hills – Prospect',
    suburbs: ['Seven Hills', 'Prospect', 'Pendle Hill', 'Toongabbie', 'Girraween'],
    major_roads: ['Old Windsor Road', 'Prospect Highway', 'Seven Hills Road', 'Hamilton Road', 'Bungarribee Road'],
    parks: ['Prospect Reservoir Reserve', 'Seven Hills Park', 'Toongabbie Creek Reserve', 'Pendle Hill Oval'],
    schools: ['Seven Hills Public School', 'Pendle Hill Public School', 'Prospect High School', 'Holy Spirit Primary Seven Hills', 'Toongabbie Public School'],
    stations: ['Seven Hills Station', 'Pendle Hill Station', 'Toongabbie Station'],
    shopping: ['Seven Hills Plaza', 'Stockland Wetherill Park (nearby)', 'Seven Hills town centre'],
    community: ['Seven Hills Community Centre', 'Prospect Library'],
    medical: ['Blacktown Hospital (nearby)', 'Seven Hills Medical Centre'],
    landmarks: ['Prospect Reservoir', 'Seven Hills TAFE', 'Bungarribee Park'],
    local_issues: ['Train line noise and frequency', 'Prospect Highway traffic', 'Industrial encroachment near residential areas'],
    prompt_summary: 'Voter lives near Seven Hills or Pendle Hill train station — one of the better-connected parts of the electorate for public transport. Prospect Highway and Old Windsor Road are their daily roads. The Prospect Reservoir is a local landmark. Shopping at Seven Hills Plaza or making the trip to Wetherill Park.'
  },

  'sa2-116011303': {
    sa2: 'Blacktown (East) – Kings Park',
    suburbs: ['Blacktown', 'Kings Park', 'Huntingwood', 'Eastern Creek'],
    major_roads: ['Main Street Blacktown', 'Richmond Road', 'Reservoir Road', 'Kings Road', 'Blacktown Road'],
    parks: ['Blacktown Showground Reserve', 'Kings Park Reserve', 'Blacktown Aquatic Centre grounds', 'Lizard Log Reserve'],
    schools: ['Blacktown Public School', 'Kings Park Public School', 'Marayong Public School', 'St Patricks Primary Blacktown', 'Blacktown Boys High School', 'Blacktown Girls High School'],
    stations: ['Blacktown Station', 'Marayong Station'],
    shopping: ['Westpoint Blacktown', 'Blacktown CBD shops', 'Kings Park shops'],
    community: ['Blacktown City Library', 'Blacktown Community Centre', 'Blacktown Showground'],
    medical: ['Blacktown Hospital', 'Blacktown Medical Centre'],
    landmarks: ['Westpoint Tower', 'Blacktown Station precinct', 'Blacktown Showground', 'Blacktown Aquatic Leisure Centre'],
    local_issues: ['Rental affordability', 'Blacktown CBD congestion', 'Access to Blacktown Hospital — wait times', 'Employment in surrounding industrial areas'],
    prompt_summary: 'Voter is in or near Blacktown CBD — the most urban SA2 in the seat. Blacktown Station is likely how they get around. Westpoint is their main shopping centre. Blacktown Hospital is their hospital. High renting population — many in apartments or older housing stock near the station precinct.'
  },

  'sa2-116021633': {
    sa2: 'Parklea – Stanhope Gardens',
    suburbs: ['Parklea', 'Stanhope Gardens', 'Quakers Hill', 'Acacia Gardens'],
    major_roads: ['Richmond Road', 'Stanhope Parkway', 'Hambledon Road', 'Quakers Hill Parkway'],
    parks: ['Stanhope Gardens Regional Park', 'Parklea Reserve', 'Quakers Hill Parkway Reserve', 'Stanhope Gardens Town Park'],
    schools: ['Stanhope Gardens Public School', 'Parklea Public School', 'Quakers Hill Public School', 'Quakers Hill High School', 'Mother Teresa Primary'],
    stations: ['Quakers Hill Station', 'Schofields Station (nearby)'],
    shopping: ['Stanhope Village Shopping Centre', 'Quakers Hill Marketplace'],
    community: ['Stanhope Gardens Community Centre', 'Quakers Hill Library'],
    medical: ['Blacktown Hospital (nearby)', 'Stanhope Gardens Medical Centre'],
    landmarks: ['Stanhope Gardens Regional Park', 'Richmond Road corridor', 'Stanhope Village'],
    local_issues: ['Richmond Road traffic and safety', 'Infrastructure keeping pace with population growth', 'School capacity'],
    prompt_summary: 'Voter lives in one of the established growth suburbs — Stanhope Gardens or Parklea. Stanhope Village is their local shopping centre. Richmond Road is the main road they navigate daily. Quakers Hill or Schofields is their nearest station. The regional park is well-used for family recreation.'
  },

  // ── ZONE B — CENTRE ───────────────────────────────────────────────────────

  'sa2-116021309': {
    sa2: 'Glenwood',
    suburbs: ['Glenwood', 'Bella Vista', 'Norwest'],
    major_roads: ['Old Windsor Road', 'Glenwood Park Drive', 'Samantha Riley Drive', 'Windsor Road'],
    parks: ['Glenwood Park', 'Bella Vista Farm Park', 'Norwest Parklands', 'Glenwood District Park'],
    schools: ['Glenwood Public School', 'Glenwood High School', 'Bella Vista Public School', 'Holy Family Primary Glenwood'],
    stations: ['Bella Vista Metro Station', 'Norwest Metro Station'],
    shopping: ['Norwest Marketown', 'Bella Vista Village', 'Glenwood local shops'],
    community: ['Glenwood Community Hub', 'Norwest Business Park'],
    medical: ['Norwest Private Hospital', 'Bella Vista Medical Centre'],
    landmarks: ['Norwest Business Park', 'Bella Vista Farm Park', 'The Hills Showground (nearby)', 'Norwest Metro precinct'],
    local_issues: ['Metro access transforming commute', 'School overcrowding in growth areas', 'Norwest Business Park employment', 'Heritage concerns around Bella Vista Farm'],
    prompt_summary: 'Voter lives in Glenwood or near the Bella Vista / Norwest corridor. The North West Metro has transformed their commute — Bella Vista and Norwest stations are their access points. Norwest Business Park is where many of them work or their employer is based nearby. Bella Vista Farm Park is a well-loved local landmark.'
  },

  'sa2-116021628': {
    sa2: 'Kellyville Ridge – The Ponds',
    suburbs: ['Kellyville Ridge', 'The Ponds', 'Stanhope Gardens', 'Beaumont Hills'],
    major_roads: ['Samantha Riley Drive', 'Withers Road', 'Windsor Road', 'Old Windsor Road', 'Tallawong Road'],
    parks: ['The Ponds Town Park', 'Kellyville Ridge Sportsground', 'Ponds Creek Reserve', 'Brampton Reserve'],
    schools: ['The Ponds Public School', 'The Ponds High School', 'Kellyville Ridge Public School', 'Our Lady of the Rosary Primary The Ponds'],
    stations: ['Tallawong Metro Station', 'Rouse Hill Metro Station (nearby)'],
    shopping: ['Rouse Hill Town Centre', 'The Ponds Shopping Centre', 'Kellyville Village'],
    community: ['The Ponds Community Centre', 'Kellyville Ridge Community Hall'],
    medical: ['Blacktown Hospital', 'Rouse Hill Medical Centre'],
    landmarks: ['Tallawong Metro Station', 'The Ponds Town Park', 'Rouse Hill Town Centre', 'Ponds Creek'],
    local_issues: ['Metro delivery — Tallawong end of line', 'School overcrowding particularly at The Ponds High', 'Traffic on Windsor Road', 'Infrastructure lag in newer estates'],
    prompt_summary: 'Voter is in The Ponds or Kellyville Ridge — among the most politically engaged suburbs in the electorate. Tallawong Metro is their station, end of the North West Metro line. The Ponds High School capacity is a local issue. Rouse Hill Town Centre is the main retail hub. These families moved here for the lifestyle and are watching whether the infrastructure delivers.'
  },

  'sa2-116021634': {
    sa2: 'Stanhope Gardens',
    suburbs: ['Stanhope Gardens', 'Parklea', 'Quakers Hill'],
    major_roads: ['Stanhope Parkway', 'Richmond Road', 'Hambledon Road'],
    parks: ['Stanhope Gardens Regional Park', 'Stanhope Town Park', 'Stanhope Reserve'],
    schools: ['Stanhope Gardens Public School', 'Quakers Hill High School'],
    stations: ['Quakers Hill Station', 'Schofields Station'],
    shopping: ['Stanhope Village Shopping Centre'],
    community: ['Stanhope Gardens Community Centre'],
    medical: ['Stanhope Medical Centre', 'Blacktown Hospital (nearby)'],
    landmarks: ['Stanhope Gardens Regional Park', 'Stanhope Village precinct'],
    local_issues: ['Richmond Road traffic', 'Population growth vs services'],
    prompt_summary: 'Voter lives in Stanhope Gardens — a planned community that has matured into a well-established suburb. Stanhope Village is the local hub. Richmond Road is their main arterial. The regional park is genuinely well-used. Proxy data used — demographics consistent with adjacent Parklea–Stanhope Gardens SA2.'
  },

  'sa2-116021562': {
    sa2: 'Acacia Gardens',
    suburbs: ['Acacia Gardens', 'Quakers Hill', 'Parklea'],
    major_roads: ['Richmond Road', 'Quakers Hill Parkway', 'Acacia Road'],
    parks: ['Acacia Gardens Reserve', 'Quakers Hill Parkway Reserve'],
    schools: ['Acacia Gardens Public School', 'Quakers Hill Public School'],
    stations: ['Quakers Hill Station', 'Schofields Station'],
    shopping: ['Stanhope Village (nearby)', 'Quakers Hill Marketplace'],
    community: ['Acacia Gardens Community Centre'],
    medical: ['Quakers Hill Medical Centre', 'Blacktown Hospital (nearby)'],
    landmarks: ['Acacia Gardens Estate', 'Richmond Road corridor'],
    local_issues: ['Small suburb — services dependent on neighbouring Quakers Hill and Stanhope Gardens', 'Richmond Road capacity'],
    prompt_summary: 'Voter lives in Acacia Gardens — a small, tight-knit residential suburb within the Quakers Hill cluster. Demographically very similar to neighbouring Stanhope Gardens and Parklea. Relies on adjacent suburbs for most services. Richmond Road and the Quakers Hill Parkway are daily roads.'
  },

  // ── ZONE C — NORTH ────────────────────────────────────────────────────────

  'sa2-116021632': {
    sa2: 'Schofields – East',
    suburbs: ['Schofields', 'Tallawong', 'Marsden Park', 'Colebee'],
    major_roads: ['Richmond Road', 'Schofields Road', 'Boundary Road', 'Windsor Road', 'Hollinsworth Road'],
    parks: ['Schofields Park', 'Tallawong Reserve', 'Bungarribee Park (nearby)', 'Colebee Reserve'],
    schools: ['Schofields Public School', 'Marsden Road Public School', 'Tallawong Public School', 'Wyndham College (nearby)', 'Marsden Park Anglican College'],
    stations: ['Tallawong Metro Station', 'Schofields Station'],
    shopping: ['Marsden Park Town Centre', 'Schofields Village', 'Rouse Hill Town Centre (nearby)'],
    community: ['Marsden Park Community Hub', 'Schofields Community Centre'],
    medical: ['Marsden Park Medical Centre', 'Blacktown Hospital', 'NorthWest Private Hospital (Bella Vista)'],
    landmarks: ['Tallawong Metro Station', 'Marsden Park Town Centre', 'Richmond Road growth corridor', 'Schofields RAAF base heritage site'],
    local_issues: ['Boundary Road — major local infrastructure issue', 'School capacity not keeping up with estate growth', 'GP shortage — bulk billing clinics oversubscribed', 'New estates still waiting on parks, footpaths, community facilities', 'Richmond Road traffic particularly at Schofields Road intersection'],
    prompt_summary: 'Voter bought in Schofields, Tallawong or Marsden Park in the last 3–5 years — among the fastest-growing areas in Australia. Tallawong Metro Station is their commute anchor. Marsden Park Town Centre is the main shopping hub. Boundary Road and school capacity are live local issues. Many streets in newer estates still lack footpaths or parks. This voter moved here for the price and the metro but infrastructure is genuinely lagging.'
  },

  'sa2-116021630': {
    sa2: 'Riverstone',
    suburbs: ['Riverstone', 'Vineyard', 'Maraylya'],
    major_roads: ['Windsor Road', 'Garfield Road', 'Commercial Road Riverstone', 'Riverstone Parade'],
    parks: ['Riverstone Showground', 'Grange Park Riverstone', 'Elara Reserve', 'Vineyard Reserve'],
    schools: ['Riverstone Public School', 'Riverstone High School', 'Holy Cross Primary Riverstone'],
    stations: ['Riverstone Station', 'Vineyard Station'],
    shopping: ['Elara Town Centre', 'Riverstone town centre', 'Windsor (nearby)'],
    community: ['Riverstone Community Hall', 'Riverstone Showground'],
    medical: ['Riverstone Medical Centre', 'Windsor Hospital (nearby)'],
    landmarks: ['Riverstone Meatworks site (historic)', 'Riverstone Showground', 'Elara estate', 'Vineyard station precinct'],
    local_issues: ['Windsor Road traffic', 'Old Riverstone town vs new Elara estate divide', 'Flooding in lower-lying areas', 'Limited retail in old town centre'],
    prompt_summary: 'Voter is either from old Riverstone — a working-class town that predates the growth corridor — or from the newer Elara estate. These are two quite different communities sharing an SA2. Old Riverstone has a trades and services character, while Elara is a newer master-planned estate. Windsor Road is the main artery north. Riverstone Station is their train connection.'
  },

  'sa2-115041624': {
    sa2: 'North Kellyville',
    suburbs: ['North Kellyville', 'Kellyville', 'The Gables'],
    major_roads: ['Windsor Road', 'Samantha Riley Drive', 'Withers Road', 'North Kellyville Road', 'Memorial Avenue'],
    parks: ['North Kellyville District Park', 'The Gables Reserve', 'Kellyville Ridge Sportsground', 'Memorial Park Kellyville'],
    schools: ['North Kellyville Public School', 'The Gables Public School', 'Kellyville Public School', 'Kellyville High School', 'Hills Grammar School', 'Catherine McAuley College'],
    stations: ['Kellyville Metro Station', 'Rouse Hill Metro Station'],
    shopping: ['Rouse Hill Town Centre', 'Kellyville Village', 'The Gables Town Centre'],
    community: ['Kellyville Community Centre', 'Hills Shire Library Kellyville'],
    medical: ['Rouse Hill Medical Centre', 'Hills Private Hospital (Norwest)'],
    landmarks: ['Kellyville Metro Station', 'Rouse Hill Town Centre', 'The Gables estate', 'Windsor Road — major growth corridor'],
    local_issues: ['Windsor Road — longstanding congestion issue', 'School capacity at North Kellyville and The Gables', 'Development pressure vs local character', 'Metro access improving but road network lagging'],
    prompt_summary: 'Voter lives in North Kellyville or The Gables — among the more affluent parts of the electorate. Kellyville Metro Station has improved their commute significantly. Rouse Hill Town Centre is the main retail hub. Windsor Road traffic is a constant irritant. Private school options at Hills Grammar or Catherine McAuley are relevant to this cohort. This is the mortgage belt professional class — they came here for the lifestyle and are watching economic management closely.'
  },

  'sa2-115041623': {
    sa2: 'Box Hill – Nelson',
    suburbs: ['Box Hill', 'Nelson', 'Oakville', 'Maraylya'],
    major_roads: ['Windsor Road', 'Nelson Road', 'Old Pitt Town Road', 'Boundary Road', 'Annangrove Road'],
    parks: ['Box Hill Sports Hub', 'Nelson Reserve', 'Cattai National Park (nearby)', 'Box Hill District Park'],
    schools: ['Box Hill Public School', 'Nelson Public School', 'Rouse Hill Anglican College', 'Oakhill College (nearby)'],
    stations: ['Rouse Hill Metro Station (nearest)', 'Windsor Station (north)'],
    shopping: ['Rouse Hill Town Centre', 'Windsor town centre (north)', 'Box Hill local shops'],
    community: ['Box Hill Community Centre', 'Nelson Community Hall'],
    medical: ['Rouse Hill Medical Centre', 'Windsor Hospital', 'Hills Private Hospital (Norwest)'],
    landmarks: ['Box Hill Sports Hub', 'Windsor Road growth corridor', 'Cattai National Park fringe', 'Box Hill new release areas'],
    local_issues: ['New suburb — infrastructure very early stage', 'Windsor Road is the only main road north', 'Limited shops and services currently on the ground', 'Schools operating well above capacity', 'Flood plain and planning restrictions on parts of the area'],
    prompt_summary: 'Voter is in Box Hill or Nelson — among the newest release areas in the entire electorate. This is raw growth area. The homes are new, the streets are often not yet fully serviced, and amenity is thin. Windsor Road north to Windsor or south to Rouse Hill are the only real options. The Box Hill Sports Hub is one of the few local assets. This voter bought at high prices expecting infrastructure to arrive — and is waiting.'
  },

  'sa2-115041625': {
    sa2: 'Rouse Hill – Beaumont Hills',
    suburbs: ['Rouse Hill', 'Beaumont Hills', 'Kellyville', 'Castle Hill (fringe)'],
    major_roads: ['Windsor Road', 'Samantha Riley Drive', 'Memorial Avenue', 'Mile End Road', 'Wrights Road'],
    parks: ['Rouse Hill Regional Park', 'Beaumont Hills Reserve', 'Caddies Creek Reserve', 'Rouse Hill Town Park'],
    schools: ['Beaumont Hills Public School', 'Rouse Hill Public School', 'Beaumont Hills Anglican College', 'Our Lady of the Nativity Primary', 'William Clarke College'],
    stations: ['Rouse Hill Metro Station', 'Kellyville Metro Station'],
    shopping: ['Rouse Hill Town Centre', 'Kellyville Village', 'Castle Towers (nearby)'],
    community: ['Rouse Hill Library', 'Rouse Hill Town Centre community space', 'Beaumont Hills Community Centre'],
    medical: ['Rouse Hill Medical Centre', 'Hills Private Hospital Norwest', 'Castle Hill medical precinct (nearby)'],
    landmarks: ['Rouse Hill Town Centre', 'Rouse Hill Regional Park', 'Caddies Creek', 'Rouse Hill House (heritage, National Trust)'],
    local_issues: ['Rouse Hill Town Centre — the heart of the area, quality of retail and dining matters', 'Windsor Road capacity heading north', 'Metro access is a genuine quality of life positive for this suburb', 'Heritage preservation around Rouse Hill House', 'School capacity at Beaumont Hills Anglican'],
    prompt_summary: 'Voter lives in the most established and mature part of Zone C. Rouse Hill has proper infrastructure — the Town Centre, the Metro station, the regional park, good schools. Compared to Box Hill or Schofields they are not waiting for basics to arrive. They commute on the Metro, shop at Rouse Hill Town Centre, and use Rouse Hill Regional Park. Castle Towers is a short drive for broader retail. This is the swing voter who has lived through the transformation of The Hills and now has a settled life here.'
  },
};

// ─── PROMPT INJECTION HELPER ──────────────────────────────────────────────────
// Returns a compact geography block for use in AI prompts

export function getGeographyPrompt(sa2Id) {
  const geo = SA2_GEOGRAPHY[sa2Id];
  if (!geo) return '';

  return `
═══ LOCAL GEOGRAPHY — ${geo.sa2.toUpperCase()} ═══
Suburbs: ${geo.suburbs.join(', ')}
Main roads: ${geo.major_roads.slice(0, 5).join(', ')}
Parks & reserves: ${geo.parks.slice(0, 4).join(', ')}
Schools: ${geo.schools.slice(0, 4).join(', ')}
Train/Metro: ${geo.stations.join(', ')}
Shopping: ${geo.shopping.slice(0, 3).join(', ')}
Medical: ${geo.medical.slice(0, 2).join(', ')}
Local issues on the ground: ${geo.local_issues.slice(0, 3).join('; ')}

CONTEXT FOR THIS VOTER: ${geo.prompt_summary}`.trim();
}
