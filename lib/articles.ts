export type Block =
  | string
  | { heading: string }
  | { image: string; alt: string; caption: string }
  | { list: (string | { text: string; href: string })[] }
  | { table: string[][] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageCaption?: string;
  featured?: boolean;
  body: Block[];
};

const rawArticles: Article[] = [
  {
    slug: "jost-kobusch-everest-west-ridge-backpack",
    title: "Broken Backpack Sends Jost Kobusch Down From Everest’s West Ridge",
    category: "Fresh Dispatches",
    date: "2026-12-26",
    author: "Himalayan Dispatch Desk",
    excerpt: "Both straps failed at about 6,000 metres. The German soloist says his winter attempt is far from over.",
    image: "/images/kobusch-story.jpg",
    imagePosition: "50% 38%",
    imageAlt: "Climber in a red hat and orange jacket with snowy peaks behind",
    featured: true,
    body: [
      "Jost Kobusch went up Everest with two heavy packs. On Friday, 25 December, he came down early after both straps on one of them broke.",
      "The failure happened at around 6,000 metres. By the end of the day the German climber was back in Lobuche. He counted himself lucky that the straps had not given way on technical ground, where he could have fallen or lost vital gear.",
      "He plans to rest for three days, replace the pack and go back. “This is definitely not over,” he said.",
      {"heading": "Two days on the mountain"},
      "Kobusch, 34, set out from Base Camp on 23 December with about 40 kg of equipment. He reached Camp I, at roughly 5,700 metres, that evening. On Christmas Eve he climbed to the Lho La, a high pass on the Nepal-Tibet border, and dug his tent 1.5 metres into the snow to get out of the wind.",
      "The build-up had not been smooth. A lung infection sent him down to Lukla for treatment earlier in December. He was back in the Everest region on the 14th, but said he was not yet acclimatised enough to go straight for the summit.",
      {"heading": "Why this route is so hard"},
      "Most Everest climbers go through the Khumbu Icefall and follow fixed ropes. Kobusch is going by the Lho La and the West Ridge, alone above Base Camp, without bottled oxygen or Sherpa support. Nobody has reached the summit by this ridge in winter.",
      "This is his fourth winter attempt, after expeditions in 2019–20, 2021–22 and 2024–25. His highest point so far is 7,537 metres, reached in December 2024.",
      "Before this push, he said he wanted to beat that mark and then descend to recover. Whether he tries for the summit will depend on his health and the weather.",
      {"heading": "Sources"},
      {"list": [
        {"text": "The Tourism Times: the descent to Lobuche", "href": "https://thetourismtimes.com/news/climbing/jost-kobusch-descends-to-lobuche-after-backpack-failure-at-6000-metres-on-everest"},
        {"text": "Everest Chronicle: return and plans for another push", "href": "https://everestchronicle.com/jost-kobusch-returns-to-base-to-plan-a-fresh-summit-push"},
        {"text": "Everest Chronicle: illness and acclimatisation", "href": "https://everestchronicle.com/jost-kobusch-heads-to-everest-base-camp-after-treatment"}
      ]}
    ]
  },
  {
    slug: "nirmal-purja-killed-broad-peak-avalanche",
    title: "Nims Dai (Nirmal Purja) Among Ten Killed in Broad Peak Avalanche",
    category: "2026 in the Mountains",
    date: "2026-08-01",
    author: "Himalayan Dispatch Desk",
    excerpt: "The record-setting mountaineer died with nine others when an avalanche struck the normal route on Pakistan's Broad Peak.",
    image: "/images/nirmal-purja.jpg",
    imagePosition: "50% 15%",
    imageAlt: "Nirmal Purja in a down jacket with expedition patches, standing on snow",
    imageCaption: "Nirmal Purja (Nims Dai)",
    body: [
      "Nirmal Purja, the Nepali-born British mountaineer who changed ideas of what was possible on the world's highest peaks, has died in an avalanche on Broad Peak in Pakistan's Karakoram. He was 43. Nine others climbing with him or near him on the mountain were also killed.",
      "The slide struck on Thursday, 30 July 2026, as the group was heading up towards the summit. It hit the normal route between Camp 2 and Camp 3, at roughly 6,600 metres, and swept the climbers down the slope. Early accounts differed on the exact time.",
      "Contact with the whole group was lost. Helicopters began an aerial search the following morning while teams on the ground worked up from Camp 1. On Saturday, 1 August, officials said Purja's body had been recovered, and his company, Elite Exped, confirmed his death. Nepal's Prime Minister, Balendra Shah, offered his condolences.",
      "Those caught in the avalanche were Purja, Pur Bahadur “Yukta” Gurung, Nima Sherpa, Nadhira Al Harthy, Kili Pemba Sherpa, Nawang Thindu Sherpa, Gyalu Sherpa, Sohail Sakhi, Mallory Geis and Wang Zhong. Several were experienced guides from Nepal.",
      { image: "/images/broad-peak-ten.jpg", alt: "Named portraits and national flags of the ten climbers killed on Broad Peak", caption: "The 10 people who were killed" },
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
    image: "/images/everest-2026.jpg",
    imagePosition: "50% 25%",
    imageAlt: "A snow-covered summit lit gold by the sun above a rocky slope",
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
    image: "/images/manaslu.jpg",
    imagePosition: "50% 30%",
    imageAlt: "Manaslu rising above its glacier, with rows of expedition tents below",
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
    image: "/images/gangapurna.jpg",
    imagePosition: "50% 35%",
    imageAlt: "A mountain village and glacial lake below snow-covered peaks",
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
    title: "Kedartal Tragedy: When Snow Closed the Trail to Shiva’s Lake",
    category: "Fresh Dispatches",
    date: "2026-12-10",
    author: "Himalayan Dispatch Desk",
    excerpt: "Heavy snow and avalanches trapped a group on the Kedartal route. What happened, how the search unfolded and what the trek involves.",
    image: "/images/kedartal.jpg",
    imageAlt: "Kedartal lake below snow-covered Thalay Sagar",
    body: [
      "Uttarkashi, Uttarakhand.",
      "In the last week of October 2026, a short expedition to one of Garhwal’s most beautiful glacial lakes turned into one of the season’s worst trekking disasters. Seven trekkers and a local guide went missing on the Kedartal route above Gangotri after heavy snowfall and avalanches. By 6 November, rescuers had recovered seven bodies, and one person was still untraced.",
      {"heading": "The expedition"},
      "The forest department granted the permit on 26 October for a three-day trip. On 27 October, a party of 13 left Gangotri: seven trekkers and six support staff. One cook came back the next day. The others were due to return on 29 October.",
      "Five of the trekkers came from West Bengal: Rintu Mondal, Uday Ghosh, Ratan Ghosh, Tapas Bauri and Manoj Khawas, all from Bankura district. The other two were sisters from Lucknow, Deepika Verma (29) and Vartika Verma (28). Their guide, Siddharth Rana (25), was from Uttarkashi district.",
      {"heading": "What went wrong"},
      "On 29 October, the day of the planned return, heavy snow and avalanches struck and the route was blocked. Officials reported that the trekkers were stranded beyond Bhoj Kharak. Three porters and a cook were found safe near Kachchi Dhang on 31 October. The eight others could not be found.",
      "A weather warning for 29 October reportedly reached the authorities only after the group had set out. A Gangotri National Park official said there was no means of communication to alert the party.",
      {"heading": "The search"},
      {"list": ["30 October: The trekking agency, reported as Soul Seeker, informed the administration. It also sent porters and guides, who cleared about 6 km of the path.", "31 October to 1 November: Official rescue teams moved in, and helicopters flew reconnaissance sorties. Snow and bad weather slowed progress.", "2 November: A mountain rescue team from the State Disaster Response Force (SDRF) and the Nehru Institute of Mountaineering (NIM) was airlifted in. Tents and belongings were found, but weather halted the work.", "3 November: The first two bodies, a man and a woman, were recovered.", "4 November: Two more bodies were recovered, taking the toll to four.", "5 November: The count rose to six.", "6 November: A seventh body was recovered, and the search continued for the last missing person."]},
      "Officials said 10 to 12 feet of snow had piled up in the search area. Rescuers dug by hand because snow-clearing machines could not easily be brought in.",
      "As I write this, I have not come across any later report confirming that the eighth person has been recovered.",
      {"heading": "Questions from a family"},
      "Atul Verma, brother of the two sisters, alleged negligence by the agency. He said it had not contacted the family on the emergency numbers provided, questioned why the trek went ahead despite weather warnings, and claimed the guide lacked experience. I want to be clear that these are a relative’s allegations. I have not seen any official finding on them, or any response from the agency.",
      {"heading": "The official response"},
      "Gangotri National Park and the Uttarkashi Forest Division stopped issuing permits for treks at 4,000 m and above until conditions improved. This covered destinations including Kedartal and Kalindi Khal. Movement on the Gaumukh–Tapovan route was also barred because of accumulated snow.",
      {"heading": "About Kedartal"},
      "Kedartal is a glacial lake at roughly 4,750 m (about 15,500 ft) inside the Gangotri National Park region. It feeds the Kedar Ganga, a tributary of the Bhagirathi. Many trekkers call it Shiva’s lake. Its great attraction is the view of Thalay Sagar (6,904 m) rising above the water, with Bhrigupanth and other peaks nearby.",
      {"heading": "The route, stage by stage"},
      "The trek starts at Gangotri, which is about 240 km by road from Dehradun. Distances and altitudes differ between operators and news reports, so I have given the figures below as approximate.",
      {"table": [["Stage", "Distance", "Altitude reached", "Typical time"], ["Gangotri to Bhoj Kharak", "8–9 km", "about 3,800 m", "5–6 hours"], ["Bhoj Kharak to Kedar Kharak", "about 5 km", "about 4,300 m", "4–5 hours"], ["Kedar Kharak to Kedartal and back", "about 8 km round trip", "about 4,750 m", "6–7 hours"]]},
      "Gangotri to Bhoj Kharak: The trail crosses the Bhagirathi and climbs steeply almost at once, through forest, above the deep gorge of the Kedar Ganga. Before camp comes the best-known obstacle, the “Spider Wall”, a steep, slanting rock section with very little room for the feet. Bhoj Kharak takes its name from the bhoj, or Himalayan birch.",
      "Bhoj Kharak to Kedar Kharak: The distance is short but demanding. Trees give way to open, rocky country, and some stretches are prone to loose stones and slides. Kedar Kharak is a high meadow and the usual base for the lake.",
      "Kedar Kharak to Kedartal: The last push crosses moraine and boulders. Trekkers usually start early, spend a short time at the lake and descend to camp the same day.",
      {"heading": "Why it is considered difficult"},
      "Kedartal is graded moderate to difficult, and the short distance can mislead. The route gains about 1,300 m or more from Gangotri to the lake. That brings a real risk of altitude sickness. The gorge and steep slopes also mean that fresh snow can cut off the way back.",
      "The usual seasons are May to June and September to October. The October 2026 disaster shows that a date inside the season is no guarantee of safe weather.",
      {"heading": "Planning a trek here"},
      {"list": ["Confirm that permits are open with the forest or national park office. Do not rely on an old itinerary.", "Allow a day at Gangotri to acclimatise, and keep spare days for bad weather.", "Check the forecast for the whole trip, and agree in advance when the group will turn back.", "Ask the operator about the guide’s high-altitude experience, rescue plan, and satellite communication or tracking, where legally permitted.", "Leave your itinerary and emergency contacts with family, and carry insurance that covers high-altitude rescue."]},
      {"heading": "Lessons beyond one trek"},
      "Uttarakhand has seen such losses before. In June 2024, nine trekkers from Karnataka died after bad weather struck near Sahastra Tal. In October 2021, heavy snow caused deaths on the Lamkhaga Pass and in the Sunderdhunga valley.",
      "For me, Kedartal raises a pointed question: what use is a weather alert that cannot reach people already on the mountain?",
      "For the families from Bankura, Lucknow and Uttarkashi, an answer to that question would come too late. For the next group leaving Gangotri, it could matter a great deal."
    ]
  },
  {
    slug: "everest-1953-first-ascent",
    title: "Everest 1953: The Climb That Reached the Top of the World",
    category: "Summit Classics",
    date: "1953-05-29",
    author: "Himalayan Dispatch Desk",
    excerpt: "How Tenzing Norgay and Edmund Hillary, backed by a large team, made the first confirmed ascent of Everest.",
    image: "/images/everest-1953.jpg",
    imagePosition: "50% 0%",
    imageAlt: "Two climbers with oxygen equipment on a rocky, snowy slope high on a mountain",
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
    image: "/images/annapurna.jpg",
    imagePosition: "50% 20%",
    imageAlt: "A snow-covered peak rising above brown ridges under a deep blue sky",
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
