'use client';

import DATA from './data.json';

type NewsKind =
  | 'forecast'
  | 'flood'
  | 'warning'
  | 'national'
  | 'response'
  | 'livelihood'
  | 'fatality'
  | 'infra'
  | 'wx';

type NewsItem = {
  ts: string;
  county: string;
  kind: NewsKind;
  stat: string;
  title: string;
  body: string;
  src: string;
  url: string;
};

const NEWS: NewsItem[] = [
  {
    ts: '2026-11-29T09:00+03:00', county: 'Kenya', kind: 'forecast', stat: 'to 3 Dec',
    title: 'Five-day outlook: light to moderate rain through 3 December',
    body: 'Issued on Friday, the forecast spreads showers across Central, Rift Valley, Nyanza, Coast, Eastern and North Eastern. Thunderstorms are flagged for Nakuru, Kericho, Bomet and Samburu on Tuesday and Wednesday; Wajir and Mandera get rain late on Wednesday.',
    src: 'Kenyans.co.ke / KMSA', url: 'https://www.kenyans.co.ke/news/129755-kenya-met-issues-5-day-rain-forecast-several-counties-next-week',
  },
  {
    ts: '2026-11-26T18:00+03:00', county: 'Tana River', kind: 'flood', stat: '600 households',
    title: 'Six villages under water in Tana Delta; 600 households displaced',
    body: 'The Red Cross says 545 of those households are sheltering in camps and warns more villages could go under as rain keeps falling upstream. Displacement in the delta alone now exceeds the 525 households counted across the whole county on 19 November. A Red Cross team toured a camp with a European Union humanitarian delegation.',
    src: 'Capital FM / Kenya Red Cross', url: 'https://capitalfm.africa/more-villages-at-risk-as-kenya-red-cross-warns-of-further-flooding-in-tana-delta',
  },
  {
    ts: '2026-11-26T11:50+03:00', county: 'Kenya', kind: 'warning', stat: '38 counties',
    title: 'Met lists 38 counties for rain - and residents push back',
    body: 'The weekly outlook covering 26 November to 3 December names Nairobi, Mombasa, Machakos, Kitui, Garissa, Tana River and 32 others. Residents in Nairobi, Machakos and Mombasa disputed it, reporting long dry spells instead - a reminder that a county-scale forecast is not a promise of rain at your address.',
    src: 'The Star / Kenya Met', url: 'https://www.the-star.co.ke/news/2026-11-26-nairobi-among-counties-forecast-to-receive-more-rain',
  },
  {
    ts: '2026-11-24T08:00+03:00', county: 'Kenya', kind: 'forecast', stat: '23 counties',
    title: 'Kenya Met: rain to continue in Nairobi and 22 other counties',
    body: 'The weekly outlook keeps rainfall over the central highlands, the east and the coast. Nairobi, Kiambu, Machakos, Kajiado, Kitui and Makueni are all on the list, with the ground already saturated.',
    src: 'The Star / Kenya Met', url: 'https://www.the-star.co.ke/news/2026-11-24-kenya-met-forecasts-rain-in-23-counties',
  },
  {
    ts: '2026-11-21T10:00+03:00', county: 'Kenya', kind: 'warning', stat: '40+ counties',
    title: 'November outlook holds: above-average rain in more than 40 counties',
    body: 'The meteorological service briefed the National Emergency Multi-Agency Response Secretariat at Nyayo House and confirmed the season is at its peak. Garissa, Wajir, Mandera, Kitui and Taita Taveta each draw over 40 per cent of annual rain in this window.',
    src: 'The Star / KMSA', url: 'https://www.the-star.co.ke/news/2026-11-21-kenya-braces-for-intensifying-november-rains',
  },
  {
    ts: '2026-11-19T18:00+03:00', county: 'Kenya', kind: 'fatality', stat: '6 dead',
    title: 'Six killed as flooding spreads across the country',
    body: 'A Kenya Red Cross situational report counts 1,141 households affected nationally. Two children were swept away in Kajiado, two people drowned in Turkana, and two died when a boat capsized in Kitui, where two more are still missing.',
    src: 'Daily Nation / Kenya Red Cross', url: 'https://nation.africa/kenya/news/floods-displace-hundreds-as-six-people-die-across-the-country-5675924',
  },
  {
    ts: '2026-11-19T17:00+03:00', county: 'Tana River', kind: 'national', stat: '796 households',
    title: 'Tana River carries the heaviest load: 796 affected, 525 displaced',
    body: 'The county holds most of the national caseload. The Red Cross has registered 15,500 people for cash assistance to help them move out of flood-prone settlements, with support from UN OCHA.',
    src: 'Daily Nation / Kenya Red Cross', url: 'https://nation.africa/kenya/news/floods-displace-hundreds-as-six-people-die-across-the-country-5675924',
  },
  {
    ts: '2026-11-19T16:00+03:00', county: 'Taita Taveta', kind: 'flood', stat: 'Voi flooded',
    title: 'Voi rivers burst their banks, leaving families homeless',
    body: 'Rivers in Voi broke out on Monday and rescue operations were launched for marooned families. Taita Taveta sits with Tana River as the two worst-hit counties in the Red Cross tally.',
    src: 'Daily Nation / Kenya Red Cross', url: 'https://nation.africa/kenya/news/floods-displace-hundreds-as-six-people-die-across-the-country-5675924',
  },
  {
    ts: '2026-11-19T15:00+03:00', county: 'Tana River', kind: 'infra', stat: '250 acres lost',
    title: '250 acres of farmland submerged; water points damaged',
    body: 'Floodwater covered 100 acres in Manono and Lailoni and 150 acres in Bubu, Kipao and Tarasaa. Six hand pumps are damaged and 15 pit latrines flooded, with another 50 latrines, 11 hand pumps and some schools at risk if levels keep rising.',
    src: 'Daily Nation / Kenya Red Cross', url: 'https://nation.africa/kenya/news/floods-displace-hundreds-as-six-people-die-across-the-country-5675924',
  },
  {
    ts: '2026-11-19T14:00+03:00', county: 'Turkana', kind: 'fatality', stat: '38 households',
    title: 'Turkana: two drowned, 38 households displaced, 382 livestock missing',
    body: 'The verified count is well below the 100-plus homes reported by media on 14 November - a reminder of the gap between what is reported in the first hours and what assessment teams later confirm.',
    src: 'Daily Nation / Kenya Red Cross', url: 'https://nation.africa/kenya/news/floods-displace-hundreds-as-six-people-die-across-the-country-5675924',
  },
  {
    ts: '2026-11-19T13:00+03:00', county: 'Kenya', kind: 'infra', stat: '3 highways cut',
    title: 'Three highways cut: Maungu, Mbakini and Daraja ya Mungu',
    body: 'The Mombasa-Nairobi highway was impassable at Maungu, the Kitui-Mwingi-Garissa road flooded at Mbakini Bridge, and the Doldol-Nanyuki road was cut at Daraja ya Mungu in Laikipia after the Salama Ngororo overflowed.',
    src: 'Daily Nation', url: 'https://nation.africa/kenya/news/floods-displace-hundreds-as-six-people-die-across-the-country-5675924',
  },
  {
    ts: '2026-11-17T11:28+03:00', county: 'Tana River', kind: 'response', stat: '320 households',
    title: 'Relief reaches Madogo ward; families told to move to higher ground',
    body: 'Non-food items went to at least 320 households across villages in Madogo ward. Officials urged families still in flood-prone settlements to relocate before the next wave of rain.',
    src: 'Kenya News Agency', url: 'https://www.kenyanews.go.ke/flood-victims-in-tana-river-receive-nonfood-items-support-urged-to-move-to-higher-grounds',
  },
  {
    ts: '2026-11-17T09:00+03:00', county: 'Kenya', kind: 'warning', stat: '81 per cent',
    title: 'Saturated ground: El Niño and a positive IOD both still active',
    body: 'The meteorological service says soils are losing the capacity to absorb rain, so further downpour runs off and flash-floods. Kalungu in Kitui took 147.7 mm in seven days; Irbaan in Narok 108.4 mm in 24 hours on 12 November. The chance of a very strong El Niño is put at 81 per cent, and of it persisting into early 2027 at 97 per cent.',
    src: 'Daily Nation / KMSA', url: 'https://nation.africa/kenya/climate/rains-intensify-across-kenya-as-saturated-ground-raises-flood-risk-5673846',
  },
  {
    ts: '2026-11-16T14:00+03:00', county: 'Kitui', kind: 'flood', stat: 'Highway cut',
    title: 'Nairobi-Garissa highway severed at Mwambuni',
    body: 'Flash floods swept away a section of the road at Mwambuni in Mwingi, stranding motorists on one of the busiest eastern corridors.',
    src: 'The Kenya Times', url: 'https://thekenyatimes.com/latest-kenya-times-news/kenya-met-rainfall-10',
  },
  {
    ts: '2026-11-14T09:00+03:00', county: 'Turkana', kind: 'flood', stat: '>100 homes',
    title: 'Flash floods destroy more than 100 homes',
    body: 'Over 100 families were left without shelter and transport was disrupted across several areas. Police carrying KCSE exam papers were stranded for more than an hour on Friday.',
    src: 'Citizen Digital', url: 'https://citizen.digital/article/floods-destroy-over-100-homes-in-turkana-sweep-away-livestock-in-tana-river-n393919',
  },
  {
    ts: '2026-11-14T08:30+03:00', county: 'Tana River', kind: 'livelihood', stat: '200+ livestock',
    title: 'Kote village cut off; 200+ livestock swept away',
    body: 'Overnight rain took goats and household goods from Kote. One resident counted 23 animals left of about 300. The village is unreachable by road, and police vehicles could not get through.',
    src: 'Citizen Digital', url: 'https://citizen.digital/article/floods-destroy-over-100-homes-in-turkana-sweep-away-livestock-in-tana-river-n393919',
  },
  {
    ts: '2026-11-13T20:00+03:00', county: 'Kenya', kind: 'national', stat: '~1.5 million',
    title: 'Disaster centre: up to 1.5 million people could be affected',
    body: 'The Kenya National Disaster Operations Centre put the potential exposure of the ongoing rains at about 1.5 million people - the first national-scale estimate of this season.',
    src: 'The Kenya Times / NDOC', url: 'https://thekenyatimes.com/latest-kenya-times-news/kenya-met-rainfall-10',
  },
  {
    ts: '2026-11-13T18:08+03:00', county: 'Tana River', kind: 'flood', stat: '>300 households',
    title: 'Wardesa river bursts its banks; 300+ households hit',
    body: 'Floodwater reached Eldera, Kono Ramadha and Mata Wardesa. The Kono Ramadha-Mlanjo road is cut off and Kenya Red Cross teams are assessing needs while warning communities downstream.',
    src: 'The Star / Kenya Red Cross', url: 'https://www.the-star.co.ke/news/2026-11-13-over-300-households-affected-as-floods-hits-tana-river',
  },
  {
    ts: '2026-11-13T16:00+03:00', county: 'Elgeyo-Marakwet', kind: 'flood', stat: 'Route cut',
    title: 'Embobut River bursts its banks at Soko Bora',
    body: 'Flooding disrupted the Kapsowar-Eldoret route after the Embobut broke its banks, one of several western highland incidents that also hit Pokot North in West Pokot.',
    src: 'The Kenya Times', url: 'https://thekenyatimes.com/latest-kenya-times-news/kenya-met-rainfall-10',
  },
  {
    ts: '2026-11-11T15:00+03:00', county: 'Kisumu', kind: 'wx', stat: '4 injured',
    title: 'Storm injures four and damages lakeside businesses',
    body: 'Heavy rain and strong winds damaged hotels, shops and temporary structures in Kisumu, injuring four people - an early sign of the wind damage that comes with the seasonal storms.',
    src: 'The Kenya Times', url: 'https://thekenyatimes.com/latest-kenya-times-news/kenya-met-rainfall-10',
  },
];

