import type {
  ClientTestimonial,
  CompanyMilestone,
  ExportCorridor,
  LeadershipMember,
  OriginRegion,
  TraceLot,
  VanillaProduct,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_vanilla_harvest_1796105128358.jpg';
export const FARMER_IMAGE = '/src/assets/images/farmer_collective_harvest_1796105129375.jpg';
export const CURING_IMAGE = '/src/assets/images/curing_sun_drying_1796105130785.jpg';

export const VANILLA_PRODUCTS: VanillaProduct[] = [
  {
    id: 'planifolia-grade-a',
    sku: 'BV-PLN-GA20',
    category: 'gourmet',
    species: 'Vanilla planifolia',
    name: {
      id: 'Planifolia Gourmet Hitam (Grade A)',
      en: 'Black Gourmet Planifolia (Grade A)',
    },
    gradeLabel: {
      id: 'Gourmet Utuh · Berminyak & Lentur',
      en: 'Whole Gourmet · Supple & Oily',
    },
    origin: 'Temanggung & Kintamani',
    podLength: '16–20 cm',
    moisture: '28%–33%',
    vanillin: '2.2%–2.7%',
    beansPerKg: '180–220 polong/kg',
    moqKg: 10,
    fobPriceUsd: 195,
    cifPriceUsd: 208,
    aromaNotes: {
      id: 'Krim mentega, kismis gelap, cokelat panggang, sedikit kayu manis hangat.',
      en: 'Rich buttercream, dark raisin, roasted cacao, warm woody spice.',
    },
    packaging: {
      id: 'Kantong vakum food-grade 1 kg & 5 kg dalam karton lapis lilin ekspor.',
      en: 'Food-grade 1 kg & 5 kg vacuum pouches inside wax-lined export cartons.',
    },
    hsCode: '0905.10.00',
    image: '/src/assets/images/product_planifolia_grade_a_1796105129305.jpg',
    imageAlt: {
      id: 'Ikatan polong vanila Planifolia Grade A Gourmet hitam mengilap di atas batu travertin',
      en: 'Bundle of glossy dark brown Grade A Gourmet Vanilla planifolia pods on travertine stone',
    },
    labProfile: {
      moistureMethod: 'AOAC 925.10 Vacuum Oven',
      vanillinMethod: 'HPLC-UV Quantitative (ISO 5565-2)',
      totalPlateCount: '< 10,000 CFU/g',
      yeastMold: '< 100 CFU/g',
      salmonella: 'Negative / 25g',
      shelfLife: {
        id: '24 bulan dalam kemasan vakum suhu 15°C–20°C',
        en: '24 months vacuum-sealed at 15°C–20°C',
      },
    },
  },
  {
    id: 'tahitensis-grade-a',
    sku: 'BV-TAH-GA18',
    category: 'gourmet',
    species: 'Vanilla tahitensis',
    name: {
      id: 'Papua Tahitensis Floral (Grade A)',
      en: 'Papua Floral Tahitensis (Grade A)',
    },
    gradeLabel: {
      id: 'Polong Lebar · Kaya Biji Kaviar',
      en: 'Broad Pod · High Caviar Yield',
    },
    origin: 'Yapen & Lembah Baliem, Papua',
    podLength: '15–19 cm',
    moisture: '30%–35%',
    vanillin: '1.8%–2.2%',
    beansPerKg: '150–185 polong/kg',
    moqKg: 10,
    fobPriceUsd: 215,
    cifPriceUsd: 229,
    aromaNotes: {
      id: 'Bunga tropis, ceri hitam, adas manis (anisyl), karamel lembut.',
      en: 'Tropical blossom, dark cherry, natural anise, velvety caramel.',
    },
    packaging: {
      id: 'Kantong vakum nitrogen-flush 1 kg & tabung kaca gourmet opsional.',
      en: 'Nitrogen-flushed 1 kg vacuum pouches and optional gourmet glass tubes.',
    },
    hsCode: '0905.10.00',
    image: '/src/assets/images/product_tahitensis_grade_a_1796105127861.jpg',
    imageAlt: {
      id: 'Polong Papua Vanilla tahitensis dibelah memanjang memperlihatkan biji kaviar hitam basah',
      en: 'Split Papua Vanilla tahitensis pod showing moist black vanilla caviar seeds',
    },
    labProfile: {
      moistureMethod: 'AOAC 925.10 Vacuum Oven',
      vanillinMethod: 'HPLC-UV + p-Anisyl Alcohol Assay',
      totalPlateCount: '< 10,000 CFU/g',
      yeastMold: '< 100 CFU/g',
      salmonella: 'Negative / 25g',
      shelfLife: {
        id: '24 bulan dalam kemasan vakum kedap cahaya',
        en: '24 months in light-barrier vacuum packaging',
      },
    },
  },
  {
    id: 'extraction-grade-b',
    sku: 'BV-PLN-GB15',
    category: 'extraction',
    species: 'Vanilla planifolia',
    name: {
      id: 'Planifolia Ekstraksi (Grade B)',
      en: 'Extraction Grade Planifolia (Grade B)',
    },
    gradeLabel: {
      id: 'Kadar Air Rendah · Rasio Vanilin Optimal',
      en: 'Low Moisture · High Vanillin Density',
    },
    origin: 'Manggarai, Flores & Enrekang',
    podLength: '10–15 cm',
    moisture: '16%–22%',
    vanillin: '1.9%–2.4%',
    beansPerKg: '280–340 polong/kg',
    moqKg: 25,
    fobPriceUsd: 145,
    cifPriceUsd: 156,
    aromaNotes: {
      id: 'Vanilin pekat, asap halus khas curing kayu, cocok untuk ekstraksi alkohol & CO2.',
      en: 'Concentrated vanillin, subtle smoky oak note, built for ethanol & CO2 extraction.',
    },
    packaging: {
      id: 'Vakum bulk 5 kg & 10 kg dalam master box ekspor 25 kg.',
      en: 'Bulk 5 kg & 10 kg vacuum bricks inside 25 kg master export cartons.',
    },
    hsCode: '0905.10.00',
    image: '/src/assets/images/product_extraction_grade_b_1796105129005.jpg',
    imageAlt: {
      id: 'Polong vanila Grade B untuk ekstraksi industri bersama bubuk polong vanila murni',
      en: 'Grade B extraction vanilla beans beside a ceramic bowl of pure ground vanilla powder',
    },
    labProfile: {
      moistureMethod: 'AOAC 925.10 Vacuum Oven',
      vanillinMethod: 'HPLC-UV Quantitative (Dry-Weight Basis)',
      totalPlateCount: '< 15,000 CFU/g',
      yeastMold: '< 100 CFU/g',
      salmonella: 'Negative / 25g',
      shelfLife: {
        id: '30 bulan dalam suhu ruang sejuk (< 22°C)',
        en: '30 months in cool dry storage (< 22°C)',
      },
    },
  },
  {
    id: 'vanilla-caviar-seeds',
    sku: 'BV-CAV-100',
    category: 'derivative',
    species: 'Planifolia / Tahitensis',
    name: {
      id: 'Kaviar Biji Vanila Murni (100% Seeds)',
      en: 'Pure Vanilla Bean Caviar (100% Seeds)',
    },
    gradeLabel: {
      id: 'Siap Pakai Patisserie & Gelato',
      en: 'Ready-to-Dose Patisserie & Gelato',
    },
    origin: 'Bali & Jawa Tengah',
    podLength: 'Biji murni tanpa pelarut',
    moisture: '24%–28%',
    vanillin: '2.0%–2.5%',
    beansPerKg: '100% biji tanpa kulit',
    moqKg: 5,
    fobPriceUsd: 380,
    cifPriceUsd: 396,
    aromaNotes: {
      id: 'Konsentrasi biji hitam pekat dengan dispersi visual sempurna untuk es krim dan cokelat.',
      en: 'Dense black seed concentration offering clean visual speckling for gelato and pastry.',
    },
    packaging: {
      id: 'Toples food-grade 500 g & pouch aluminium foil 1 kg bersegel induksi.',
      en: 'Food-grade 500 g jars & induction-sealed 1 kg aluminum barrier pouches.',
    },
    hsCode: '0905.20.00',
    labProfile: {
      moistureMethod: 'AOAC 925.10 Vacuum Oven',
      vanillinMethod: 'HPLC-UV Quantitative',
      totalPlateCount: '< 5,000 CFU/g',
      yeastMold: '< 50 CFU/g',
      salmonella: 'Negative / 25g',
      shelfLife: {
        id: '18 bulan dalam suhu dingin 4°C–12°C',
        en: '18 months refrigerated at 4°C–12°C',
      },
    },
  },
  {
    id: 'pure-vanilla-powder',
    sku: 'BV-PWD-80M',
    category: 'derivative',
    species: 'Vanilla planifolia',
    name: {
      id: 'Bubuk Vanila Utuh (Whole Pod 80 Mesh)',
      en: 'Whole-Pod Vanilla Powder (80 Mesh)',
    },
    gradeLabel: {
      id: '100% Polong Kering Giling · Tanpa Gula',
      en: '100% Ground Whole Pod · Zero Fillers',
    },
    origin: 'Temanggung & Flores',
    podLength: 'Kehalusan 80–100 Mesh',
    moisture: '8%–11%',
    vanillin: '2.1%–2.4%',
    beansPerKg: 'Giling cryogenic suhu rendah',
    moqKg: 10,
    fobPriceUsd: 172,
    cifPriceUsd: 184,
    aromaNotes: {
      id: 'Aroma karamel hangat tahan panas panggangan hingga 220°C untuk industri roti dan kopi.',
      en: 'Bake-stable warm caramel aroma resilient up to 220°C for bakery, tea, and coffee blends.',
    },
    packaging: {
      id: 'Kantong foil multi-lapis 1 kg & drum HDPE 20 kg.',
      en: 'Multi-layer 1 kg foil barrier bags & 20 kg HDPE export drums.',
    },
    hsCode: '0905.20.00',
    labProfile: {
      moistureMethod: 'Halogen Moisture Analyzer + AOAC',
      vanillinMethod: 'HPLC-UV Quantitative',
      totalPlateCount: '< 10,000 CFU/g',
      yeastMold: '< 100 CFU/g',
      salmonella: 'Negative / 25g',
      shelfLife: {
        id: '24 bulan kedap udara suhu ruang',
        en: '24 months airtight at ambient temperature',
      },
    },
  },
  {
    id: 'industrial-splits-cuts',
    sku: 'BV-CUT-IND',
    category: 'extraction',
    species: 'Planifolia & Tahitensis',
    name: {
      id: 'Potongan & Polong Belah Ekstraksi (Cuts)',
      en: 'Industrial Extraction Cuts & Splits',
    },
    gradeLabel: {
      id: 'Efisiensi Biaya Pabrik Ekstrak & Minuman',
      en: 'Cost-Efficient Beverage & Extract Base',
    },
    origin: 'Sulawesi & Jawa Tengah',
    podLength: '3–9 cm (Potongan seragam)',
    moisture: '15%–20%',
    vanillin: '1.8%–2.2%',
    beansPerKg: 'Siap masuk tangki maserasi',
    moqKg: 50,
    fobPriceUsd: 122,
    cifPriceUsd: 132,
    aromaNotes: {
      id: 'Luas permukaan tinggi mempercepat pelarutan oleoresin tanpa proses pemotongan ulang.',
      en: 'Pre-cut surface accelerates maceration and oleoresin yield with zero prep labor.',
    },
    packaging: {
      id: 'Karung dalam vakum 10 kg & karton ekspor standar ISPM-15.',
      en: '10 kg vacuum liners inside ISPM-15 export palletized cartons.',
    },
    hsCode: '0905.10.00',
    labProfile: {
      moistureMethod: 'AOAC 925.10 Vacuum Oven',
      vanillinMethod: 'HPLC-UV Quantitative',
      totalPlateCount: '< 15,000 CFU/g',
      yeastMold: '< 100 CFU/g',
      salmonella: 'Negative / 25g',
      shelfLife: {
        id: '30 bulan kedap udara',
        en: '30 months airtight storage',
      },
    },
  },
];

export const ORIGIN_REGIONS: OriginRegion[] = [
  {
    id: 'temanggung',
    regionName: 'Temanggung & Sindoro',
    province: 'Jawa Tengah',
    cooperative: 'Koperasi Tani Vanila Lereng Sindoro',
    farmerCount: 148,
    elevation: '750–1.100 mdpl',
    species: 'Vanilla planifolia',
    harvestWindow: {
      id: 'Juni – September',
      en: 'June – September',
    },
    annualCapacityKg: 6200,
    aromaProfile: {
      id: 'Krim pekat, cokelat hitam, kismis, tanah vulkanik lembut',
      en: 'Dense cream, dark cacao, dried fig, volcanic warmth',
    },
    story: {
      id: 'Ditanam di bawah naungan pohon dadap dan kopi arabika di tanah andosol lereng Gunung Sindoro, menghasilkan polong berdaging tebal dengan kadar vanilin alami di atas 2,4%.',
      en: 'Shade-grown beneath dadap and Arabica coffee canopies on Mount Sindoro volcanic andosol soil, yielding thick-walled pods exceeding 2.4% natural vanillin.',
    },
    readyLotCode: 'BV-TMP-2609',
  },
  {
    id: 'kintamani',
    regionName: 'Kintamani & Buleleng',
    province: 'Bali',
    cooperative: 'Subak Abian Vanila Pertiwi',
    farmerCount: 112,
    elevation: '800–1.200 mdpl',
    species: 'Vanilla planifolia',
    harvestWindow: {
      id: 'Juli – Oktober',
      en: 'July – October',
    },
    annualCapacityKg: 4800,
    aromaProfile: {
      id: 'Mentega hangat, karamel bakar, rempah halus tanpa rasa pahit',
      en: 'Warm butter, toasted caramel, clean lingering spice',
    },
    story: {
      id: 'Sistem irigasi tradisional Subak Abian memastikan polong dipanen tepat di minggu ke-36 setelah penyerbukan tangan, lalu dijemur bertahap di dataran tinggi berangin kering.',
      en: 'Managed under traditional Subak Abian agroforestry, pods are hand-harvested strictly at week 36 post-pollination and sun-sweated in dry mountain breezes.',
    },
    readyLotCode: 'BV-KNT-2610',
  },
  {
    id: 'papua',
    regionName: 'Yapen & Lembah Baliem',
    province: 'Papua',
    cooperative: 'Persekutuan Petani Adat Cenderawasih',
    farmerCount: 96,
    elevation: '600–1.450 mdpl',
    species: 'Vanilla tahitensis',
    harvestWindow: {
      id: 'Mei – Agustus & November',
      en: 'May – August & November',
    },
    annualCapacityKg: 4100,
    aromaProfile: {
      id: 'Bunga eksotis, buah ceri hitam, aroma anisyl alami yang tajam',
      en: 'Exotic florals, black cherry, pronounced natural anisyl note',
    },
    story: {
      id: 'Varietas langka Tahitensis yang tumbuh organik alami di hutan agroforestri Papua tanpa pupuk sintetis, dicari rumah parfum dan patisserie bintang Michelin di Eropa.',
      en: 'Organic-by-default Tahitensis grown inside intact Papuan forest gardens without synthetic inputs, prized by European perfumers and Michelin patisseries.',
    },
    readyLotCode: 'BV-PAP-2611',
  },
  {
    id: 'flores',
    regionName: 'Manggarai & Bajawa',
    province: 'Nusa Tenggara Timur',
    cooperative: 'Kelompok Tani Ruteng Lestari',
    farmerCount: 68,
    elevation: '700–1.050 mdpl',
    species: 'Vanilla planifolia',
    harvestWindow: {
      id: 'Agustus – November',
      en: 'August – November',
    },
    annualCapacityKg: 3300,
    aromaProfile: {
      id: 'Kayu manis manis, plum kering, intensitas ekstraksi tinggi',
      en: 'Sweet cinnamon bark, dried plum, high extraction potency',
    },
    story: {
      id: 'Iklim kering musim timur di Flores membantu proses pengeringan matahari alami yang konsisten, menjadikan lot Manggarai favorit pabrik ekstrak Amerika Utara.',
      en: 'Flores’s crisp dry eastern monsoon creates ideal open-air drying consistency, making Manggarai lots a staple for North American extractors.',
    },
    readyLotCode: 'BV-FLR-2610',
  },
];

export const TRACE_LOTS: TraceLot[] = [
  {
    code: 'BV-TMP-2609',
    region: 'Temanggung, Jawa Tengah',
    cooperative: 'Koperasi Lereng Sindoro (34 Petani)',
    species: 'Vanilla planifolia · Grade A Gourmet',
    grade: '17–20 cm · Whole Black',
    harvestDate: '14 Sep 2026',
    curingDurationDays: 112,
    vanillinPercent: '2.54%',
    moisturePercent: '30.8%',
    availableKg: 840,
    labRef: 'HPLC-ID-2026-0942',
    status: {
      id: 'Siap Ekspor · Gudang Kondisioning Surabaya',
      en: 'Export Ready · Surabaya Conditioning Vault',
    },
  },
  {
    code: 'BV-KNT-2610',
    region: 'Kintamani, Bali',
    cooperative: 'Subak Abian Pertiwi (28 Petani)',
    species: 'Vanilla planifolia · Grade A Gourmet',
    grade: '16–19 cm · Whole Black',
    harvestDate: '02 Okt 2026',
    curingDurationDays: 105,
    vanillinPercent: '2.38%',
    moisturePercent: '31.4%',
    availableKg: 620,
    labRef: 'HPLC-ID-2026-1018',
    status: {
      id: 'Siap Ekspor · Gudang Bali',
      en: 'Export Ready · Bali Consolidation Hub',
    },
  },
  {
    code: 'BV-PAP-2611',
    region: 'Yapen, Papua',
    cooperative: 'Petani Adat Cenderawasih (22 Petani)',
    species: 'Vanilla tahitensis · Grade A Floral',
    grade: '15–19 cm · Plump Broad Pod',
    harvestDate: '08 Nov 2026',
    curingDurationDays: 98,
    vanillinPercent: '2.09%',
    moisturePercent: '32.6%',
    availableKg: 490,
    labRef: 'HPLC-ID-2026-1104',
    status: {
      id: 'Proses Vakum Akhir · Pengiriman Minggu Ini',
      en: 'Final Vacuum Sealing · Dispatch This Week',
    },
  },
  {
    code: 'BV-FLR-2610',
    region: 'Manggarai, Flores NTT',
    cooperative: 'Kelompok Tani Ruteng Lestari (19 Petani)',
    species: 'Vanilla planifolia · Grade B Extraction',
    grade: '11–15 cm · Low Moisture',
    harvestDate: '19 Okt 2026',
    curingDurationDays: 118,
    vanillinPercent: '2.21%',
    moisturePercent: '18.5%',
    availableKg: 1150,
    labRef: 'HPLC-ID-2026-1077',
    status: {
      id: 'Siap Ekspor · Lot Ekstraksi Industri',
      en: 'Export Ready · Industrial Extraction Lot',
    },
  },
];

export const CURING_STAGES = [
  {
    step: '01',
    title: {
      id: 'Panen Matang Pohon & Killing',
      en: 'Vine-Ripe Harvest & Scalding',
    },
    duration: {
      id: 'Hari 1 – 2',
      en: 'Days 1 – 2',
    },
    metric: '65°C · 3 Menit',
    description: {
      id: 'Polong dipetik hanya saat ujung mulai menguning (umur 8–9 bulan), lalu dicelup air panas terkontrol untuk menghentikan respirasi vegetatif dan memicu reaksi enzimatik glukovanilin.',
      en: 'Picked strictly at yellow-tip maturity (8–9 months), pods undergo controlled hot-water immersion to halt vegetative growth and initiate enzymatic glucovanillin conversion.',
    },
  },
  {
    step: '02',
    title: {
      id: 'Penjemuran & Pemeraman (Sweating)',
      en: 'Sun-Drying & Wool Sweating',
    },
    duration: {
      id: 'Hari 3 – 24',
      en: 'Days 3 – 24',
    },
    metric: '2–3 Jam/Hari · Selimut Wol',
    description: {
      id: 'Polong dijemur di atas anyaman bambu dan kain hitam selama terik pagi, kemudian dibungkus selimut wol tebal di dalam peti kayu agar berkeringat hingga warna berubah cokelat gelap mengilap.',
      en: 'Spread on woven bamboo tables over black cloth during peak morning sun, then wrapped in heavy wool blankets inside wooden sweat boxes until supple and mahogany-black.',
    },
  },
  {
    step: '03',
    title: {
      id: 'Pematangan Kayu Mahoni (Conditioning)',
      en: 'Mahogany Chest Conditioning',
    },
    duration: {
      id: 'Hari 25 – 115',
      en: 'Days 25 – 115',
    },
    metric: '90 Hari · Cek Kelembapan Mingguan',
    description: {
      id: 'Polong disortir berdasar panjang dan disimpan dalam kotak kayu berpelapis kertas lilin selama minimal 90 hari agar kadar air merata dan buket aroma vanilin matang sempurna.',
      en: 'Graded by length and rested inside wax-paper-lined mahogany chests for at least 90 days, harmonizing moisture distribution and deepening complex aromatic esters.',
    },
  },
  {
    step: '04',
    title: {
      id: 'Uji Lab HPLC & Pengemasan Vakum',
      en: 'HPLC Lab Assay & Vacuum Sealing',
    },
    duration: {
      id: 'Pra-Pengiriman',
      en: 'Pre-Dispatch',
    },
    metric: 'ISO 5565-2 · COA Per Lot',
    description: {
      id: 'Setiap lot diuji laboratorium terakreditasi untuk kadar vanilin, air, dan mikrobiologi sebelum dikemas vakum kedap oksigen bersama dokumen karantina ekspor lengkap.',
      en: 'Every lot undergoes independent accredited lab verification for vanillin, moisture, and microbiology prior to oxygen-barrier vacuum sealing and export phytosanitary clearance.',
    },
  },
];

export const COMPANY_MILESTONES: CompanyMilestone[] = [
  {
    year: '2019',
    title: {
      id: 'Pendirian Kolektif Pertama di Temanggung',
      en: 'First Direct Cooperative Founded in Temanggung',
    },
    description: {
      id: 'PT Bumi Pesona Bersama memulai kemitraan dengan 45 petani lereng Sindoro untuk mengakhiri praktik petik muda.',
      en: 'PT Bumi Pesona Bersama launched its first 45-farmer cooperative on Mount Sindoro to eliminate premature green-pod harvesting.',
    },
    metric: {
      id: '45 Petani · 1,8 Ton Ekspor Perdana',
      en: '45 Farmers · 1.8 Tons Maiden Export',
    },
  },
  {
    year: '2021',
    title: {
      id: 'Ekspansi Bali & Stasiun Curing Terstandar',
      en: 'Bali Expansion & Standardized Curing Stations',
    },
    description: {
      id: 'Membangun fasilitas penjemuran higienis dan ruang kondisioning kayu mahoni di Kintamani dan Surabaya.',
      en: 'Built hygienic sun-curing yards and mahogany conditioning vaults in Kintamani and Surabaya.',
    },
    metric: {
      id: '190 Petani · Uji HPLC Mandiri',
      en: '190 Farmers · Accredited HPLC Testing',
    },
  },
  {
    year: '2023',
    title: {
      id: 'Kemitraan Adat Papua & Flores',
      en: 'Papua & Flores Agroforestry Partnerships',
    },
    description: {
      id: 'Membuka jalur perdagangan adil untuk varietas langka Tahitensis Papua dan Planifolia dataran kering Flores.',
      en: 'Opened direct-trade corridors for rare Papua Tahitensis and dry-monsoon Flores Planifolia harvests.',
    },
    metric: {
      id: '340 Petani · 11 Negara Tujuan',
      en: '340 Farmers · 11 Export Markets',
    },
  },
  {
    year: '2026',
    title: {
      id: 'Ketertelusuran Digital & Ekspor 14 Negara',
      en: 'Lot-Level Traceability Across 14 Countries',
    },
    description: {
      id: 'Mengintegrasikan pencatatan kadar air per batch serta memasok pabrik ekstrak, gelato, dan rumah parfum dunia.',
      en: 'Full batch-to-farm logging supplying global flavor houses, artisan gelato makers, and fragrance labs.',
    },
    metric: {
      id: '424 Petani · 18,4 Ton / Tahun',
      en: '424 Farmers · 18.4 Tons / Year',
    },
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'dir-utama',
    initials: 'AP',
    name: 'Arif Pratama, S.P.',
    role: {
      id: 'Direktur Utama & Pendiri',
      en: 'Chief Executive & Founder',
    },
    bio: {
      id: '14 tahun memimpin rantai pasok rempah ekspor Indonesia dengan fokus kontrak harga adil bagi koperasi desa.',
      en: '14 years leading Indonesian spice export supply chains with a focus on transparent farmgate pricing.',
    },
    focus: {
      id: 'Strategi Ekspor & Kemitraan Global',
      en: 'Export Strategy & Global Contracts',
    },
  },
  {
    id: 'head-agronomy',
    initials: 'RM',
    name: 'Ratna Maharani, M.Sc.',
    role: {
      id: 'Kepala Agronomi & Curing',
      en: 'Head of Agronomy & Curing',
    },
    bio: {
      id: 'Ahli pascapanen anggrek vanila yang merancang protokol sweating 115 hari serta pengawasan kadar air berstandar ISO 5565.',
      en: 'Post-harvest orchid specialist overseeing our 115-day sweating protocol and ISO 5565 moisture control.',
    },
    focus: {
      id: 'Protokol Mutu & Uji Lab HPLC',
      en: 'Curing Protocols & HPLC QA',
    },
  },
  {
    id: 'export-ops',
    initials: 'DK',
    name: 'Dimas Kusuma',
    role: {
      id: 'Manajer Logistik & Kepatuhan Ekspor',
      en: 'Export Compliance & Logistics Lead',
    },
    bio: {
      id: 'Menangani perizinan karantina pertanian, penerbitan SKA Form A/EUR.1, dan pengiriman udara/laut ke Eropa serta AS.',
      en: 'Manages agricultural quarantine clearance, COO/EUR.1 issuance, and air/sea freight to EU & US ports.',
    },
    focus: {
      id: 'Bea Cukai, Karantina & Incoterms',
      en: 'Customs, Phytosanitary & Freight',
    },
  },
];

export const EXPORT_CORRIDORS: ExportCorridor[] = [
  {
    id: 'europe',
    region: {
      id: 'Eropa Barat & Nordik',
      en: 'Western Europe & Nordics',
    },
    ports: 'Rotterdam · Hamburg · Paris CDG',
    sharePercent: '44%',
    leadTime: {
      id: '4–6 hari udara · 28 hari laut',
      en: '4–6 days air · 28 days sea',
    },
    clients: {
      id: 'Patisserie, produsen cokelat bean-to-bar, rumah parfum Grasse',
      en: 'Fine patisseries, bean-to-bar chocolatiers, Grasse fragrance houses',
    },
  },
  {
    id: 'north-america',
    region: {
      id: 'Amerika Utara',
      en: 'North America',
    },
    ports: 'Los Angeles · Newark · Toronto',
    sharePercent: '28%',
    leadTime: {
      id: '5–7 hari udara · 30 hari laut',
      en: '5–7 days air · 30 days sea',
    },
    clients: {
      id: 'Pabrik ekstrak botani murni, pembuat es krim craft, roastery kopi',
      en: 'Botanical extract manufacturers, craft creameries, specialty roasters',
    },
  },
  {
    id: 'east-asia',
    region: {
      id: 'Asia Timur & Pasifik',
      en: 'East Asia & Pacific',
    },
    ports: 'Tokyo · Busan · Melbourne',
    sharePercent: '19%',
    leadTime: {
      id: '2–4 hari udara · 14 hari laut',
      en: '2–4 days air · 14 days sea',
    },
    clients: {
      id: 'Toko kue premium Tokyo, pabrik minuman fungsional & susu',
      en: 'Tokyo luxury bakeries, functional dairy & beverage formulators',
    },
  },
  {
    id: 'middle-east',
    region: {
      id: 'Timur Tengah',
      en: 'Middle East',
    },
    ports: 'Dubai Jebel Ali · Riyadh',
    sharePercent: '9%',
    leadTime: {
      id: '3–5 hari udara · 18 hari laut',
      en: '3–5 days air · 18 days sea',
    },
    clients: {
      id: 'Jaringan hotel bintang lima, produsen konfeksioneri & parfum oud',
      en: 'Five-star hospitality groups, luxury confectionery & perfumery',
    },
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'test-1',
    quote: {
      id: '“Sebelumnya kami sering menghadapi fluktuasi kadar air dari perantara umum. Sejak beralih ke Bumi Vanila, setiap pengiriman datang dengan sertifikat HPLC terverifikasi dan deviasi kelembapan di bawah 1,2%.”',
      en: '“Previously we struggled with inconsistent pod moisture from general brokers. Since switching to Bumi Vanila, every lot arrives with verified HPLC vanillin results and under 1.2% moisture variance.”',
    },
    author: 'Claire Moreau',
    role: {
      id: 'Kepala Pembelian Bahan Baku',
      en: 'Head of Ingredient Procurement',
    },
    company: 'Atelier Vanille & Cacao, Lyon',
    outcome: {
      id: 'Kontrak berulang 1,2 ton/tahun sejak 2022',
      en: '1.2 tons/year recurring contract since 2022',
    },
  },
  {
    id: 'test-2',
    quote: {
      id: '“Papua Tahitensis dari koperasi binaan mereka memiliki aroma ceri dan bunga yang sangat kuat untuk lini gelato kami—sekaligus memberi laporan asal kebun yang transparan bagi pelanggan kami.”',
      en: '“Their cooperative-sourced Papua Tahitensis delivers unmistakable cherry-floral intensity for our gelato line while giving our customers verified farm-level transparency.”',
    },
    author: 'Kenji Takahashi',
    role: {
      id: 'Direktur R&D Pangan',
      en: 'Food R&D Director',
    },
    company: 'Kurokawa Creamery Co., Tokyo',
    outcome: {
      id: '99,6% ketepatan jadwal pengiriman udara',
      en: '99.6% on-time air freight delivery rate',
    },
  },
];

export const CORPORATE_LEGAL_FACTS = {
  legalName: 'PT Bumi Pesona Bersama',
  brandName: 'Bumi Vanila',
  foundedYear: '2019',
  headquarters: 'Jl. Tanjung Perak Timur No. 142, Surabaya 60164, Jawa Timur',
  curingHubs: 'Kintamani (Bali) · Temanggung (Jawa Tengah) · Yapen (Papua)',
  hsCodes: '0905.10.00 (Whole Beans) · 0905.20.00 (Crushed / Powder)',
  exportLicenses: 'NIB Berbasis Risiko · Eksportir Terdaftar (ET) · Sertifikasi Karantina Pertanian RI',
  email: 'bumipesonabersama@gmail.com',
};

