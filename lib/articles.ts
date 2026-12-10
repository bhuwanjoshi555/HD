export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: string[];
};

const rawArticles: Article[] = [
  {
    slug: "nirmal-purja-killed-broad-peak-avalanche",
    title: "Nirmal Purja Among Ten Killed in Broad Peak Avalanche",
    category: "2026 in the Mountains",
    date: "2026-08-01",
    author: "Himalayan Dispatch Desk",
    excerpt: "The record-setting mountaineer died with nine others when an avalanche struck the normal route on Pakistan's Broad Peak.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Snow-covered mountain peaks rising into the clouds",
    featured: true,
    body: [
      "Nirmal Purja, the Nepali-born British mountaineer who changed ideas of what was possible on the world's highest peaks, has died in an avalanche on Broad Peak in Pakistan's Karakoram. He was 43. Nine others climbing with him or near him on the mountain were also killed.",
      "The slide struck on Thursday, 30 July 2026, as the group was heading up towards the summit. It hit the normal route between Camp 2 and Camp 3, at roughly 6,600 metres, and swept the climbers down the slope. Early accounts differed on the exact time.",
      "Contact with the whole group was lost. Helicopters began an aerial search the following morning while teams on the ground worked up from Camp 1. On Saturday, 1 August, officials said Purja's body had been recovered, and his company, Elite Exped, confirmed his death. Nepal's Prime Minister, Balendra Shah, offered his condolences.",
      "Those caught in the avalanche were Purja, Pur Bahadur Gurung, Nima Sherpa, Nadhira Al Harthy, Kili Pemba Sherpa, Nawang Thindu Sherpa, Gyalu Sherpa, Sohail Sakhi, Mallory Geis and Wang Zhong. Several were experienced guides from Nepal.",
      "The weather in the weeks before had been unsettled. A major windstorm hit the region on 18 July, and fresh snow was thought likely in the days that followed. Wind-loaded snow on steep ground is a well-known source of avalanche danger, but the precise trigger on Broad Peak should not be assumed.",
      "Born in Myagdi district in 1983, Purja joined the Brigade of Gurkhas in 2003 and later served in British special forces. He came to high-altitude climbing comparatively late, making his first major Himalayan climb in 2012.",
      "In 2019 he climbed all fourteen 8,000-metre peaks in a little over six months, cutting years from the previous record. In January 2021 he was part of the all-Nepali team that made the first winter ascent of K2. The documentary 14 Peaks later carried his story, and the achievements of Nepali climbers, to a worldwide audience.",
      "Broad Peak, at 8,051 metres, is the world's twelfth-highest mountain. It stands near K2 in Gilgit-Baltistan.",
      "Sources: Al Jazeera, ABC News, Explorersweb, Planetmountain and Wikipedia."
    ]
  },
  {
    slug: "everest-2026-record-season",
    title: "Everest 2026: A Record Season of Crowds, Ski Descents and Survival",
    category: "2026 in the Mountains",
    date: "2026-06-05",
    author: "Himalayan Dispatch Desk",
    excerpt: "More than 1,000 summits, a record single day, an oxygen-free ski descent and a guide found alive after six days.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Mountain landscape",
    body: [
      "Everest's spring 2026 season will be remembered first for its numbers. Nepal issued about 492 permits to foreign climbers, a record, and by the end of May the season had produced more than 1,000 summits.",
      "It did not begin that way. Dangerous conditions in the Khumbu Glacier held up the work of fixing a route above Base Camp, and for a time the delay cast doubt over the season. With China's side of the mountain closed to foreign teams, attention was concentrated on Nepal.",
      "When the weather allowed, the climbers moved together. On 20 May, 274 people reached the summit from the Nepal side, beating the previous single-day mark for that side of 223, set in 2019. About 150 more followed on 21 May. Long queues were reported near the Hillary Step and along the summit ridge.",
      "The season added to some famous records. Kami Rita Sherpa reached the top for the 32nd time, and Lhakpa Sherpa extended the women's record to 11 summits. Russian climber Rustam Nabiev, a double above-the-knee amputee, reached the summit using his arms.",
      "Polish ski mountaineer Bartek Ziemski delivered one of the season's outstanding athletic feats, skiing down both Lhotse and Everest about a week apart, without supplementary oxygen.",
      "The most remarkable story came at the end. Hillary Dawa Sherpa, a 52-year-old guide, was last seen on 29 May resting above Camp 3 during a descent. For six days there was no sign of him. He was then found above Base Camp, having made much of his own way down, and was flown to Kathmandu for treatment. His survival also raised hard questions about why a search had not been organised sooner.",
      "Those questions sit beside older ones. How many climbers can the mountain safely hold on one weather window? Who is responsible for a guide who does not come down? A season with a record number of summits has given Everest's regulators and operators plenty to answer.",
      "Sources: CNN, Outside, B4 Experience and The Kathmandu Post figures as reported by GreatAscents."
    ]
  },
  {
    slug: "manaslu-season-cancelled-autumn-2026",
    title: "Manaslu Season Ends Early as Storms Drive Climbers Home",
    category: "2026 in the Mountains",
    date: "2026-10-03",
    author: "Himalayan Dispatch Desk",
    excerpt: "A season that was expected to break records ended after heavy snow, avalanches and four deaths on the world's eighth-highest peak.",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Remote mountain ridge",
    body: [
      "Manaslu was set for its busiest autumn yet. Nepal had issued 493 climbing permits to foreigners for the 8,163-metre peak, and with guides included, more than 1,000 people might have reached the top. Instead, most went home without a summit.",
      "Rope fixers completed the line to the summit on 17 September. Heavy snow and growing avalanche risk then closed in on the teams waiting to follow.",
      "On the night of 20 September, an avalanche struck Camp III as climbers slept. Dhrubajyoti Guha, a German-Indian climber, and Phursemba Sherpa, a guide, were killed in their tent. Both were 47. Their deaths brought the season's toll to four: a climber from Singapore had died during an acclimatisation climb on 17 September, and a Nepali porter had earlier been found dead in his tent at Base Camp.",
      "Further attempts looked increasingly dangerous. By 22 September climbers were descending, with more snow and rain forecast for the following days. Seven Summit Treks, one of Nepal's largest operators, announced that it was closing its season for the safety of everyone on the mountain. Elite Exped and others also cancelled, and further formal closures followed into early October.",
      "The weather did not only affect Manaslu. Teams on Dhaulagiri retreated to base camp, and on 27 September a large avalanche hit the base camp on Himlung Himal, where agency staff were preparing for the season.",
      "For clients, the cost was a lost expedition. For the guides, porters and local businesses who depend on the autumn season, the effects are wider. The episode is a reminder that fixed ropes and a record number of permits do not make a mountain ready to be climbed.",
      "Sources: Everest Chronicle, Outside, The Himalayan Times, OnlineKhabar and ActionHub."
    ]
  },
  {
    slug: "gangapurna-west-japanese-climbers-die",
    title: "Two Japanese Climbers Die on Gangapurna",
    category: "Fresh Dispatches",
    date: "2026-10-24",
    author: "Himalayan Dispatch Desk",
    excerpt: "Hidesuke Taneishi and Tetsu Hashimoto were found after losing contact high on the mountain on 15 October.",
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Mountain peaks beneath a changing sky",
    body: [
      "Two Japanese climbers who went missing in Nepal's Annapurna region have been found dead. The Kathmandu Post identified them as Hidesuke Taneishi, 40, and Tetsu Hashimoto, 25. Some other reports give different first names.",
      "The pair began their climb on 10 October. They were last in contact on the night of 15 October, from an altitude of about 7,050 metres. When they did not return as planned, a search was launched with helicopter support.",
      "Searchers first located bags and trekking poles. On 23 October the bodies were found on the southern side of the mountain at around 6,300 metres, and they were flown to Kathmandu. The expedition's organiser, Cosmo Adventure, said it was coordinating with the families and the Japanese Embassy.",
      "There are conflicting accounts of what the climbers were attempting. They held a permit for Gangapurna West, a 7,140-metre summit, with the aim of making its first ascent in alpine style. A rescuer who helped recover the bodies said drone footage showed that they had in fact been on the normal route of the main peak, Gangapurna, which is 7,455 metres high, and may have fallen about 900 metres.",
      "The cause of the accident has not been established. Another account from the search suggested a slab avalanche as a possibility.",
      "Alpine-style climbing means moving with limited equipment and without the long lines of fixed rope and stocked camps used on many commercial expeditions. It allows a small team to move quickly, but leaves little margin when something goes wrong high on a mountain.",
      "Sources: The Kathmandu Post, The Japan Times as reported by Getaway, Reuters, dpa and The Tourism Times."
    ]
  },
  {
    slug: "kedartal-trek-avalanche-uttarkashi",
    title: "Kedartal Avalanche: Six Bodies Recovered, Two Reported Missing",
    category: "Fresh Dispatches",
    date: "2026-11-17",
    author: "Himalayan Dispatch Desk",
    excerpt: "A group heading for Kedartal in Uttarakhand was caught by heavy snow and an avalanche near Kedar Kharak.",
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Snow-covered Himalayan peaks",
    body: [
      "Rescuers searching the Kedartal trek route in Uttarakhand's Uttarkashi district have recovered six bodies, with two members of the group still reported missing in the latest accounts we found, dated 5 November.",
      "A party of 13, made up of seven trekkers and six support staff, left Gangotri on 27 October and was due back on 29 October. Heavy snowfall and an avalanche struck near Kedar Kharak. Eight people were left missing: five men from West Bengal, two women from Uttar Pradesh and a local guide.",
      "A joint team from the State Disaster Response Force (SDRF) and the Nehru Institute of Mountaineering led the search, working in poor weather at around 4,000 metres. Officials reported 10 to 12 feet of snow at Kedar Kharak. Tents and bags were located during the search.",
      "The first two bodies, of a woman and a man, were recovered on 3 November. Two more were found on 4 November, and families identified Rintu Mandal, 40, and Uday Ghosh, 30, both from Bankura district. A further two were recovered on 5 November.",
      "Questions remain about how the group came to be separated and what protection those left behind had against the storm. Those questions should be answered by an official inquiry, not by speculation.",
      "Kedartal is a high glacial lake reached from Gangotri by a steep and exposed trail. Late in the season, a heavy snowfall can quickly cut off the way down.",
      "Sources: ETV Bharat, PTI as reported by The Federal, and The Daily Pioneer."
    ]
  },
  {
    slug: "everest-1953-first-ascent",
    title: "Everest 1953: The Climb That Reached the Top of the World",
    category: "Summit Classics",
    date: "1953-05-29",
    author: "Himalayan Dispatch Desk",
    excerpt: "How Tenzing Norgay and Edmund Hillary, backed by a large team, made the first confirmed ascent of Everest.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Mountain landscape",
    body: [
      "At about 11.30 in the morning on 29 May 1953, Tenzing Norgay and Edmund Hillary stood on the summit of Everest. It was the first confirmed ascent of the highest mountain on Earth.",
      "The achievement rested on decades of attempts. British expeditions had approached from Tibet in the 1920s and 1930s, and George Mallory and Andrew Irvine disappeared high on the mountain in 1924. After Nepal opened to foreign climbers, attention moved to the southern side. In 1952 a Swiss team pushed far up it, with Tenzing and Raymond Lambert reaching a height of around 8,600 metres.",
      "The 1953 British expedition, led by John Hunt, was organised like a campaign. Climbers and Sherpas forced a route through the Khumbu Icefall, up the Western Cwm and across the Lhotse Face, carrying supplies from camp to camp towards the South Col.",
      "Tom Bourdillon and Charles Evans made the first summit attempt on 26 May. They reached the South Summit, higher than anyone was known to have climbed before, but were forced to turn back.",
      "Hillary and Tenzing moved up next. After a night in a small tent at about 8,500 metres, they set out early on 29 May. Along the summit ridge they met a steep rock and snow barrier, now known as the Hillary Step. Beyond it the ground eased to the top. They stayed about fifteen minutes.",
      "The news reached Britain in time for the coronation of Queen Elizabeth II on 2 June. Hillary, a New Zealand beekeeper, and Tenzing, a Sherpa mountaineer with long experience on Everest, became famous around the world.",
      "The climb belonged to more than two men. It depended on teamwork, bottled oxygen and the loads carried by Sherpas. That is worth remembering in an age when Everest's summit can receive hundreds of people in a day."
    ]
  },
  {
    slug: "annapurna-1950-first-8000er",
    title: "Annapurna 1950: The First 8,000-Metre Summit and Its Price",
    category: "Summit Classics",
    date: "1950-06-03",
    author: "Himalayan Dispatch Desk",
    excerpt: "Maurice Herzog and Louis Lachenal reached the top, then began a desperate retreat.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Snow-covered mountain peaks rising into the clouds",
    body: [
      "On 3 June 1950, Frenchmen Maurice Herzog and Louis Lachenal reached the summit of Annapurna, 8,091 metres. No one had previously stood on top of a mountain higher than 8,000 metres.",
      "The expedition faced a problem that is hard to imagine today. Nepal had only recently opened to foreign mountaineers, and the available maps were poor. The team spent weeks simply working out how to reach its objective, first considering neighbouring Dhaulagiri before turning to Annapurna.",
      "By the time they found a route up the north side, the monsoon was approaching. Camps went up quickly, and Herzog and Lachenal set out from the highest one without bottled oxygen.",
      "The descent became a fight for survival. Herzog lost his gloves, and both men suffered severe frostbite. With Lionel Terray and Gaston Rébuffat, they spent a night sheltering in a crevasse. An avalanche and snow blindness added to their troubles. Sherpas, including the sirdar Ang Tharkey, were essential to getting the injured men down and out of the mountains.",
      "The expedition doctor, Jacques Oudot, had to amputate fingers and toes during the long journey out. Herzog's book, Annapurna, became one of the most widely read works of mountaineering literature. Later publications, including Lachenal's own writings, led readers to question parts of the heroic official account.",
      "Annapurna remains a serious and avalanche-prone mountain. The 1950 climb opened the age of the 8,000-metre peaks, and showed from the start that reaching a summit is only half of the journey."
    ]
  }
];

// Newest first. Dates are ISO strings (YYYY-MM-DD) so they sort correctly.
export const articles: Article[] = [...rawArticles].sort((a, b) => b.date.localeCompare(a.date));

export const categories = [
  "Fresh Dispatches",
  "2026 in the Mountains",
  "Summit Classics"
];

export const categoryIntros: Record<string, string> = {
  "Fresh Dispatches": "The most recent developments from the world's mountains, reported as they unfold.",
  "2026 in the Mountains": "The stories that defined the 2026 climbing year: record seasons, tragedies and landmark ascents.",
  "Summit Classics": "The climbs, people and decisions from mountaineering’s long story that are worth returning to."
};

export function slugify(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => slugify(category) === slug);
}
