import type { Person } from './types.ts';

// English bios, photos and credential lines: "Advisor Profile_Cohesion-final" (Google Doc from the client).
// Strict A-Z, as the client asked: Doddy before Donny (the doc had them swapped).
// Indonesian bios and credential lines are drafts by Claude, listed in id-copy-review.md.
const role = { en: 'Advisor', id: 'Penasihat' };

export const advisors: Person[] = [
  {
    slug: 'adhi-s-lukman',
    name: 'Ir. Adhi S. Lukman',
    group: 'advisors',
    role,
    photo: 'adhi-s-lukman.jpg',
    lines: {
      en: ['Chairman, Indonesian Food and Beverage Producers Association (GAPMMI)', 'Chair, Standing Committee on Agro & Food Industry Development, KADIN Indonesia'],
      id: ['Ketua Umum, Gabungan Pengusaha Makanan dan Minuman Indonesia (GAPMMI)', 'Ketua Komite Tetap Pengembangan Industri Agro dan Pangan, KADIN Indonesia'],
    },
    bio: {
      en: [
        "Ir. Adhi S. Lukman is a prominent food industry leader and recognised authority in Indonesia's food and beverage sector, with extensive experience in industry development, strategic advocacy, and government-industry engagement. He currently serves as Chairman of the Indonesian Food and Beverage Producers Association (GAPMMI), where he represents industry interests while advancing food safety, product quality, health, and nutrition. Beyond GAPMMI, he holds strategic leadership and advisory positions across national and regional organisations, including the Indonesian Chamber of Commerce and Industry (KADIN), the Indonesian Employers Association (APINDO), and the ASEAN Food and Beverage Alliance (AFBA). He is also actively involved in national government task forces and policy working groups addressing accelerating nutritional improvement, food, Evaluation and Impact Analysis of Economic Policy, Maritime Resources, and Maritime Policy. His contributions extend to academia through advisory roles at several universities and professional engagement with the Indonesian Association of Food Technologists (PATPI). He regularly speaks at national and international forums and serves as a guest lecturer at universities.",
      ],
      id: [
        'Ir. Adhi S. Lukman adalah tokoh terkemuka di industri pangan dan figur yang diakui di sektor makanan dan minuman Indonesia, dengan pengalaman luas dalam pengembangan industri, advokasi strategis, serta hubungan antara pemerintah dan industri. Saat ini beliau menjabat sebagai Ketua Umum Gabungan Pengusaha Makanan dan Minuman Indonesia (GAPMMI), mewakili kepentingan industri sekaligus mendorong keamanan pangan, mutu produk, kesehatan, dan gizi. Di luar GAPMMI, beliau memegang berbagai posisi kepemimpinan dan penasihat strategis di organisasi nasional dan regional, antara lain Kamar Dagang dan Industri Indonesia (KADIN), Asosiasi Pengusaha Indonesia (APINDO), dan ASEAN Food and Beverage Alliance (AFBA). Beliau juga aktif dalam satuan tugas dan kelompok kerja kebijakan pemerintah di bidang percepatan perbaikan gizi, pangan, evaluasi dan analisis dampak kebijakan ekonomi, sumber daya maritim, serta kebijakan kelautan. Kontribusinya juga menjangkau dunia akademik melalui peran penasihat di sejumlah universitas dan keterlibatan profesional di Perhimpunan Ahli Teknologi Pangan Indonesia (PATPI). Beliau kerap menjadi pembicara di forum nasional dan internasional serta dosen tamu di berbagai universitas.',
      ],
    },
  },
  {
    slug: 'albertus-sulaiman',
    name: 'Dr. Ir. Albertus Sulaiman, SSi, MSi.',
    group: 'advisors',
    role,
    photo: 'albertus-sulaiman.jpg',
    lines: {
      en: ['Senior Researcher, Climate & Atmospheric Science', 'National Research and Innovation Agency (BRIN)'],
      id: ['Peneliti Utama, Sains Iklim dan Atmosfer', 'Badan Riset dan Inovasi Nasional (BRIN)'],
    },
    bio: {
      en: [
        "Dr. Ir. Albertus Sulaiman, SSi, MSi. is an environmental and climate science researcher whose work integrates theoretical physics, ecological modelling, and the study of complex environmental processes. He currently serves as a Senior Researcher in Theoretical Physics at Indonesia's National Research and Innovation Agency (BRIN) and founded the Indonesia Aerosol Association. His research interests include extreme weather and climate processes, peatland carbon emissions, aerosol science, ocean heat content, and ecosystem dynamics. He actively advocates an ecological functioning approach to environmental management, emphasising the restoration of natural ecosystem processes and functions rather than focusing solely on quantitative restoration outcomes. His contributions include the development of SIPALAGA with the Peatland Restoration Agency (BRG), participation in the JICA-supported LULUCF project on Tier 3 peatland carbon emission modelling, and involvement in the International Tropical Peatland Center and the IAP-CAS Ocean Heat Content Research Consortium. He also participated in the Pauli Center Visiting Scientist Programme at ETH Zurich, Switzerland.",
      ],
      id: [
        'Dr. Ir. Albertus Sulaiman, SSi, MSi. adalah peneliti lingkungan dan sains iklim yang karyanya memadukan fisika teoretis, pemodelan ekologi, dan kajian proses lingkungan yang kompleks. Saat ini beliau menjabat sebagai Peneliti Utama bidang Fisika Teoretis di Badan Riset dan Inovasi Nasional (BRIN) dan merupakan pendiri Indonesia Aerosol Association. Minat penelitiannya mencakup cuaca dan iklim ekstrem, emisi karbon lahan gambut, sains aerosol, kandungan panas laut (ocean heat content), dan dinamika ekosistem. Beliau aktif mengadvokasi pendekatan fungsi ekologis dalam pengelolaan lingkungan, yang menekankan pemulihan proses dan fungsi alami ekosistem, bukan semata capaian restorasi secara kuantitatif. Kontribusinya antara lain pengembangan SIPALAGA bersama Badan Restorasi Gambut (BRG), keterlibatan dalam proyek LULUCF yang didukung JICA untuk pemodelan emisi karbon gambut Tier 3, serta partisipasi di International Tropical Peatland Center dan IAP-CAS Ocean Heat Content Research Consortium. Beliau juga mengikuti Pauli Center Visiting Scientist Programme di ETH Zurich, Swiss.',
      ],
    },
  },
  {
    slug: 'doddy-izwardy',
    name: 'Ir. Doddy Izwardy, MA, PhD.',
    group: 'advisors',
    role,
    photo: 'doddy-izwardy.jpg',
    lines: {
      en: ['Chair, Indonesian Nutritionists Association (PERSAGI)', 'Former Director of Community Nutrition, Ministry of Health'],
      id: ['Ketua Umum, Persatuan Ahli Gizi Indonesia (PERSAGI)', 'Mantan Direktur Gizi Masyarakat, Kementerian Kesehatan'],
    },
    bio: {
      en: [
        'Ir. Doddy Izwardy, MA, PhD. is a senior public health and nutrition professional with extensive experience in national nutrition policy, public health programme development, research, and institutional leadership in Indonesia. He currently serves as General Chairperson of the Indonesian Nutritionist Association (PERSAGI) for the 2024–2029 term, providing strategic leadership to the national professional body for nutritionists. Throughout his career, he has held senior positions at the Ministry of Health, including Director of Community Nutrition and Head of the Center for Public Health Efforts Research and Development. His experience encompasses community nutrition, public health systems, nutrition policy, and the development of national nutrition initiatives. He also contributes to multi-stakeholder engagement in the food and nutrition sector as an advisory board member of the Indonesian Food and Nutrition Loss and Waste Foundation (JP2GI). His work brings together government experience, professional leadership, and institutional collaboration to advance public health and nutrition in Indonesia.',
      ],
      id: [
        'Ir. Doddy Izwardy, MA, PhD. adalah profesional senior di bidang kesehatan masyarakat dan gizi dengan pengalaman luas dalam kebijakan gizi nasional, pengembangan program kesehatan masyarakat, penelitian, dan kepemimpinan kelembagaan di Indonesia. Saat ini beliau menjabat sebagai Ketua Umum Persatuan Ahli Gizi Indonesia (PERSAGI) periode 2024–2029, memberikan kepemimpinan strategis bagi organisasi profesi nasional ahli gizi. Sepanjang kariernya, beliau menduduki berbagai jabatan senior di Kementerian Kesehatan, antara lain Direktur Gizi Masyarakat dan Kepala Pusat Penelitian dan Pengembangan Upaya Kesehatan Masyarakat. Pengalamannya mencakup gizi masyarakat, sistem kesehatan masyarakat, kebijakan gizi, dan pengembangan inisiatif gizi nasional. Beliau juga berkontribusi dalam pelibatan multipihak di sektor pangan dan gizi sebagai anggota dewan penasihat Indonesian Food and Nutrition Loss and Waste Foundation (JP2GI). Karyanya memadukan pengalaman pemerintahan, kepemimpinan profesi, dan kolaborasi kelembagaan untuk memajukan kesehatan masyarakat dan gizi di Indonesia.',
      ],
    },
  },
  {
    slug: 'donny-utoyo',
    name: 'Donny Utoyo, ST, MSi.',
    group: 'advisors',
    role,
    photo: 'donny-utoyo.jpg',
    lines: {
      en: ['Co-founder, ICT Watch', 'Expert Staff to the Vice Minister of Communication and Digital Affairs'],
      id: ['Pendiri bersama, ICT Watch', 'Staf Ahli Wakil Menteri Komunikasi dan Digital'],
    },
    bio: {
      en: [
        "Donny Utoyo, ST, MSi. is a digital communications, internet governance, and digital policy expert with over 25 years of experience spanning civil society advocacy, digital literacy and public communication. In 2002, he co-founded ICT Watch and helped launch Internet Sehat, a pioneering digital literacy initiative in Indonesia and currently serves as its Supervisory Board Member. He also currently serves as an Expert Staff to the Vice Minister of Communication and Digital Affairs and actively involved in RCCE Indonesia, working with Indonesia's Ministry of Health, other government partners, health practitioners, and communities to strengthen risk communication and community engagement. He previously chaired Indonesia's National Digital Literacy Movement (Siberkreasi). His expertise encompasses digital rights, data protection, artificial intelligence, online safety, and rural digital transformation. With a background in journalism and higher education, he spent several years contributing to national and international multi-stakeholder platforms, representing Indonesia at the United Nations Internet Governance Forum and the World Summit on the Information Society, and supporting inclusive and responsible digital development.",
      ],
      id: [
        'Donny Utoyo, ST, MSi. adalah pakar komunikasi digital, tata kelola internet, dan kebijakan digital dengan pengalaman lebih dari 25 tahun di bidang advokasi masyarakat sipil, literasi digital, dan komunikasi publik. Pada 2002, beliau turut mendirikan ICT Watch dan membantu meluncurkan Internet Sehat, inisiatif literasi digital perintis di Indonesia, dan kini menjabat sebagai anggota Dewan Pengawasnya. Saat ini beliau juga menjabat sebagai Staf Ahli Wakil Menteri Komunikasi dan Digital serta aktif di RCCE Indonesia, bekerja sama dengan Kementerian Kesehatan, mitra pemerintah lainnya, tenaga kesehatan, dan masyarakat untuk memperkuat komunikasi risiko dan pelibatan masyarakat. Sebelumnya, beliau memimpin Gerakan Nasional Literasi Digital (Siberkreasi). Keahliannya meliputi hak digital, pelindungan data, kecerdasan artifisial, keamanan daring, dan transformasi digital perdesaan. Dengan latar belakang jurnalistik dan pendidikan tinggi, beliau telah bertahun-tahun berkontribusi di berbagai platform multipihak nasional dan internasional, mewakili Indonesia di Internet Governance Forum PBB dan World Summit on the Information Society, serta mendukung pembangunan digital yang inklusif dan bertanggung jawab.',
      ],
    },
  },
  {
    slug: 'fasli-jalal',
    name: 'Prof. dr. Fasli Jalal, PhD.',
    group: 'advisors',
    role,
    photo: 'fasli-jalal.jpg',
    lines: {
      en: ['Professor of Nutrition', 'Former Vice Minister of National Education'],
      id: ['Guru Besar Gizi', 'Mantan Wakil Menteri Pendidikan Nasional'],
    },
    bio: {
      en: [
        "Prof. dr. Fasli Jalal, PhD. is a distinguished academic, public policy leader, and public health expert with more than three decades of experience in national leadership across education, health, nutrition, and population development. He has held several senior government positions, including Vice Minister of National Education, Director General of Higher Education, and Head of the National Population and Family Planning Board (BKKBN). Earlier in his career, he held key leadership roles at the National Development Planning Agency (Bappenas), overseeing portfolios in health, nutrition, social welfare, education, and human development. He currently serves as Professor at School of Medicine, Gunadarma University Jakarta, member of the Expert Advisory Team to the Minister of Religious Affairs, and previously served as Rector of Universitas YARSI. A medical doctor with a Ph.D. in Community Nutrition from Cornell University, he brings together academic expertise and extensive public sector leadership. His contributions have been recognised through several prestigious awards, including Indonesia's Bintang Mahaputera Utama and the Henry Kaufman Prize.",
      ],
      id: [
        'Prof. dr. Fasli Jalal, PhD. adalah akademisi terkemuka, pemimpin kebijakan publik, dan pakar kesehatan masyarakat dengan pengalaman lebih dari tiga dekade dalam kepemimpinan nasional di bidang pendidikan, kesehatan, gizi, dan kependudukan. Beliau pernah menduduki sejumlah jabatan senior di pemerintahan, antara lain Wakil Menteri Pendidikan Nasional, Direktur Jenderal Pendidikan Tinggi, dan Kepala Badan Kependudukan dan Keluarga Berencana Nasional (BKKBN). Pada awal kariernya, beliau memegang peran kepemimpinan penting di Badan Perencanaan Pembangunan Nasional (Bappenas), membidangi kesehatan, gizi, kesejahteraan sosial, pendidikan, dan pembangunan manusia. Saat ini beliau adalah Guru Besar di Fakultas Kedokteran Universitas Gunadarma Jakarta dan anggota Tim Penasihat Ahli Menteri Agama, serta pernah menjabat sebagai Rektor Universitas YARSI. Sebagai dokter dengan gelar Ph.D. di bidang Gizi Masyarakat dari Cornell University, beliau memadukan keahlian akademik dengan pengalaman luas memimpin di sektor publik. Kontribusinya telah diakui melalui berbagai penghargaan bergengsi, termasuk Bintang Mahaputera Utama dan Henry Kaufman Prize.',
      ],
    },
  },
  {
    slug: 'franky-zamzani',
    name: 'Franky Zamzani, S.Hut, M.Env.',
    group: 'advisors',
    role,
    photo: 'franky-zamzani.jpg',
    lines: {
      en: ['Director of Climate Change Adaptation', 'Ministry of Environment / Environmental Control Agency (KLH/BPLH)'],
      id: ['Direktur Adaptasi Perubahan Iklim', 'Kementerian Lingkungan Hidup / Badan Pengendalian Lingkungan Hidup (KLH/BPLH)'],
    },
    bio: {
      en: [
        'Franky Zamzani, S.Hut, M.Env. is a senior climate change and environmental policy professional with over 20 years of experience in climate governance, forest conservation, and natural resource management in Indonesia. He currently serves as Director of Climate Change Adaptation at the Ministry of Environment, following previous appointments as Director of Climate Change Resource Mobilisation and Deputy Director for REDD+ and Monitoring of Mitigation Actions. Earlier in his career, he led work on greenhouse gas inventory and monitoring in the forestry sector and forest fire management, and coordinated forest protection initiatives in Gunung Palung National Park. His expertise covers climate change adaptation and mitigation, REDD+, carbon governance, forest and land management, greenhouse gas monitoring, and ecosystem conservation. He has also contributed to national and international research and publications on tropical peatlands, blue carbon, deforestation, forest fires, and forest ecosystem sustainability. He holds a Master of Environmental Sciences from the University of Tsukuba, Japan, supported by a JICA scholarship.',
      ],
      id: [
        'Franky Zamzani, S.Hut, M.Env. adalah profesional senior di bidang perubahan iklim dan kebijakan lingkungan dengan pengalaman lebih dari 20 tahun dalam tata kelola iklim, konservasi hutan, dan pengelolaan sumber daya alam di Indonesia. Saat ini beliau menjabat sebagai Direktur Adaptasi Perubahan Iklim di Kementerian Lingkungan Hidup, setelah sebelumnya menjabat sebagai Direktur Mobilisasi Sumber Daya Perubahan Iklim serta Deputy Director untuk REDD+ dan Pemantauan Aksi Mitigasi. Pada awal kariernya, beliau memimpin kegiatan inventarisasi dan pemantauan gas rumah kaca di sektor kehutanan serta pengendalian kebakaran hutan, dan mengoordinasikan upaya perlindungan hutan di Taman Nasional Gunung Palung. Keahliannya meliputi adaptasi dan mitigasi perubahan iklim, REDD+, tata kelola karbon, pengelolaan hutan dan lahan, pemantauan gas rumah kaca, serta konservasi ekosistem. Beliau juga berkontribusi dalam penelitian dan publikasi nasional maupun internasional tentang lahan gambut tropis, karbon biru, deforestasi, kebakaran hutan, dan keberlanjutan ekosistem hutan. Beliau meraih gelar Master of Environmental Sciences dari University of Tsukuba, Jepang, dengan beasiswa JICA.',
      ],
    },
  },
  {
    slug: 'muchtaruddin-mansyur',
    name: 'Prof. dr. Muchtaruddin Mansyur, MS, SpOK, PhD.',
    group: 'advisors',
    role,
    photo: 'muchtaruddin-mansyur.jpg',
    lines: {
      en: ['Professor of Occupational Medicine, Faculty of Medicine, Universitas Indonesia', 'Former Director, SEAMEO RECFON'],
      id: ['Guru Besar Kedokteran Okupasi, Fakultas Kedokteran, Universitas Indonesia', 'Mantan Direktur, SEAMEO RECFON'],
    },
    bio: {
      en: [
        "Prof. dr. Muchtaruddin Mansyur, MS, SpOK, PhD. is a distinguished academic and expert in occupational and environmental health, with extensive experience in occupational medicine, industrial toxicology, public health research, and evidence-informed policy. He is currently Professor of Community and Occupational Medicine at the Faculty of Medicine, Universitas Indonesia. His research focuses on occupational nutrition, heavy metal toxicity, lead exposure, and the health effects of pesticides and industrial solvents, addressing critical links between workplace conditions, environmental exposures, and public health. He previously served as Director of Occupational Health and Sports Medicine at Indonesia's Ministry of Health and Director of SEAMEO RECFON, contributing to the advancement of nutrition and food security across Southeast Asia. He has also served as a consultant to the Asian Development Bank and the World Bank in nutrition and environmental research. His work brings together occupational medicine, nutrition, and environmental health to inform policies and interventions that improve worker health and community well-being.",
      ],
      id: [
        'Prof. dr. Muchtaruddin Mansyur, MS, SpOK, PhD. adalah akademisi terkemuka dan pakar kesehatan kerja dan lingkungan, dengan pengalaman luas di bidang kedokteran okupasi, toksikologi industri, penelitian kesehatan masyarakat, dan kebijakan berbasis bukti. Saat ini beliau adalah Guru Besar Kedokteran Komunitas dan Okupasi di Fakultas Kedokteran Universitas Indonesia. Penelitiannya berfokus pada gizi kerja, toksisitas logam berat, paparan timbal, serta dampak kesehatan pestisida dan pelarut industri, yang menjawab keterkaitan penting antara kondisi tempat kerja, paparan lingkungan, dan kesehatan masyarakat. Sebelumnya, beliau menjabat sebagai Direktur Kesehatan Kerja dan Olahraga di Kementerian Kesehatan dan Direktur SEAMEO RECFON, serta berkontribusi pada kemajuan gizi dan ketahanan pangan di Asia Tenggara. Beliau juga pernah menjadi konsultan Asian Development Bank dan World Bank untuk penelitian gizi dan lingkungan. Karyanya memadukan kedokteran okupasi, gizi, dan kesehatan lingkungan untuk menghasilkan kebijakan dan intervensi yang meningkatkan kesehatan pekerja dan kesejahteraan masyarakat.',
      ],
    },
  },
  {
    slug: 'sunawang-rahardjo',
    name: 'Dr. Sunawang Rahardjo, MSc.',
    group: 'advisors',
    role,
    photo: 'sunawang-rahardjo.jpg',
    lines: {
      en: ['Senior Researcher, Yayasan Viktoria Edu Bhaktisama Indonesia', 'Former Board Member, Indonesian Fortification Coalition (KFI)'],
      id: ['Peneliti Senior, Yayasan Viktoria Edu Bhaktisama Indonesia', 'Mantan Anggota Dewan, Koalisi Fortifikasi Indonesia (KFI)'],
    },
    bio: {
      en: [
        'Dr. Sunawang Rahardjo, MSc. is a senior public health and nutrition researcher with extensive experience in maternal and child health, micronutrient supplementation, clinical trials, and food fortification. His research has made important contributions to the evidence base for improving maternal nutrition and birth outcomes in Indonesia, particularly through landmark cluster-randomised controlled trials in Indramayu, West Java, evaluating the effectiveness of maternal multiple micronutrient supplementation in preventing low birth weight. He has also contributed to research and impact evaluations on vitamin A fortification of cooking oil in rural Indonesia, including studies examining quality control and implementation. More recently, his contributions have extended to international evidence reviews on maternal supplementation. Through his research and collaboration with national and international public health institutions, he has helped advance evidence-informed approaches to maternal nutrition, micronutrient interventions, and large-scale food fortification. His work bridges scientific research and programme implementation, providing evidence relevant to the development and improvement of public health and nutrition policies and interventions.',
      ],
      id: [
        'Dr. Sunawang Rahardjo, MSc. adalah peneliti senior di bidang kesehatan masyarakat dan gizi dengan pengalaman luas dalam kesehatan ibu dan anak, suplementasi zat gizi mikro, uji klinis, dan fortifikasi pangan. Penelitiannya memberikan kontribusi penting bagi basis bukti peningkatan gizi ibu dan luaran kelahiran di Indonesia, terutama melalui uji acak terkendali klaster (cluster-randomised controlled trial) yang menjadi tonggak di Indramayu, Jawa Barat, yang mengevaluasi efektivitas suplementasi multi-zat gizi mikro bagi ibu hamil dalam mencegah berat badan lahir rendah. Beliau juga berkontribusi dalam penelitian dan evaluasi dampak fortifikasi vitamin A pada minyak goreng di perdesaan Indonesia, termasuk kajian tentang pengendalian mutu dan implementasinya. Belakangan, kontribusinya meluas ke kajian bukti internasional tentang suplementasi ibu hamil. Melalui penelitian dan kolaborasinya dengan lembaga kesehatan masyarakat nasional dan internasional, beliau turut memajukan pendekatan berbasis bukti dalam gizi ibu, intervensi zat gizi mikro, dan fortifikasi pangan berskala besar. Karyanya menjembatani penelitian ilmiah dan pelaksanaan program, menghasilkan bukti yang relevan bagi pengembangan dan perbaikan kebijakan serta intervensi kesehatan masyarakat dan gizi.',
      ],
    },
  },
];
