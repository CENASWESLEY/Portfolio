/**
 * @typedef {Object} ChannelCover
 * @property {string} src - Local artwork URL relative to index.html.
 * @property {string} alt - Accessible description of the artwork.
 * @property {string} [title] - Optional visible caption.
 */

/**
 * @typedef {Object} ChannelGallerySection
 * @property {string} title - Section heading.
 * @property {string} [category] - Short section description.
 * @property {ChannelCover[]} covers - Artwork in display order.
 */

/**
 * @typedef {Object} ChannelAccount
 * @property {string} id - Unique account identifier.
 * @property {string} name - Display name shared by the heading and selector.
 * @property {string} description - Introductory account text.
 * @property {string} [handle] - Public platform handle.
 * @property {string} [avatar] - Optional local avatar URL.
 * @property {string} [profileUrl] - Account link; omit until the owner supplies it.
 * @property {string} [galleryTitle] - Primary gallery heading.
 * @property {string} [galleryCategory] - Primary gallery description.
 * @property {ChannelCover[]} [covers] - Primary artwork in display order.
 * @property {ChannelGallerySection[]} [gallerySections] - Additional galleries for the same account.
 */

/**
 * @typedef {Object} ChannelPlatform
 * @property {string} id - Platform identifier matching the HTML tabs.
 * @property {string} label - Visible platform name.
 * @property {ChannelAccount[]} accounts - Selectable platform accounts.
 */

