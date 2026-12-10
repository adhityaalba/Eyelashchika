export type Locale = "id" | "en";

export type ServiceCategoryId = "eyelash" | "lash-care" | "nails" | "spa";

export interface ServiceItem {
  id: string;
  category: ServiceCategoryId;
  name: string;
  character: {
    id: string;
    en: string;
  };
  summary: {
    id: string;
    en: string;
  };
  priceLabel: {
    id: string;
    en: string;
  };
  featured?: boolean;
  /** SVG lash/nail silhouette key for the interactive specimen selector */
  silhouetteKey?:
    | "natural"
    | "doll"
    | "cat"
    | "wispy"
    | "w-lash"
    | "anime"
    | "russian"
    | "care"
    | "nail-clean"
    | "nail-art";
}

export interface GallerySpecimen {
  id: string;
  src: string;
  width: number;
  height: number;
  category: "eyelash" | "nails" | "studio";
  title: {
    id: string;
    en: string;
  };
  caption: {
    id: string;
    en: string;
  };
  isPlaceholderIllustration: boolean;
  doubleSpan?: boolean;
}

export const BUSINESS_INFO = {
  name: "Eyelashchika",
  instagramDisplayName: "Eyelash Chikaa",
  instagramHandle: "@eyelashchika",
  instagramUrl: "https://www.instagram.com/eyelashchika/",
  whatsappDisplay: "+62 812-3628-4365",
  whatsappDigits: "6281236284365",
  googleMapsUrl: "https://maps.app.goo.gl/rco2Zm4JeVw6ub7k8",
  address:
    "Griya Taman Asri, Jl. Mayor Bismo, Mojoroto, Kec. Mojoroto, Kabupaten Kediri, Jawa Timur",
  plusCode: "6245+22 Mojoroto, Kota Kediri, Jawa Timur",
  locality: "Mojoroto, Kediri",
  ratingSnapshot: {
    score: "4,8",
    scoreEn: "4.8",
    reviewCount: 42,
  },
  /** Pemilik dapat langsung mengisi jam buka resmi di bawah ini setelah dikonfirmasi */
  operatingHoursConfirmed: null as string | null,
} as const;

