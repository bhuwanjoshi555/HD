export type EditorialImageCredit = {
  title: string;
  credit: string;
  source: string;
  license: string;
  licenseUrl: string;
  caption: string;
  alt: string;
  changes: string;
  verified: string;
  notes: string;
  width: number;
  height: number;
  sha256: string;
  sourceBytesSHA256: string;
};

export const imageCredits: Record<string, EditorialImageCredit> = {
  "/images/everest-sunrise.webp": {
    "title": "Sunrise over Everest.jpg",
    "credit": "Sebastian Werner",
    "source": "https://commons.wikimedia.org/wiki/File:Sunrise_over_Everest.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "caption": "Sunrise over Everest from Kala Patthar, Nepal (2011).",
    "alt": "Mount Everest and nearby snowy peaks silhouetted against the rising sun.",
    "changes": "Resized and converted to WebP; displayed with a dark gradient and responsive cropping",
    "verified": "2026-12-28",
    "notes": "Flickr licence confirmed by Wikimedia in 2012.",
    "width": 1800,
    "height": 1350,
    "sha256": "b5cbe69d91b770e2afe86f6e5948de5d6bf66aac9628ddcf6f61cd87f32a56b8",
    "sourceBytesSHA256": "db78e0b863c5c9ed90b893e721beb4f658b4b241ebd4a90c0816ee117213fbc2"
  },
  "/images/everest-aerial.webp": {
    "title": "Everest 2.jpg",
    "credit": "Deutsches Zentrum für Luft- und Raumfahrt (DLR)",
    "source": "https://commons.wikimedia.org/wiki/File:Everest_2.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "caption": "Aerial view of Everest and Nuptse, 2014; file photograph, not Kobusch’s 2026 attempt.",
    "alt": "Aerial view of Mount Everest, Nuptse and the surrounding snow-covered ridges.",
    "changes": "Converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "DLR photograph; original source linked by Wikimedia.",
    "width": 1079,
    "height": 607,
    "sha256": "1821fd24632edab41a4146c47aef75a851101247cbea67c6901f676340b2f46c",
    "sourceBytesSHA256": "9843ff4dc883958c23b1af4a1d5e547dbb851ae7c18973cafc68764fa262eca2"
  },
  "/images/nirmal-purja-2019.webp": {
    "title": "Nirmal Purja.jpg",
    "credit": "Gwrthanesh (Thaneswar)",
    "source": "https://commons.wikimedia.org/wiki/File:Nirmal_Purja.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Nirmal Purja in Kathmandu on 30 October 2019, after completing his 14-peak project; file photograph.",
    "alt": "Nirmal Purja wearing a marigold garland and a cap in Kathmandu.",
    "changes": "Resized and converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Photographer describes this as own work, dated 30 October 2019.",
    "width": 1434,
    "height": 1600,
    "sha256": "bd8b39389126718399252b4b329218ed9b475f585f2febc5b27324bfc77719c2",
    "sourceBytesSHA256": "cf7c86d929d4b5b05367748199bfd92bbb77794049ccc412c8c05c9bd1b76930"
  },
  "/images/broad-peak-concordia.webp": {
    "title": "Mountains of gb Pakistan.jpg",
    "credit": "Muhammad Nazir Baltistani",
    "source": "https://commons.wikimedia.org/wiki/File:Mountains_of_gb_Pakistan.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Broad Peak and Gasherbrum IV seen from Concordia, Pakistan; file photograph, not the avalanche or its victims.",
    "alt": "Expedition tents at Concordia with Broad Peak and Gasherbrum IV in the background.",
    "changes": "Resized and converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Own work; source includes peak annotations.",
    "width": 1800,
    "height": 1200,
    "sha256": "00d53c59a746879f235ba60dd0382af76eb775ba5832a22fb851f4b578d7e91f",
    "sourceBytesSHA256": "6e13df0db8f6832a9c1a0b3f3df040ae83170255d9f0bc9b700c8da08f33d51c"
  },
  "/images/everest-hillary-step-2010.webp": {
    "title": "Hillary Step near Everest top.jpg",
    "credit": "Debasish biswas kolkata",
    "source": "https://commons.wikimedia.org/wiki/File:Hillary_Step_near_Everest_top.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Everest’s southern summit ridge and the Hillary Step in 2010; file photograph, not the 2026 climbing season.",
    "alt": "Snow-covered southern summit ridge of Mount Everest with climbers near the Hillary Step.",
    "changes": "Resized and converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Own work dated 17 May 2010.",
    "width": 1800,
    "height": 1135,
    "sha256": "8b332b1fc84c549eca2ade38fda62f0b4c0dc31d8a8522adb8f398c02a1cd131",
    "sourceBytesSHA256": "cf599e374aa6b3e473ecb4a79092d5152a160a8b31a8054c71aecae67cc47d3a"
  },
  "/images/manaslu-base-camp-2006.webp": {
    "title": "Manaslu, from base camp trip.jpg",
    "credit": "Ben Tubby",
    "source": "https://commons.wikimedia.org/wiki/File:Manaslu%2C_from_base_camp_trip.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "caption": "Manaslu during a base camp trip in October 2006; file photograph, not the 2026 expedition season.",
    "alt": "Snow-covered Manaslu rising against a clear blue sky above rocky hills.",
    "changes": "Converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Flickr licence confirmed by Wikimedia in 2007.",
    "width": 1600,
    "height": 1063,
    "sha256": "b967da5b73626fc4583a1b0c65803ff2a575b51709e577d9dcdb268a808f48ba",
    "sourceBytesSHA256": "efdda02331bda54b0157a6b516cc8eb109004928bb2715badedf1ee42229a24f"
  },
  "/images/gangapurna-glacier-2015.webp": {
    "title": "Gangapurna mt and glacier.jpg",
    "credit": "Vadim Tolbatov",
    "source": "https://commons.wikimedia.org/wiki/File:Gangapurna_mt_and_glacier.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Gangapurna and its glacier in November 2015; file photograph, not the 2026 accident.",
    "alt": "Steep snow-covered Gangapurna mountain and its glacier framed by a rocky slope.",
    "changes": "Converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Own work dated 5 November 2015.",
    "width": 1067,
    "height": 1600,
    "sha256": "28abea96729e273f7c7ed2139e7c35e78bd05ab22c5d1d79bc0a77ac9204a5b9",
    "sourceBytesSHA256": "e957339e7b106261df5104833c9f5c7c23d73c193444fa2f7896464517354540"
  },
  "/images/kedartal-thalay-sagar-2008.webp": {
    "title": "Thalay Sagar.jpg",
    "credit": "Kailas98",
    "source": "https://commons.wikimedia.org/wiki/File:Thalay_Sagar.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Thalay Sagar viewed from Kedartal, Uttarakhand, in October 2008; file photograph, not the reported avalanche.",
    "alt": "Kedartal lake below Thalay Sagar, surrounded by rocky and snowy slopes.",
    "changes": "Resized and converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Own work dated 2 October 2008. The old image appears to show the same view; replaced with verified source file.",
    "width": 1800,
    "height": 1350,
    "sha256": "3303e6544794fddb200fd4b50a101154844bf7c3e36e7883d547ba0357936baf",
    "sourceBytesSHA256": "2a3caa0f80bce5041008c5febd47c50f0478f774613e9d624521ae5830d15a1d"
  },
  "/images/hillary-tenzing-1953.webp": {
    "title": "Edmund Hillary and Tenzing Norgay.jpg",
    "credit": "Jamling Tenzing Norgay (credited rights holder)",
    "source": "https://commons.wikimedia.org/wiki/File:Edmund_Hillary_and_Tenzing_Norgay.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Edmund Hillary and Tenzing Norgay after the first confirmed ascent of Everest on 29 May 1953.",
    "alt": "Black-and-white photograph of Edmund Hillary and Tenzing Norgay smiling in expedition gear with oxygen equipment.",
    "changes": "Converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Wikimedia VRT permission confirmed, ticket 2010082410001625; original photographer not independently established.",
    "width": 828,
    "height": 494,
    "sha256": "f2cb61f1dcc35510d95d1b06646565f78a204fe4f24526cef9aaf6ef4e0917d6",
    "sourceBytesSHA256": "54415cdb2608c654d1096f4545e10685f7138e3569abdb3bb1c473d529755c1e"
  },
  "/images/annapurna-i-2015.webp": {
    "title": "Annapurna 1.jpg",
    "credit": "Wang Lama Humla",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna_1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Annapurna I from Annapurna Base Camp in November 2015; modern photograph of the mountain, not the 1950 expedition.",
    "alt": "Snow-covered Annapurna I massif catching golden sunlight above a dark valley.",
    "changes": "Resized and converted to WebP; display may crop at some screen sizes",
    "verified": "2026-12-28",
    "notes": "Own work dated 11 November 2015; Wiki Loves Earth 2016.",
    "width": 1800,
    "height": 1231,
    "sha256": "4cbf5807516705e33701a91d4abba2e4e9bc9b08456f1843d176118482b19e3a",
    "sourceBytesSHA256": "d0d31d03b382c7a84e6344d4389c6603e9be62f83806096bb18d6dadf303ad8a"
  },
  "/images/john-hunt-1958.webp": {
    "title": "Кавказ,12 июля 1958.jpg",
    "credit": "Teodor Mower",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D0%B2%D0%BA%D0%B0%D0%B7%2C12_%D0%B8%D1%8E%D0%BB%D1%8F_1958.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Sir John Hunt in the Caucasus in 1958, five years after the Everest expedition.",
    "alt": "Sir John Hunt with a group of mountaineers in the Caucasus in 1958.",
    "changes": "Converted to WebP",
    "verified": "2026-12-28",
    "notes": "Wikimedia file identifies author and own-work CC BY-SA 3.0 licence; not a 1953 photo.",
    "width": 862,
    "height": 613,
    "sha256": "18d11f2c7cd7604e48ddbb308f1190bbfd18470f5eb22d1e6ac150f89608d80e",
    "sourceBytesSHA256": "c096a700e80cbadbe46f56d05ded82a5c3ae0bb79b1c1580c6c44fb75ce320c8"
  },
  "/images/hillary-original-ice-axe.webp": {
    "title": "Axe, ice (AM 2008.30.1-1).jpg",
    "credit": "Collection of Auckland War Memorial Museum Tāmaki Paenga Hira, 2008.30.1. © Auckland Museum",
    "source": "https://commons.wikimedia.org/wiki/File:Axe%2C_ice_%28AM_2008.30.1-1%29.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "caption": "Hillary’s actual Simond ice axe, used on the first ascent of Everest. Museum photograph of the surviving object.",
    "alt": "Museum photograph showing the original wooden-handled Simond ice axe used by Hillary.",
    "changes": "Resized and converted to WebP",
    "verified": "2026-12-28",
    "notes": "Auckland Museum catalogue: https://www.aucklandmuseum.com/collection/object/671988; confirms object and CC BY 4.0.",
    "width": 1067,
    "height": 1600,
    "sha256": "9a681670ef7046879a866fa613809be03ff136400cc8c91e25027300ee76a366",
    "sourceBytesSHA256": "435b373f6f6db41d58fb16bdf5cb408fca13706dbd647bdae7a0a98133481076"
  },
  "/images/everest-hubbard-medal.webp": {
    "title": "Medal, award (AM 2014.7.23-6).jpg",
    "credit": "Collection of Auckland War Memorial Museum Tāmaki Paenga Hira, 2014.7.23. Gift of Peter and Sarah Hillary. © Auckland Museum",
    "source": "https://commons.wikimedia.org/wiki/File:Medal%2C_award_%28AM_2014.7.23-6%29.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "caption": "The Hubbard Medal presented in 1954 to recognise the British Everest expedition. Museum photograph of the surviving medal.",
    "alt": "Bronze Hubbard Medal inscribed with the names of John Hunt, Edmund Hillary and Tenzing Norgay.",
    "changes": "Resized and converted to WebP",
    "verified": "2026-12-28",
    "notes": "Auckland Museum has released the photograph under CC BY 4.0, as recorded on Commons.",
    "width": 1600,
    "height": 1523,
    "sha256": "47c475b59ec3e0c5240a0a3d67c5f45f04e6d5235ec931a78e22c0da3c368b87",
    "sourceBytesSHA256": "b07b5f243055a315cefd27e809ee8a4b50e1b8d37fbc309260849aa3824ed46f"
  }
};
