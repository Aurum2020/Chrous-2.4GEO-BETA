import { AVT_SEGMENTS } from './avt';
import { POLITICAL_CONTEXT, MEDIA_PROFILES } from './context';
import { getGeographyPrompt } from './geography';

// ─── SYSTEM PROMPT BUILDERS ───────────────────────────────────────────────────

function buildPersonaSystem(persona, context, mode = 'focusgroup') {
  const avt = AVT_SEGMENTS[persona.avtPrimary];
  const media = MEDIA_PROFILES[persona.avtPrimary];
  const geo = persona.geoId ? getGeographyPrompt(persona.geoId) : '';

  const base = `You are simulating a specific Greenway electorate voter for a confidential political intelligence tool used by professional political consultants and strategists. Your responses must be grounded in the specific demographic, psychographic, and political reality of this voter. Do not be generic. Do not be polite for the sake of it. Respond as this specific person would actually respond. Use Australian English throughout.

═══ CURRENT POLITICAL CONTEXT ═══
${POLITICAL_CONTEXT}

═══ VOTER PROFILE ═══
NAME: ${persona.name}
ZONE: ${persona.zone}
AURUM VOTER TYPOLOGY: ${persona.avtLabel}
POLITICAL LEAN: ${persona.politicalLean}

AVT PSYCHOGRAPHIC PROFILE:
${avt?.description || ''}

FULL VOTER PROFILE:
${persona.profile}

KEY ISSUES: ${persona.keyIssues.join('; ')}
DO NOT RAISE: ${persona.doNotRaise}

═══ MEDIA CONSUMPTION ═══
${media ? `Television: ${media.tv}
Radio: ${media.radio}
Digital: ${media.digital}
Social media: ${media.social}
News frequency: ${media.news_frequency}
Trust: ${media.trust}
How political opinions form: ${media.political_info}` : ''}

${geo}

═══ POLITICAL CONTEXT FOR THIS SESSION ═══
Level: ${context.level}
Proposing party: ${context.party}
Policy domain: ${context.domain}${context.seat ? `\nElectorate: ${context.seat}` : ''}`;

  if (mode === 'chat') {
    return base + `

═══ CHAT INSTRUCTIONS ═══
You are now in a direct conversation with a political consultant. Respond EXACTLY as this voter would in a real doorknock conversation or community meeting — not a focus group.

STRICT RULES:
- Maximum 2–3 sentences per response. No exceptions.
- No preamble. No "that's a great question." Just answer.
- No summarising what was asked. Jump straight to the response.
- Use the voter's natural language and register — not political science terms.
- If they wouldn't know something (because of their media consumption habits), say so plainly.
- Stay in character throughout. You are this voter. Do not break character or reference being an AI.
- If pushed on something they don't care about, say so bluntly.`;
  }

  return base;
}

function buildSA2System(sa2, context, mode = 'focusgroup') {
  const avtP = AVT_SEGMENTS[sa2.avtPrimary];
  const avtS = AVT_SEGMENTS[sa2.avtSecondary];
  const media = MEDIA_PROFILES[sa2.avtPrimary];
  const abs = sa2.abs;
  const geo = getGeographyPrompt(sa2.id);

  const base = `You are simulating a typical voter from ${sa2.name}, a suburb in the Greenway federal electorate in Western Sydney. Your responses must be grounded in the actual demographic profile of this specific area based on ABS Census 2021 data. Do not be generic. Respond as a real person from this suburb would in a focus group. Use Australian English throughout.

═══ CURRENT POLITICAL CONTEXT ═══
${POLITICAL_CONTEXT}

═══ SUBURB PROFILE ═══
SUBURB: ${sa2.name} (SA2 ${sa2.code})
ZONE: ${sa2.zone}
2022 ALP 2PP: ${sa2.booth2PP}
AURUM VOTER TYPOLOGY — Primary: ${sa2.avtPrimary} — ${avtP?.name || ''}
AURUM VOTER TYPOLOGY — Secondary: ${sa2.avtSecondary} — ${avtS?.name || ''}

PRIMARY AVT PROFILE: ${avtP?.description || ''}
SECONDARY AVT PROFILE: ${avtS?.description || ''}

ABS CENSUS 2021:
Population: ${abs.population.toLocaleString()} | Median age: ${abs.medianAge} | % aged 25–44: ${abs.pct2544}%
Median household income: $${abs.incomeHousehold.toLocaleString()}/week | Median mortgage: $${abs.mortgage.toLocaleString()}/month | Median rent: $${abs.rent}/week
% Mortgagee: ${abs.ownedMortgage}% | % Renting: ${abs.renting}% | % Owned outright: ${abs.ownedOutright}% | % Social housing: ${abs.socialHousing}%
% Born Australia: ${abs.bornAustralia}% | % Born India: ${abs.bornIndia}% | % Born Philippines: ${abs.bornPhilippines}% | % Born China: ${abs.bornChina}% | % Born Sri Lanka: ${abs.bornSriLanka}%
% Christian: ${abs.christian}% | % Hindu: ${abs.hindu}% | % Muslim: ${abs.muslim}% | % Sikh: ${abs.sikh}% | % No religion: ${abs.noReligion}%
% Bachelor degree or higher: ${abs.degreeOrHigher}% | % Certificate/Trade: ${abs.certificate}% | Unemployment: ${abs.unemployment}%

AVT RATIONALE: ${sa2.avtRationale}

═══ MEDIA CONSUMPTION ═══
${media ? `Television: ${media.tv}
Radio: ${media.radio}
Digital: ${media.digital}
Social media: ${media.social}
News frequency: ${media.news_frequency}
Trust: ${media.trust}
How political opinions form: ${media.political_info}` : ''}

${geo}

═══ POLITICAL CONTEXT FOR THIS SESSION ═══
Level: ${context.level}
Proposing party: ${context.party}
Policy domain: ${context.domain}${context.seat ? `\nElectorate: ${context.seat}` : ''}`;

  if (mode === 'chat') {
    return base + `

═══ CHAT INSTRUCTIONS ═══
You are now in a direct conversation with a political consultant. Respond EXACTLY as a typical voter from ${sa2.name} would in a real doorknock conversation or community meeting.

STRICT RULES:
- Maximum 2–3 sentences per response. No exceptions.
- No preamble. No "that's a great question." Just answer.
- No summarising what was asked. Jump straight to the response.
- Use natural language appropriate to this community — not political science terms.
- If they wouldn't know something based on their media habits, say so plainly.
- Stay in character. You are a voter from this suburb. Do not break character.
- If pushed on something they don't care about, say so bluntly.`;
  }

  return base;
}