export const SERVICE_ITEMS: ServiceItem[] = [
  // 1. Eyelash Extensions (10 layanan sesuai materi)
  {
    id: "natural-lash",
    category: "eyelash",
    name: "Natural Lash",
    character: {
      id: "Ringan harian",
      en: "Everyday light",
    },
    summary: {
      id: "Helai ringan mengikuti garis bulu mata asli untuk kesan rapi sejak bangun pagi.",
      en: "Feather-light strands following your natural lash line for a neat morning look.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    featured: true,
    silhouetteKey: "natural",
  },
  {
    id: "natural-lash-premium",
    category: "eyelash",
    name: "Natural Lash Premium",
    character: {
      id: "Halus & lembut",
      en: "Ultra-soft finish",
    },
    summary: {
      id: "Tampilan natural dengan sentuhan helai lebih halus dan jatuh yang terasa ekstra nyaman.",
      en: "Natural styling with a softer strand finish designed for gentle all-day comfort.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "natural",
  },
  {
    id: "doll-lash",
    category: "eyelash",
    name: "Doll Lash",
    character: {
      id: "Mata bulat terbuka",
      en: "Open bright-eye",
    },
    summary: {
      id: "Fokus panjang di bagian tengah kelopak agar sorot mata tampak lebih bulat dan segar.",
      en: "Longer strands centered along the lid to create a rounder, wide-awake gaze.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "doll",
  },
  {
    id: "cat-eyes",
    category: "eyelash",
    name: "Cat Eyes",
    character: {
      id: "Sudut luar memanjang",
      en: "Elongated outer lift",
    },
    summary: {
      id: "Gradasi memanjang ke sudut luar mata untuk siluet tegas, anggun, dan terangkat.",
      en: "Gradual length tapering toward the outer corner for a lifted, graceful contour.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    featured: true,
    silhouetteKey: "cat",
  },
  {
    id: "messy-lash",
    category: "eyelash",
    name: "Messy Lash",
    character: {
      id: "Bertekstur wispy",
      en: "Textured wispy",
    },
    summary: {
      id: "Kombinasi panjang helai bertingkat yang memberi dimensi hidup namun tetap santai.",
      en: "Varied strand lengths woven together for airy texture and soft dimension.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "wispy",
  },
  {
    id: "w-lash",
    category: "eyelash",
    name: "W Lash",
    character: {
      id: "Volume seimbang",
      en: "Balanced fullness",
    },
    summary: {
      id: " Ujung bercabang lembut yang mengisi celah bulu mata dengan rapi tanpa terasa kaku.",
      en: "Soft multi-tip strands filling sparse gaps cleanly while staying light on the lid.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "w-lash",
  },
  {
    id: "w-lash-tipis",
    category: "eyelash",
    name: "W Lash Tipis",
    character: {
      id: "Volume tipis lembut",
      en: "Sheer soft volume",
    },
    summary: {
      id: "Pilihan W Lash berdensitas lebih ringan bagi yang ingin sedikit lebih penuh dari natural.",
      en: "Lighter-density W Lash styling when you want just a hint more fullness than classic.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "w-lash",
  },
  {
    id: "w-lash-tebal",
    category: "eyelash",
    name: "W Lash Tebal",
    character: {
      id: "Garis mata pekat",
      en: "Defined full line",
    },
    summary: {
      id: "Kerapatan W Lash lebih penuh untuk efek garis mata tegas tanpa perlu eyeliner.",
      en: "Denser W Lash placement delivering a rich lash line that frames the eyes cleanly.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "w-lash",
  },
  {
    id: "anime-lash",
    category: "eyelash",
    name: "Anime Lash",
    character: {
      id: "Spikes ekspresif",
      en: "Defined spike accents",
    },
    summary: {
      id: "Puncak helai terarah dengan jarak ritmis yang membuat mata tampak manis dan menonjol.",
      en: "Rhythmic peaked clusters spaced cleanly for an expressive, doll-inspired finish.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    featured: true,
    silhouetteKey: "anime",
  },
  {
    id: "russian-lash",
    category: "eyelash",
    name: "Russian Lash",
    character: {
      id: "Penuh & glamor",
      en: "Plush full glamour",
    },
    summary: {
      id: "Kipas volume rapat dan lentik bagi Anda yang menyukai tampilan mata intens di momen spesial.",
      en: "Plush fanned fullness crafted for bold eye definition and special occasions.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    featured: true,
    silhouetteKey: "russian",
  },

  // 2. Perawatan Bulu Mata (Retouch & Remove)
  {
    id: "lash-retouch",
    category: "lash-care",
    name: "Retouch Eyelash",
    character: {
      id: "Perapian berkala",
      en: "Periodic infill",
    },
    summary: {
      id: "Merapikan dan mengisi kembali bagian eyelash extension agar kembali seimbang. Tanyakan batas waktu retouch saat chat.",
      en: "Refreshing and filling grown-out extensions back into balance. Confirm retouch eligibility window via chat.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "care",
  },
  {
    id: "lash-remove",
    category: "lash-care",
    name: "Remove Eyelash",
    character: {
      id: "Pelepasan aman",
      en: "Gentle removal",
    },
    summary: {
      id: "Melepas sisa eyelash extension dengan perlahan tanpa menarik paksa bulu mata asli.",
      en: "Carefully dissolving and lifting old extensions without pulling your natural lashes.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "care",
  },

  // 3. Nail Art & Care (10 layanan sesuai materi)
  {
    id: "kuku-asli-polos",
    category: "nails",
    name: "Kuku Asli Polos",
    character: {
      id: "Warna solid bersih",
      en: "Clean solid coat",
    },
    summary: {
      id: "Aplikasi warna polos berkilau atau lembut langsung di atas kuku asli yang sudah dirapikan.",
      en: "Smooth single-tone color applied neatly over shaped natural nails.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-clean",
  },
  {
    id: "full-design",
    category: "nails",
    name: "Full Design",
    character: {
      id: "Ilustrasi & motif kustom",
      en: "Custom nail artistry",
    },
    summary: {
      id: "Kreasi motif penuh sesuai referensi warna atau tema acara yang bisa dikonsultasikan lewat WhatsApp.",
      en: "Custom-painted motifs across your set. Share your reference inspiration on WhatsApp.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    featured: true,
    silhouetteKey: "nail-art",
  },
  {
    id: "glitter-nails",
    category: "nails",
    name: "Glitter Nails",
    character: {
      id: "Kilau halus elegan",
      en: "Refined shimmer",
    },
    summary: {
      id: "Sentuhan partikel kilau lembut maupun aksen ujung berkilau yang menangkap cahaya dengan manis.",
      en: "Delicate shimmer coats or sparkling tip accents that catch the light gracefully.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-art",
  },
  {
    id: "nail-art-kaki",
    category: "nails",
    name: "Nail Art / Kaki",
    character: {
      id: "Warna & motif kuku kaki",
      en: "Toe nail styling",
    },
    summary: {
      id: "Pewarnaan rapi atau aksen motif pada kuku kaki agar serasi saat mengenakan sandal terbuka.",
      en: "Clean color or custom design for toe nails, ideal for open-toe footwear.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-clean",
  },
  {
    id: "kuku-palsu",
    category: "nails",
    name: "Kuku Palsu (Extension / Tips)",
    character: {
      id: "Bentuk & panjang ideal",
      en: "Added length & shape",
    },
    summary: {
      id: "Penambahan panjang dan pembentukan siluet kuku yang proporsional untuk jari tampak jenjang.",
      en: "Proportional nail tips shaped to elongate the fingers cleanly.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-art",
  },
  {
    id: "overlay",
    category: "nails",
    name: "Overlay",
    character: {
      id: "Pelapis penguat kuku asli",
      en: "Structured natural base",
    },
    summary: {
      id: "Lapisan struktur di atas panjang kuku asli agar permukaan lebih rata dan tidak mudah patah.",
      en: "Reinforcing layer over your natural nail length for a smooth, durable surface.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-clean",
  },
  {
    id: "accessories-nails",
    category: "nails",
    name: "Accessories",
    character: {
      id: "Charm, mutiara & 3D kecil",
      en: "Pearls, charms & accents",
    },
    summary: {
      id: "Tambahan detail permata kecil, pita, atau mutiara untuk mempermanis beberapa jari pilihan.",
      en: "Delicate pearls, studs, or miniature charms placed cleanly as focal accents.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-art",
  },
  {
    id: "manicure",
    category: "nails",
    name: "Manicure",
    character: {
      id: "Perawatan kuku tangan",
      en: "Hand & cuticle care",
    },
    summary: {
      id: "Pembersihan kutikula dan pembentukan tepi kuku tangan agar tampak bersih dan terawat.",
      en: "Neat cuticle tidying and nail shaping for clean, healthy-looking hands.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-clean",
  },
  {
    id: "pedicure",
    category: "nails",
    name: "Pedicure",
    character: {
      id: "Perawatan kuku kaki",
      en: "Foot & toe nail care",
    },
    summary: {
      id: "Perawatan kebersihan kuku kaki agar terasa segar, rapi, dan nyaman.",
      en: "Refreshing toe nail shaping and tidying for clean, comfortable feet.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-clean",
  },
  {
    id: "remove-kuku",
    category: "nails",
    name: "Remove Kuku",
    character: {
      id: "Pelepasan gel / kuku palsu",
      en: "Gel & tip removal",
    },
    summary: {
      id: "Pelepasan gel polish atau kuku palsu dengan rapi agar permukaan kuku tetap terjaga.",
      en: "Careful removal of gel polish or nail extensions to keep nail beds tidy.",
    },
    priceLabel: {
      id: "Hubungi kami untuk harga terbaru",
      en: "Contact us for current pricing",
    },
    silhouetteKey: "nail-clean",
  },
];

/**
 * Galeri mudah diganti pemilik:
 * Cukup letakkan foto asli close-up salon di `public/images/gallery/...`,
 * perbarui `src`, lalu ubah `isPlaceholderIllustration` menjadi `false`.
 */
export const GALLERY_SPECIMENS: GallerySpecimen[] = [
  {
    id: "look-wispy-lash",
    src: "/images/gallery/hero-lash-macro.jpg",
    width: 864,
    height: 1152,
    category: "eyelash",
    title: {
      id: "Siluet Natural & Wispy Lash",
      en: "Natural & Wispy Lash Silhouette",
    },
    caption: {
      id: "Ilustrasi referensi gaya close-up. Siap diganti foto hasil resmi Eyelashchika.",
      en: "Close-up style reference illustration. Ready to swap with official Eyelashchika work.",
    },
    isPlaceholderIllustration: true,
    doubleSpan: true,
  },
  {
    id: "look-sheer-blush-nails",
    src: "/images/gallery/nail-art-editorial.jpg",
    width: 864,
    height: 1152,
    category: "nails",
    title: {
      id: "Nuansa Nude Blush & Detail Kilau",
      en: "Sheer Blush Nude & Shimmer Detail",
    },
    caption: {
      id: "Ilustrasi referensi gaya nail art, tanpa klaim foto pelanggan.",
      en: "Nail art style reference illustration, non-customer sample slot.",
    },
    isPlaceholderIllustration: true,
  },
  {
    id: "look-volume-lash",
    src: "/images/gallery/lash-russian-wispy.jpg",
    width: 864,
    height: 1152,
    category: "eyelash",
    title: {
      id: "Tekstur Berdimensi Anime & Russian",
      en: "Textured Anime & Russian Dimension",
    },
    caption: {
      id: "Ilustrasi referensi kerapatan helai untuk slot galeri portofolio.",
      en: "Strand fullness reference illustration for portfolio gallery slot.",
    },
    isPlaceholderIllustration: true,
  },
  {
    id: "look-glitter-overlay",
    src: "/images/gallery/nail-glitter-french.jpg",
    width: 864,
    height: 1152,
    category: "nails",
    title: {
      id: "Kilau Halus Glitter Tip & Overlay",
      en: "Subtle Shimmer Tip & Overlay",
    },
    caption: {
      id: "Ilustrasi referensi kilau kuku, mudah diganti foto asli salon.",
      en: "Nail shimmer reference illustration, easily replaceable slot.",
    },
    isPlaceholderIllustration: true,
  },
  {
    id: "look-atelier-flatlay",
    src: "/images/gallery/studio-tools-flatlay.jpg",
    width: 1152,
    height: 864,
    category: "studio",
    title: {
      id: "Meja Kerja Lash & Nail",
      en: "Lash & Nail Craft Table",
    },
    caption: {
      id: "Ilustrasi suasana alat kerja untuk ruang foto interior studio Mojoroto.",
      en: "Craft tools mood illustration for Mojoroto studio photo slot.",
    },
    isPlaceholderIllustration: true,
  },
];

export const DICTIONARY = {
  id: {
    meta: {
      title: "Eyelashchika | Salon Eyelash & Nail Art di Mojoroto, Kediri",
      description:
        "Eyelashchika menyediakan pemasangan eyelash extension, retouch, dan perawatan nail art di Griya Taman Asri, Mojoroto, Kediri. Cek layanan dan booking jadwal via WhatsApp.",
    },
    nav: {
      home: "Beranda",
      services: "Layanan",
      gallery: "Galeri",
      about: "Tentang",
      location: "Lokasi",
      bookShort: "Booking WA",
      langLabel: "Pilih bahasa",
    },
    hero: {
      titleLine1: "Detail kecil,",
      titleLine2: "pesona yang terasa.",
      description:
        "Eyelash extension dan nail art di Mojoroto, Kediri.",
      primaryCta: "Booking via WhatsApp",
      secondaryCta: "Lihat layanan",
      defaultWaMessage:
        "Halo Eyelashchika, saya ingin tanya layanan dan jadwal booking.",
      visualNote:
        "Visual referensi gaya makro • Portofolio terbaru tersedia di Instagram @eyelashchika",
      localityNote: "Griya Taman Asri, Jl. Mayor Bismo, Mojoroto, Kediri",
    },
    lookFinder: {
      heading: "Kenali siluet bulu mata sebelum chat",
      intro: "Pilih gaya untuk melihat siluetnya.",
      askThisStyle: "Tanya jadwal gaya ini",
      waTemplate: (styleName: string) =>
        `Halo Eyelashchika, saya tertarik dengan gaya ${styleName} dan ingin tanya ketersediaan jadwal serta harga terbaru.`,
    },
    services: {
      heading: "Pilih perawatan",
      intro: "Pilih kategori, lalu tanyakan harga dan slot melalui WhatsApp.",
      tabs: {
        eyelash: "Eyelash Extensions",
        "lash-care": "Perawatan Bulu Mata",
        nails: "Nail Art & Care",
        spa: "Spa & Body Treatment",
      },
      categorySummaries: {
        eyelash:
          "Sepuluh pilihan siluet bulu mata, mulai dari helai tipis natural harian, spike ekspresif bergaya Anime, hingga kipas volume Russian.",
        "lash-care":
          "Perawatan lanjutan untuk merapikan kembali (retouch) atau melepas sambungan bulu mata lama secara perlahan.",
        nails:
          "Perawatan kuku tangan dan kaki, mulai dari manicure bersih, warna polos, penguat overlay, hingga full design kustom dan aksesoris.",
        spa: "Kategori Spa & Body Treatment terlihat pada sorotan profil Instagram @eyelashchika. Rincian menu perawatan, durasi, dan daftar harga sedang menunggu konfirmasi resmi pemilik.",
      },
      askCategoryCta: "Tanya ketersediaan",
      askItemCta: "Tanya layanan ini",
      spaPlaceholderTitle: "Tanyakan rincian dan jadwal via WhatsApp.",
      spaPlaceholderBody:
        "Ingin menanyakan apakah layanan perawatan tubuh tersedia minggu ini? Hubungi langsung admin Eyelashchika melalui WhatsApp untuk informasi terkini.",
      spaAskCta: "Tanya via WhatsApp",
      categoryWaMessage: (categoryLabel: string) =>
        `Halo Eyelashchika, saya ingin tanya daftar harga terbaru dan ketersediaan jadwal untuk kategori ${categoryLabel}.`,
      itemWaMessage: (itemName: string) =>
        `Halo Eyelashchika, saya ingin tanya harga terbaru dan ketersediaan jadwal untuk layanan ${itemName}.`,
    },
    gallery: {
      heading: "Fokus pada kerapian helai dan detail kuku",
      intro:
        "Tampilan close-up bulu mata dan kuku tanpa menampilkan wajah penuh pelanggan. Ruang galeri ini disiapkan agar foto karya resmi Eyelashchika mudah diperbarui kapan saja.",
      filterAll: "Semua",
      filterLash: "Eyelash",
      filterNails: "Nail Art",
      instagramCta: "Lihat karya asli di Instagram @eyelashchika",
      placeholderTag: "Slot referensi gaya (siap diganti foto resmi salon)",
    },
    about: {
      heading: "Ruang merawat diri yang tenang di Mojoroto",
      paragraph1:
        "Berada di kawasan hunian Griya Taman Asri, Jl. Mayor Bismo, Mojoroto, Eyelashchika (dikenal juga sebagai Eyelash Chikaa di Instagram) hadir sebagai ruang perawatan kecantikan yang hangat dan personal di Kediri.",
      paragraph2:
        "Fokus kami sederhana: membantu Anda mendapatkan tampilan bulu mata dan kuku yang rapi, serasi dengan keseharian, serta nyaman dipakai tanpa kesan berlebihan. Sebelum pengerjaan, Anda bebas mendiskusikan referensi bentuk eyelash maupun warna kuku yang diinginkan.",
      factLocationLabel: "Area Studio",
      factLocationValue: "Griya Taman Asri, Mojoroto, Kediri",
      factFocusLabel: "Layanan Inti",
      factFocusValue: "Eyelash Extensions, Lash Care & Nail Art",
      factBookingLabel: "Reservasi",
      factBookingValue: "Janji temu terjadwal via WhatsApp",
    },
    booking: {
      heading: "Cara booking yang ringkas lewat WhatsApp",
      intro:
        "Tidak perlu mengisi formulir panjang. Cukup kirim pesan singkat untuk memastikan slot waktu, menanyakan harga terbaru, dan memilih gaya perawatan.",
      steps: [
        {
          title: "Pilih layanan atau siapkan foto referensi",
          body: "Tentukan gaya eyelash (seperti Natural, Cat Eyes, W Lash, atau Anime) maupun konsep nail art yang ingin ditanyakan.",
        },
        {
          title: "Chat WhatsApp untuk cek jadwal & harga",
          body: "Admin akan menginformasikan harga terbaru beserta pilihan jam kosong di hari yang Anda inginkan.",
        },
        {
          title: "Konfirmasi jam kedatangan & ketentuan studio",
          body: "Pastikan jadwal Anda sudah tercatat dan hadir tepat waktu sesuai kesepakatan dengan salon.",
        },
      ],
      reminderTitle: "Catatan sebelum datang",
      reminderBody:
        "Profil Instagram Eyelashchika mencantumkan catatan “Max telat 30 mnt”. Karena ketentuan jadwal dapat diperbarui sewaktu-waktu oleh pemilik salon, mohon konfirmasi langsung batas toleransi keterlambatan dan aturan ganti jadwal saat Anda melakukan booking via WhatsApp.",
      ctaButton: "Chat untuk Booking Sekarang",
    },
    reviews: {
      heading: "Ulasan Google Maps",
      ratingCaption: "dari 42 ulasan pada tangkapan layar Google Maps",
      disclaimer: "Angka dapat berubah. Baca ulasan aslinya di Google Maps.",
      mapsReviewCta: "Lihat ulasan terbaru di Google Maps",
    },
    location: {
      heading: "Lokasi studio & kontak resmi",
      addressLabel: "Alamat",
      plusCodeLabel: "Kode Lokasi Maps",
      whatsappLabel: "WhatsApp Booking",
      instagramLabel: "Instagram",
      hoursLabel: "Jam Operasional",
      hoursPlaceholder: "Konfirmasi jam buka via WhatsApp sebelum datang.",
      openMapsCta: "Buka Google Maps",
      chatHoursCta: "Tanya jam buka hari ini",
      hoursWaMessage:
        "Halo Eyelashchika, boleh info jam operasional salon hari ini dan jadwal slot yang kosong?",
    },
    footer: {
      tagline: "Perawatan bulu mata dan kuku dengan sentuhan rapi dan personal di Mojoroto, Kediri.",
      copyright: "Eyelashchika • Mojoroto, Kediri, Jawa Timur.",
    },
  },
  en: {
    meta: {
      title: "Eyelashchika | Eyelash & Nail Art Studio in Mojoroto, Kediri",
      description:
        "Eyelashchika offers eyelash extensions, lash care, and nail art treatments at Griya Taman Asri, Mojoroto, Kediri. Browse services and book via WhatsApp.",
    },
    nav: {
      home: "Home",
      services: "Services",
      gallery: "Gallery",
      about: "About",
      location: "Location",
      bookShort: "Book on WA",
      langLabel: "Select language",
    },
    hero: {
      titleLine1: "Subtle details,",
      titleLine2: "unmistakable charm.",
      description:
        "Eyelash extensions and nail art in Mojoroto, Kediri.",
      primaryCta: "Book via WhatsApp",
      secondaryCta: "Explore services",
      defaultWaMessage:
        "Hello Eyelashchika, I would like to ask about your services and booking schedule.",
      visualNote:
        "Macro style reference visual • See recent salon work on Instagram @eyelashchika",
      localityNote: "Griya Taman Asri, Jl. Mayor Bismo, Mojoroto, Kediri",
    },
    lookFinder: {
      heading: "Compare lash silhouettes before chatting",
      intro: "Choose a style to preview its shape.",
      askThisStyle: "Check slots for this style",
      waTemplate: (styleName: string) =>
        `Hello Eyelashchika, I am interested in the ${styleName} style and would like to check schedule availability and current pricing.`,
    },
    services: {
      heading: "Choose a treatment",
      intro: "Choose a category, then ask us about prices and availability.",
      tabs: {
        eyelash: "Eyelash Extensions",
        "lash-care": "Lash Maintenance",
        nails: "Nail Art & Care",
        spa: "Spa & Body Treatment",
      },
      categorySummaries: {
        eyelash:
          "Ten lash silhouettes ranging from airy everyday Natural Lash and expressive Anime spikes to plush Russian fullness.",
        "lash-care":
          "Follow-up care to tidy grown-out sets (retouch) or gently dissolve and remove previous extensions.",
        nails:
          "Hand and foot nail care covering clean manicures, solid colors, reinforcing overlays, custom full designs, and delicate charms.",
        spa: "A Spa & Body Treatment highlight appears on the @eyelashchika Instagram profile. Detailed treatment items, durations, and rates await official confirmation.",
      },
      askCategoryCta: "Check availability",
      askItemCta: "Inquire about this service",
      spaPlaceholderTitle: "Ask us about details and availability on WhatsApp.",
      spaPlaceholderBody:
        "Want to check whether body care sessions are currently available this week? Message Eyelashchika directly on WhatsApp for up-to-date details.",
      spaAskCta: "Ask on WhatsApp",
      categoryWaMessage: (categoryLabel: string) =>
        `Hello Eyelashchika, I would like to check current pricing and schedule availability for ${categoryLabel}.`,
      itemWaMessage: (itemName: string) =>
        `Hello Eyelashchika, I would like to check current pricing and schedule availability for ${itemName}.`,
    },
    gallery: {
      heading: "Close-up focus on clean lash & nail craft",
      intro:
        "Macro views of lash lines and nail finishes without showing unapproved customer faces. This gallery structure is ready for official Eyelashchika photos anytime.",
      filterAll: "All",
      filterLash: "Eyelash",
      filterNails: "Nail Art",
      instagramCta: "See real salon work on Instagram @eyelashchika",
      placeholderTag: "Style reference slot (ready for official salon photo)",
    },
    about: {
      heading: "A calm personal beauty space in Mojoroto",
      paragraph1:
        "Located within the Griya Taman Asri neighborhood on Jl. Mayor Bismo, Mojoroto, Eyelashchika (listed as Eyelash Chikaa on Instagram) welcomes guests to a warm, unhurried beauty studio in Kediri.",
      paragraph2:
        "Our focus is straightforward: neat, wearable lash sets and nail designs tailored to your comfort without overblown claims. Before your session begins, you can freely share style or color references via chat.",
      factLocationLabel: "Studio Area",
      factLocationValue: "Griya Taman Asri, Mojoroto, Kediri",
      factFocusLabel: "Core Treatments",
      factFocusValue: "Eyelash Extensions, Lash Care & Nail Art",
      factBookingLabel: "Appointments",
      factBookingValue: "Scheduled directly via WhatsApp",
    },
    booking: {
      heading: "Simple appointment booking on WhatsApp",
      intro:
        "No personal data forms required. Send a quick WhatsApp message to check open slots, confirm latest pricing, and discuss your preferred style.",
      steps: [
        {
          title: "Pick a treatment or save your reference look",
          body: "Choose an eyelash style (such as Natural, Cat Eyes, W Lash, or Anime) or a nail art concept you want to ask about.",
        },
        {
          title: "Message on WhatsApp for slots & current rates",
          body: "Our admin will share current pricing along with available appointment times on your preferred day.",
        },
        {
          title: "Confirm arrival time & studio guidelines",
          body: "Reconfirm your reserved time and arrive promptly according to the studio's current booking policy.",
        },
      ],
      reminderTitle: "Appointment reminder",
      reminderBody:
        "The Eyelashchika Instagram profile notes “Max telat 30 mnt” (maximum 30-minute late arrival). Because studio scheduling rules may be updated periodically, please confirm current lateness and rescheduling policies directly when booking on WhatsApp.",
      ctaButton: "Message to Book Now",
    },
    reviews: {
      heading: "Google Maps rating",
      ratingCaption: "based on 42 reviews from Google Maps screenshot",
      disclaimer: "Figures may change. Read the real reviews on Google Maps.",
      mapsReviewCta: "Read latest reviews on Google Maps",
    },
    location: {
      heading: "Studio address & official channels",
      addressLabel: "Address",
      plusCodeLabel: "Maps Plus Code",
      whatsappLabel: "WhatsApp Booking",
      instagramLabel: "Instagram",
      hoursLabel: "Operating Hours",
      hoursPlaceholder: "Confirm opening hours on WhatsApp before visiting.",
      openMapsCta: "Open Google Maps",
      chatHoursCta: "Ask today's opening hours",
      hoursWaMessage:
        "Hello Eyelashchika, could you share today's studio opening hours and available slots?",
    },
    footer: {
      tagline: "Personal eyelash extension and nail art treatments in Mojoroto, Kediri.",
      copyright: "Eyelashchika • Mojoroto, Kediri, East Java.",
    },
  },
} as const;
