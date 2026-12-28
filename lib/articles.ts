import { everest1953 } from "./everest-1953";

export type Block =
  | string
  | { heading: string }
  | { image: string; alt: string; caption: string; variant?: "artifact" }
  | { facts: { label: string; value: string; note?: string }[]; note?: string }
  | { timeline: { date: string; title: string; detail: string }[] }
  | { route: { label: string; level?: string; detail: string }[]; note: string }
  | { profiles: { name: string; role: string; detail: string }[] }
  | { references: { id: number; title: string; url: string; description: string }[] }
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
  feature?: boolean;
  seoTitle?: string;
  metaDescription?: string;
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
    image: "/images/everest-aerial.webp",
    imagePosition: "50% 50%",
    imageAlt: "Aerial view of Mount Everest, Nuptse and the surrounding snow-covered ridges.",
    imageCaption: "Aerial view of Everest and Nuptse, 2014; file photograph, not Kobusch’s 2026 attempt.",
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
    image: "/images/nirmal-purja-2019.webp",
    imagePosition: "50% 23%",
    imageAlt: "Nirmal Purja wearing a marigold garland and a cap in Kathmandu.",
    imageCaption: "Nirmal Purja in Kathmandu on 30 October 2019, after completing his 14-peak project; file photograph.",
    body: [
      "Nirmal Purja, the Nepali-born British mountaineer who changed ideas of what was possible on the world's highest peaks, has died in an avalanche on Broad Peak in Pakistan's Karakoram. He was 43. Nine others climbing with him or near him on the mountain were also killed.",
      "The slide struck on Thursday, 30 July 2026, as the group was heading up towards the summit. It hit the normal route between Camp 2 and Camp 3, at roughly 6,600 metres, and swept the climbers down the slope. Early accounts differed on the exact time.",
      "Contact with the whole group was lost. Helicopters began an aerial search the following morning while teams on the ground worked up from Camp 1. On Saturday, 1 August, officials said Purja's body had been recovered, and his company, Elite Exped, confirmed his death. Nepal's Prime Minister, Balendra Shah, offered his condolences.",
      "Those caught in the avalanche were Purja, Pur Bahadur “Yukta” Gurung, Nima Sherpa, Nadhira Al Harthy, Kili Pemba Sherpa, Nawang Thindu Sherpa, Gyalu Sherpa, Sohail Sakhi, Mallory Geis and Wang Zhong. Several were experienced guides from Nepal.",
      { image: "/images/broad-peak-concordia.webp", alt: "Expedition tents at Concordia with Broad Peak and Gasherbrum IV in the background.", caption: "Broad Peak and Gasherbrum IV seen from Concordia, Pakistan; file photograph, not the avalanche or its victims." },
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
    image: "/images/everest-hillary-step-2010.webp",
    imagePosition: "50% 50%",
    imageAlt: "Snow-covered southern summit ridge of Mount Everest with climbers near the Hillary Step.",
    imageCaption: "Everest’s southern summit ridge and the Hillary Step in 2010; file photograph, not the 2026 climbing season.",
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
    image: "/images/manaslu-base-camp-2006.webp",
    imagePosition: "50% 50%",
    imageAlt: "Snow-covered Manaslu rising against a clear blue sky above rocky hills.",
    imageCaption: "Manaslu during a base camp trip in October 2006; file photograph, not the 2026 expedition season.",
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
    image: "/images/gangapurna-glacier-2015.webp",
    imagePosition: "50% 30%",
    imageAlt: "Steep snow-covered Gangapurna mountain and its glacier framed by a rocky slope.",
    imageCaption: "Gangapurna and its glacier in November 2015; file photograph, not the 2026 accident.",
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
    image: "/images/kedartal-thalay-sagar-2008.webp",
    imagePosition: "50% 50%",
    imageAlt: "Kedartal lake below Thalay Sagar, surrounded by rocky and snowy slopes.",
    imageCaption: "Thalay Sagar viewed from Kedartal, Uttarakhand, in October 2008; file photograph, not the reported avalanche.",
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
  everest1953,
  {
    slug: "annapurna-1950-first-8000er",
    title: "Annapurna 1950: The First 8,000-Metre Summit and Its Price",
    category: "Summit Classics",
    date: "2026-12-28",
    author: "Himalayan Dispatch Desk",
    excerpt: "Maurice Herzog and Louis Lachenal reached the top, then began a desperate retreat.",
    image: "/images/annapurna-i-2015.webp",
    imagePosition: "50% 50%",
    imageAlt: "Snow-covered Annapurna I massif catching golden sunlight above a dark valley.",
    imageCaption: "Annapurna I from Annapurna Base Camp in November 2015; modern photograph of the mountain, not the 1950 expedition.",
    body: [
      "On 3 June 1950, two Frenchmen stood on the summit of Annapurna, 8,091 metres above the sea. Maurice Herzog and Louis Lachenal had done what nobody before them had managed: climb a mountain higher than 8,000 metres. They reached the top without bottled oxygen, on a peak that their team had struggled even to find a way to only a few weeks earlier.",
      "The success came at a terrible price. Within three days the two summit climbers were badly frostbitten, their companions had been caught in a storm, and the whole party was fighting to get off the mountain alive.",
      {"heading": "A door opens in Nepal"},
      "For much of the early 20th century, Nepal was largely closed to foreign mountaineers. Expeditions to Everest went through Tibet instead. That changed at the end of the 1940s, and the French Alpine Club was given permission to attempt either Dhaulagiri or Annapurna in 1950. Both stood higher than 8,000 metres, and neither had been properly explored by climbers.",
      "Herzog was chosen to lead. With him went three professional mountain guides from the Alps: Lachenal, Lionel Terray and Gaston Rébuffat. Jean Couzy and Marcel Schatz completed the climbing team. Jacques Oudot came as doctor, Marcel Ichac as filmmaker and photographer, and Francis de Noyelle as liaison. The climbers depended heavily on a team of Sherpas led by the sirdar, Ang Tharkay.",
      "The expedition left Paris at the end of March. After travelling through India, it set off on foot into Nepal with 160 porters, eight Sherpas, nine Frenchmen and about six tonnes of equipment.",
      {"heading": "First, find the mountain"},
      "The team made its base at Tukucha, a village in the Kali Gandaki valley. Dhaulagiri rose directly above them. Annapurna was hidden behind the great wall of the Nilgiri peaks.",
      "Their maps were vague and in places wrong. For weeks, small groups went out to look for routes, crossing ground that was new to them. Dhaulagiri's long, jagged ridges looked too dangerous, because a retreat in bad weather might be impossible. The monsoon, expected in early June, was getting closer.",
      "On 14 May the team held what Herzog called a council of war. They decided to turn to Annapurna, although they still did not know whether there was a way up it.",
      "Lachenal and Terray first tried a spur on the north-west side. It offered hard climbing and no practical route for carrying loads, and the attempt was abandoned at about 6,000 metres. Lachenal and Rébuffat then explored the glacier on the north face. It was exposed to avalanches, but it offered a possible line to the top. Herzog sent an urgent message back to Tukucha telling the rest of the expedition not to waste a day.",
      {"heading": "A race against the monsoon"},
      "Months of planning had persuaded the team that speed mattered. The less time they spent high on the mountain, the less they would be worn down by altitude and weather. They now put that idea to the test.",
      "Camps were pushed up the north face in quick succession. The climbers sank into soft snow up to their waists, worked around towers of ice and fixed ropes on the steeper sections to help the loaded Sherpas. Avalanches thundered around them, and the weather usually turned bad in the early afternoon. Headaches, sleepless nights and loss of appetite added to the strain.",
      "On 2 June, Herzog and Lachenal reached the site of Camp V with Ang Tharkay and Ang Dawa. There was no natural platform, so they had to cut one out of the steep slope for a single small tent. Herzog asked the two Sherpas whether they wished to stay. Ang Tharkay said he would have liked to go to the summit, but his feet were beginning to freeze, and the pair went down.",
      {"heading": "To the summit"},
      "Herzog and Lachenal spent a miserable night as wind drove snow against the tent. They were too exhausted to make a hot drink in the morning, and their boots had frozen hard. At about six o'clock on 3 June they set off.",
      "They climbed unroped across the steep glacier that the team had named the Sickle. Lachenal was worried that his feet were freezing. A narrow gully led them towards the summit ridge, and after hours of slow, breathless effort they reached the top.",
      "Lachenal wanted to go down at once. Herzog paused to take photographs with flags and pennants, including the now famous pictures of a flag tied to his ice axe. On the way down he took off his gloves, and they slid away down the mountain. He had spare socks in his rucksack but, affected by the altitude, did not think to use them on his hands.",
      {"heading": "The descent"},
      "Terray and Rébuffat had come up to Camp V, and they took the two men in. Lachenal arrived after a fall below the camp. Through the night, their companions rubbed frozen hands and feet as more snow piled against the tents.",
      "The next day, 4 June, all four started down in thick cloud and falling snow. They could not find Camp IV. As darkness came, Lachenal broke through into a crevasse, and it became their shelter. The four men spent the night inside it with a single sleeping bag between them, their boots off and little hope of seeing another day.",
      "In the morning a slide of powder snow buried their equipment. Terray and Rébuffat were now snow-blind, having removed their goggles to see in the storm. Herzog searched the snow for the missing boots before anyone could leave. They shouted for help, and Schatz, coming from Camp IV, found them only about 200 metres away.",
      "The danger was not over. Lower down, a slab of snow broke away, carrying off Herzog and the two Sherpas with him, Sarki and Aila. Herzog was left hanging upside down by the rope over a drop in the ice. All three survived. More Sherpas climbed up to help, and Phu Tharkay and Ang Tharkay brought Herzog across the last plateau to Camp II, where Oudot was waiting.",
      {"heading": "The long way home"},
      "Getting off the mountain was only the beginning. The injured men had to be carried for weeks through rough country as the monsoon rains arrived. Oudot treated infection and amputated dead fingers and toes along the way. Herzog lost all his fingers and toes, and Lachenal lost all his toes. The team returned to France in July to a heroes' welcome.",
      {"heading": "The story and the questions"},
      "Herzog's book, Annapurna, appeared in 1951 and became one of the best-known works in mountaineering. It inspired generations of climbers with its account of courage and friendship.",
      "It was not the whole story. Members of the team had signed an agreement that restricted them from publishing their own accounts for five years, which left Herzog's version dominant. Lachenal died in a skiing accident in 1955. His journals, published in a fuller form in 1996, and new writing about Rébuffat raised questions about the official account, including how the expedition had been led and how Lachenal's part had been portrayed.",
      "These later sources did not take away the difficulty of what the team achieved. They gave readers a more human picture, with doubts and disagreements alongside the bravery.",
      {"heading": "Why it still matters"},
      "Annapurna was not climbed again until 1970. In the years between, climbers reached the summits of Everest, K2 and most of the other 8,000-metre peaks. Annapurna kept its reputation as one of the most dangerous of them all, largely because of its avalanches.",
      "The 1950 expedition explored a mountain, chose a route and climbed it in a matter of weeks. It opened the age of the 8,000-metre peaks. It also showed, from the very first one, that the summit is only half of the journey, and that those who reach it often owe their lives to the people below.",
      {"heading": "Sources"},
      {"list": [{"text": "Maurice Herzog, “Annapurna”, Himalayan Journal, volume 16", "href": "https://www.himalayanclub.org/hj/16/2/annapurna/"}, {"text": "Explorersweb: the 75th anniversary of the first ascent", "href": "https://explorersweb.com/the-75th-anniversary-of-the-first-ascent-of-an-8000m-peak-annapurna-i/"}, {"text": "Wikipedia: 1950 French Annapurna expedition", "href": "https://en.wikipedia.org/wiki/1950_French_Annapurna_expedition"}, {"text": "Wikipedia: Maurice Herzog", "href": "https://en.wikipedia.org/wiki/Maurice_Herzog"}]}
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