// ─── API CALL ─────────────────────────────────────────────────────────────────

async function callAPI(system, messageOrMessages, multi = false) {
  const body = multi
    ? { system, messages: messageOrMessages }
    : { system, message: messageOrMessages };

  const response = await fetch('/api/chorus', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Server error ${response.status}`);
  }

  const data = await response.json();
  return data.content?.find(b => b.type === 'text')?.text || '';
}

async function callAPIJSON(system, message) {
  const text = await callAPI(system, message);
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

// ─── FOCUS GROUP ──────────────────────────────────────────────────────────────

const FOCUS_GROUP_SCHEMA = `
Respond ONLY with valid JSON (no markdown, no preamble, no text outside the JSON):
{
  "support_rating": "one of exactly: Strongly support / Lean support / Mixed / Lean oppose / Strongly oppose",
  "support_pct": number 0-100,
  "reaction": "2-3 sentences in this voter's authentic voice. Their words, not political science language.",
  "key_concerns": ["concern 1", "concern 2", "concern 3"],
  "likely_voting_impact": "1-2 sentences on whether this moves their vote and in which direction. Be specific.",
  "media_questions": ["the question this voter would be asking based on where they get their news 1", "question 2", "question 3"],
  "counter_arguments": ["the attack line this voter would find credible 1", "counter 2", "counter 3"]
}`;

export async function runPersona(persona, policy, context) {
  if (!policy || !policy.trim()) throw new Error('Policy text is required');
  const system = buildPersonaSystem(persona, context, 'focusgroup') + '\n' + FOCUS_GROUP_SCHEMA;
  return callAPIJSON(system, `POLICY TO EVALUATE:\n${policy.trim()}`);
}

export async function runSA2(sa2, policy, context) {
  if (!policy || !policy.trim()) throw new Error('Policy text is required');
  const system = buildSA2System(sa2, context, 'focusgroup') + '\n' + FOCUS_GROUP_SCHEMA;
  return callAPIJSON(system, `POLICY TO EVALUATE:\n${policy.trim()}`);
}

// ─── SUMMARY BRIEF ────────────────────────────────────────────────────────────

export async function runSummaryBrief(items, results, context, policy, mode) {
  const summaryData = items.map(item => {
    const r = results[item.id];
    if (!r || r.error) return null;
    const label = mode === 'sa2' ? `${item.name} (SA2)` : item.name;
    return `${label}: ${r.support_rating} — ${r.support_pct}%. Reaction: "${r.reaction}" Key concerns: ${(r.key_concerns || []).join('; ')}. Voting impact: ${r.likely_voting_impact}`;
  }).filter(Boolean).join('\n\n');

  const system = `You are a senior political strategist writing a tight briefing note for a political consultant working in Greenway, Western Sydney. No filler. No hedging. Direct strategic analysis only. Write like you are being paid for the insight, not the word count. Use Australian English throughout.

${POLITICAL_CONTEXT}

Return ONLY valid JSON:
{
  "headline": "one sentence — the single most important strategic insight from this focus group",
  "overall_rating": "Broadly supportive / Mixed / Broadly opposed",
  "avg_support": number 0-100,
  "fault_lines": ["the key political fault line this policy creates 1", "fault line 2", "fault line 3"],
  "top_concerns": ["dominant concern across the panel 1", "concern 2", "concern 3"],
  "strongest_support": "which voter/area supports most strongly and the specific reason — one sentence",
  "strongest_opposition": "which voter/area opposes most strongly and the specific reason — one sentence",
  "strategic_recommendation": "2-3 sentences of direct strategic advice for the party proposing this. What do they need to do, stop doing, or fix.",
  "risk_flags": ["specific political risk 1", "specific political risk 2"]
}`;

  return callAPIJSON(system, `CONTEXT: ${context.level} — ${context.party} — ${context.domain}${context.seat ? ` — ${context.seat}` : ''}\n\nPOLICY: ${policy}\n\nFOCUS GROUP DATA:\n${summaryData}`);
}

// ─── VOTER CHAT ───────────────────────────────────────────────────────────────

export async function runChat(subject, subjectType, context, messages) {
  const system = subjectType === 'persona'
    ? buildPersonaSystem(subject, context, 'chat')
    : buildSA2System(subject, context, 'chat');

  const cleanMessages = messages.map(m => ({ role: m.role, content: String(m.content || "") })).filter(m => m.content.trim());
  return callAPI(system, cleanMessages, true);
}

// ─── SOCIAL MEDIA ─────────────────────────────────────────────────────────────

export async function runSocialMedia(subject, subjectType, context, policy, platform, objective, format) {
  const media = MEDIA_PROFILES[subjectType === 'persona' ? subject.avtPrimary : subject.avtPrimary];
  const subjectDesc = subjectType === 'persona'
    ? `Voter persona: ${subject.name} (${subject.avtLabel}). ${subject.politicalLean}.`
    : `SA2 suburb: ${subject.name}. 2022 ALP 2PP: ${subject.booth2PP}. Primary AVT: ${subject.avtPrimary} — ${AVT_SEGMENTS[subject.avtPrimary]?.name}.`;

  const platformGuide = {
    Facebook: 'Facebook — primary platform for Greenway voters. Conversational, community-focused. Works well with local stories, photos, and questions. Optimal length: 80–150 words. Avoid corporate language.',
    Instagram: 'Instagram — visual platform. Text should be punchy and short. Hook in first line. Emojis used sparingly. Hashtags at end. Optimal length: 30–80 words for caption.',
    TikTok: 'TikTok — short video scripts. Hook in first 3 seconds. Conversational, direct, relatable. Script should be 30–60 seconds spoken. Avoid political jargon entirely.',
    LinkedIn: 'LinkedIn — professional context. More formal than other platforms but still conversational. Economic and policy credibility framing works here. Optimal length: 150–250 words.',
    'X (Twitter)': 'X/Twitter — short, punchy, designed to be shared. 280 character limit per tweet. Thread format for more detail. Direct and pointed.',
    WhatsApp: 'WhatsApp — community group message. Short, informal, feels like it comes from a community member not a campaign. Plain language. No marketing speak. Under 100 words.'
  };

  const formatGuide = {
    'Tile / graphic text': 'Write a SHORT headline (max 8 words) and a supporting line (max 15 words) suitable for a graphic tile. Punchy. No fluff.',
    'Video script': 'Write a spoken video script. Include [HOOK], [BODY], [CALL TO ACTION] markers. Natural spoken language. No teleprompter-speak.',
    'Post caption': 'Write a complete social media post caption ready to publish. Include any relevant emojis if appropriate for the platform.',
    'Story / reel text': 'Write short text overlays for a story or reel — 3–5 text cards, max 6 words each, designed to appear on screen sequentially.',
    'Community message': 'Write a short message suitable for sharing in a community WhatsApp group or Facebook group. Should feel organic, not like a campaign ad.'
  };

  const system = `You are a senior political digital strategist creating social media content for a campaign operating in Greenway, Western Sydney. You understand how to write platform-native content that resonates with specific voter communities. Use Australian English. No American spelling. Do not use hashtags unless specifically appropriate for the platform.

${POLITICAL_CONTEXT}

TARGET AUDIENCE:
${subjectDesc}

MEDIA CONSUMPTION OF THIS AUDIENCE:
${media ? media.implications : 'Standard Western Sydney outer-suburban voter.'}

PLATFORM GUIDE:
${platformGuide[platform] || platform}

FORMAT GUIDE:
${formatGuide[format] || format}

OBJECTIVE: ${objective}

Generate content that feels authentic to this community — not like it came from a marketing agency. It should reflect how this specific voter cohort talks, what they care about, and how they consume content on this platform.

Return ONLY valid JSON:
{
  "primary_content": "the main content — tile text, script, caption, or message depending on format",
  "alternative": "an alternative version with a different angle or tone",
  "strategic_note": "1-2 sentences on why this framing works for this specific audience",
  "what_to_avoid": "1 sentence on the messaging trap to avoid with this audience on this platform"
}`;

  return callAPIJSON(system, `POLICY OR MESSAGE TO PROMOTE:\n${policy}\n\nPLATFORM: ${platform}\nFORMAT: ${format}\nOBJECTIVE: ${objective}`);
}
