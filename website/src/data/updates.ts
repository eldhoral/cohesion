import type { Locale } from '../i18n/index.ts';
import type { Update } from './types.ts';

// Text and photos: "artikel & foto kegiatan-final" (Google Doc from the client, both languages supplied).
// Light copy edits only: titles in title case instead of capitals, a doubled "COHESION" removed, punctuation in the mineral block sentence.
const all: Update[] = [
  {
    slug: 'cohesion-foundation-officially-established',
    date: '2026-10-28',
    place: { en: 'Jakarta', id: 'Jakarta' },
    title: {
      en: 'Building Collaboration for a Better Future: COHESION Foundation Officially Established',
      id: 'Merajut Kolaborasi untuk Masa Depan yang Lebih Baik: Yayasan COHESION Resmi Berdiri',
    },
    body: {
      en: [
        "COHESION has officially been established as an Indonesia-based social and humanitarian foundation. Its establishment was marked by the signing of the Foundation's Deed of Establishment by nine founders from diverse professional backgrounds and areas of expertise, witnessed by Notary Nurlela, S.H.",
        "Coinciding with Indonesia's Youth Pledge Day on 28 October 2026, COHESION was founded with a shared commitment to contribute to a range of areas, including health, nutrition, education, community empowerment, social protection, and environmental sustainability. Through various initiatives and partnerships, COHESION aims to be part of efforts to drive positive change that benefits communities across Indonesia.",
        'Drawing on the diverse experience, expertise, and perspectives of its founders, COHESION aspires to grow into a collaborative platform that brings together different stakeholders to address development challenges. COHESION believes that through partnership and collective action, diverse expertise and resources can be harnessed to generate meaningful contributions and positive impact for communities, helping build a better future.',
      ],
      id: [
        'COHESION resmi hadir sebagai yayasan sosial dan kemanusiaan yang berbasis di Indonesia. Pendirian yayasan ini ditandai dengan penandatanganan akta pendirian oleh sembilan orang pendiri dengan latar belakang dan keahlian yang beragam, didampingi oleh Notaris Nurlela, S.H.',
        'Bertepatan dengan peringatan Hari Sumpah Pemuda tanggal 28 Oktober 2026, kehadiran COHESION berangkat dari semangat untuk berkontribusi dalam berbagai bidang, mulai dari kesehatan, gizi, pendidikan, pemberdayaan masyarakat, perlindungan sosial, hingga pelestarian lingkungan. Melalui berbagai inisiatif dan kemitraan, COHESION ingin menjadi bagian dari upaya mendorong perubahan positif yang dapat dirasakan oleh masyarakat luas.',
        'Berbekal pengalaman, keahlian, dan perspektif yang beragam dari para pendirinya, COHESION diharapkan tumbuh menjadi wadah kolaborasi yang terbuka bagi berbagai pihak untuk bersama-sama menjawab tantangan pembangunan. COHESION percaya bahwa melalui kerja sama dan aksi kolektif, berbagai keahlian dan sumber daya dapat disatukan untuk menghasilkan kontribusi nyata dan dampak positif bagi masyarakat, menuju masa depan yang lebih baik.',
      ],
    },
    photos: [
      { file: 'launch-1.jpg', alt: { en: 'Four COHESION founders at the launch, standing beside a table with a celebratory tumpeng', id: 'Empat pendiri COHESION pada peluncuran, berdiri di samping meja dengan tumpeng syukuran' } },
      { file: 'launch-2.jpg', alt: { en: 'A founder signs the Deed of Establishment while another founder looks on', id: 'Seorang pendiri menandatangani akta pendirian, disaksikan pendiri lainnya' } },
    ],
  },
  {
    slug: 'integrated-farming-kebun-inovasi-banjaran',
    date: '2026-11-07',
    place: { en: 'Depok, West Java', id: 'Depok, Jawa Barat' },
    title: {
      en: 'Exploring Sustainable Integrated Farming at Kebun Inovasi Banjaran, Depok',
      id: 'Menjajaki Pertanian Terpadu Berkelanjutan di Kebun Inovasi Banjaran, Depok',
    },
    body: {
      en: [
        'COHESION visited Kebun Inovasi Banjaran in Depok to learn more about integrated farming practices and explore opportunities for developing a sustainable farming model. The site brings together agriculture, goat and cattle farming, and fish cultivation in one location, with a variety of crops including corn, water spinach, and chillies.',
        'An integrated farming approach allows different food production activities to complement one another while making more efficient use of available resources. For example, livestock manure can be processed into organic fertiliser, crop residues can be reused as animal feed, and nutrient-rich pond water may be used for irrigation. This circular use of resources can help reduce waste and promote more environmentally sustainable food production practices.',
        'The diversity of products also has the potential to support local food availability and improve access to a variety of foods, including animal-source foods, fish, and vegetables. In addition, the site could be developed as an educational tourism destination (edutourism), offering students, families, and communities opportunities to learn firsthand about the connections between food production, nutrition, and environmental sustainability.',
        'For COHESION, this visit marks an initial step in exploring the potential of Kebun Inovasi Banjaran as an integrated farming pilot project. Through further assessment and collaboration with relevant stakeholders, opportunities could be identified to connect food security, improved nutrition, community empowerment, and environmental sustainability.',
      ],
      id: [
        'COHESION mengunjungi Kebun Inovasi Banjaran di Depok untuk mengenal lebih jauh praktik pertanian terpadu dan menjajaki peluang pengembangannya sebagai model pertanian berkelanjutan. Kawasan ini menggabungkan kegiatan pertanian, peternakan kambing dan sapi, serta budidaya ikan dalam satu lokasi, dengan berbagai komoditas seperti jagung, kangkung, dan cabai.',
        'Pendekatan pertanian terpadu memungkinkan berbagai kegiatan produksi pangan saling mendukung dan memanfaatkan sumber daya secara lebih efisien. Kotoran ternak, misalnya, dapat diolah menjadi pupuk organik, sisa tanaman dimanfaatkan sebagai pakan, sementara air kolam ikan berpotensi digunakan untuk mengairi tanaman. Pemanfaatan sumber daya secara sirkular ini dapat membantu mengurangi limbah sekaligus mendukung praktik produksi pangan yang lebih ramah lingkungan.',
        'Keberagaman hasil produksi juga berpotensi mendukung ketersediaan pangan lokal dan akses masyarakat terhadap berbagai jenis pangan, termasuk sumber protein hewani, ikan, dan sayuran. Selain itu, kawasan ini berpeluang dikembangkan sebagai wisata edukasi (eduwisata), yang memungkinkan pelajar, keluarga, dan masyarakat belajar secara langsung tentang hubungan antara produksi pangan, gizi, dan keberlanjutan lingkungan.',
        'Bagi COHESION, kunjungan ini merupakan langkah awal untuk menjajaki potensi Kebun Inovasi Banjaran sebagai proyek percontohan (pilot project) pertanian terpadu. Melalui kajian lebih lanjut dan kolaborasi dengan berbagai pihak, peluang pengembangan kawasan ini dapat dieksplorasi untuk menghubungkan ketahanan pangan, pemenuhan gizi, pemberdayaan masyarakat, dan keberlanjutan lingkungan.',
      ],
    },
    photos: [
      { file: 'banjaran-1.jpg', alt: { en: 'Rows of corn and chilli plants on mulched beds at Kebun Inovasi Banjaran', id: 'Barisan tanaman jagung dan cabai di bedengan bermulsa di Kebun Inovasi Banjaran' } },
      { file: 'banjaran-2.jpg', alt: { en: 'Round tarpaulin fish ponds at Kebun Inovasi Banjaran', id: 'Kolam ikan terpal bundar di Kebun Inovasi Banjaran' } },
    ],
  },
  {
    slug: 'mineral-block-collaboration-with-brin',
    date: '2026-11-12',
    place: { en: 'Yogyakarta', id: 'Yogyakarta' },
    title: {
      en: 'COHESION Explores Collaboration with BRIN to Develop Mineral Blocks for More Productive Cattle Farming',
      id: 'COHESION Jajaki Kerja Sama dengan BRIN untuk Pengembangan Mineral Block bagi Peternakan Sapi',
    },
    body: {
      en: [
        "COHESION is supporting collaboration between PT Anugerah Sinar Laut (ASL) and Indonesia's National Research and Innovation Agency (BRIN) to develop mineral blocks: compressed, lickable feed supplements, often salt-based with added macro- and microminerals, used for cattle to prevent vitamin and mineral deficiencies and support growth, reproduction, and digestion. COHESION and ASL attended an initial meeting at the BRIN office in Yogyakarta on 12 November 2026 to exchange ideas on the potential development and application of this innovation.",
        'Mineral Blocks are mineral supplements in block form designed to help meet livestock mineral requirements. Mineral supplementation can complement the nutrients provided through daily feed and contribute to supporting animal health and productivity. Further development of this innovation could offer a practical supplementation option that responds to farmers’ needs.',
        'For COHESION, advancing livestock innovations requires connecting research findings with the actual needs and conditions of farmers in the field. Collaboration with BRIN offers an opportunity to draw on scientific knowledge and research to identify appropriate approaches that can be applied in livestock production.',
        'This initial discussion marks a first step towards exploring more specific areas of collaboration in Mineral Block development. In the longer term, this effort could contribute to improving animal health and productivity, supporting farmers’ livelihoods, and strengthening the availability of animal-source protein as part of broader efforts to improve food security and nutrition.',
      ],
      id: [
        'COHESION mendukung kolaborasi antara PT Anugerah Sinar Laut (ASL) dan Badan Riset dan Inovasi Nasional (BRIN) untuk mengembangkan “mineral block”, yaitu suplemen pakan padat yang dapat dijilat, umumnya berbahan dasar garam dengan tambahan makro dan mikro mineral, yang digunakan untuk ternak sapi guna mencegah defisiensi vitamin dan mineral serta mendukung pertumbuhan, reproduksi, dan pencernaan. COHESION dan ASL menghadiri pertemuan awal yang diadakan di Kantor BRIN Yogyakarta pada 12 November 2026 untuk bertukar gagasan mengenai potensi pengembangan dan penerapan inovasi tersebut.',
        'Mineral Block merupakan suplemen mineral berbentuk blok yang dirancang untuk membantu memenuhi kebutuhan mineral ternak. Suplementasi mineral dapat menjadi salah satu upaya untuk melengkapi pemenuhan nutrisi dari pakan sehari-hari, serta mendukung kesehatan dan produktivitas ternak. Pengembangannya diharapkan dapat menghasilkan pilihan suplementasi yang praktis dan sesuai dengan kebutuhan peternak.',
        'Bagi COHESION, pengembangan inovasi peternakan perlu menghubungkan hasil riset dengan kebutuhan dan kondisi nyata di lapangan. Karena itu, kolaborasi dengan BRIN menjadi peluang untuk memanfaatkan pengetahuan dan hasil penelitian dalam mengidentifikasi pendekatan yang tepat dan dapat diterapkan oleh peternak.',
        'Penjajakan ini merupakan langkah awal untuk mengeksplorasi bentuk kolaborasi lebih lanjut dalam pengembangan Mineral Block. Ke depan, upaya ini diharapkan dapat berkontribusi pada peningkatan kesehatan dan produktivitas ternak, kesejahteraan peternak, serta ketersediaan protein hewani sebagai bagian dari upaya memperkuat ketahanan pangan dan pemenuhan gizi masyarakat.',
      ],
    },
    // portrait group photo: keep the people, not the canopy, in landscape crops
    photos: [{ file: 'brin-1.jpg', position: '50% 72%', alt: { en: 'The COHESION and ASL team with BRIN staff outside the BRIN office in Yogyakarta', id: 'Tim COHESION dan ASL bersama staf BRIN di depan Kantor BRIN Yogyakarta' } }],
  },
  // Text: "Artikel_Pertemuan_Strategis_COHESION_ID_EN" (Word doc from the client, both languages supplied); photos from the Drive links in it.
  // Light copy edits only: dateline dropped (the meta line shows date and place), typos and plurals in the English
  // ("Trusteees", "Board of Trustee", "make most of", "climate-change", "strategic development partners", "private sectors"),
  // British "organisation" to match "programmes", "grounded in evidence (evidence-based)" -> "evidence-based",
  // list punctuation evened out; Indonesian "social" -> "sosial" and a comma after "28 Oktober 2026".
  {
    slug: 'strategic-meeting-with-board-of-advisors',
    date: '2026-12-05',
    place: { en: 'Jakarta', id: 'Jakarta' },
    title: {
      en: 'Strengthening Foundations, Sharpening Direction: COHESION Holds Strategic Meeting with Board of Advisors',
      id: 'Menguatkan Fondasi, Menajamkan Arah: COHESION Gelar Pertemuan Strategis bersama Dewan Penasihat',
    },
    body: {
      en: [
        'COHESION Foundation (Center of Health, Environment, Sustainable Innovation, Outreach and Nutrition) held its first Strategic Meeting with its Board of Advisors at Hotel Akmani, Jakarta, on Saturday, 5 December 2026. The meeting marked an opportunity for introductions and open discussions to gather strategic insights and recommendations to help shape COHESION’s future direction and priorities.',
        'Dr. Elvina Karyadi, MSc, PhD, SpGK, Chair of COHESION’s Board of Trustees, officially opened the event, which was attended by members of the Foundation’s Board of Trustees, Board of Management and Board of Supervisors, together with seven members of the Board of Advisors: Ir. Adhi S. Lukman; Dr. Ir. Albertus Sulaiman, SSi, MSi.; Ir. Doddy Izwardy, MA, PhD.; Donny Utoyo, ST, MSi.; Franky Zamzani, S.Hut, M.Env.; Prof. dr. Muchtaruddin Mansyur, MS, SpOK, PhD.; and Dr. Sunawang Rahardjo, MSc. In her opening remarks, Dr. Elvina expressed her hope that COHESION, newly established on 28 October 2026, would help fill development gaps in areas that remain largely unaddressed.',
        'Eriana Asri, Chair of the Board of Management, and Rozy Afrial Jafar, member of the Board of Trustees, then presented COHESION’s profile and overview. The Foundation’s programme areas span nutrition and health, food systems, climate and environment, research and capacity building, and monitoring, evaluation and learning (MEL). In carrying out its initiatives, COHESION is committed to adopting a quadruple helix and ecosystem approach through strategic partnerships with government, industry and the private sector, development partners, academia, and local communities.',
        'The advisors encouraged COHESION to strengthen its position as a strategic development partner as it prepares its 2027 workplan. During the strategic discussion, COHESION was advised to engage both government and the private sector, ensure that research translates into health and nutrition impact at the household level, and make the most of digital technologies and funding opportunities in the field of climate change.',
        'In order to strengthen COHESION’s role beyond that of an implementing organisation in social and humanitarian initiatives, the meeting identified three key strategic priorities:',
        [
          'Strengthening institutional credibility and organisational capacity',
          'Developing evidence-based flagship programmes',
          'Expanding strategic partnerships and diversifying funding sources',
        ],
      ],
      id: [
        'Yayasan COHESION (Center of Health, Environment, Sustainable Innovation, Outreach and Nutrition) menggelar Pertemuan Strategis perdana bersama Dewan Penasihat di Hotel Akmani, Jakarta, pada Sabtu (5/12). Pertemuan ini menjadi momentum perkenalan sekaligus ruang diskusi untuk menghimpun masukan strategis bagi arah dan langkah COHESION ke depan.',
        'Ketua Pembina COHESION, Dr. Elvina Karyadi, MSc, PhD, SpGK, membuka acara yang turut dihadiri oleh jajaran Pembina, Pengurus, Pengawas Yayasan, serta tujuh anggota Dewan Penasihat. Dewan Penasihat tersebut adalah Ir. Adhi S. Lukman; Dr. Ir. Albertus Sulaiman, SSi, MSi.; Ir. Doddy Izwardy, MA, PhD.; Donny Utoyo, ST, MSi.; Franky Zamzani, S.Hut, M.Env.; Prof. dr. Muchtaruddin Mansyur, MS, SpOK, PhD.; dan Dr. Sunawang Rahardjo, MSc. Dalam sambutannya, Dr. Elvina berharap COHESION, yang baru berdiri pada 28 Oktober 2026, dapat mengisi kesenjangan pembangunan yang belum banyak tersentuh.',
        'Selanjutnya, Ketua Pengurus Eriana Asri dan Anggota Pembina Rozy Afrial Jafar menjelaskan profil COHESION. Fokus program lembaga ini mencakup bidang gizi dan kesehatan, sistem pangan, iklim dan lingkungan, riset dan penguatan kapasitas, hingga pemantauan, evaluasi dan pembelajaran. Dalam menjalankan inisiatifnya, COHESION berkomitmen menerapkan pendekatan kolaborasi quadruple helix melalui kemitraan strategis bersama pemerintah, industri dan sektor swasta, mitra pembangunan, akademisi, serta komunitas lokal.',
        'Para penasihat mendorong COHESION untuk memperkuat posisi sebagai mitra strategis pembangunan dalam menyongsong rencana kerja tahun 2027. Dalam sesi diskusi strategi, COHESION diarahkan untuk menggandeng pemerintah dan dunia usaha, memastikan riset benar-benar berdampak langsung pada kesehatan dan gizi hingga tingkat rumah tangga, serta mengoptimalkan teknologi digital dan peluang pendanaan di bidang perubahan iklim.',
        'Guna mewujudkan peran yang lebih besar dari sekadar pelaksana kegiatan sosial dan kemanusiaan, pertemuan ini menetapkan tiga prioritas utama bagi COHESION:',
        [
          'Memperkuat kredibilitas dan kapasitas kelembagaan',
          'Mengembangkan program unggulan berbasis bukti (evidence-based)',
          'Memperluas jejaring kemitraan dan diversifikasi sumber pendanaan',
        ],
      ],
    },
    photos: [
      { file: 'advisors-1.jpg', alt: { en: 'COHESION’s boards and advisors in a group photo in front of the “Pertemuan Strategis Yayasan COHESION” slide', id: 'Foto bersama jajaran COHESION dan Dewan Penasihat di depan layar “Pertemuan Strategis Yayasan COHESION”' } },
      { file: 'advisors-2.jpg', alt: { en: 'Dr. Elvina Karyadi speaks into a microphone beside the projected meeting title slide', id: 'Dr. Elvina Karyadi memberikan sambutan di samping layar bertuliskan judul pertemuan' } },
    ],
  },
];

/** Newest first, as the client asked. */
export const updates: Update[] = [...all].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(iso: string, lang: Locale): string {
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
}
