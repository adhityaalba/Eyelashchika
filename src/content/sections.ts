import type { Locale } from "@/content/business";

/** Copy ringkas untuk section scroll. Edit di sini untuk mengubah teks tampilan. */
export const SECTION_COPY: Record<
  Locale,
  {
    marquee: string[];
    lash: { heading: string; sub: string; care: string; ask: string };
    nails: { heading: string; sub: string; ask: string; spaNote: string };
    gallery: { heading: string; sub: string; ig: string };
    about: { heading: string; body: string };
    booking: {
      heading: string;
      steps: { title: string; body: string }[];
      cta: string;
    };
  }
> = {
  id: {
    marquee: [
      "Natural Lash",
      "Cat Eyes",
      "Doll Lash",
      "W Lash",
      "Anime Lash",
      "Russian Lash",
      "Nail Art",
      "Glitter Nails",
      "Manicure",
      "Pedicure",
    ],
    lash: {
      heading: "Sepuluh gaya bulu mata",
      sub: "Geser, pilih, lalu tanya jadwalnya.",
      care: "Tersedia juga Retouch & Remove.",
      ask: "Tanya jadwal",
    },
    nails: {
      heading: "Nail atelier",
      sub: "Dari manicure bersih sampai full design.",
      ask: "Tanya harga",
      spaNote: "Tanyakan ketersediaan",
    },
    gallery: {
      heading: "Detail lash & nail.",
      sub: "Jelajahi gaya, lalu lihat karya terbaru di Instagram.",
      ig: "Buka @eyelashchika",
    },
    about: {
      heading: "Studio kecil di Mojoroto",
      body: "Ruang perawatan bulu mata dan kuku di Griya Taman Asri, Jl. Mayor Bismo. Bawa foto referensi, kita diskusikan bentuk yang paling cocok.",
    },
    booking: {
      heading: "Booking dalam tiga langkah",
      steps: [
        { title: "Pilih gaya", body: "Eyelash atau nail art yang Anda mau." },
        { title: "Chat WhatsApp", body: "Admin kirim harga & slot terbaru." },
        {
          title: "Datang tepat waktu",
          body: "Konfirmasi batas telat saat booking.",
        },
      ],
      cta: "Chat sekarang",
    },
  },
  en: {
    marquee: [
      "Natural Lash",
      "Cat Eyes",
      "Doll Lash",
      "W Lash",
      "Anime Lash",
      "Russian Lash",
      "Nail Art",
      "Glitter Nails",
      "Manicure",
      "Pedicure",
    ],
    lash: {
      heading: "Ten lash styles",
      sub: "Swipe, choose, then check a slot.",
      care: "Retouch & Remove also available.",
      ask: "Check slots",
    },
    nails: {
      heading: "Nail atelier",
      sub: "From a clean manicure to full design.",
      ask: "Ask price",
      spaNote: "Ask availability",
    },
    gallery: {
      heading: "Lash & nail details.",
      sub: "Explore the styles, then see recent work on Instagram.",
      ig: "Open @eyelashchika",
    },
    about: {
      heading: "A small studio in Mojoroto",
      body: "A lash and nail studio at Griya Taman Asri, Jl. Mayor Bismo. Bring a reference photo and we will find the shape that suits you.",
    },
    booking: {
      heading: "Book in three steps",
      steps: [
        { title: "Pick a style", body: "The lash or nail look you want." },
        { title: "Chat on WhatsApp", body: "We share current price & slots." },
        {
          title: "Arrive on time",
          body: "Confirm the late policy when booking.",
        },
      ],
      cta: "Chat now",
    },
  },
};
