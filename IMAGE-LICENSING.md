# Editorial image audit — 28 December 2026

All ten editorial image placements now reference locally hosted WebP images with explicit Creative Commons licences allowing commercial use, as listed in IMAGE-COPYRIGHT-REGISTER.csv and lib/image-credits.ts. These are source-record checks and not a legal guarantee. Image captions state when photos are historical/contextual rather than depicting the reported event. Original image filenames have been removed to avoid accidental reuse. The supplied logo and site icon are unchanged brand assets; their rights have not been independently audited.

## Notable decisions
- Used a historical aerial photograph of Everest for the Kobusch article rather than an unverified portrait.
- Replaced the unverified composite of ten victims with a contextual photograph of Broad Peak and Gasherbrum IV; the text identifying the individuals is unchanged.
- Used an authentic 1953 photograph of Hillary with Tenzing, with VRT-confirmed licence record; original photographer not independently verified.
- Used a modern photograph of Annapurna I for the 1950 article and identified it as modern.
- The Kedartal source appears to match the previous image; downloaded the licensed original and added attribution.
- Images are resized/re-encoded for local delivery, and responsive cropping may occur; credit and modification information is visible alongside the images.

## Adding future photos
1. Find the exact file's licence record and check that commercial use is allowed. Never assume a news or search image is reusable.
2. Save the original source and licence links, photographer, title, photo date, and any special credit. Retain records of the licence.
3. Download the image locally, and add a matching entry to lib/image-credits.ts, including any changes made and accurate context. Update the register.
4. Reference the local path in lib/articles.ts (or the relevant page). Captions and linked credit/licence are displayed automatically for registered images.
5. Distribute adaptations of CC BY-SA photos under the same or a compatible licence. Do not claim ownership of third-party photos or imply photographer endorsement.

Article factual accuracy, legal ownership of the supplied brand assets, and editorial sources were outside this image-only audit. Verify current news claims before publishing.

## Validation
- `npm ci` installed the dependencies from the existing lockfile.
- `npx tsc --noEmit` passed.
- `npm run build` passed (all 22 static build pages generated).
- `npm run lint` passed with four non-fatal warnings about plain HTML img tags, consistent with the existing image rendering approach.
- Verified all ten WebP files can be decoded, their recorded SHA-256 hashes match, and rendered HTML includes the matching source and licence links; also verified the hero CSS reference and all local image references.
- Browser visual screenshot testing was unavailable in this environment; the site was not published or pushed to GitHub.

## Everest 1953 feature update
Three additional commercially reusable archival or museum-object images have been added, bringing the register to 13 unique editorial image files. The 1958 Caucasus group photograph features John Hunt, and is explicitly distinguished from the 1953 expedition. The ice axe and medal are photographs of historical objects, not reconstructions. The modern Hillary Step photograph is labelled as a later view. All new files have individual source and licence links, credit, modifications and hashes in the register; the existing 1953 hero image is retained. The article now also includes linked documentary references and an original, not-to-scale route schematic.


## Compact in-place image credits
No separate image-credit page is published. The captions retain the credited rights holder, linked original title and licence. A small, collapsed “Photo details” disclosure alongside each credit contains the complete modification notice, making it available to readers without placing technical wording in the default caption. The full internal CSV and TypeScript registries remain in the source project (not served as website pages).

## Annapurna 1950 editorial feature
Three independently checked Creative Commons source files were added: the Tukuche landscape (Bijay chaurasia, CC BY-SA 4.0), Dhaulagiri from Muktinath (Lurey Rohit, CC BY-SA 4.0), and the north-facing Annapurna Sickle photograph (Jean-Marie Hullot, CC BY 2.0, previously cropped by Thincat). The existing Annapurna hero is retained. All four photographs are modern contextual views, not archival photographs of the 1950 expedition. No historical portraits were added because clearly applicable commercial-use rights were not established. Full source links, provenance and SHA-256 hashes are kept in the internal register. The previous compact caption and modification disclosure format remains in place.

## Concise editorial captions
All editorial captions now prioritise subject, place, and verified date. Redundant disclaimers comparing a photograph to an event decade(s) earlier have been removed, with the concise “file photo” label retained in sensitive/current-news contexts when helpful. Museum photographs identify the object and its historical date without implying when the object was photographed. Credits, exact source and licence links, modification disclosures and the internal register remain in place.

During this caption review, the previous Broad Peak contextual photograph was retired as a precaution because its embedded creator name differed from the credit on the source page. It was replaced with Sallahuddin shah's clearly credited June 2010 photograph of Broad Peak and Gasherbrum IV, sourced from Commons under CC BY-SA 4.0. The new record replaces the previous one in the active registry; previous project snapshots are unchanged.

## Jost Kobusch portrait
The contextual Everest aerial image has been replaced for the Jost Kobusch article and its cards by Jost Kobusch.jpg (12 September 2017), credited to Jost Kobusch and released under CC BY 4.0. The Wikimedia file record confirms rights-holder permission via VRT ticket 2021111410000565. The original is resized and converted to WebP for local hosting, and cards may crop at some viewport sizes. The dated caption identifies the photo as an earlier view; it is not a photograph of the 2026 attempt. The original source and licence are linked beside the photo. The old aerial image is no longer used in the current project.

