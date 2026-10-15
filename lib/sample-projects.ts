export interface SampleProject {
  id: string;
  title: string;
  category: string;
  short_description: string;
  full_description: string;
  tech_stack: string[];
  github_url: string | null;
  live_demo_url: string | null;
  image_url: string | null;
}

export const legacySeedProjectTitles = [
  "E-Commerce Microservices",
  "FinTech Dashboard",
  "Cloud Storage Manager",
  "Enterprise Resource Planning (ERP) Core Module",
  "Real-time Team Workspace (WebSockets/Redis)",
  "IoT Smart Fleet Dashboard",
  "Automated CI/CD Tracker",
  "Secure Telemedicine Portal",
  "Decentralized Identity System (Web3)",
];

export const sampleProjects: SampleProject[] = [
  {
    id: "website-bengkel-motor",
    title: "Website Bengkel Motor",
    category: "Profil Usaha",
    short_description: "Proyek latihan: profil bengkel, layanan servis, jam buka, alamat, dan rancangan tombol WhatsApp.",
    full_description: "Konsep proyek latihan front-end untuk usaha bengkel motor. Halaman dirancang untuk menampilkan layanan servis, jam operasional, alamat, dan kontak dengan jelas. Fokus latihan: membuat layout responsif dan membantu pengunjung menemukan informasi penting dengan cepat.",
    tech_stack: ["HTML", "CSS", "JavaScript"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1760727467056-dfd5811970b9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-toko-bangunan",
    title: "Website Toko Bangunan",
    category: "Katalog Produk",
    short_description: "Proyek latihan: katalog bahan bangunan dengan kategori produk dan informasi permintaan penawaran.",
    full_description: "Konsep katalog sederhana untuk toko bahan bangunan. Pengunjung dapat melihat kategori seperti cat, perkakas, dan bahan konstruksi, lalu menemukan cara menghubungi toko untuk menanyakan ketersediaan atau harga. Fokus latihan: komponen kartu produk, navigasi kategori, dan tampilan yang nyaman di ponsel.",
    tech_stack: ["React", "JavaScript", "CSS"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1765744893064-dce3184289ef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-toko-mebel",
    title: "Website Toko Mebel",
    category: "Katalog Produk",
    short_description: "Proyek latihan: katalog mebel dengan foto produk, ukuran, bahan, dan informasi pemesanan.",
    full_description: "Konsep website katalog untuk toko mebel lokal. Setiap produk dapat menampilkan foto, ukuran, pilihan bahan, dan keterangan singkat, dilengkapi informasi kontak untuk pemesanan. Fokus latihan: menyusun halaman katalog dan detail produk tanpa membuat klaim tentang pembayaran atau inventaris online.",
    tech_stack: ["HTML", "CSS", "JavaScript"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1716085486997-2e9beabb44d2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-laundry-kiloan",
    title: "Website Laundry Kiloan",
    category: "Profil Usaha",
    short_description: "Proyek latihan: informasi layanan laundry, daftar harga, jam buka, dan layanan antar-jemput.",
    full_description: "Konsep website untuk usaha laundry kiloan yang menampilkan jenis layanan, daftar harga, jam operasional, dan informasi antar-jemput. Fokus latihan: menyusun halaman layanan yang ringkas, membuat navigasi sederhana, dan menata informasi agar mudah dibaca di layar kecil.",
    tech_stack: ["Next.js", "Tailwind CSS"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1790876687829-7b27e0576036?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-kedai-kopi",
    title: "Website Kedai Kopi",
    category: "Landing Page",
    short_description: "Proyek latihan: landing page kedai kopi dengan menu, galeri, lokasi, dan jam operasional.",
    full_description: "Konsep landing page sederhana untuk kedai kopi. Halaman berisi pengenalan tempat, menu pilihan, galeri suasana, lokasi, dan jam operasional. Fokus latihan: membangun landing page yang responsif dengan hierarki informasi dan ajakan berkunjung yang jelas.",
    tech_stack: ["HTML", "CSS", "JavaScript"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1646624778964-f05f3d161944?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-toko-kue",
    title: "Website Toko Kue",
    category: "Katalog Produk",
    short_description: "Proyek latihan: katalog kue dengan kategori produk, deskripsi, dan informasi pemesanan.",
    full_description: "Konsep katalog online sederhana untuk toko kue rumahan. Pengunjung dapat melihat pilihan kue, membaca deskripsi singkat, dan mengetahui cara melakukan pemesanan. Fokus latihan: menampilkan daftar produk secara rapi, membuat kategori, dan menjaga tampilan tetap responsif.",
    tech_stack: ["React", "Tailwind CSS"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1773507353123-bb6a6f87888c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-barbershop",
    title: "Website Barbershop",
    category: "Profil Usaha",
    short_description: "Proyek latihan: profil barbershop dengan layanan, harga, jadwal, lokasi, dan kontak reservasi.",
    full_description: "Konsep website profil barbershop yang menyajikan pilihan layanan, kisaran harga, jam operasional, dan lokasi. Fokus latihan: menyusun informasi usaha dalam satu halaman yang mudah dipindai serta menambahkan jalur kontak untuk calon pelanggan.",
    tech_stack: ["HTML", "CSS", "JavaScript"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1582771498000-8ad44e6c84db?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-toko-tanaman-hias",
    title: "Website Toko Tanaman Hias",
    category: "Katalog Produk",
    short_description: "Proyek latihan: katalog tanaman dan pot dengan panduan perawatan serta informasi pemesanan.",
    full_description: "Konsep website katalog sederhana untuk toko tanaman hias. Pengunjung dapat melihat jenis tanaman, ukuran pot, kebutuhan cahaya, dan tips perawatan singkat sebelum menghubungi toko. Fokus latihan: membuat kartu produk yang informatif, navigasi kategori, dan tata letak responsif.",
    tech_stack: ["HTML", "CSS", "JavaScript"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1697999549809-186e779554d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "website-portofolio-pribadi",
    title: "Website Portofolio Pribadi",
    category: "Portofolio",
    short_description: "Proyek latihan: portofolio sederhana berisi profil, keahlian, karya, dan kontak.",
    full_description: "Konsep website portofolio pribadi untuk memperkenalkan profil, keahlian, beberapa karya, dan cara menghubungi pemiliknya. Fokus latihan: membangun struktur halaman yang jelas, navigasi sederhana, dan layout responsif menggunakan Next.js.",
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    github_url: null,
    live_demo_url: null,
    image_url: "https://images.unsplash.com/photo-1778146476147-5f8d4bd03c79?auto=format&fit=crop&w=1200&q=80",
  },
];
