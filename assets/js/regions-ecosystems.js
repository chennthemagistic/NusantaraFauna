/* ==========================================================================
   NusantaraFauna — regions-ecosystems.js
   Profil enam wilayah (pulau), empat ekosistem utama, pemetaan satwa ↔
   ekosistem, dan kaitan program konservasi dengan wilayah & ekosistem.

   Catatan editorial:
   - Angka luas wilayah adalah PERKIRAAN INDIKATIF dan dapat berbeda antar
     sumber tergantung batas wilayah serta metode pengukuran.
   - Fakta kawasan ditulis ringkas dan umum; tahunan/data rinci sengaja tidak
     dicantumkan agar tidak terbaca sebagai kutipan statistik resmi terbaru.
   ========================================================================== */
(function () {
  'use strict';

  /* ——— Empat ekosistem utama (kunci = nilai pada filter .eco-pill) ——— */
  const ECOSYSTEMS = {
    'hutan-hujan-tropis': {
      key: 'hutan-hujan-tropis',
      label: 'Hutan Hujan Tropis',
      tagline: 'Kanopi raksasa & penyimpan karbon',
      image: 'assets/images/hero-forest.jpg',
      imageAlt: 'Kanopi hutan hujan tropis saat matahari terbit menembus kabut pagi',
      position: 'center',
      summary: 'Membentang dari dataran rendah Sumatra hingga lembah Papua, hutan hujan tropis Indonesia termasuk yang terluas di dunia. Pepohonan tinggi berkanopi rapat, lantai hutan lembap, dan sungai berair jernih membentuk berlapis-lapis tajuk yang menjadi rumah bagi sebagian besar satwa endemik Nusantara.',
      characteristics: [
        { title: 'Kanopi berlapis', text: 'Tajuk pohon setinggi puluhan meter, tumbuhan merambat, dan epifit membentuk habitat di setiap lapisan hutan.' },
        { title: 'Hangat & lembap', text: 'Curah hujan tinggi sepanjang tahun dengan suhu yang relatif stabil, khas wilayah ekuator.' },
        { title: 'Kaya spesies', text: 'Menampung mayoritas satwa darat Indonesia — dari primata dan mamalia besar hingga burung pemakan buah serta reptil.' },
        { title: 'Pengatur iklim & air', text: 'Menyimpan karbon dalam jumlah besar serta menjaga siklus air dan kesuburan tanah bagi wilayah sekitarnya.' }
      ],
      regions: ['sumatra', 'jawa', 'kalimantan', 'sulawesi', 'nusatenggara', 'papua'],
      flagship: ['orangutan-kalimantan', 'harimau-sumatra', 'enggang-gading', 'owa-jawa'],
      threats: [
        'Deforestasi untuk perkebunan, hutan tanaman industri, dan pertambangan.',
        'Pembukaan lahan gambut yang memicu kebakaran dan kabut asap.',
        'Perburuan serta perdagangan satwa liar.',
        'Fragmentasi yang memutus koridor antar-kantong hutan.'
      ],
      parks: [
        { name: 'TN Gunung Leuser', region: 'sumatra' },
        { name: 'TN Tanjung Puting', region: 'kalimantan' },
        { name: 'TN Ujung Kulon', region: 'jawa' },
        { name: 'TN Lore Lindu', region: 'sulawesi' },
        { name: 'CA Pegunungan Arfak', region: 'papua' }
      ],
      conservationNote: 'Menjaga hutan hujan berarti mempertahankan kantong-kantong hutan yang tersisa tetap terhubung. Restorasi koridor di Kalimantan, patroli harimau di Sumatra, dan perlindungan hutan adat di Papua bekerja di bentang ini.',
      programs: ['restorasi', 'badak-jawa', 'cenderawasih', 'harimau-sumatra', 'sulawesi']
    },

    'sabana-padang-rumput': {
      key: 'sabana-padang-rumput',
      label: 'Sabana & Padang Rumput',
      tagline: 'Terbuka, kering, penuh kejutan',
      image: 'assets/images/banteng-jawa.jpg',
      imageAlt: 'Banteng Jawa berdiri di padang rumput savana yang menguning',
      position: 'center 55%',
      summary: 'Sabana Nusa Tenggara, padang rumput musiman di Jawa, hingga savana di dataran rendah Papua membentuk lanskap terbuka yang bermandi cahaya. Rumput tinggi, semak berduri, dan hutan musim yang menggugurkan daun pada kemarau menciptakan habitat bagi mamalia merumput, burung endemik, dan reptil raksasa.',
      characteristics: [
        { title: 'Musim kering tegas', text: 'Curah hujan musiman dengan kemarau panjang membentuk rumput kering, semak, dan hutan musim yang menggugurkan daun.' },
        { title: 'Lanskap terbuka', text: 'Rumput, semak, dan pohon penyendiri menciptakan ruang jelajah luas bagi mamalia merumput dan predator pengintai.' },
        { title: 'Api & pertumbuhan kembali', text: 'Kebakaran alami maupun musiman memengaruhi komposisi vegetasi; rumput cepat bersemi kembali saat hujan tiba.' },
        { title: 'Satwa khas', text: 'Komodo, banteng, rusa, kakatua, dan burung pemakan biji mengandalkan mosaik savana, hutan musim, dan sumber air.' }
      ],
      regions: ['jawa', 'nusatenggara', 'papua'],
      flagship: ['komodo', 'banteng-jawa', 'rusa-timor', 'jalak-bali'],
      threats: [
        'Alih fungsi savana untuk pertanian, permukiman, dan pertambangan.',
        'Kebakaran yang makin sering dan luas pada musim kemarau.',
        'Perburuan liar serta perdagangan ilegal satwa endemik.',
        'Pariwisata yang tidak terkelola di kawasan konservasi.'
      ],
      parks: [
        { name: 'TN Komodo', region: 'nusatenggara' },
        { name: 'TN Baluran', region: 'jawa' },
        { name: 'TN Bali Barat', region: 'nusatenggara' },
        { name: 'TN Wasur', region: 'papua' }
      ],
      conservationNote: 'Komodo dan savana di dalam Taman Nasional Komodo dilindungi sebagai Situs Warisan Dunia. Di Jawa dan Bali, savana Baluran serta Bali Barat menjadi benteng bagi banteng, merak hijau, dan jalak Bali.',
      programs: [],
      programNote: 'Belum ada program lapangan khusus savana di NusantaraFauna. Dukungan Anda tetap dapat diarahkan ke respons cepat satwa kritis atau program restorasi habitat.'
    },

    'pegunungan': {
      key: 'pegunungan',
      label: 'Pegunungan',
      tagline: 'Hutan awan & pulau di langit',
      image: 'assets/images/cenderawasih-program.jpg',
      imageAlt: 'Cenderawasih di hutan pegunungan berkabut yang dipenuhi lumut',
      position: 'center 42%',
      summary: 'Dari Pegunungan Barisan di Sumatra dan busur gunung api Jawa hingga jantung Sulawesi dan Pegunungan Tengah Papua, hutan pegunungan tumbuh di udara yang lebih sejuk dan basah. Kabut, lumut, dan pepohonan berkanopi rendah membentuk "pulau di langit" tempat banyak spesies berevolusi dalam isolasi.',
      characteristics: [
        { title: 'Zonasi ketinggian', text: 'Komunitas tumbuhan berubah seiring naiknya ketinggian, dari hutan montana bawah hingga hutan lumut dan padang rumput alpin.' },
        { title: 'Kabut & air', text: 'Hutan yang sering diselimuti kabut menangkap uap air dan menjadi sumber mata air bagi daerah di bawahnya.' },
        { title: 'Isolasi & endemisme', text: 'Puncak-puncak yang terpisah menjadi laboratorium evolusi bagi tarsius, anoa, kanguru pohon, dan cenderawasih.' },
        { title: 'Gletser tropis', text: 'Puncak Jaya di Papua menyimpan gletser tropis yang langka dan terus menyusut.' }
      ],
      regions: ['sumatra', 'jawa', 'sulawesi', 'nusatenggara', 'papua'],
      flagship: ['anoa-pegunungan', 'elang-jawa', 'cenderawasih-biru', 'kanguru-pohon-goodfellow'],
      threats: [
        'Pembukaan hutan pegunungan untuk pertanian, perkebunan, dan pertambangan.',
        'Perburuan satwa endemik yang wilayah jelajahnya terbatas.',
        'Perubahan iklim yang menggeser zona vegetasi dan menyusutkan gletser tropis.',
        'Fragmentasi jalan dan pembangunan di dataran tinggi.'
      ],
      parks: [
        { name: 'TN Gunung Leuser', region: 'sumatra' },
        { name: 'TN Gede Pangrango', region: 'jawa' },
        { name: 'TN Lore Lindu', region: 'sulawesi' },
        { name: 'TN Gunung Rinjani', region: 'nusatenggara' },
        { name: 'TN Lorentz', region: 'papua' }
      ],
      conservationNote: 'Perlindungan hutan pegunungan menjaga pasokan air bagi jutaan orang di hilir. Program Anoa & Babirusa di Sulawesi dan perlindungan pohon menari cenderawasih di Papua bekerja di lanskap dataran tinggi.',
      programs: ['cenderawasih', 'harimau-sumatra', 'sulawesi']
    },

    'lahan-basah-mangrove': {
      key: 'lahan-basah-mangrove',
      label: 'Lahan Basah & Mangrove',
      tagline: 'Titik temu air tawar & laut',
      image: 'assets/images/pesut-mahakam.jpg',
      imageAlt: 'Pesut Mahakam muncul ke permukaan air sungai yang tenang',
      position: 'center',
      summary: 'Indonesia memiliki kawasan mangrove terluas di dunia, dilengkapi hamparan rawa gambut, sungai besar, dan danau. Dalam panduan ini lahan basah mencakup sungai, danau, rawa gambut, hutan bakau, hingga padang lamun dan terumbu karang pesisir — rumah bagi bekantan, pesut Mahakam, kura-kura air tawar, dan penyu laut.',
      characteristics: [
        { title: 'Zona peralihan', text: 'Mangrove dan muara mempertemukan air tawar dan air laut, menjadi tempat pembesaran ikan, udang, dan kepiting.' },
        { title: 'Rawa gambut', text: 'Lahan gambut menyimpan karbon dalam-dalam dan menjaga pasokan air tetap tersedia saat kemarau.' },
        { title: 'Sungai & danau', text: 'Perairan tawar menjadi jalur hidup pesut Mahakam, buaya Siam, dan kura-kura air tawar.' },
        { title: 'Pesisir & laut', text: 'Padang lamun dan terumbu karang melindungi pantai serta menjadi tempat mencari makan penyu hijau dan penyu sisik.' }
      ],
      regions: ['sumatra', 'jawa', 'kalimantan', 'sulawesi', 'nusatenggara', 'papua'],
      flagship: ['bekantan', 'pesut-mahakam', 'penyu-hijau', 'kura-kura-moncong-babi'],
      threats: [
        'Pembukaan mangrove untuk tambak, permukiman, dan pelabuhan.',
        'Pembuatan kanal dan kebakaran pada lahan gambut.',
        'Pencemaran sungai, limbah tambang, dan sedimentasi.',
        'Jaring hantu, perburuan telur penyu, dan kerusakan terumbu karang.'
      ],
      parks: [
        { name: 'TN Tanjung Puting', region: 'kalimantan' },
        { name: 'TN Berbak–Sembilang', region: 'sumatra' },
        { name: 'TN Kepulauan Togean', region: 'sulawesi' },
        { name: 'TN Teluk Cenderawasih', region: 'papua' },
        { name: 'TN Rawa Aopa Watumohai', region: 'sulawesi' }
      ],
      conservationNote: 'Restorasi koridor di Kalimantan dan perlindungan Sungai Mahakam untuk pesut menyasar lahan basah dan sungai. Di pesisir, pengelolaan kawasan konservasi laut membantu menjaga mangrove, lamun, dan terumbu karang.',
      programs: ['restorasi', 'pesut']
    }
  };

  /* ——— Profil enam wilayah (kunci = MAP_REGIONS) ——— */
  const REGION_PROFILES = {
    sumatra: {
      key: 'sumatra',
      label: 'Sumatra',
      islandName: 'Pulau Sumatra',
      epithet: 'Benteng Hutan Hujan Pegunungan Barisan',
      area: '± 473.481 km²',
      areaNote: 'Luas daratan Pulau Sumatra · perkiraan indikatif',
      provinceCount: 10,
      provinces: ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Bengkulu', 'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Lampung'],
      ecosystems: ['hutan-hujan-tropis', 'pegunungan', 'lahan-basah-mangrove'],
      summary: 'Pulau terbesar keenam di dunia ini didominasi hutan hujan tropis dataran rendah di sisi timur dan rangkaian Pegunungan Barisan yang membentang di sisi barat. Rawa gambut, sungai besar, dan pesisir berlumpur melengkapi mosaik habitat bagi harimau, gajah, badak, dan orangutan Sumatra.',
      parks: [
        { name: 'TN Gunung Leuser', place: 'Aceh & Sumatera Utara', highlight: 'Bentang hutan hujan terluas di Sumatra dan bagian dari Situs Warisan Dunia; habitat orangutan Sumatra, harimau Sumatra, gajah, dan siamang.' },
        { name: 'TN Kerinci Seblat', place: 'Jambi, Sumatera Barat, Bengkulu & Sumatera Selatan', highlight: 'Taman nasional terluas di Sumatra; jantung hutan hujan Pegunungan Barisan dan kawasan penting bagi harimau Sumatra.' },
        { name: 'TN Bukit Barisan Selatan', place: 'Lampung, Bengkulu & Sumatera Selatan', highlight: 'Hutan hujan pesisir barat daya; kawasan penting bagi gajah Sumatra, harimau Sumatra, dan beragam primata.' },
        { name: 'TN Way Kambas', place: 'Lampung', highlight: 'Rawa dan hutan dataran rendah di ujung selatan; pusat konservasi badak Sumatra dan habitat gajah Sumatra.' },
        { name: 'TN Berbak–Sembilang', place: 'Jambi & Sumatera Selatan', highlight: 'Lahan basah gambut dan mangrove di pesisir timur; kawasan penting bagi burung air migran.' }
      ],
      threats: [
        'Deforestasi untuk perkebunan, hutan tanaman industri, dan pertambangan.',
        'Pembukaan kanal di lahan gambut yang memicu kekeringan dan kebakaran.',
        'Perburuan liar serta konflik harimau dan gajah dengan permukiman.',
        'Fragmentasi jalan dan pembangunan yang memutus koridor hutan pegunungan.'
      ],
      programs: ['harimau-sumatra'],
      programNote: '',
      image: 'assets/images/hero-tiger.jpg',
      imageAlt: 'Harimau Sumatra melangkah di hutan hujan berkabut',
      position: 'center 50%',
      conservationNote: 'Program patroli & koridor Harimau Sumatra bekerja di bentang Kerinci Seblat–Bukit Tigapuluh, sementara Leuser, Kerinci Seblat, dan Bukit Barisan Selatan tergabung dalam Tropical Rainforest Heritage of Sumatra yang berstatus Situs Warisan Dunia.'
    },

    jawa: {
      key: 'jawa',
      label: 'Jawa',
      islandName: 'Pulau Jawa',
      epithet: 'Pulau Padat & Kantong-Kantong Terakhir',
      area: '± 128.297 km²',
      areaNote: 'Luas daratan Pulau Jawa · perkiraan indikatif',
      provinceCount: 6,
      provinces: ['Banten', 'DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur'],
      ecosystems: ['hutan-hujan-tropis', 'pegunungan', 'sabana-padang-rumput', 'lahan-basah-mangrove'],
      summary: 'Pulau terpadat di Indonesia ini menyimpan mosaik hutan hujan pegunungan di sepanjang busur gunung api, savana musiman di ujung timur, serta pesisir, laguna bakau, dan padang lamun di sisi selatan. Kantong-kantong hutan yang tersisa menjadi tempat berlindung terakhir bagi badak Jawa dan macan tutul Jawa.',
      parks: [
        { name: 'TN Ujung Kulon', place: 'Pandeglang, Banten', highlight: 'Situs Warisan Dunia UNESCO; satu-satunya habitat liar badak Jawa sekaligus kawasan hutan hujan pesisir dataran rendah.' },
        { name: 'TN Gunung Halimun Salak', place: 'Jawa Barat & Banten', highlight: 'Hutan hujan pegunungan terluas di Jawa bagian barat; habitat owa Jawa, surili, dan elang Jawa.' },
        { name: 'TN Gede Pangrango', place: 'Jawa Barat', highlight: 'Hutan pegunungan di antara Bogor, Cianjur, dan Sukabumi; kawasan penting bagi primata dan burung dataran tinggi Jawa.' },
        { name: 'TN Baluran', place: 'Situbondo, Jawa Timur', highlight: 'Savana kering dan hutan musim yang dijuluki "Afrika van Java"; habitat banteng, rusa, dan merak hijau.' },
        { name: 'TN Alas Purwo', place: 'Banyuwangi, Jawa Timur', highlight: 'Hutan musim, savana, dan pantai selatan; habitat banteng Jawa dan pantai peneluran penyu hijau.' }
      ],
      threats: [
        'Tekanan penduduk dan alih fungsi lahan yang menyisakan kantong hutan kecil dan terisolasi.',
        'Perburuan serta perdagangan ilegal burung dan primata untuk dipelihara.',
        'Konflik macan tutul Jawa dengan permukiman di tepi hutan.',
        'Populasi badak Jawa yang sangat kecil sehingga rentan penyakit dan bencana.',
        'Sampah plastik dan gangguan pesisir pada habitat peneluran penyu.'
      ],
      programs: ['badak-jawa'],
      programNote: '',
      image: 'assets/images/badak-jawa.jpg',
      imageAlt: 'Badak Jawa berjalan di antara tumbuhan hutan tropis Ujung Kulon',
      position: '50% 45%',
      conservationNote: 'Program Perlindungan Badak Jawa Ujung Kulon memperkuat patroli, kamera jebak, dan pengendalian langkap. Di luar Ujung Kulon, taman nasional di Jawa menjadi benteng terakhir bagi macan tutul Jawa, owa Jawa, dan elang Jawa.'
    },

    kalimantan: {
      key: 'kalimantan',
      label: 'Kalimantan',
      islandName: 'Pulau Kalimantan',
      epithet: 'Jantung Hutan Hujan & Rawa Gambut',
      area: '± 544.150 km²',
      areaNote: 'Wilayah Indonesia di Pulau Borneo · perkiraan indikatif',
      provinceCount: 5,
      provinces: ['Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara'],
      ecosystems: ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
      summary: 'Kalimantan menyimpan salah satu hamparan hutan hujan dataran rendah dan lahan gambut terluas di Asia Tenggara. Sungai-sungai besar, hutan bakau pesisir, dan hutan rawa gambut membentuk lanskap basah yang menjadi rumah bagi orangutan, bekantan, enggang, hingga pesut Mahakam.',
      parks: [
        { name: 'TN Tanjung Puting', place: 'Kotawaringin Barat, Kalimantan Tengah', highlight: 'Hutan rawa gambut, mangrove, dan hutan kerangas; pusat penelitian dan rehabilitasi orangutan di Camp Leakey.' },
        { name: 'TN Gunung Palung', place: 'Kayong Utara & Ketapang, Kalimantan Barat', highlight: 'Sisa hutan hujan dataran rendah yang penting di Kalimantan Barat; habitat orangutan, bekantan, dan enggang.' },
        { name: 'TN Sebangau', place: 'Kalimantan Tengah', highlight: 'Hutan rawa gambut yang dilindungi setelah tekanan drainase dan kebakaran; rumah bagi salah satu populasi orangutan terbesar.' },
        { name: 'TN Kutai', place: 'Kalimantan Timur', highlight: 'Hutan hujan dataran rendah di tepi Sungai Mahakam; habitat bekantan, orangutan, dan beragam burung enggang.' },
        { name: 'TN Danau Sentarum', place: 'Kapuas Hulu, Kalimantan Barat', highlight: 'Danau musiman dan rawa gambut di hulu Sungai Kapuas; kawasan lahan basah yang penting bagi ikan air tawar dan burung air.' }
      ],
      threats: [
        'Pembukaan hutan gambut melalui kanal drainase, kebakaran, dan alih fungsi lahan.',
        'Fragmentasi habitat oleh perkebunan dan pertambangan yang memutus koridor satwa.',
        'Perburuan orangutan, buaya, dan burung enggang serta perdagangan satwa liar.',
        'Penurunan kualitas air dan padatnya lalu lintas perahu di Sungai Mahakam.'
      ],
      programs: ['restorasi', 'pesut'],
      programNote: '',
      image: 'assets/images/orangutan-mother.jpg',
      imageAlt: 'Orangutan Kalimantan induk bersama anaknya di kanopi hutan hujan',
      position: 'center 45%',
      conservationNote: 'Program Restorasi Koridor Orangutan Kalimantan menanam kembali pohon pakan di koridor yang terputus, sementara Jaga Sungai Mahakam untuk Pesut memantau kualitas air dan zona lindung sungai.'
    },

    sulawesi: {
      key: 'sulawesi',
      label: 'Sulawesi',
      islandName: 'Pulau Sulawesi',
      epithet: 'Laboratorium Evolusi Wallacea',
      area: '± 180.680 km²',
      areaNote: 'Luas daratan Pulau Sulawesi · perkiraan indikatif',
      provinceCount: 6,
      provinces: ['Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara'],
      ecosystems: ['pegunungan', 'hutan-hujan-tropis', 'lahan-basah-mangrove'],
      summary: 'Terbentuk dari tumbukan lempeng dan lama terisolasi dari paparan benua, Sulawesi menyimpan tingkat endemisme yang luar biasa tinggi. Hutan hujan pegunungan di jantung pulau, hutan dataran rendah di lengan-lengan sempit, dan pesisir bakau menjadi rumah bagi anoa, babirusa, tarsius, maleo, dan yaki.',
      parks: [
        { name: 'TN Lore Lindu', place: 'Sulawesi Tengah', highlight: 'Hutan hujan pegunungan dengan lanskap megalitik; habitat anoa, babirusa, tarsius, dan burung endemik.' },
        { name: 'TN Bogani Nani Wartabone', place: 'Gorontalo & Sulawesi Utara', highlight: 'Hutan hujan dataran rendah hingga pegunungan; kawasan penting bagi maleo, babirusa, dan anoa.' },
        { name: 'TN Rawa Aopa Watumohai', place: 'Sulawesi Tenggara', highlight: 'Rawa air tawar, savana, dan hutan tropis; kawasan lahan basah yang dilindungi dan habitat anoa serta babirusa.' },
        { name: 'TN Kepulauan Togean', place: 'Tojo Una-Una, Sulawesi Tengah', highlight: 'Kepulauan di Teluk Tomini dengan hutan hujan, mangrove, dan terumbu karang; habitat biawak Togian.' },
        { name: 'TN Bunaken', place: 'Manado, Sulawesi Utara', highlight: 'Taman laut dengan terumbu karang, padang lamun, dan hutan bakau di pesisir utara Sulawesi.' }
      ],
      threats: [
        'Pembukaan hutan untuk pertambangan nikel, perkebunan, dan permukiman.',
        'Perburuan anoa, babirusa, dan maleo untuk daging maupun telurnya.',
        'Alih fungsi mangrove dan pesisir untuk tambak serta pembangunan.',
        'Penangkapan ikan merusak dan pencemaran perairan di kawasan pulau kecil.'
      ],
      programs: ['sulawesi'],
      programNote: '',
      image: 'assets/images/tarsius.jpg',
      imageAlt: 'Tarsius Spektral bertengger di daun hutan Sulawesi',
      position: 'center 45%',
      conservationNote: 'Program Kawasan Lindung Anoa & Babirusa Sulawesi memperkuat kesepakatan perlindungan desa, pemantauan populasi, dan mata pencaharian alternatif di Sulawesi Tengah dan Tenggara.'
    },

    nusatenggara: {
      key: 'nusatenggara',
      label: 'Nusa Tenggara',
      islandName: 'Kepulauan Nusa Tenggara',
      epithet: 'Gugusan Savana Kering di Antara Dua Samudra',
      area: '± 72.352 km²',
      areaNote: 'Gabungan wilayah administratif Bali, NTB, dan NTT · perkiraan indikatif',
      provinceCount: 3,
      provinces: ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'],
      ecosystems: ['sabana-padang-rumput', 'hutan-hujan-tropis', 'pegunungan', 'lahan-basah-mangrove'],
      summary: 'Gugusan pulau di tenggara Indonesia ini beriklim lebih kering, dengan savana, padang rumput, dan hutan musim yang mendominasi banyak lanskap. Ekosistem pulau kecil — danau, rawa, padang lamun, hingga terumbu karang — menjadi rumah bagi komodo, burung-burung endemik, dan reptil unik.',
      parks: [
        { name: 'TN Komodo', place: 'Manggarai Barat, Nusa Tenggara Timur', highlight: 'Situs Warisan Dunia UNESCO; sabana kering, hutan musim, dan perairan laut yang menjadi habitat asli komodo.' },
        { name: 'TN Bali Barat', place: 'Buleleng & Jembrana, Bali', highlight: 'Hutan musim kering, savana, dan pesisir; kantong populasi liar jalak Bali.' },
        { name: 'TN Gunung Rinjani', place: 'Lombok, Nusa Tenggara Barat', highlight: 'Hutan hujan pegunungan hingga sabana di lereng gunung api; habitat elang Flores dan burung dataran tinggi.' },
        { name: 'TN Kelimutu', place: 'Ende, Flores, Nusa Tenggara Timur', highlight: 'Hutan pegunungan di sekitar danau kawah; koridor bagi satwa endemik Flores.' },
        { name: 'TN Laiwangi Wanggameti', place: 'Sumba Timur, Nusa Tenggara Timur', highlight: 'Hutan dataran tinggi terluas di Sumba; habitat julang Sumba dan kakatua jambul kuning.' }
      ],
      threats: [
        'Kemarau panjang dan kebakaran savana yang meluas pada musim kering.',
        'Perburuan dan perdagangan ilegal burung endemik untuk dipelihara.',
        'Tekanan penduduk dan alih fungsi lahan di pulau-pulau kecil.',
        'Sampah plastik, kerusakan terumbu karang, dan gangguan pantai peneluran.',
        'Pemutihan karang akibat pemanasan suhu laut yang mengancam ekosistem pesisir.'
      ],
      programs: [],
      programNote: 'Belum ada program lapangan khusus Nusa Tenggara di NusantaraFauna. Program prioritas kami berfokus di Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua — Anda tetap dapat mendukung respons cepat satwa kritis melalui donasi.',
      image: 'assets/images/komodo.jpg',
      imageAlt: 'Komodo berjalan di padang rumput kering Nusa Tenggara',
      position: '50% 58%',
      conservationNote: 'Komodo dan perairan di sekitarnya dilindungi melalui Taman Nasional Komodo, situs warisan dunia. Perlindungan jalak Bali, julang Sumba, dan burung endemik lain bergantung pada taman nasional serta penegakan hukum terhadap perdagangan burung ilegal.'
    },

    papua: {
      key: 'papua',
      label: 'Papua',
      islandName: 'Pulau Papua',
      epithet: 'Gletser Tropis & Surga Burung Cenderawasih',
      area: '± 415.171 km²',
      areaNote: 'Wilayah Indonesia di Pulau Papua · perkiraan indikatif, berbeda antar sumber',
      provinceCount: 6,
      provinces: ['Papua', 'Papua Barat', 'Papua Barat Daya', 'Papua Tengah', 'Papua Pegunungan', 'Papua Selatan'],
      ecosystems: ['hutan-hujan-tropis', 'pegunungan', 'sabana-padang-rumput', 'lahan-basah-mangrove'],
      summary: 'Setengah pulau besar ini menyimpan hutan hujan dataran rendah yang luas, pegunungan tinggi bergletser tropis, lahan basah dan savana di bagian selatan, serta laut pesisir yang kaya. Isolasi geografis melahirkan kekayaan spesies endemik yang luar biasa, dari cenderawasih hingga kanguru pohon.',
      parks: [
        { name: 'TN Lorentz', place: 'Papua', highlight: 'Salah satu kawasan lindung terbesar di Asia Tenggara; membentang dari gletser Puncak Jaya hingga hutan bakau pesisir selatan.' },
        { name: 'TN Teluk Cenderawasih', place: 'Papua Barat & Papua Tengah', highlight: 'Kawasan konservasi laut luas dengan terumbu karang, mangrove, dan hutan pantai; penting bagi biota laut dan masyarakat pesisir.' },
        { name: 'TN Wasur', place: 'Merauke, Papua Selatan', highlight: 'Savana, lahan basah musiman, dan hutan hujan dataran rendah; kawasan penting bagi burung migran dan mamalia berkantung.' },
        { name: 'CA Pegunungan Arfak', place: 'Papua Barat', highlight: 'Cagar alam hutan pegunungan di lanskap Kepala Burung; habitat cenderawasih dan burung-burung dataran tinggi.' },
        { name: 'CA Cyclops', place: 'Jayapura, Papua', highlight: 'Hutan hujan perbukitan yang menjadi daerah tangkapan air bagi Jayapura dan habitat burung endemik.' }
      ],
      threats: [
        'Pembukaan hutan untuk perkebunan, pertambangan, dan jalan yang memecah bentang alam.',
        'Perburuan cenderawasih dan satwa lain untuk bulu maupun suvenir.',
        'Alih fungsi lahan basah serta perburuan kasuari dan kura-kura moncong babi.',
        'Kebakaran savana dan tekanan pembangunan di kawasan adat bagian selatan.',
        'Tekanan pembangunan pesisir dan pulau-pulau kecil.'
      ],
      programs: ['cenderawasih'],
      programNote: '',
      image: 'assets/images/cenderawasih.jpg',
      imageAlt: 'Cenderawasih dengan bulu kuning keemasan di hutan berkabut Papua',
      position: '50% 42%',
      conservationNote: 'Program Konservasi Burung Cenderawasih Papua melindungi pohon menari (lek) melalui kesepakatan adat dan mengembangkan ekowisata yang etis. Kawasan Lorentz dan Teluk Cenderawasih menjadi tulang punggung perlindungan bentang darat dan laut.'
    }
  };

  /* ——— Pemetaan 60 satwa → ekosistem (setiap satwa minimal satu ekosistem) ——— */
  const ANIMAL_ECOSYSTEMS = {
    /* Sumatra */
    'harimau-sumatra': ['hutan-hujan-tropis', 'pegunungan'],
    'orangutan-sumatra': ['hutan-hujan-tropis', 'pegunungan'],
    'badak-sumatra': ['hutan-hujan-tropis', 'pegunungan'],
    'gajah-sumatra': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'siamang': ['hutan-hujan-tropis', 'pegunungan'],
    'kuau-raja': ['hutan-hujan-tropis'],
    'tapir-asia': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'rangkong-papan': ['hutan-hujan-tropis'],
    'kucing-emas': ['hutan-hujan-tropis', 'pegunungan'],
    'kura-kura-rawa': ['lahan-basah-mangrove', 'hutan-hujan-tropis'],

    /* Jawa */
    'badak-jawa': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'macan-tutul-jawa': ['hutan-hujan-tropis', 'pegunungan'],
    'owa-jawa': ['hutan-hujan-tropis', 'pegunungan'],
    'elang-jawa': ['pegunungan', 'hutan-hujan-tropis'],
    'surili-jawa': ['hutan-hujan-tropis', 'pegunungan'],
    'rusa-bawean': ['sabana-padang-rumput'],
    'banteng-jawa': ['sabana-padang-rumput'],
    'lutung-budeng': ['hutan-hujan-tropis', 'pegunungan'],
    'merak-hijau': ['sabana-padang-rumput'],
    'penyu-hijau': ['lahan-basah-mangrove'],

    /* Kalimantan */
    'orangutan-kalimantan': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'bekantan': ['lahan-basah-mangrove', 'hutan-hujan-tropis'],
    'enggang-gading': ['hutan-hujan-tropis'],
    'macan-dahan-kalimantan': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'owa-kalimantan': ['hutan-hujan-tropis'],
    'beruang-madu': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'pesut-mahakam': ['lahan-basah-mangrove'],
    'kucing-merah': ['hutan-hujan-tropis'],
    'rangkong-badak': ['hutan-hujan-tropis'],
    'buaya-siam': ['lahan-basah-mangrove'],

    /* Sulawesi */
    'anoa-pegunungan': ['pegunungan', 'hutan-hujan-tropis'],
    'babirusa-sulawesi': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'tarsius-spektral': ['hutan-hujan-tropis'],
    'maleo-senkawor': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'julang-sulawesi': ['hutan-hujan-tropis', 'pegunungan'],
    'kuskus-beruang': ['hutan-hujan-tropis'],
    'yaki': ['hutan-hujan-tropis'],
    'kuskus-sulawesi': ['hutan-hujan-tropis', 'pegunungan'],
    'nuri-talaud': ['hutan-hujan-tropis'],
    'biawak-togian': ['lahan-basah-mangrove'],

    /* Nusa Tenggara */
    'komodo': ['sabana-padang-rumput'],
    'rusa-timor': ['sabana-padang-rumput'],
    'kakatua-jambul-kuning': ['sabana-padang-rumput'],
    'kura-kura-leher-ular-rote': ['lahan-basah-mangrove'],
    'elang-flores': ['pegunungan', 'hutan-hujan-tropis'],
    'julang-sumba': ['sabana-padang-rumput'],
    'jalak-bali': ['sabana-padang-rumput'],
    'gagak-flores': ['hutan-hujan-tropis', 'sabana-padang-rumput'],
    'nuri-timor': ['sabana-padang-rumput'],
    'penyu-sisik': ['lahan-basah-mangrove'],

    /* Papua */
    'cenderawasih': ['hutan-hujan-tropis'],
    'cenderawasih-kuning-kecil': ['hutan-hujan-tropis'],
    'kasuari-gelambir-dua': ['hutan-hujan-tropis', 'lahan-basah-mangrove'],
    'kakatua-raja': ['hutan-hujan-tropis', 'sabana-padang-rumput'],
    'kura-kura-moncong-babi': ['lahan-basah-mangrove'],
    'mambruk-selatan': ['hutan-hujan-tropis'],
    'kanguru-pohon-kelabu': ['hutan-hujan-tropis', 'pegunungan'],
    'kanguru-pohon-goodfellow': ['pegunungan', 'hutan-hujan-tropis'],
    'cenderawasih-biru': ['pegunungan'],
    'nuri-kabare': ['pegunungan', 'hutan-hujan-tropis']
  };

  /* ——— Kaitan program konservasi → wilayah & ekosistem ——— */
  const PROGRAM_GEO = {
    'restorasi': { region: 'kalimantan', ecosystems: ['hutan-hujan-tropis', 'lahan-basah-mangrove'] },
    'badak-jawa': { region: 'jawa', ecosystems: ['hutan-hujan-tropis'] },
    'cenderawasih': { region: 'papua', ecosystems: ['hutan-hujan-tropis', 'pegunungan'] },
    'harimau-sumatra': { region: 'sumatra', ecosystems: ['hutan-hujan-tropis', 'pegunungan'] },
    'sulawesi': { region: 'sulawesi', ecosystems: ['pegunungan', 'hutan-hujan-tropis'] },
    'pesut': { region: 'kalimantan', ecosystems: ['lahan-basah-mangrove'] }
  };

  window.NFGeo = {
    regionProfiles: REGION_PROFILES,
    ecosystems: ECOSYSTEMS,
    animalEcosystems: ANIMAL_ECOSYSTEMS,
    programGeo: PROGRAM_GEO
  };
})();