## Caption-free homepage hero
The former Creative Commons homepage photograph has been retired and replaced with the previously generated Himalayan Peaks at Golden Sunrise artwork supplied for Himalayan Dispatch. It is a decorative AI-generated illustration, not a documentary photograph of an identified location. The original artwork has been converted to WebP without changing its composition. The new hero does not carry a visible caption or third-party photo credit; its provenance and hashes are recorded in the CSV. All editorial photos and their on-page captions, linked source and licence credits, and modification disclosures remain unchanged.

## Manaslu 2026 feature
Added an individually verified CC BY-SA 4.0 photograph of Samagaun village by Nabin K. Sapkota. The Commons source SHA-1 matches the downloaded original. The source and EXIF dates differ within 2024, so the caption identifies the year only. The photo is contextual and is not presented as a photograph of the 2026 season. The existing Ben Tubby Manaslu photograph remains the article hero.

## Everest 2026 season feature
New hero photograph of climbers crossing the Khumbu Icefall, taken 16 May 2026 by AngeliSherpa (EXIF credit sherpa_angeli), CC BY-SA 4.0. Date, author identity and original SHA-1 checked against the Wikimedia file record. It depicts the actual 2026 spring season, not necessarily the record summit day. The previously licensed 2010 Hillary Step photograph is retained as a dated contextual figure. All source and licence links and technical modification disclosures are kept beside both photographs.

## Nirmal Purja / Broad Peak feature
Added a contextual K2 photograph from 2006 by Svy123, selected under the explicit CC BY 3.0 licence. The exact original matches the Commons SHA-1. The file description and EXIF disagree on the month, so the caption gives the year only. Existing Nirmal Purja portrait and Broad Peak/Gasherbrum IV photo remain. No graphics of the accident, unverified portraits or non-licensed news photographs were added.

## Gangapurna 2026 feature
Added a contextual photograph of Manang village from 26 September 2006 by Schutz, distributed under CC BY-SA 3.0. The original Commons record identifies it as the photographer’s own work and the embedded copyright confirms the licence. The photo is not from the 2026 search. The original file and local WebP hashes are recorded in the copyright register. The existing Gangapurna hero is retained. No unverified portraits or accident photographs were added.

