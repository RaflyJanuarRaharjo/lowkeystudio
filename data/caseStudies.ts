/* ---------- Detail study case (/work/<slug>) ----------
 * Key = `slug` di PROJECTS (data/content.ts).
 * Judul, tag, tahun, gambar & tagline diambil dari PROJECTS, di sini cuma isi tambahan.
 *
 * Penjelasan case ditulis sebagai cerita singkat: Overview → Challenge → Outcome.
 * Setiap item array = satu paragraf.
 *
 * - `link`: tombol "Visit" di bawah Overview (opsional)
 * - `gallery`: gambar tambahan project. Kosong = bagian galeri tidak tampil.
 *    Contoh: { src: "/assets/kala-1.png", alt: "Kala Living homepage", span: "full" }
 * - `results`: angka hasil project (contoh: { value: "+32%", label: "Conversion rate" }).
 *    Isi hanya dengan angka asli.
 */

export type CaseImage = {
  src?: string; // kosong = pakai gambar cover project
  alt: string;
  /** "full" = selebar konten, "half" = setengah */
  span: "full" | "half";
  /** Posisi crop gambar (CSS object-position), mis. "20% 40%" */
  focus?: string;
  /** Zoom gambar, 1 = normal */
  zoom?: number;
};

export type CaseStudy = {
  client: string;
  services: string[];
  timeline: string;
  /** Paragraf-paragraf penjelasan */
  overview: string[];
  challenge: string[];
  outcome: string[];
  /** Tombol "Visit" di bawah Overview (opsional) */
  link?: { label: string; href: string };
  /**
   * Video khusus untuk cover halaman study case (opsional).
   * Kalau diisi, menggantikan video/gambar project hanya di halaman ini.
   * `aspect` = rasio kotak video, mis. "4 / 3" (default 16 / 9).
   */
  coverVideo?: { src: string; poster: string; aspect?: string };
  /** Key di PEOPLE — review klien diambil otomatis dari CONVERSATIONS (testimoni) */
  testimonial?: string;
  results: { value: string; label: string }[];
  gallery: CaseImage[];
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  arvo: {
    client: "Self-initiated concept",
    services: ["Product design", "UX copy", "Motion", "Development"],
    timeline: "Concept project",
    // Dribbble shot (scroll landing page) — 1600×1200
    coverVideo: { src: "/assets/case-arvo.mp4", poster: "/assets/case-arvo.jpg", aspect: "4 / 3" },
    link: { label: "Visit website", href: "https://arvo-plum.vercel.app/" },
    overview: [
      "Arvo is a billing workspace concept for freelancers and small businesses. It turns a quote into an invoice, and an invoice into a receipt, all in one place.",
      "It's a self-initiated project. I designed it end to end in Figma, from the concept and copy to the UI and motion, then built the landing page with Next.js, Tailwind and Motion.",
    ],
    challenge: [
      "Billing shouldn't be a second job.",
      "Most freelancers keep quotes in chat threads, invoices in Word and receipts on paper. Every step means copying the same details again, and clients still need reminding to pay.",
      "Arvo needed to feel like one simple tool: clear enough for someone sending their first invoice, and complete enough for a growing business.",
    ],
    outcome: [
      "I designed the product and its public landing page end to end.",
      "Four tools work as one. Quotely turns an approved quote into an invoice in one click, Invoicer keeps every document branded and auto-numbered, PayTrack shows who has paid and sends reminders over WhatsApp, and Receipts+ issues a receipt the moment a payment lands.",
      "Clients are saved once and filled in on every document, so nothing gets retyped.",
      "The landing page tells the story from problem to pricing, with Free, Pro and Business plans and a chat-style FAQ.",
      "Motion ties it all together, from the launch video to the scroll-through Dribbble shot.",
    ],
    results: [],
    gallery: [],
  },

  /* ---------- Project lama (disembunyikan, lihat ARCHIVED_PROJECTS) ---------- */

  "kala-living": {
    client: "Kala Living",
    services: ["Web design", "Art direction", "Development"],
    timeline: "10 weeks",
    overview: ["Kala Living sells handmade furniture from small workshops across Java. They needed an online store that feels as calm and considered as the pieces they make."],
    challenge: ["The old site looked like every other furniture marketplace. Product photos were crowded together, and the stories behind each maker were buried three pages deep."],
    outcome: [
      "We designed the site like a quiet showroom. Every product gets space, a slow scroll and a short story about the workshop that made it. Navigation stays out of the way until you need it.",
      "Showroom product pages: Large photos, generous spacing and one product at a time, so nothing competes for attention.",
      "Maker stories: Every product links to a short story about the workshop, with photos from the studio floor.",
      "Room collections: Pieces grouped by room and mood, so customers can picture them at home.",
      "Calm checkout: A short, three-step checkout with clear delivery times for each handmade piece.",
    ],
    results: [],
    gallery: [],
  },

  "aurora-rebrand": {
    client: "Aurora Labs",
    services: ["Brand identity", "Logo design", "Guidelines"],
    timeline: "8 weeks",
    overview: ["Aurora had outgrown its first logo. The team wanted an identity that felt more grown up without losing the playful spirit that got them their first customers."],
    challenge: ["The old mark broke down at small sizes and looked different on every surface, from app icons to packaging."],
    outcome: [
      "We built the identity around a single pixel. It works as a tiny app icon, a pattern on packaging and a bold mark on signage, so the brand feels the same everywhere.",
      "The pixel mark: A single square pixel that becomes the logo, the app icon and the starting point of every pattern.",
      "Flexible patterns: The pixel repeats into patterns for packaging, slides and social posts.",
      "Bright but calm colour: One strong accent colour on a neutral base, so the brand stands out without shouting.",
      "Practical guidelines: A short guideline book with real examples and ready-made templates.",
    ],
    testimonial: "maya",
    results: [],
    gallery: [],
  },

  "fintra-dashboard": {
    client: "Fintra",
    services: ["Product design", "UX research", "Design system"],
    timeline: "12 weeks",
    overview: ["Fintra helps funded startups manage their runway. Founders open the dashboard every week, but most of them only needed three numbers from it."],
    challenge: ["The dashboard showed everything at once. Important numbers like cash, burn and forecast were lost between dozens of charts."],
    outcome: [
      "We rebuilt the dashboard around the questions founders actually ask. The key numbers sit at the top, and details open only when you want to dig deeper.",
      "Runway at the top: The three numbers founders check first now sit at the top of every screen.",
      "Forecast scenarios: Founders can test hiring or spending plans and see how runway changes instantly.",
      "Investor-ready views: One click turns the dashboard into a clean summary ready to share.",
      "Component library: Charts, tables and cards built as reusable components with clear rules.",
    ],
    testimonial: "kev",
    results: [],
    gallery: [],
  },

  "ritme-music-app": {
    client: "Ritme",
    services: ["Mobile app design", "Interaction design"],
    timeline: "9 weeks",
    overview: ["Ritme builds playlists around your daily rhythm, from a morning run to a late night commute. The app had to work while people are on the move."],
    challenge: ["Small buttons and busy screens made the app hard to use while walking, running or cycling."],
    outcome: [
      "We designed big, simple controls and screens that show only what matters right now. Gestures replace tiny buttons, so you can skip a song without looking.",
      "Gesture controls: Swipe anywhere to skip, hold to pause. No need to aim for small buttons.",
      "Rhythm modes: Run, commute and focus modes that change tempo and layout automatically.",
      "Glanceable now playing: Big type and high contrast, readable in sunlight and on the move.",
    ],
    results: [],
    gallery: [],
  },

  "sora-skincare": {
    client: "Sora",
    services: ["E-commerce design", "Copywriting", "Development"],
    timeline: "10 weeks",
    overview: ["Sora makes skincare for sensitive skin. Their customers read every label carefully, so the store needed to explain things clearly and gently."],
    challenge: ["Ingredient lists were long and technical, and customers kept asking the same questions through chat before buying."],
    outcome: [
      "We wrote every ingredient in plain language and built simple routine guides. Customers can see what each product does and how to use it in one place.",
      "Ingredient glossary: Every ingredient explained in one sentence, with what it does and who it's for.",
      "Routine builder: A short quiz that suggests a simple morning and evening routine.",
      "Gentle product pages: Soft visuals, clear labels and usage steps right next to the add-to-cart button.",
    ],
    results: [],
    gallery: [],
  },

  "nomad-coffee": {
    client: "Nomad Coffee",
    services: ["Packaging design", "Illustration", "Brand refresh"],
    timeline: "6 weeks",
    overview: ["Nomad roasts small batches for people who travel. Each bag comes from a different origin, and they wanted the packaging to tell that story."],
    challenge: ["On crowded shelves the old bags blended in, and the origin stories never made it onto the packaging."],
    outcome: [
      "We designed a bold front that is easy to spot from across the store, and a back that reads like a travel note from each origin.",
      "Bold shelf front: Large type and one strong colour per origin, readable from across the store.",
      "Travel-note backs: The back of every bag reads like a postcard from the farm it came from.",
      "Kraft-ready system: Colours and inks tested on kraft paper after the supplier switched.",
    ],
    testimonial: "laila",
    results: [],
    gallery: [],
  },
};
