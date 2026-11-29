import type { L, Person } from './types.ts';
import { advisors } from './advisors.ts';

// Bios: ~/Downloads/Profil Tim Cohesion_v2a.pdf (English and Indonesian columns). Roles: final organization profile.

const team: Person[] = [
  {
    slug: "elvina-karyadi",
    name: "Dr. Elvina Karyadi, MSc, PhD, SpGK",
    group: "trustees",
    role: { en: "Chief", id: "Ketua" },
    photo: "elvina-karyadi.jpg",
    bio: {
      en: [
        "Dr. Elvina Karyadi is a physician, clinical nutrition specialist, and public health professional with extensive experience in nutrition science, clinical and community nutrition, health systems, and public policy. Her career brings together scientific research, policy development, and leadership in the design and implementation of large-scale health and nutrition programmes.",
        "She has held prominent leadership and technical positions, including Senior Health Specialist and Senior Health Consultant at the World Bank, and Country Director of Nutrition International (formerly the Micronutrient Initiative), as well as Deputy Director of Research SEAMEO-TROPMED of Universitas Indonesia. Throughout her career, she has worked closely with the Government of Indonesia and development partners to advance national nutrition priorities, including food fortification, micronutrient interventions, stunting reduction, and health systems strengthening. Her contributions span policy development, programme implementation, strategic advocacy, and multisectoral coordination at national and subnational levels.",
        "Her scientific contributions include initiating and supporting international collaborative research, authoring more than 20 publications in international scientific journals, and serving as a reviewer for several international journals. She also holds leadership roles in professional and technical bodies, including as National Chairperson of the Indonesian Medical Nutrition Society (PDGMI), and contributes to Ministry of Health working groups on micronutrient requirements and community nutrition improvement. As Chair of the Board of Trustees at COHESION, she brings together scientific expertise, policy experience, and institutional leadership to help guide the Foundation's development and contribution to public health and nutrition.",
        "She holds a Doctor of Philosophy (PhD) from the University Medical Center, Nijmegen, the Netherlands; an MSc in Community Nutrition from SEAMEO-TROPMED, University of Indonesia; a Medical Doctor degree from the Faculty of Medicine, University of Indonesia; and a specialist qualification in Clinical Nutrition (SpGK).",
      ],
      id: [
        "Dr. Elvina Karyadi adalah seorang dokter, spesialis gizi klinik, dan profesional kesehatan masyarakat dengan pengalaman luas di bidang nutrition science, clinical and community nutrition, health systems, serta public policy. Perjalanan karier beliau memadukan keahlian dalam scientific research, policy development, serta kepemimpinan dalam perancangan dan pelaksanaan program kesehatan dan gizi berskala besar.",
        "Beliau telah menduduki berbagai posisi strategis dan kepemimpinan, antara lain sebagai Senior Health Specialist dan Senior Health Consultant di World Bank, Country Director Nutrition International (sebelumnya dikenal sebagai Micronutrient Initiative), serta Deputy Director of Research di SEAMEO-TROPMED Universitas Indonesia. Sepanjang kariernya, beliau telah bekerja sama secara erat dengan Pemerintah Indonesia dan berbagai mitra pembangunan dalam mendukung prioritas nasional di bidang kesehatan dan gizi, termasuk food fortification, intervensi zat gizi mikro, percepatan penurunan stunting, dan penguatan sistem kesehatan. Kontribusi beliau mencakup policy development, programme implementation, strategic advocacy, serta multisectoral coordination di tingkat nasional maupun daerah.",
        "Di bidang akademis dan penelitian, beliau telah menginisiasi dan mendukung berbagai kolaborasi penelitian internasional, berkontribusi dalam lebih dari 20 publikasi di jurnal ilmiah internasional, serta menjadi penelaah (reviewer) untuk sejumlah jurnal internasional. Beliau juga aktif dalam kepemimpinan organisasi profesi dan kelompok kerja teknis, termasuk sebagai Ketua Umum Perhimpunan Dokter Gizi Medik Indonesia (PDGMI), serta berkontribusi dalam kelompok kerja Kementerian Kesehatan terkait kebutuhan zat gizi mikro dan peningkatan gizi masyarakat. Sebagai Ketua Pembina COHESION, beliau membawa perpaduan keahlian ilmiah, pengalaman kebijakan, dan kepemimpinan kelembagaan untuk memberikan arahan strategis bagi pengembangan yayasan serta kontribusinya dalam bidang kesehatan dan gizi masyarakat.",
        "Beliau meraih gelar Doctor of Philosophy dari University Medical Center Nijmegen, Belanda; Master of Science dalam bidang Gizi Masyarakat dari SEAMEO-TROPMED Universitas Indonesia; gelar dokter dan Spesialis Gizi Klinik dari Fakultas Kedokteran Universitas Indonesia.",
      ],
    },
  },
  {
    slug: "rozy-afrial-jafar",
    name: "Rozy Afrial Jafar",
    group: "trustees",
    role: { en: "Member", id: "Anggota" },
    photo: "rozy-afrial-jafar.jpg",
    bio: {
      en: [
        "Rozy Afrial Jafar is a program development professional with more than 20 years of experience in programme management, governance, policy development, research, monitoring and evaluation, and institutional and capacity development. He has worked extensively with international development partners, including the World Bank, JICA, UNDP, GIZ, UNICEF, and Nutrition International, as well as various Indonesian government institutions. His experience spans development programme management, technical assistance, policy analysis, and strengthening institutional capacity across sectors.",
        "At Nutrition International in Indonesia, he held senior leadership positions including Deputy Country Director, while playing a key role in advancing the organization's national food fortification programmes. His contributions to large-scale food fortification in Indonesia included Universal Salt Iodization, Wheat Flour Fortification, and Rice Fortification, through technical assistance, policy advocacy, quality assurance, and engagement with government and industry stakeholders. His earlier work included managing a World Bank-supported technology matching grant programme for small and medium industries, supporting JICA's human resources development programme for local governance, and contributing to UNDP initiatives on decentralized governance and strengthening local legislative institutions. Since 2024, he has continued to contribute to Indonesia's fortification agenda through the Indonesia Fortification Coalition (KFI), providing technical assistance and advocacy to support the development of the Large-Scale Food Fortification Forum.",
        "He holds a Master of Science in Public Administration from the University of Indonesia and the Project Management for Development Professional (Project DPro) certification.",
      ],
      id: [
        "Rozy Afrial Jafar adalah seorang profesional program pembangunan dengan pengalaman lebih dari 20 tahun dalam pengelolaan program pembangunan, tatakelola dan kebijakan pemerintahan, riset, pemantauan dan evaluasi, serta pengembangan kapasitas dan kelembagaan. Beliau memiliki pengalaman luas bekerja sama dengan berbagai mitra pembangunan internasional, termasuk World Bank, JICA, UNDP, GIZ, UNICEF, dan Nutrition International, serta berbagai institusi pemerintah Indonesia. Pengalaman beliau mencakup pengelolaan program pembangunan, pemberian bantuan teknis, analisis kebijakan, dan penguatan kapasitas kelembagaan di berbagai sektor.",
        "Di Nutrition International Indonesia, beliau pernah menduduki posisi kepemimpinan senior termasuk sebagai Deputy Country Director, sekaligus berperan penting dalam memajukan program fortifikasi pangan nasional. Kontribusi beliau dalam pengembangan large-scale food fortification di Indonesia mencakup Universal Salt Iodization, Wheat Flour Fortification, dan Rice Fortification melalui pemberian bantuan teknis, policy advocacy, penguatan quality assurance, serta pelibatan pemerintah dan pemangku kepentingan industri. Pengalaman sebelumnya meliputi pengelolaan program technology matching grant yang didukung World Bank untuk industri kecil dan menengah, mendukung program pengembangan sumber daya manusia untuk tata kelola pemerintahan daerah yang didukung JICA, serta berkontribusi dalam inisiatif UNDP terkait decentralized governance dan penguatan kelembagaan legislatif daerah. Sejak 2024, beliau terus berkontribusi dalam pengembangan agenda fortifikasi pangan di Indonesia melalui Koalisi Fortifikasi Indonesia (KFI), dengan memberikan bantuan teknis dan melakukan advokasi untuk mendukung pengembangan Large-Scale Food Fortification Forum.",
        "Beliau meraih gelar Master of Science (MSi) dalam bidang Administrasi Publik dari Universitas Indonesia dan juga memiliki sertifikasi Project Management for Development Professional (Project DPro).",
      ],
    },
  },
  {
    slug: "eriana-asri",
    name: "Eriana Asri",
    group: "management",
    role: { en: "Chair", id: "Ketua" },
    photo: "eriana-asri.jpg",
    bio: {
      en: [
        "Eriana Asri is a public health and nutrition professional with more than 10 years of experience in programme management, technical assistance, policy and guideline development, evidence translation, and multisectoral collaboration. Through her work with Nutrition International and UNICEF Indonesia, she has contributed to strengthening maternal, adolescent, and school nutrition programmes, working closely with government institutions, UN agencies, development partners, and academic institutions to advance national nutrition priorities. Earlier in her career, she also contributed to the USAID-funded SUM II project with FHI 360 and worked as a pharmacist at the National Drug Information Center, gaining experience in both public health programming and pharmaceutical services.",
        "Her contributions include advancing the institutionalisation of a community-based maternal nutrition programme, including the Mother Support Group, through pilot implementation, programme expansion, and the development of national implementation guidelines, supporting strengthened maternal nutrition services at national level. She also led the scale-up of an evidence-based adolescent nutrition programme, generating evidence that informed programme replication and strengthened government and donor commitment. More recently, she provided technical leadership in developing national operational guidelines, training packages, and nutrition education resources for Indonesia's Free Nutritious Meals programme and integrated school nutrition initiatives. Her work also encompasses translating scientific evidence and programme learning into practical policies, technical guidance, implementation tools, and capacity development resources.",
        "She holds a Master of Public Health from the University of Oklahoma Health Sciences Center, USA, as a Fulbright Scholar, and undergraduate and professional degrees in Pharmacy from Institut Teknologi Bandung. She is also certified in public health (CPH) by the NBPHE USA, health education (CHES) by the NCHEC USA, and development project management (Project DPro) by APMG International.",
      ],
      id: [
        "Eriana Asri adalah seorang profesional di bidang kesehatan masyarakat dan gizi dengan pengalaman lebih dari 10 tahun dalam manajemen program, asistensi teknis, pengembangan kebijakan dan pedoman, penerjemahan bukti, dan kolaborasi multisektor. Melalui pengalamannya bersama Nutrition International dan UNICEF Indonesia, beliau telah berkontribusi dalam penguatan program gizi ibu, remaja, dan anak usia sekolah, serta bekerja sama erat dengan institusi pemerintah, badan-badan PBB, mitra pembangunan, dan institusi akademis untuk mendukung pencapaian prioritas nasional di bidang gizi. Sebelumnya, beliau juga pernah berkontribusi dalam proyek USAID SUM II yang dilaksanakan oleh FHI 360 serta bekerja sebagai Apoteker di National Drug Information Center.",
        "Kontribusi beliau mencakup penguatan pelembagaan program gizi ibu berbasis masyarakat, termasuk Kelas Ibu Hamil, melalui pelaksanaan proyek percontohan, perluasan program, serta pengembangan pedoman implementasi nasional yang mendukung penguatan layanan gizi ibu secara nasional. Beliau juga memimpin perluasan program percontohan gizi remaja, yang menghasilkan bukti untuk mendukung replikasi program serta memperkuat komitmen pemerintah dan mitra pembangunan. Dalam beberapa tahun terakhir, beliau memberikan dukungan teknis dalam pengembangan pedoman operasional nasional, paket pelatihan, dan materi edukasi gizi untuk program Makan Bergizi Gratis (MBG) dan inisiatif gizi terintegrasi di sekolah. Kontribusinya juga mencakup penerjemahan bukti ilmiah dan pembelajaran program ke dalam kebijakan, panduan teknis, perangkat implementasi, serta sumber daya untuk pengembangan kapasitas.",
        "Beliau meraih gelar Master of Public Health dari University of Oklahoma Health Sciences Center, Amerika Serikat, sebagai penerima beasiswa Fulbright, serta gelar Sarjana Sains dan profesi Apoteker dari Institut Teknologi Bandung. Beliau juga memiliki sertifikasi Certified in Public Health (CPH) dari NBPHE Amerika Serikat; Certified Health Education Specialist (CHES) dari NCHEC, Amerika Serikat; serta Project Management in Development Professional (Project DPro) dari APMG International.",
      ],
    },
  },
  {
    slug: "amir-syarifudin",
    name: "Amir Syarifudin",
    group: "management",
    role: { en: "Co-chair", id: "Wakil Ketua" },
    photo: "amir-syarifudin.jpg",
    bio: {
      en: [
        "Amir Syarifudin is a food safety, quality, and sustainable food systems specialist with more than 20 years of professional experience spanning project management, regulatory systems, food manufacturing, and international development. He has worked with governments, development partners, international financial institutions, and the private sector across Indonesia and several countries in Asia. His technical expertise includes food safety and quality management systems, sustainability standards and certification, sanitary and phytosanitary (SPS) measures, food traceability, supply chains, and market access.",
        "Throughout his career, he has contributed to programmes supported by the Asian Development Bank (ADB), World Bank, European Union, European Investment Bank, Agence Française de Développement (AFD), Global Affairs Canada, Green Climate Fund, and other bilateral and multilateral development partners. His work has included strengthening food safety regulations and inspection systems, supporting food businesses and small-scale producers to meet international standards, and advancing food fortification initiatives in Indonesia. He has also held project management and coordination roles with the Global Buildings Performance Network and the Global Alliance for Trade Facilitation, and served as National Fortification Consultant for Nutrition International. His current assignments include supporting sustainable livestock standards and certification in Mongolia, climate-resilient agri-food trade in Indonesia, and the development of regional food safety protocols across ASEAN.",
        "He holds a Master's degree and a Bachelor's degree in Food Technology from the Bogor Institute of Agriculture (IPB University). He is also an IRCA-registered Lead Auditor for Food Safety and Quality Management Systems.",
      ],
      id: [
        "Amir Syarifudin adalah seorang spesialis di bidang food safety, quality, dan sustainable food systems dengan pengalaman profesional lebih dari 20 tahun yang mencakup project management, regulatory systems, food manufacturing, dan international development. Beliau telah bekerja sama dengan pemerintah, mitra pembangunan, lembaga keuangan internasional, serta sektor swasta di Indonesia dan berbagai negara di Asia. Keahlian teknis beliau meliputi food safety and quality management systems, sustainability standards and certification, sanitary and phytosanitary (SPS) measures, food traceability, supply chains, serta market access.",
        "Sepanjang kariernya, beliau telah berkontribusi dalam berbagai program yang didukung oleh Asian Development Bank (ADB), World Bank, European Union, European Investment Bank, Agence Française de Développement (AFD), Global Affairs Canada, Green Climate Fund, serta berbagai mitra pembangunan bilateral dan multilateral lainnya. Pengalaman beliau mencakup penguatan regulasi dan sistem inspeksi keamanan pangan, pendampingan bagi pelaku usaha pangan dan produsen skala kecil untuk memenuhi standar internasional, serta pengembangan inisiatif fortifikasi pangan di Indonesia. Beliau juga pernah memegang peran dalam project management dan koordinasi di Global Buildings Performance Network serta Global Alliance for Trade Facilitation, dan menjabat sebagai National Fortification Consultant di Nutrition International. Saat ini, beliau terlibat dalam sejumlah penugasan, antara lain mendukung pengembangan standar dan sertifikasi produk peternakan berkelanjutan di Mongolia, penguatan perdagangan produk pangan dan pertanian yang tangguh terhadap perubahan iklim di Indonesia, serta pengembangan protokol keamanan pangan regional di ASEAN.",
        "Beliau meraih gelar Master dan Sarjana dalam bidang Teknologi Pangan dari Institut Pertanian Bogor (IPB University). Beliau juga merupakan Lead Auditor untuk Food Safety and Quality Management Systems yang terdaftar pada International Register of Certificated Auditors (IRCA).",
      ],
    },
  },
  {
    slug: "nurkhayati-darunifah",
    name: "Nurkhayati Darunifah",
    group: "management",
    role: { en: "Secretary", id: "Sekretaris" },
    photo: "nurkhayati-darunifah.jpg",
    bio: {
      en: [
        "Nurkhayati Darunifah is a program development professional with more than 20 years of experience in programme management, strategic partnerships, and stakeholder engagement across Indonesia and Asia. She has worked with governments, development partners, businesses, civil society organisations, academia, and communities at national, provincial, district, and community levels. Her experience spans nutrition and food systems, community development, health systems strengthening, and sustainable development, through programmes supported by the World Bank, the Australian Government, USAID, and other development partners.",
        "She currently serves as Corporate Accountability & ESG Lead Asia at Sinergia Animal International, where she leads regional engagement on corporate accountability, responsible sourcing, and sustainable food systems, working with companies and partners across Asia. Her previous roles include National Consultant for Large-Scale Food Fortification at Nutrition International, Programme Coordinator for One Health under the Indonesia Australia Health Security Partnership (AIHSP), and District Coordinator for Water, Sanitation and Hygiene (WASH) under USAID IUWASH. Her experience also includes supporting large-scale iodised salt and food fortification initiatives in Indonesia, as well as government engagement, institutional strengthening, and resource mobilisation. Alongside her professional roles, she serves as an advisor to the Association of Iodised Salt Producers (APROGAKOB) in Central Java, supporting governance, regulatory compliance, partnerships, and sustainable industry practices. She has also provided long-term advisory support to a community and women's microfinance programme in Rembang, focusing on institutional governance, inclusive economic participation, and community-based financing.",
        "She holds a Master of Management in Strategic Management and Human Resources Management, a Master of Civil Engineering in Transportation Design and Planning, and a Bachelor's degree in Civil Engineering from Diponegoro University. Her professional development includes training and examination in Project Management Professional (PMP) and Project Management for Development Professionals (PMD Pro), as well as programmes on Sustainability in Food Management and Ethical Food Systems.",
      ],
      id: [
        "Nurkhayati Darunifah adalah seorang development professional dengan pengalaman lebih dari 20 tahun dalam programme management, strategic partnerships, dan stakeholder engagement di Indonesia dan berbagai negara di Asia. Beliau telah bekerja sama dengan pemerintah, mitra pembangunan, sektor swasta, organisasi masyarakat sipil, institusi akademis, dan komunitas di tingkat nasional, provinsi, kabupaten, hingga masyarakat. Pengalamannya mencakup bidang gizi dan sistem pangan, community development, penguatan sistem kesehatan, serta sustainable development melalui berbagai program yang didukung oleh World Bank, Pemerintah Australia, USAID, dan mitra pembangunan lainnya.",
        "Saat ini, beliau menjabat sebagai Corporate Accountability & ESG Lead Asia di Sinergia Animal International, dengan tanggung jawab memimpin engagement di tingkat regional terkait corporate accountability, responsible sourcing, dan sistem pangan berkelanjutan, serta bekerja sama dengan perusahaan dan berbagai mitra di Asia. Sebelumnya, beliau pernah menjabat sebagai National Consultant untuk Large-Scale Food Fortification di Nutrition International, Programme Coordinator untuk One Health di bawah Indonesia Australia Health Security Partnership (AIHSP), serta District Coordinator untuk Water, Sanitation and Hygiene (WASH) pada program USAID IUWASH. Pengalamannya juga mencakup dukungan terhadap inisiatif fortifikasi garam beryodium dan pangan berskala besar di Indonesia, serta government engagement, institutional strengthening, dan resource mobilisation. Di luar peran profesionalnya, beliau juga aktif sebagai Penasihat bagi Asosiasi Produsen Garam Konsumsi Beryodium (APROGAKOB) di Jawa Tengah, dengan memberikan dukungan terkait tata kelola, regulatory compliance, kemitraan, dan praktik industri berkelanjutan. Beliau juga sebagai Penasihat dalam program community and women's microfinance di Rembang, dengan fokus pada tata kelola institusional, partisipasi ekonomi inklusif, dan financing berbasis masyarakat.",
        "Beliau meraih gelar Master of Management dalam bidang Strategic Management dan Human Resources Management, Master of Civil Engineering dalam bidang Transportation Design and Planning, serta gelar Sarjana Teknik Sipil dari Universitas Diponegoro. Pengembangan profesional beliau mencakup pelatihan dan ujian Project Management Professional (PMP) dan Project Management for Development Professionals (PMD Pro), serta program pengembangan kapasitas di bidang Sustainability in Food Management dan Ethical Food Systems.",
      ],
    },
  },
  {
    slug: "intan-utoyo",
    name: "Intan Utoyo",
    group: "management",
    role: { en: "Treasurer", id: "Bendahara" },
    photo: "intan-utoyo.jpg",
    bio: {
      en: [
        "Intan Utoyo is a management professional with experience in learning systems, human resource management, programme administration, financial coordination, and organisational operations. Since 2019, she has worked as a Learning Management System Consultant with Woodside Energy, Australia, advising on employee learning and curriculum requirements, maintaining learning databases and systems, and supporting the development of integrated learning solutions. She has also undertaken specialist consultancy assignments on the development of Employee Central and Performance and Goal Management modules for several companies in Indonesia.",
        "Previously, she spent ten years with Nutrition International as a Programme Assistant, supporting programme and office operations, financial administration, contracting, documentation, and coordination with programme partners and consultants. Her responsibilities included preparing and monitoring contracts and agreements, coordinating travel and events, reviewing financial reports, supporting budget and expenditure tracking, and overseeing operational payments and administrative processes. Earlier in her career, she served as Project Secretary for the Japan International Cooperation Agency (JICA)'s Human Resource Development for Local Governance Project, providing project administration, secretarial, and operational support.",
        "She holds a Master of Management specialising in Human Resource Management from Gadjah Mada University and a Bachelor's degree in Accounting from Trisakti University.",
      ],
      id: [
        "Intan Utoyo adalah seorang profesional di bidang manajemen dengan pengalaman dalam learning systems, human resource management, programme administration, financial coordination, dan organisational operations. Sejak 2019, beliau bekerja sebagai Learning Management System Consultant di Woodside Energy, Australia, dengan memberikan masukan terkait kebutuhan pembelajaran dan kurikulum karyawan, memelihara database dan sistem pembelajaran, serta mendukung pengembangan solusi pembelajaran terintegrasi. Beliau juga pernah menjalankan penugasan sebagai konsultan spesialis dalam pengembangan modul Employee Central serta Performance and Goal Management untuk sejumlah perusahaan di Indonesia.",
        "Sebelumnya, beliau menghabiskan sepuluh tahun berkarier di Nutrition International sebagai Programme Assistant, dengan tanggung jawab mendukung administrasi program dan operasional kantor, pengelolaan keuangan, kontrak, dokumentasi, serta koordinasi dengan mitra program dan konsultan. Tanggung jawab beliau mencakup penyusunan dan pemantauan kontrak serta perjanjian, koordinasi perjalanan dan kegiatan, penelaahan laporan keuangan, pemantauan anggaran dan pengeluaran, serta pengelolaan pembayaran operasional dan proses administrasi. Pada awal kariernya, beliau juga pernah menjabat sebagai Project Secretary untuk proyek Human Resource Development for Local Governance yang didukung oleh Japan International Cooperation Agency (JICA), dengan memberikan dukungan administrasi proyek, kesekretariatan, dan operasional.",
        "Beliau meraih gelar Master of Management dengan spesialisasi Human Resource Management dari Universitas Gadjah Mada serta gelar Sarjana Akuntansi dari Universitas Trisakti.",
      ],
    },
  },
  {
    slug: "syaiful-anwar",
    name: "Syaiful Anwar",
    group: "supervisor",
    role: { en: "Supervisor", id: "Pengawas" },
    photo: "syaiful-anwar.jpg",
    bio: {
      en: [
        "Syaiful Anwar is an executive leader with 17 years of experience. Currently serves as President Director of PT Garasi Creasindo Indonesia (GCI), a company specialising in the printing of educational and learning materials, manufacturing of mini titration laboratory equipment, and nationwide distribution. His experience spans strategic and operational management, financial oversight, resource allocation, investment planning, and client and partnership management. Under his leadership, GCI has built an extensive portfolio of collaborations with international development organisations, UN agencies, NGOs, government-related programmes, and private sector companies.",
        "Through GCI, he has supported a wide range of development and corporate initiatives, including the production and distribution of educational materials, training modules, health communication materials, and laboratory equipment. His collaborations include Nutrition International, Palladium Australia through the INOVASI programme, Save the Children, WHO, UNICEF, UNFPA, UNDP, WFP, GIZ, and other international organisations, as well as companies across the manufacturing, consumer goods, and financial sectors. His role involves overseeing business operations, managing financial resources, strengthening client relationships, and ensuring the effective delivery of projects and services.",
      ],
      id: [
        "Syaiful Anwar adalah seorang pemimpin eksekutif dengan pengalaman profesional lebih dari 17 tahun. Saat ini, beliau menjabat sebagai President Director PT Garasi Creasindo Indonesia (GCI), perusahaan yang bergerak di bidang percetakan materi pendidikan dan pembelajaran, manufaktur peralatan mini laboratorium titrasi, serta distribusi berskala nasional. Pengalaman beliau mencakup strategic and operational management, financial oversight, resource allocation, investment planning, serta pengelolaan hubungan dengan klien dan mitra. Di bawah kepemimpinannya, GCI telah membangun portofolio kerja sama yang luas dengan organisasi pembangunan internasional, badan-badan PBB, NGO, program pemerintah, serta perusahaan swasta.",
        "Melalui GCI, beliau telah mendukung berbagai inisiatif pembangunan dan kegiatan korporasi, termasuk produksi dan distribusi materi pendidikan, modul pelatihan, materi komunikasi kesehatan, serta peralatan laboratorium. Mitra kerja sama beliau mencakup Nutrition International, Palladium Australia melalui program INOVASI, Save the Children, WHO, UNICEF, UNFPA, UNDP, WFP, GIZ, serta berbagai organisasi internasional lainnya. Beliau juga menjalin kerja sama dengan perusahaan di sektor manufaktur, barang konsumsi, dan jasa keuangan. Dalam perannya, beliau bertanggung jawab atas pengawasan operasional perusahaan, pengelolaan sumber daya keuangan, penguatan hubungan dengan klien, serta memastikan pelaksanaan proyek dan penyediaan layanan berjalan secara efektif.",
      ],
    },
  },
];

/** Everyone with a profile page: advisors first, then the rest of the team. */
export const people: Person[] = [...advisors, ...team];

const by = (group: Person['group']) => people.filter((p) => p.group === group);

export const teamGroups: {
  key: Person['group'];
  title: L;
  people: Person[];
}[] = [
  // Order asked by the client (feedback round 2): advisors, trustees, supervisors, management.
  { key: 'advisors', title: { en: 'Board of Advisors', id: 'Penasihat' }, people: by('advisors') },
  { key: 'trustees', title: { en: 'Board of Trustees', id: 'Pembina' }, people: by('trustees') },
  { key: 'supervisor', title: { en: 'Board of Supervisors', id: 'Pengawas' }, people: by('supervisor') },
  { key: 'management', title: { en: 'Board of Management', id: 'Pengurus' }, people: by('management') },
];
