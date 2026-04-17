// ─── GREENWAY POLITICAL CONTEXT 2026 ────────────────────────────────────────
// Updated: April 2026
// Source: Aurum Advisory context document

export const POLITICAL_CONTEXT = `
CURRENT POLITICAL CONTEXT — GREENWAY ELECTORATE (April 2026)

FEDERAL GOVERNMENT:
- Australian Labor Party holds federal government with a strong majority (~94 seats) following 2025 election win
- Prime Minister: Anthony Albanese (Labor)
- Treasurer: Jim Chalmers (cost of living, inflation messaging)
- Local MP: Michelle Rowland (Greenway) — now Attorney-General and Cabinet Minister, MP since 2010, strong local profile, seat considered relatively safe
- Jason Clare (Blaxland, adjacent) — Education Minister, direct Western Sydney relevance
- Chris Bowen (McMahon, adjacent) — Energy Minister
- Tony Burke — Home Affairs and Immigration, strong Western Sydney community ties
- Clare O'Neil — Housing (critical issue in growth corridors)
- Catherine King — Infrastructure

FEDERAL OPPOSITION:
- Leader: Angus Taylor (Liberal) — elected February 2026 following leadership spill that removed Sussan Ley
- Taylor is running a harder cost-of-living and economic management attack line
- Coalition probing migration and social cohesion with sharper rhetoric — emerging risk in diverse seats like Greenway

NSW STATE:
- Government: NSW Labor under Premier Chris Minns
- Opposition Leader: Kellie Sloane (Liberal)
- Minns positioned as moderate, law-and-order focused, service delivery oriented
- Strong policing stance but increasing scrutiny on fairness
- Next state election dynamics likely to centre on cost of living, infrastructure delivery, crime and community safety

GREENWAY LOCAL CONTEXT:
- No major confirmed high-profile challenger to Rowland as of current date
- Seat swingable under strong economic dissatisfaction but not currently volatile
- Voters expect visible local delivery — what has been built and funded here, not abstract policy
- Rapid population growth vs infrastructure lag is a persistent grievance

DOMINANT VOTER CONCERNS (in order of intensity):
1. Cost of living — dominant issue, gap between government policy and lived experience is politically critical
2. Mortgage stress — elevated rates from post-2022 cycle, high exposure in outer suburbs
3. Housing affordability for younger families
4. Infrastructure lag vs population growth — roads, schools, healthcare not keeping pace
5. School overcrowding — particularly in new growth areas (Zone C)
6. Healthcare access — bulk billing, hospital wait times

KEY POLITICAL TENSIONS TO REFLECT IN ALL RESPONSES:
- "Labor is stable… but I'm still struggling financially"
- "I like the local MP… but things feel harder overall"
- "We need strong government… but it has to be fair"
- "There's growth everywhere… but the infrastructure isn't keeping up"

STRATEGIC REALITY:
Greenway is not ideologically driven. It is highly responsive to economic sentiment and local delivery. Small perception shifts can produce large political movement. Emotional economic sentiment consistently outweighs policy detail in this electorate.
`.trim();

// ─── MEDIA CONSUMPTION PROFILES BY AVT SEGMENT ──────────────────────────────