/** @type {ChannelPlatform[]} */
export const channelPlatforms = [
  {
    id: "youtube",
    label: "YouTube",
    accounts: [
      {
        id: "cenaswesley-youtube",
        name: "Cenaswesley",
        handle: "@Cenaswesley",
        description: "Story-driven gaming and Thai voice acting.",
        avatar: "./assets/seventh-section/Logo/Cenas.png",
        profileUrl: "https://www.youtube.com/@Cenaswesley",
      },
    ],
  },
  {
    id: "tiktok",
    label: "TikTok",
    accounts: [
      {
        id: "cenaswesley-tiktok",
        name: "Cenaswesley",
        handle: "@cenaswesley",
        description: "Thai voice acting, gaming highlights, and live moments.",
        avatar: "./assets/seventh-section/Logo/Cenas.png",
        profileUrl: "https://www.tiktok.com/@cenaswesley",
        galleryTitle: "Short-form stories",
        galleryCategory: "Voice acting & singing",
        gallerySections: [
          {
            title: "Streamer",
            category: "Stream highlights & gaming moments",
            covers: [
              {
                src: "./assets/channels/tiktok/cenaswesley/stream-highlights-september-12.jpg",
                alt: "Cenaswesley stream highlights cover: Brawl Stars and Clash Royale, September 12, 2026",
              },
              {
                src: "./assets/channels/tiktok/cenaswesley/roblox-episode-2.jpg",
                alt: "Cenaswesley Roblox stream cover: Episode 2 in a riverside village",
              },
              {
                src: "./assets/channels/tiktok/cenaswesley/roblox-episode-3.jpg",
                alt: "Cenaswesley Roblox stream cover: Episode 3 at the aquarium",
              },
              {
                src: "./assets/channels/tiktok/cenaswesley/roblox-episode-4.jpg",
                alt: "Cenaswesley Roblox stream cover: Episode 4 with guitar and singing",
              },
            ],
          },
        ],
        covers: [
          {
            src: "./assets/channels/tiktok/cenaswesley/lelouch-code-geass-r2.jpg",
            alt: "Thai voice acting cover: Lelouch, Code Geass R2 Episode 1",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/pain-naruto.jpg",
            alt: "Thai voice acting cover: Pain and the destruction of Konoha, Naruto",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/maki-vs-naoya.jpg",
            alt: "Thai voice acting cover: Maki versus Naoya, Jujutsu Kaisen",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/yhwach-aizen-bleach.jpg",
            alt: "Thai voice acting cover: Yhwach speaking with Aizen, Bleach",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/sukuna-domain-expansion.jpg",
            alt: "Thai voice acting cover: Sukuna's domain expansion, Jujutsu Kaisen",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/lelouch-world-domination.jpg",
            alt: "Thai voice acting cover: Lelouch's world domination speech, Code Geass R2",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/kaneki-vs-jason.jpg",
            alt: "Thai voice acting cover: white-haired Kaneki versus Jason, Tokyo Ghoul",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/sung-jinwoo-vs-igris.jpg",
            alt: "Thai voice acting cover: Sung Jinwoo versus Igris, Solo Leveling",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/soul-eater-exam.jpg",
            alt: "Thai voice acting cover: Soul and the exam scene, Soul Eater",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/kira-death-note-finale.jpg",
            alt: "Thai voice acting cover: Kira's identity revealed, Death Note finale",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/blue-bird-naruto.jpg",
            alt: "Thai singing cover: Blue Bird from Naruto",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/inazuma-eleven-dub.jpg",
            alt: "Thai comedy voice acting cover: Inazuma Eleven team",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/unravel-tokyo-ghoul.jpg",
            alt: "Thai singing cover: Unravel from Tokyo Ghoul",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/levi-vs-zeke.jpg",
            alt: "Thai voice acting cover: Levi versus Zeke in the forest, Attack on Titan",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/kirito-blue-eyed-demon.jpg",
            alt: "Thai voice acting cover: Kirito versus the Blue-Eyed Demon, Sword Art Online",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/akashi-kuroko-no-basket.jpg",
            alt: "Thai voice acting cover: Akashi, Kuroko no Basket",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/toman-vs-moebius.jpg",
            alt: "Thai voice acting cover: Toman versus Moebius, Tokyo Revengers",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/zoro-vs-king.jpg",
            alt: "Thai voice acting cover: Zoro versus King at Onigashima, One Piece",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/denji-reze-fireworks.jpg",
            alt: "Thai voice acting cover: Denji and Reze at the fireworks, Chainsaw Man",
          },
          {
            src: "./assets/channels/tiktok/cenaswesley/superman-2025.jpg",
            alt: "Thai voice acting cover: Superman (2025)",
          },
        ],
      },
      {
        id: "mark-stories-tiktok",
        name: "Mark Supavit อยากเล่า",
        handle: "@marksupavitstory",
        profileUrl: "https://www.tiktok.com/@marksupavitstory",
        description: "Exploring science, natural history, and fascinating stories in Thai.",
        galleryTitle: "Stories worth sharing",
        galleryCategory: "Science & natural history",
        covers: [
          {
            src: "./assets/channels/tiktok/mark-stories/dinosaur-eras-episode-1.jpg",
            alt: "Mark stories cover: dinosaur eras, Triassic, Jurassic, and Cretaceous, Episode 1",
          },
          {
            src: "./assets/channels/tiktok/mark-stories/early-dinosaurs-episode-2.jpg",
            alt: "Mark stories cover: the world of early dinosaurs, Episode 2",
          },
          {
            src: "./assets/channels/tiktok/mark-stories/coelophysis-triassic.jpg",
            alt: "Mark stories cover: Coelophysis, a Triassic predator",
          },
        ],
      },
      {
        id: "mark-news-tiktok",
        name: "Mark Supavit เล่าข่าว",
        handle: "@markmyself.creator",
        profileUrl: "https://www.tiktok.com/@markmyself.creator",
        description: "News, current affairs, and sports stories explained in Thai.",
        galleryTitle: "News & current affairs",
        galleryCategory: "Society, media & sports",
        covers: [
          {
            src: "./assets/channels/tiktok/mark-news/lisa-media-commentary.jpg",
            alt: "Mark news cover: commentary on Lisa, media sharing, and Thai law",
          },
          {
            src: "./assets/channels/tiktok/mark-news/school-incident-report.jpg",
            alt: "Mark news cover: report on a school incident and police investigation",
          },
          {
            src: "./assets/channels/tiktok/mark-news/ayutthaya-flood-response.jpg",
            alt: "Mark news cover: commentary on the flood response in Ayutthaya",
          },
          {
            src: "./assets/channels/tiktok/mark-news/manchester-city-case.jpg",
            alt: "Mark news cover: commentary on Manchester City's financial rules case",
          },
          {
            src: "./assets/channels/tiktok/mark-news/badminton-doping-case.jpg",
            alt: "Mark news cover: commentary on a badminton anti-doping case",
          },
        ],
      },
      {
        id: "mark-supavit-tiktok",
        name: "Mark Supavit",
        handle: "@supavit_mu",
        description: "Exploring technology, engineering, business, and ideas for everyday life.",
        profileUrl: "https://www.tiktok.com/@supavit_mu",
        galleryTitle: "Technology & everyday ideas",
        galleryCategory: "Engineering, business & public services",
        covers: [
          {
            src: "./assets/channels/tiktok/mark-supavit/thang-rath-app.jpg",
            alt: "Mark Supavit content cover: Thang Rath public services app",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/bangkok-city-challenge.jpg",
            alt: "Mark Supavit content cover: Kerd Tae Kab Krung Challenge and a greener Bangkok",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/gold-market-commentary.jpg",
            alt: "Mark Supavit content preview: gold market commentary",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/thailand-data-centers.jpg",
            alt: "Mark Supavit content cover: data centers and AI opportunities in Thailand",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/ptt-business.jpg",
            alt: "Mark Supavit content cover: PTT businesses and the JUMP+ initiative",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/jaymart-business.jpg",
            alt: "Mark Supavit content cover: Jaymart businesses and growth strategies",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/bluebik-digital-transformation.jpg",
            alt: "Mark Supavit content cover: Bluebik and digital transformation",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/kasetsart-campus-mobility.jpg",
            alt: "Mark Supavit content cover: safer mobility and pedestrian spaces at Kasetsart University",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/ai-model-development.jpg",
            alt: "Mark Supavit content cover: AI model development",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/mea-point.jpg",
            alt: "Mark Supavit content cover: MEA Point rewards program",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/nvidia-quarterly-results.jpg",
            alt: "Mark Supavit content cover: NVIDIA quarterly results and AI growth",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/ai-capability-and-risk.jpg",
            alt: "Mark Supavit content cover: AI capabilities and risks",
          },
          {
            src: "./assets/channels/tiktok/mark-supavit/declining-birth-rates-and-universities.jpg",
            alt: "Mark Supavit content cover: declining birth rates and the future of universities",
          },
        ],
      },
    ],
  },
];