const KIND_META: Record<NewsKind, { className: string; tag: string | null }> = {
  forecast: { className: 'fc', tag: 'Outlook' },
  flood: { className: '', tag: null },
  warning: { className: 'warn', tag: 'Alert' },
  national: { className: 'nat', tag: 'National' },
  response: { className: 'resp', tag: 'Relief' },
  livelihood: { className: 'live', tag: 'Livelihood' },
  fatality: { className: 'fatal', tag: 'Deaths' },
  infra: { className: 'infra', tag: 'Infrastructure' },
  wx: { className: 'wx', tag: 'Storm' },
};

function newsWhen(iso: string) {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Nairobi',
  }) + ' EAT';
}

export default function NewsView({ onCounty }: { onCounty: (county: string) => void }) {
  const items = [...NEWS].sort((a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime());
  const counties = [...new Set(items.filter((item) => item.county !== 'Kenya').map((item) => item.county))];

  return (
    <section className="card pad news-view">
      <div className="atlhead">
        <div>
          <h2 className="h news-title"><span className="ndot" />BREAKING · FLOOD IMPACTS</h2>
          <p className="atlsub">What the OND rains are doing on the ground, county by county. Curated from Kenyan outlets and the Kenya Red Cross as reports are confirmed — not an automated feed.</p>
        </div>
        <span className="hint">Updated 29 Nov 2026 · 09:00 EAT</span>
      </div>

      <div className="nkpis">
        <div className="nkpi"><b>{items.length}</b><span>reports logged</span></div>
        <div className="nkpi"><b>{counties.length}</b><span>counties with flood reports</span></div>
        <div className="nkpi"><b>6</b><span>deaths (Kenya Red Cross, 19 Nov)</span></div>
        <div className="nkpi"><b>600</b><span>households displaced, Tana Delta</span></div>
      </div>

      <div className="nfeed">
        {items.map((item) => {
          const validCounty = Object.prototype.hasOwnProperty.call(DATA.boundaries, item.county);
          const kind = KIND_META[item.kind];
          const showTag = kind.tag && !(item.kind === 'national' && item.county === 'Kenya');
          return (
            <article className={`nitem ${kind.className}`} key={`${item.ts}-${item.title}`}>
              <div className="nmeta">
                {item.county === 'Kenya' ? (
                  <span className="nchip national">National</span>
                ) : (
                  <button
                    className="nchip"
                    type="button"
                    disabled={!validCounty}
                    onClick={() => onCounty(item.county)}
                  >{item.county}</button>
                )}
                {showTag && <span className="ntag">{kind.tag}</span>}
                <time dateTime={item.ts}>{newsWhen(item.ts)}</time>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className="nfoot"><span className="nstat">{item.stat}</span><a href={item.url} target="_blank" rel="noopener noreferrer">{item.src} ↗</a></div>
            </article>
          );
        })}
      </div>

      <p className="nsrc">
        Figures are as reported by each outlet and by the Kenya Red Cross; verified counts usually come in lower than first-day reports and are revised as assessments complete. Tana River and Turkana are both top-tier counties in the <b>2026 outlook</b> (risk index 100 and 78 of 100) — this is the event that model was built for. Click a county name to open its 2026 record.
      </p>
    </section>
  );
}
