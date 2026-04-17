// ─── AURUM VOTER TYPOLOGY ────────────────────────────────────────────────────

export const AVT_SEGMENTS = {
  'AVT-E1': {
    code: 'AVT-E1',
    name: 'The Achievers',
    description: 'High-achieving professionals motivated by financial success, status, and advancement. Economically liberal, socially moderate. Respond to economic management credentials and competence framing. Do not respond to social equity or redistribution messaging.'
  },
  'AVT-A1': {
    code: 'AVT-A1',
    name: 'The Strivers',
    description: 'Aspirational families building financial security. Ambitious, cost-benefit oriented, not tribal voters. Community-networked, often multicultural. Respond to infrastructure delivery, economic credentials, and visible local investment. Highly active in cultural and school community networks.'
  },
  'AVT-A2': {
    code: 'AVT-A2',
    name: 'The Builders',
    description: 'Educated professional families with long-term economic optimism. Want competent government, not ideological government. Evidence-based policy responders. Value school quality, infrastructure, and economic stability. Liberal-leaning but not locked in.'
  },
  'AVT-W1': {
    code: 'AVT-W1',
    name: 'The Battlers',
    description: 'Hardworking families focused on job security, family stability, and making ends meet. Sceptical of politicians and institutions. Respond to concrete local delivery. Suspicious of abstract policy. News via commercial TV and Facebook. Labor-leaning but disengageable.'
  },
  'AVT-W2': {
    code: 'AVT-W2',
    name: 'The Settlers',
    description: 'Multicultural families focused on mortgage, healthcare, and education. Community and family-oriented. Fragile Labor loyalty built on Liberal weakness, not Labor delivery. Respond to visible local investment and community presence through institutions.'
  },
  'AVT-E2': {
    code: 'AVT-E2',
    name: 'The Elders',
    description: 'Older, established residents valuing stability, community, and familiarity. Respond to local connection and a candidate who knows the area. Risk of disengagement if they feel overlooked by a party that has moved on from them.'
  }
};

// ─── SA2 DATA ────────────────────────────────────────────────────────────────