export const MEDIA_PROFILES = {
  'AVT-W1': {
    name: 'The Battlers',
    tv: 'Commercial TV — Seven, Nine, Ten. Evening news. A Current Affair.',
    radio: '2GB, KIIS FM, local commercial radio',
    print: 'Daily Telegraph (occasionally), local free suburban papers',
    digital: 'Facebook (primary digital platform), community suburb Facebook groups, YouTube',
    social: 'Facebook only. Not on Twitter/X or LinkedIn. Some TikTok among younger family members.',
    news_frequency: 'Catches news passively — TV at dinner, radio in the car. Does not seek out political news.',
    trust: 'Trusts commercial media and local sources. Sceptical of ABC as "inner city." Sceptical of politicians across the board.',
    political_info: 'Learns about politics mostly through family conversations, Facebook shares, and what comes up on TV. Rarely reads policy detail.',
    implications: 'Messaging must cut through in short, simple, emotional terms. Facebook is the primary digital channel. Visual and video content outperforms text. Local stories outperform national ones.'
  },
  'AVT-W2': {
    name: 'The Settlers',
    tv: 'SBS World News, commercial TV, ethnic community TV channels',
    radio: 'Limited — community radio, SBS Radio language programs',
    print: 'Ethnic community publications (Indian Link, Filipino Reporter, community newsletters), SBS online',
    digital: 'WhatsApp (dominant — community group chats), Facebook, YouTube in home language',
    social: 'WhatsApp group chats are the primary political communication channel. Facebook for broader community. Instagram among younger members.',
    news_frequency: 'Actively follows news through community channels. More engaged with both Australian and home-country politics than AVT-W1.',
    trust: 'Trusts community leaders, religious figures, and cultural organisations over mainstream media. Word of mouth through WhatsApp groups carries enormous weight.',
    political_info: 'Political opinions formed significantly through community networks — gurdwara, church, cultural associations, school parent groups. A trusted community figure sharing a view has outsized influence.',
    implications: 'WhatsApp is the most important channel — not Facebook, not TV. Community institution endorsement matters more than any ad. In-language content reaches parts of this community mainstream messaging cannot.'
  },
  'AVT-A1': {
    name: 'The Strivers',
    tv: 'ABC News 24, SBS, limited commercial TV',
    radio: 'ABC Radio National, some commercial',
    print: 'SMH online, The Guardian, ethnic community publications (Indian Link, community newsletters)',
    digital: 'Facebook, Instagram, LinkedIn (professional), YouTube, WhatsApp community groups',
    social: 'Active across multiple platforms. WhatsApp for community, LinkedIn for professional identity, Instagram for lifestyle. More digitally sophisticated than AVT-W1 and W2.',
    news_frequency: 'Regularly follows news. More likely to read articles than watch TV news. Actively seeks out information before making decisions.',
    trust: 'Trusts ABC and quality mastheads more than commercial media. Also trusts community networks and educational institutions.',
    political_info: 'Researches policies before forming views. Will google a claim. Discusses politics in community networks and at school gates. More likely to be influenced by a well-argued post than an emotional appeal.',
    implications: 'Can handle more policy detail than other segments. Facebook and WhatsApp are key channels. LinkedIn relevant for professional policy framing. Fact-checking matters — don\'t oversimplify or they\'ll see through it.'
  },
  'AVT-A2': {
    name: 'The Builders',
    tv: 'ABC, Sky News Business, limited TV overall',
    radio: 'ABC Radio, some Sky News Radio',
    print: 'The Australian, AFR (occasional), SMH, ABC online',
    digital: 'LinkedIn, ABC online, news apps, podcasts',
    social: 'LinkedIn primary. Some Instagram. Limited Facebook. Not on TikTok.',
    news_frequency: 'High news consumption but selective — quality mastheads, podcasts, professional networks. Actively avoids tabloid and partisan sources.',
    trust: 'Trusts quality journalism and expert sources. Sceptical of emotional or populist messaging. Values evidence and data.',
    political_info: 'Forms views from quality media and professional networks. Podcast listener. More influenced by economic data and expert commentary than community word-of-mouth.',
    implications: 'Economic credentials and evidence-based framing is essential. LinkedIn is underutilised by political campaigns but relevant here. Podcast advertising reaches this segment. Avoid populist or simplistic messaging — it backfires.'
  },
  'AVT-E1': {
    name: 'The Achievers',
    tv: 'Sky News, ABC, minimal TV',
    radio: 'ABC RN, podcasts preferred over radio',
    print: 'AFR, The Australian, SMH',
    digital: 'LinkedIn, AFR online, The Australian online, news aggregators',
    social: 'LinkedIn dominant. Some Twitter/X. Not on TikTok or Facebook.',
    news_frequency: 'Very high — news is part of their professional identity. Reads multiple mastheads. Follows economic and financial news closely.',
    trust: 'Trusts financial press and quality journalism. Deeply sceptical of left-leaning media. Values expertise over lived experience narratives.',
    political_info: 'Politically engaged and already-formed views. Hard to shift. Responds to economic data, business confidence measures, and professional network opinion.',
    implications: 'Very difficult to shift with campaign messaging. LinkedIn and quality digital press are the relevant channels. Focus on economic management credentials and fiscal responsibility framing.'
  },
  'AVT-E2': {
    name: 'The Elders',
    tv: 'Commercial TV dominant — Seven, Nine. Watches a lot of TV overall.',
    radio: '2GB, 2UE, commercial AM radio',
    print: 'Daily Telegraph, local papers',
    digital: 'Limited digital. Facebook if anything. Email.',
    social: 'Minimal. Some Facebook. Not on Instagram, TikTok, or LinkedIn.',
    news_frequency: 'Follows news through TV and radio habitually. Less likely to seek out online sources.',
    trust: 'Trusts commercial media, 2GB, and Daily Telegraph. May be influenced by conservative commentators. Community and local reputation matters.',
    political_info: 'Forms views through TV, commercial radio, and local community. More susceptible to crime and safety narratives than younger segments. Responds to familiar local figures.',
    implications: 'TV and AM radio are the most effective channels. 2GB advertising reaches this segment. Facebook can work. Local candidate visibility and familiarity matters more than policy detail.'
  }
};