## Jost Kobusch 2026 feature
The licensed 2017 portrait remains the hero. The 2014 DLR aerial photo is restored as a contextual in-article figure only, with the rights-holder’s own page confirming CC BY 3.0 (https://www.dlr.de/en/images/2014/1/approaching-mount-everest_13543). The source and local hashes match the earlier verified copies. Added an April 2007 photograph of Lho La by McKay Savage, CC BY 2.0, with a confirmed Flickr licence review and matching EXIF date. The Wikimedia version was cropped by Thincat from the original Flickr photo before our WebP conversion; this is recorded in the credits. All captions explicitly date the archival photographs; none are represented as 2026 expedition images.

## Kedartal 2026 feature
Added a contextual photograph of Gangotri Temple by Arupamdas under CC BY-SA 4.0. The Wikimedia Commons source is identified as own work and its SHA-1 matches the downloaded original. The description and embedded camera date disagree on the exact day but agree on June 2013, so the caption uses only month/year. The existing Thalay Sagar/Kedartal hero remains. No images of victims, the avalanche or the rescue without verified commercial permission were added.

## Nanda Devi 1936 feature
* Modern Nanda Devi photograph by Ashwani Kumar (10 October 2014), CC BY-SA 4.0, and a 2015 schematic by Thincat (CC BY-SA 4.0) are both own-work Commons uploads with verified source SHA-1 values. Converted assets retain the same licence.
* Historical photograph by Jakub Bujak, 2 July 1939, is attributed in the original Himalayan Journal, vol. 12 (1940), plate 11. Commons records public domain in India and the US as well as countries with life-plus-80 or shorter terms. Source scan is only 350 × 212 pixels and is retained at that size.
* No photographs of the actual 1936 expedition are included: available candidates had insufficiently clear provenance or reuse rights for the commercial site. The later photographs and map are explicitly dated. All source links, licence terms, technical conversions and hashes are included in the register and on-page credits, without adding a public image-credits page.

## Nanda Devi Unsoeld 1976 feature
Two historical contextual photographs of Nanda Devi from June 1980 (north face from Deo Damla and western view from near Deodi) are photographer Asmdorje’s own work, each licensed CC BY-SA 4.0. The file titles identify the dates of the photographed scenes; digitisation dates in 2022 are not the dates of exposure. The modern Nanda Devi Temple photograph by Harshit SR (7 February 2024) is likewise own work under CC BY-SA 4.0. All three downloads match their individual Commons SHA-1 records, and resized WebP derivatives retain the same licence. Captions give the actual scene dates. No portrait of Nanda Devi Unsoeld or photograph of the 1976 expedition is included because commercial reuse rights for located images were insufficiently clear. Source links, licences and conversion disclosures appear with the relevant images; the internal copyright register retains original and local hashes.

## Martin Moran / Nanda Devi East 2019 feature
Added two contextual photographs dated after the expedition: the twin peaks from Ranikhet on 1 December 2019 by Harshit SR (CC BY-SA 4.0) and terraced hillsides in Munsiyari on 16 July 2019 by Shyamal L. (CC BY-SA 3.0). Each individual Commons record identifies the photographer’s own work and the downloaded original matches its SHA-1. WebP derivatives retain the respective licences, with attribution, linked source, licence and modification disclosures beside the images. The existing individually verified 1939 photograph by Jakub Bujak is reused with its original date and attribution to illustrate earlier mountaineering history. No expedition photograph, portrait of Moran or footage of the accident is reproduced, as commercial reuse rights for located candidates could not be verified.

## Draupadi Ka Danda II 2022 feature
Three individually licensed contextual photographs are included: Amar (AmarChandra), October 2003, Draupadi Ka Danda (CC BY-SA 2.0, selected from the explicit multiple licences); Atudu, Uttarkashi, 14 September 2015 (CC BY-SA 4.0); and Harshit SR, Harsil valley, 30 September 2024 (CC BY-SA 4.0). The first is an author-credited scan uploaded by AmarChandra in 2005; its caption does not identify which of the two peaks is shown because the original record refers to Draupadi Ka Danda without specifying the summit. The other two are photographer-uploaded own work. The original files match individual Commons SHA-1 digests; WebP derivatives retain the respective licences. All scenes are clearly dated and none purports to show the avalanche, search or victims. No unverified victim portraits, actual disaster photographs or official photographs with unclear commercial reuse rights have been included.

## Broad Peak winter 2026–27 feature
- Reuses the previously registered 2010 Broad Peak and Gasherbrum IV photo as the contextual hero.
- Adds the 2010 Denis Urubko portrait by Andrei Starkov (CC BY-SA 3.0, VRT-confirmed permission) and the 2015 Urdokas/Baltoro view by S.F nadeem (CC BY-SA 4.0). Both downloaded original SHA-1 checks match Commons.
- No unlicensed contemporary images of the climbers were used. Both new photos are explicitly dated file photos. Their licence and source links, modification notices, checksums and creator/copyright metadata are recorded.

## Western Himalayan avalanche crisis, December 2026
Added three archival location photographs individually licensed CC BY-SA 4.0 on Wikimedia Commons: Sonamarg (Gayatri Priyadarshini, 19 December 2013), Sissu (Navneet Sharma, 7 November 2020), and Auli (ArmouredCyborg, 4 January 2017). Each original matches its Commons SHA-1; the derivatives retain the same licence. Captions identify each as a dated file photo, not imagery of the current emergency. No unverified photographs of the ongoing disaster, casualties or rescuers were used. The original source, licence, photographer credit, modification details, creator metadata and checksums are recorded.

## Jost Kobusch second winter push, 29 December 2026
The follow-up reuses the already registered DLR aerial view of Everest and Nuptse (January 2014, CC BY 3.0) and Jost Kobusch's own 2017 tent photograph (CC BY 4.0, VRT-confirmed). Both retain their linked source, credit, licence and modification details. No tracker screenshots or unlicensed contemporary photographs are reproduced.

## Indian mountaineering and Karakoram 2026 features
Added three individually verified archival photographs: the view from Kuari Pass by Bidhubhusan Patel (30 October 2015), the Zanskar range at Rangdum by Narender9 (1 June 2012) and the view from Gasherbrum II by Syed Hasan Shabbar (23 July 2017). Each individual Wikimedia Commons source identifies the image as own work under CC BY-SA 4.0, and each original SHA-1 matches the downloaded bytes. WebP derivatives retain that licence. Existing licensed contextual photographs of Sissu, K2 and the Baltoro approach are reused. None is represented as a photograph of a 2026 expedition. Source links, licence terms, credits, modification disclosures and hashes are retained without adding a public image-credits page.

## Changabang 1974 feature
Added two contextual mountain photographs from Wikimedia Commons, individually licensed CC BY-SA 4.0: Kalanka and Changabang from the Bagini Glacier by Mechsourav (uploaded 2 May 2019; actual capture date unknown because the source date is invalid and camera dates are unset), and the Nanda Devi peaks from Kalanka by Asmdorje (June 1980 according to the file title; digitised/uploaded in 2022). The individual records identify both as own work, and each downloaded original matches its Commons SHA-1. Resized WebP copies retain the same licence and are registered with full credits, original links, creator and copyright metadata, modification disclosures and SHA-256 values. The existing Nanda Devi Sanctuary map is reused. The images are contextual, not photographs of the 1974 expedition, and no unverified expedition portraits are reproduced.

## Original animated Changabang route illustration
The optional inline SVG panorama in `components/ChangabangRouteMap.tsx` is an original schematic illustration made for Himalayan Dispatch from the route sequence described by Bonington and Scott in the linked expedition reports. The visual mountains and route placement are stylised and do not represent surveyed terrain, coordinates, scale or a modern climbing guide. No external imagery is incorporated. The full route remains readable with animation disabled, and readers' reduced-motion settings are respected.