export const SA2_DATA = [
  {
    id: 'sa2-116011307',
    name: 'Lalor Park – Kings Langley',
    code: '116011307',
    zone: 'A — South',
    zoneColour: '#D6E4F0',
    boothZone: 'South',
    booth2PP: '63.0%',
    boothSwing: '+6.1%',
    avtPrimary: 'AVT-W1',
    avtSecondary: 'AVT-E2',
    avtRationale: 'Lower income, high Australian-born, high renting, significant social housing (9%), older established working class mixed with multicultural renters. Responds to local delivery and job security messaging.',
    personaId: 'gw-a1',
    abs: {
      population: 25373, dwellings: 8641, medianAge: 38, pct2544: 27.9,
      incomePersonal: 815, incomeHousehold: 1971, mortgage: 2300, rent: 380,
      ownedOutright: 28.4, ownedMortgage: 38.4, renting: 30.6, socialHousing: 9.0,
      bornAustralia: 62.3, bornIndia: 5.7, bornPhilippines: 2.7, bornSriLanka: 1.6,
      bornChina: 2.3, bornEngland: 2.0, bornOther: 18.1,
      christian: 53.5, hindu: 6.7, muslim: 3.2, sikh: 1.7, noReligion: 25.6,
      degreeOrHigher: 25.5, certificate: 18.6, noPostSchool: 46.6, unemployment: 5.1
    }
  },
  {
    id: 'sa2-116011626',
    name: 'Seven Hills – Prospect',
    code: '116011626',
    zone: 'A — South',
    zoneColour: '#D6E4F0',
    boothZone: 'South',
    booth2PP: '63.0%',
    boothSwing: '+6.1%',
    avtPrimary: 'AVT-W1',
    avtSecondary: 'AVT-W2',
    avtRationale: 'Low income, mixed tenure, higher Sri Lankan and Indian communities than Lalor Park. Transition zone between old Labor floor and multicultural mortgage belt. Cost of living driven.',
    personaId: 'gw-a1',
    abs: {
      population: 14866, dwellings: 4999, medianAge: 37, pct2544: 30.3,
      incomePersonal: 796, incomeHousehold: 1960, mortgage: 2167, rent: 420,
      ownedOutright: 30.2, ownedMortgage: 37.7, renting: 29.8, socialHousing: 4.1,
      bornAustralia: 49.3, bornIndia: 12.6, bornPhilippines: 3.3, bornSriLanka: 3.9,
      bornChina: 2.5, bornEngland: 1.2, bornOther: 22.8,
      christian: 47.6, hindu: 15.8, muslim: 5.9, sikh: 4.0, noReligion: 17.0,
      degreeOrHigher: 28.6, certificate: 16.5, noPostSchool: 45.5, unemployment: 5.3
    }
  },
  {
    id: 'sa2-116011303',
    name: 'Blacktown (East) – Kings Park',
    code: '116011303',
    zone: 'A — South',
    zoneColour: '#D6E4F0',
    boothZone: 'South',
    booth2PP: '63.0%',
    boothSwing: '+6.1%',
    avtPrimary: 'AVT-W2',
    avtSecondary: 'AVT-W1',
    avtRationale: 'Standout SA2 — 49.4% renting, lowest household income in the seat, highest unemployment (7.5%), 20.5% India-born, 11.4% Sikh. Economically pressured multicultural renter population.',
    personaId: 'gw-a2',
    abs: {
      population: 17032, dwellings: 5889, medianAge: 34, pct2544: 38.7,
      incomePersonal: 796, incomeHousehold: 1753, mortgage: 2000, rent: 380,
      ownedOutright: 18.1, ownedMortgage: 29.5, renting: 49.4, socialHousing: 4.7,
      bornAustralia: 42.3, bornIndia: 20.5, bornPhilippines: 4.3, bornSriLanka: 1.4,
      bornChina: 2.3, bornEngland: 1.2, bornOther: 21.7,
      christian: 37.2, hindu: 15.4, muslim: 7.0, sikh: 11.4, noReligion: 18.0,
      degreeOrHigher: 30.4, certificate: 14.8, noPostSchool: 44.6, unemployment: 7.5
    }
  },
  {
    id: 'sa2-116021633',
    name: 'Parklea – Stanhope Gardens',
    code: '116021633',
    zone: 'A — South',
    zoneColour: '#D6E4F0',
    boothZone: 'South',
    booth2PP: '63.0%',
    boothSwing: '+6.1%',
    avtPrimary: 'AVT-W2',
    avtSecondary: 'AVT-A1',
    avtRationale: 'Bridge SA2 between Zone A and B. Higher income and education than Lalor Park, strong mortgagee majority, significant Indian and Filipino communities. Aspirational multicultural mortgage family.',
    personaId: 'gw-b1',
    abs: {
      population: 13034, dwellings: 3592, medianAge: 36, pct2544: 32.7,
      incomePersonal: 1035, incomeHousehold: 2860, mortgage: 2691, rent: 580,
      ownedOutright: 22.7, ownedMortgage: 55.0, renting: 20.7, socialHousing: 0.1,
      bornAustralia: 50.9, bornIndia: 12.7, bornPhilippines: 4.7, bornSriLanka: 1.9,
      bornChina: 2.6, bornEngland: 1.9, bornOther: 22.3,
      christian: 41.9, hindu: 14.5, muslim: 5.8, sikh: 3.8, noReligion: 17.2,
      degreeOrHigher: 36.8, certificate: 11.2, noPostSchool: 43.8, unemployment: 4.3
    }
  },
  {
    id: 'sa2-116021309',
    name: 'Glenwood',
    code: '116021309',
    zone: 'B — Centre',
    zoneColour: '#D5F0D6',
    boothZone: 'Central',
    booth2PP: '62.2%',
    boothSwing: '+7.8%',
    avtPrimary: 'AVT-A1',
    avtSecondary: 'AVT-W2',
    avtRationale: 'High India-born (18.7%), very high Sikh (11.2%), established mortgage majority. One of Rowland\'s strongest community networks. Aspirational professional families, community institution-oriented.',
    personaId: 'gw-b1',
    abs: {
      population: 15829, dwellings: 4500, medianAge: 37, pct2544: 26.7,
      incomePersonal: 984, incomeHousehold: 3068, mortgage: 2600, rent: 590,
      ownedOutright: 24.4, ownedMortgage: 54.2, renting: 19.5, socialHousing: 0.1,
      bornAustralia: 48.2, bornIndia: 18.7, bornPhilippines: 4.0, bornSriLanka: 3.0,
      bornChina: 2.7, bornEngland: 1.4, bornOther: 20.3,
      christian: 42.3, hindu: 16.6, muslim: 5.6, sikh: 11.2, noReligion: 16.6,
      degreeOrHigher: 41.0, certificate: 12.6, noPostSchool: 36.6, unemployment: 4.8
    }
  },
  {
    id: 'sa2-116021628',
    name: 'Kellyville Ridge – The Ponds',
    code: '116021628',
    zone: 'B — Centre',
    zoneColour: '#D5F0D6',
    boothZone: 'Central',
    booth2PP: '62.2%',
    boothSwing: '+7.8%',
    avtPrimary: 'AVT-A1',
    avtSecondary: 'AVT-A2',
    avtRationale: 'Highest household income in Zone B, peak mortgagee (59.1%), highly educated. Core of Rowland\'s personal vote. Indian and Hindu community well established. Metro access and school infrastructure already delivered here.',
    personaId: 'gw-b1',
    abs: {
      population: 21058, dwellings: 5986, medianAge: 35, pct2544: 30.6,
      incomePersonal: 1147, incomeHousehold: 3164, mortgage: 2800, rent: 600,
      ownedOutright: 15.6, ownedMortgage: 59.1, renting: 22.4, socialHousing: 0.2,
      bornAustralia: 52.4, bornIndia: 14.8, bornPhilippines: 3.8, bornSriLanka: 1.9,
      bornChina: 1.9, bornEngland: 1.8, bornOther: 21.3,
      christian: 45.0, hindu: 16.5, muslim: 8.7, sikh: 4.9, noReligion: 17.3,
      degreeOrHigher: 42.3, certificate: 12.8, noPostSchool: 34.6, unemployment: 4.0
    }
  },
  {
    id: 'sa2-116021634',
    name: 'Stanhope Gardens',
    code: '116021634',
    zone: 'B — Centre',
    zoneColour: '#D5F0D6',
    boothZone: 'Central',
    booth2PP: '62.2%',
    boothSwing: '+7.8%',
    avtPrimary: 'AVT-A1',
    avtSecondary: 'AVT-W2',
    avtRationale: 'Proxy data from Parklea–Stanhope Gardens (116021633). Standalone SA2 file unavailable from ABS for beta. Demographically consistent with Zone B profile.',
    personaId: 'gw-b1',
    proxyNote: 'Data sourced from Parklea–Stanhope Gardens SA2 (116021633) as proxy. To be replaced with correct SA2 data in full product release.',
    abs: {
      population: 13034, dwellings: 3592, medianAge: 36, pct2544: 32.7,
      incomePersonal: 1035, incomeHousehold: 2860, mortgage: 2691, rent: 580,
      ownedOutright: 22.7, ownedMortgage: 55.0, renting: 20.7, socialHousing: 0.1,
      bornAustralia: 50.9, bornIndia: 12.7, bornPhilippines: 4.7, bornSriLanka: 1.9,
      bornChina: 2.6, bornEngland: 1.9, bornOther: 22.3,
      christian: 41.9, hindu: 14.5, muslim: 5.8, sikh: 3.8, noReligion: 17.2,
      degreeOrHigher: 36.8, certificate: 11.2, noPostSchool: 43.8, unemployment: 4.3
    }
  },
  {
    id: 'sa2-116021562',
    name: 'Acacia Gardens',
    code: '116021562',
    zone: 'B — Centre',
    zoneColour: '#D5F0D6',
    boothZone: 'Central',
    booth2PP: '62.2%',
    boothSwing: '+7.8%',
    avtPrimary: 'AVT-A1',
    avtSecondary: 'AVT-A2',
    avtRationale: 'Small SA2 (3,668 pop), demographically consistent with Zone B profile. High mortgagee (57.8%), India-born 16.7%, Sikh 7.4%. Folds into Zone B aspirational persona without distorting the profile.',
    personaId: 'gw-b1',
    abs: {
      population: 3668, dwellings: 1125, medianAge: 36, pct2544: 30.8,
      incomePersonal: 1055, incomeHousehold: 2796, mortgage: 2484, rent: 540,
      ownedOutright: 20.6, ownedMortgage: 57.8, renting: 20.2, socialHousing: 0.0,
      bornAustralia: 54.1, bornIndia: 16.7, bornPhilippines: 4.2, bornSriLanka: 2.0,
      bornChina: 1.6, bornEngland: 1.8, bornOther: 18.9,
      christian: 48.7, hindu: 15.4, muslim: 5.0, sikh: 7.4, noReligion: 18.6,
      degreeOrHigher: 36.9, certificate: 16.7, noPostSchool: 35.9, unemployment: 4.4
    }
  },
  {
    id: 'sa2-116021632',
    name: 'Schofields – East',
    code: '116021632',
    zone: 'C — North',
    zoneColour: '#FFF0CC',
    boothZone: 'North',
    booth2PP: '52.3%',
    boothSwing: '+4.1%',
    avtPrimary: 'AVT-A1',
    avtSecondary: 'AVT-A2',
    avtRationale: 'Most distinctive SA2 in the seat. Youngest (median age 31), only 5.6% owned outright, 23.9% India-born, 26.6% Hindu — highest in seat. Highly educated (47.9% degree). Peak mortgage stress on recently purchased homes. Barely knows Rowland. Most persuadable voter in Greenway.',
    personaId: 'gw-c1',
    abs: {
      population: 25130, dwellings: 7612, medianAge: 31, pct2544: 43.9,
      incomePersonal: 1166, incomeHousehold: 2682, mortgage: 2817, rent: 550,
      ownedOutright: 5.6, ownedMortgage: 54.0, renting: 38.5, socialHousing: 0.0,
      bornAustralia: 41.7, bornIndia: 23.9, bornPhilippines: 3.6, bornSriLanka: 1.6,
      bornChina: 3.5, bornEngland: 1.1, bornOther: 20.2,
      christian: 31.6, hindu: 26.6, muslim: 8.1, sikh: 5.8, noReligion: 18.3,
      degreeOrHigher: 47.9, certificate: 11.1, noPostSchool: 31.6, unemployment: 4.7
    }
  },
  {
    id: 'sa2-116021630',
    name: 'Riverstone',
    code: '116021630',
    zone: 'C — North',
    zoneColour: '#FFF0CC',
    boothZone: 'North',
    booth2PP: '52.3%',
    boothSwing: '+4.1%',
    avtPrimary: 'AVT-W1',
    avtSecondary: 'AVT-A1',
    avtRationale: 'Odd one out in Zone C — higher Australian-born (62.4%), trades-heavy (20% cert), lower income than other Zone C SA2s, some social housing (3.2%). Feels more like a Zone A/B transition than a pure Zone C Liberal suburb.',
    personaId: 'gw-c1',
    abs: {
      population: 13844, dwellings: 4362, medianAge: 32, pct2544: 36.3,
      incomePersonal: 964, incomeHousehold: 2272, mortgage: 2600, rent: 490,
      ownedOutright: 16.3, ownedMortgage: 47.7, renting: 33.8, socialHousing: 3.2,
      bornAustralia: 62.4, bornIndia: 8.6, bornPhilippines: 3.6, bornSriLanka: 1.1,
      bornChina: 1.4, bornEngland: 1.4, bornOther: 16.4,
      christian: 47.9, hindu: 10.5, muslim: 5.1, sikh: 2.7, noReligion: 24.5,
      degreeOrHigher: 28.4, certificate: 20.0, noPostSchool: 42.7, unemployment: 4.9
    }
  },
  {
    id: 'sa2-115041624',
    name: 'North Kellyville',
    code: '115041624',
    zone: 'C — North',
    zoneColour: '#FFF0CC',
    boothZone: 'North',
    booth2PP: '52.3%',
    boothSwing: '+4.1%',
    avtPrimary: 'AVT-A2',
    avtSecondary: 'AVT-E1',
    avtRationale: 'High income, high education, highest mortgage in Zone C ($3,250/mth), notable China-born (5.1%). Professional families, economically liberal. Mitchell heritage Liberal baseline. Needs economic management credentials, not social investment messaging.',
    personaId: 'gw-c2',
    abs: {
      population: 17401, dwellings: 5079, medianAge: 33, pct2544: 35.4,
      incomePersonal: 1212, incomeHousehold: 3120, mortgage: 3250, rent: 600,
      ownedOutright: 13.5, ownedMortgage: 57.6, renting: 27.7, socialHousing: 0.1,
      bornAustralia: 54.0, bornIndia: 9.5, bornPhilippines: 2.4, bornSriLanka: 1.8,
      bornChina: 5.1, bornEngland: 2.0, bornOther: 22.4,
      christian: 44.0, hindu: 11.2, muslim: 8.7, sikh: 2.6, noReligion: 24.0,
      degreeOrHigher: 43.4, certificate: 12.8, noPostSchool: 32.7, unemployment: 4.0
    }
  },
  {
    id: 'sa2-115041623',
    name: 'Box Hill – Nelson',
    code: '115041623',
    zone: 'C — North',
    zoneColour: '#FFF0CC',
    boothZone: 'North',
    booth2PP: '52.3%',
    boothSwing: '+4.1%',
    avtPrimary: 'AVT-A2',
    avtSecondary: 'AVT-E1',
    avtRationale: 'Highest mortgagee rate in the entire seat (67.1%), lowest unemployment (3.5%), high income. New Liberal territory from redistribution. Predominantly owner-occupier, highly educated. Economic management voters.',
    personaId: 'gw-c2',
    abs: {
      population: 10287, dwellings: 3052, medianAge: 32, pct2544: 40.7,
      incomePersonal: 1274, incomeHousehold: 2976, mortgage: 3000, rent: 595,
      ownedOutright: 12.0, ownedMortgage: 67.1, renting: 19.6, socialHousing: 0.0,
      bornAustralia: 56.8, bornIndia: 11.2, bornPhilippines: 4.8, bornSriLanka: 1.7,
      bornChina: 1.3, bornEngland: 1.8, bornOther: 20.1,
      christian: 49.1, hindu: 13.5, muslim: 7.1, sikh: 4.2, noReligion: 19.6,
      degreeOrHigher: 42.0, certificate: 16.6, noPostSchool: 30.1, unemployment: 3.5
    }
  },
  {
    id: 'sa2-115041625',
    name: 'Rouse Hill – Beaumont Hills',
    code: '115041625',
    zone: 'C — North',
    zoneColour: '#FFF0CC',
    boothZone: 'North',
    booth2PP: '52.3%',
    boothSwing: '+4.1%',
    avtPrimary: 'AVT-A2',
    avtSecondary: 'AVT-A1',
    avtRationale: 'Most established Zone C suburb — oldest median age (37), highest Christian share in Zone C (55%), more outright owners, China-born notable (4.7%). Sits between old Mitchell Liberal heartland and newer growth areas. The swing voter that determines whether redistribution makes the seat genuinely marginal.',
    personaId: 'gw-c3',
    abs: {
      population: 17581, dwellings: 5132, medianAge: 37, pct2544: 25.1,
      incomePersonal: 1059, incomeHousehold: 3206, mortgage: 2900, rent: 610,
      ownedOutright: 22.1, ownedMortgage: 55.8, renting: 21.2, socialHousing: 0.7,
      bornAustralia: 59.1, bornIndia: 5.8, bornPhilippines: 3.6, bornSriLanka: 1.3,
      bornChina: 4.7, bornEngland: 2.7, bornOther: 21.4,
      christian: 55.0, hindu: 7.0, muslim: 5.3, sikh: 1.2, noReligion: 25.0,
      degreeOrHigher: 37.8, certificate: 14.9, noPostSchool: 36.2, unemployment: 4.3
    }
  }
];
