/* NusantaraFauna — profil mendalam 60 satwa endemik
   Data pelengkap: taksonomi, sebaran, umur, perilaku & reproduksi,
   ancaman, tren populasi, upaya konservasi, dan program terkait. */
(function () {
  'use strict';

  window.NFSpeciesProfiles = {
    /* ——— Unggulan ——— */
    'orangutan-kalimantan': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Hominidae' },
      distribution: 'Kalimantan; hutan dataran rendah, hutan rawa gambut, dan perbukitan hingga sekitar 800 m dpl.',
      lifespan: '30–45 tahun',
      behavior: 'Hidup arboreal dan cenderung semi-soliter. Betina melahirkan satu anak setelah kehamilan sekitar 8–9 bulan, lalu merawatnya selama 6–7 tahun — salah satu masa asuh terpanjang di antara primata.',
      threats: 'Kehilangan hutan akibat pembukaan lahan dan kebakaran gambut, fragmentasi habitat, perburuan, serta perdagangan satwa ilegal.',
      trend: 'Menurun',
      conservation: 'Restorasi koridor hutan, rehabilitasi dan pelepasliaran, patroli kawasan, serta edukasi masyarakat sekitar hutan.',
      program: 'restorasi'
    },
    'komodo': {
      taxonomy: { class: 'Reptilia', order: 'Squamata', family: 'Varanidae' },
      distribution: 'Pulau Komodo, Rinca, Flores bagian barat, Gili Motang, dan Gili Dasami di Nusa Tenggara.',
      lifespan: '30–50 tahun',
      behavior: 'Aktif pada siang hari dan hidup soliter. Jantan mempertahankan wilayah melalui adu tubuh; betina bertelur 15–25 butir dan menguburnya selama sekitar 8 bulan sebelum menetas.',
      threats: 'Kehilangan habitat, tekanan pariwisata, perubahan iklim, serta penurunan populasi rusa sebagai mangsa utama.',
      trend: 'Stabil',
      conservation: 'Pengelolaan Taman Nasional Komodo, patroli kawasan, pemantauan populasi, dan pariwisata berbasis konservasi.'
    },
    'cenderawasih': {
      taxonomy: { class: 'Aves', order: 'Passeriformes', family: 'Paradisaeidae' },
      distribution: 'Dataran rendah Papua bagian selatan, termasuk hutan galeri dan hutan hujan sekunder.',
      lifespan: '15–25 tahun',
      behavior: 'Jantan bersifat poligami dan memamerkan bulu hias di atas pohon menari untuk menarik betina. Betina membangun sarang, mengerami satu sampai dua telur, dan merawat anak sendiri.',
      threats: 'Perburuan untuk bulu hias, kehilangan habitat, dan fragmentasi hutan.',
      trend: 'Menurun',
      conservation: 'Perlindungan pohon menari, patroli kawasan, pelibatan pemilik hak ulayat, dan pengembangan ekowisata yang bertanggung jawab.',
      program: 'cenderawasih'
    },
    'badak-jawa': {
      taxonomy: { class: 'Mammalia', order: 'Perissodactyla', family: 'Rhinocerotidae' },
      distribution: 'Jawa Barat; populasi liar terakhir bertahan di Taman Nasional Ujung Kulon.',
      lifespan: '35–40 tahun',
      behavior: 'Soliter dan pemalu, aktif terutama pagi dan sore. Betina melahirkan satu anak setelah kehamilan sekitar 16 bulan dengan jarak kelahiran 3–5 tahun.',
      threats: 'Perburuan cula, populasi yang sangat kecil, risiko penyakit, serta ancaman bencana alam dan perkawinan sedarah.',
      trend: 'Meningkat',
      conservation: 'Patroli intensif, pemantauan kamera jebak, pengelolaan padang rumput, dan kajian perluasan habitat di Ujung Kulon.',
      program: 'badak-jawa'
    },

    /* ——— Sumatra ——— */
    'harimau-sumatra': {
      taxonomy: { class: 'Mammalia', order: 'Carnivora', family: 'Felidae' },
      distribution: 'Sumatra; populasi utama di Leuser, Kerinci Seblat, Bukit Tigapuluh, dan kawasan hutan lainnya.',
      lifespan: '15–20 tahun',
      behavior: 'Soliter dan teritorial; jantan menjelajah wilayah yang jauh lebih luas daripada betina. Betina melahirkan 2–3 anak setelah kehamilan sekitar 3,5 bulan dan membesarkan anak hingga usia sekitar 2 tahun.',
      threats: 'Perburuan untuk perdagangan bagian tubuh, konflik manusia–harimau, dan fragmentasi hutan.',
      trend: 'Menurun',
      conservation: 'Patroli anti-jerat, pemasangan kamera jebak, pemulihan koridor, dan mitigasi konflik di kantong-kantong populasi Sumatra.',
      program: 'harimau-sumatra'
    },
    'gajah-sumatra': {
      taxonomy: { class: 'Mammalia', order: 'Proboscidea', family: 'Elephantidae' },
      distribution: 'Sumatra; kantong populasi utama di Leuser, Bukit Barisan Selatan, Way Kambas, dan Tesso Nilo.',
      lifespan: '60–70 tahun',
      behavior: 'Hidup dalam kawanan matriarkal yang dipimpin betina tertua; jantan dewasa cenderung soliter. Masa kehamilan sekitar 18–22 bulan, salah satu yang terpanjang di antara mamalia.',
      threats: 'Deforestasi, konflik ruang dengan permukiman dan perkebunan, serta perburuan gading.',
      trend: 'Menurun',
      conservation: 'Patroli gajah, penataan koridor, mitigasi konflik, dan pengelolaan pusat konservasi gajah.'
    },
    'badak-sumatra': {
      taxonomy: { class: 'Mammalia', order: 'Perissodactyla', family: 'Rhinocerotidae' },
      distribution: 'Sumatra; populasi liar utama di Taman Nasional Way Kambas dan Leuser, dengan upaya suaka di Sumatera Barat.',
      lifespan: '35–45 tahun',
      behavior: 'Soliter dan pemalu, aktif pada pagi dan sore. Betina melahirkan satu anak setelah kehamilan sekitar 15–16 bulan dengan jarak kelahiran 3–4 tahun.',
      threats: 'Perburuan cula, populasi kecil yang terfragmentasi, serta risiko perkawinan sedarah dan penyakit.',
      trend: 'Menurun',
      conservation: 'Patroli intensif, suaka badak, penangkaran semi-alami, dan pemantauan kesehatan satwa.'
    },
    'orangutan-sumatra': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Hominidae' },
      distribution: 'Aceh dan Sumatra Utara; terutama di kawasan Leuser dan hutan Batang Toru.',
      lifespan: '35–45 tahun',
      behavior: 'Arboreal dan semi-soliter. Betina melahirkan satu anak setelah kehamilan sekitar 8–9 bulan dan merawatnya 6–8 tahun. Jantan dewasa memiliki bantalan pipi dan suara panjang yang khas.',
      threats: 'Kehilangan hutan, fragmentasi habitat, perburuan, dan perdagangan satwa ilegal.',
      trend: 'Menurun',
      conservation: 'Rehabilitasi dan pelepasliaran, perlindungan kawasan Leuser, patroli, dan edukasi masyarakat.'
    },
    'siamang': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Hylobatidae' },
      distribution: 'Sumatra dan Semenanjung Malaya; hutan dataran rendah hingga pegunungan.',
      lifespan: '30–40 tahun',
      behavior: 'Hidup berpasangan monogami dan mempertahankan wilayah dengan duet suara yang khas. Betina melahirkan satu anak setelah kehamilan sekitar 7–8 bulan; anak disapih pada usia sekitar 2 tahun.',
      threats: 'Kehilangan habitat, perburuan, dan perdagangan satwa.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, patroli, rehabilitasi, dan penegakan hukum.'
    },
    'kuau-raja': {
      taxonomy: { class: 'Aves', order: 'Galliformes', family: 'Phasianidae' },
      distribution: 'Hutan dataran rendah Sumatra, Kalimantan, dan Semenanjung Malaya.',
      lifespan: '15–20 tahun',
      behavior: 'Jantan membersihkan lantai hutan untuk arena tarian dan memamerkan bulu saat musim kawin. Betina mengerami dua telur di tanah selama sekitar 24–25 hari.',
      threats: 'Perburuan, kehilangan habitat, dan perdagangan burung.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat, patroli, dan penegakan hukum terhadap perburuan.'
    },
    'tapir-asia': {
      taxonomy: { class: 'Mammalia', order: 'Perissodactyla', family: 'Tapiridae' },
      distribution: 'Sumatra dan Semenanjung Malaya; hutan hujan dataran rendah hingga perbukitan.',
      lifespan: '25–30 tahun',
      behavior: 'Soliter dan nokturnal; menandai wilayah dengan urin. Betina melahirkan satu anak setelah kehamilan sekitar 13–14 bulan.',
      threats: 'Deforestasi, perburuan, dan konflik dengan manusia.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, patroli, dan pendidikan masyarakat.'
    },
    'rangkong-papan': {
      taxonomy: { class: 'Aves', order: 'Bucerotiformes', family: 'Bucerotidae' },
      distribution: 'Sumatra, Kalimantan, dan Semenanjung Malaya; hutan hujan dataran rendah.',
      lifespan: '30–40 tahun',
      behavior: 'Betina bersarang di lubang pohon dan menutupnya dengan lumpur; jantan memberi makan melalui celah. Masa bersarang panjang dengan satu sampai dua telur.',
      threats: 'Penebangan pohon besar, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan pohon sarang, patroli, dan riset populasi.'
    },
    'kucing-emas': {
      taxonomy: { class: 'Mammalia', order: 'Carnivora', family: 'Felidae' },
      distribution: 'Sumatra dan Asia Tenggara daratan; hutan dataran rendah hingga pegunungan.',
      lifespan: '12–15 tahun',
      behavior: 'Soliter dan nokturnal; berburu mamalia kecil dan burung. Betina melahirkan 1–3 anak setelah kehamilan sekitar 80 hari.',
      threats: 'Kehilangan habitat, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, pemantauan kamera jebak, dan patroli.'
    },
    'kura-kura-rawa': {
      taxonomy: { class: 'Reptilia', order: 'Testudines', family: 'Geoemydidae' },
      distribution: 'Sumatra, Kalimantan, dan Semenanjung Malaya; rawa gambut, danau, dan sungai lambat.',
      lifespan: '30–50 tahun',
      behavior: 'Semi-akuatik dan aktif di air maupun tepian rawa. Betina bertelur dua sampai tiga butir di tanah lembap dengan masa inkubasi sekitar 70–90 hari.',
      threats: 'Perdagangan daging dan satwa peliharaan, serta kerusakan rawa gambut.',
      trend: 'Menurun',
      conservation: 'Perlindungan rawa, patroli, dan penegakan hukum perdagangan satwa.'
    },

    /* ——— Jawa ——— */
    'owa-jawa': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Hylobatidae' },
      distribution: 'Jawa Barat dan Jawa Tengah; hutan hujan pegunungan, terutama di Gunung Halimun-Salak dan Ujung Kulon.',
      lifespan: '30–40 tahun',
      behavior: 'Monogami dan teritorial; pasangan menyanyikan duet suara pada pagi hari. Betina melahirkan satu anak setelah kehamilan sekitar 7 bulan.',
      threats: 'Deforestasi, perburuan, dan perdagangan satwa.',
      trend: 'Menurun',
      conservation: 'Rehabilitasi, pelepasliaran, perlindungan kawasan, dan edukasi masyarakat.'
    },
    'elang-jawa': {
      taxonomy: { class: 'Aves', order: 'Accipitriformes', family: 'Accipitridae' },
      distribution: 'Jawa; hutan pegunungan dan perbukitan, dari Jawa Barat hingga Jawa Timur.',
      lifespan: '20–30 tahun',
      behavior: 'Pemangsa diurnal yang hidup berpasangan dan mempertahankan wilayah. Bertelur satu sampai dua butir dengan masa inkubasi sekitar 47 hari.',
      threats: 'Kehilangan habitat, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan sarang, patroli, rehabilitasi, dan edukasi.'
    },
    'macan-tutul-jawa': {
      taxonomy: { class: 'Mammalia', order: 'Carnivora', family: 'Felidae' },
      distribution: 'Jawa; hutan pegunungan dan kawasan lindung, termasuk taman nasional di Jawa Barat dan Jawa Timur.',
      lifespan: '12–17 tahun',
      behavior: 'Soliter dan nokturnal; berburu rusa, babi hutan, dan primata. Betina melahirkan 1–3 anak setelah kehamilan sekitar 90–105 hari.',
      threats: 'Deforestasi, perburuan, dan konflik dengan manusia.',
      trend: 'Menurun',
      conservation: 'Patroli, kamera jebak, mitigasi konflik, dan pemulihan koridor.'
    },
    'surili-jawa': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Cercopithecidae' },
      distribution: 'Jawa Barat; hutan pegunungan dan perbukitan.',
      lifespan: '20–25 tahun',
      behavior: 'Hidup dalam kelompok dan arboreal; memakan daun, buah, dan biji. Betina melahirkan satu anak setelah kehamilan sekitar 5–6 bulan.',
      threats: 'Fragmentasi hutan, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan patroli kawasan.'
    },
    'rusa-bawean': {
      taxonomy: { class: 'Mammalia', order: 'Artiodactyla', family: 'Cervidae' },
      distribution: 'Pulau Bawean, Jawa Timur; hutan, semak, dan padang rumput.',
      lifespan: '15–20 tahun',
      behavior: 'Hidup berkelompok dan aktif pada pagi serta sore. Betina melahirkan satu anak setelah kehamilan sekitar 7–8 bulan.',
      threats: 'Perburuan, kehilangan habitat, dan populasi yang terbatas di pulau kecil.',
      trend: 'Stabil',
      conservation: 'Perlindungan suaka, patroli, dan pengelolaan populasi.'
    },
    'banteng-jawa': {
      taxonomy: { class: 'Mammalia', order: 'Artiodactyla', family: 'Bovidae' },
      distribution: 'Jawa; Taman Nasional Ujung Kulon, Baluran, Alas Purwo, dan kawasan padang rumput lainnya.',
      lifespan: '15–20 tahun',
      behavior: 'Hidup berkelompok; jantan dewasa sering soliter. Betina melahirkan satu anak setelah kehamilan sekitar 9–10 bulan.',
      threats: 'Perburuan, kehilangan habitat, dan persilangan dengan sapi domestik.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, patroli, dan pengelolaan padang rumput.'
    },
    'lutung-budeng': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Cercopithecidae' },
      distribution: 'Jawa; hutan dataran rendah, mangrove, dan hutan pegunungan.',
      lifespan: '20–25 tahun',
      behavior: 'Hidup berkelompok dan arboreal; memakan daun muda, buah, dan bunga. Betina melahirkan satu anak setelah kehamilan sekitar 5–6 bulan.',
      threats: 'Perburuan, perdagangan, dan fragmentasi habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan penegakan hukum.'
    },
    'merak-hijau': {
      taxonomy: { class: 'Aves', order: 'Galliformes', family: 'Phasianidae' },
      distribution: 'Jawa; savana, hutan terbuka, dan tepi hutan, terutama di Baluran dan Alas Purwo.',
      lifespan: '15–20 tahun',
      behavior: 'Jantan memamerkan bulu ekor saat musim kawin. Betina mengerami 3–6 telur di tanah selama sekitar 26–28 hari.',
      threats: 'Perburuan, kehilangan habitat, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan savana, patroli, dan edukasi.'
    },
    'penyu-hijau': {
      taxonomy: { class: 'Reptilia', order: 'Testudines', family: 'Cheloniidae' },
      distribution: 'Perairan tropis Indonesia; pantai peneluran tersebar di Jawa, Bali, Kalimantan, Sulawesi, dan Papua.',
      lifespan: '60–70 tahun',
      behavior: 'Migrasi jauh antara padang lamun dan pantai peneluran. Betina bertelur 80–120 butir dengan masa inkubasi sekitar 50–60 hari.',
      threats: 'Perburuan telur dan daging, tangkapan sampingan, serta kerusakan pantai peneluran.',
      trend: 'Menurun',
      conservation: 'Konservasi pantai peneluran, relokasi telur, dan patroli.'
    },

    /* ——— Kalimantan ——— */
    'bekantan': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Cercopithecidae' },
      distribution: 'Kalimantan; hutan riparian, mangrove, dan hutan rawa di sepanjang sungai.',
      lifespan: '20–25 tahun',
      behavior: 'Hidup dalam kelompok harem yang dipimpin satu jantan; jantan memiliki hidung besar yang khas. Betina melahirkan satu anak setelah kehamilan sekitar 5–6 bulan.',
      threats: 'Kehilangan habitat riparian dan mangrove, perburuan, serta perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan riparian, restorasi mangrove, dan edukasi masyarakat.',
      program: 'restorasi'
    },
    'enggang-gading': {
      taxonomy: { class: 'Aves', order: 'Bucerotiformes', family: 'Bucerotidae' },
      distribution: 'Sumatra, Kalimantan, dan Semenanjung Malaya; hutan hujan dataran rendah.',
      lifespan: '25–35 tahun',
      behavior: 'Betina bersarang di lubang pohon dan menutupnya, sementara jantan memberi makan. Burung ini sangat teritorial dan memiliki suara yang keras.',
      threats: 'Perburuan untuk paruh gading, kehilangan hutan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Patroli anti-perburuan, perlindungan pohon sarang, dan penegakan hukum.',
      program: 'restorasi'
    },
    'macan-dahan-kalimantan': {
      taxonomy: { class: 'Mammalia', order: 'Carnivora', family: 'Felidae' },
      distribution: 'Kalimantan dan Sumatra; hutan hujan dataran rendah hingga pegunungan.',
      lifespan: '11–15 tahun',
      behavior: 'Soliter dan nokturnal; arboreal dan berburu monyet serta ungulata kecil. Betina melahirkan 1–2 anak setelah kehamilan sekitar 85–95 hari.',
      threats: 'Deforestasi, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Pemantauan kamera jebak, patroli, dan perlindungan kawasan.'
    },
    'owa-kalimantan': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Hylobatidae' },
      distribution: 'Kalimantan; hutan dataran rendah hingga perbukitan.',
      lifespan: '30–40 tahun',
      behavior: 'Monogami dan teritorial; pasangan berduet pada pagi hari. Betina melahirkan satu anak setelah kehamilan sekitar 7 bulan.',
      threats: 'Deforestasi, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat, rehabilitasi, dan patroli.',
      program: 'restorasi'
    },
    'beruang-madu': {
      taxonomy: { class: 'Mammalia', order: 'Carnivora', family: 'Ursidae' },
      distribution: 'Sumatra, Kalimantan, dan Asia Tenggara; hutan dataran rendah hingga pegunungan.',
      lifespan: '20–25 tahun',
      behavior: 'Soliter dan nokturnal; arboreal dan sangat menyukai madu. Betina melahirkan 1–2 anak setelah kehamilan sekitar 95–100 hari.',
      threats: 'Deforestasi, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, rehabilitasi, dan edukasi masyarakat.'
    },
    'pesut-mahakam': {
      taxonomy: { class: 'Mammalia', order: 'Cetacea', family: 'Delphinidae' },
      distribution: 'Sungai Mahakam, Kalimantan Timur; terutama di kawasan delta, danau tembusan, dan ruas sungai utama.',
      lifespan: '20–30 tahun',
      behavior: 'Hidup dalam kelompok kecil dan berkomunikasi dengan suara bernada tinggi. Betina melahirkan satu anak setelah kehamilan sekitar 14 bulan.',
      threats: 'Jaring nelayan, polusi, lalu lintas perahu, dan penurunan kualitas air.',
      trend: 'Menurun',
      conservation: 'Zona lindung sungai, pemantauan kualitas air, pengurangan jaring berisiko, dan edukasi nelayan.',
      program: 'pesut'
    },
    'kucing-merah': {
      taxonomy: { class: 'Mammalia', order: 'Carnivora', family: 'Felidae' },
      distribution: 'Kalimantan; hutan hujan dataran rendah dan hutan gambut.',
      lifespan: '10–15 tahun',
      behavior: 'Soliter, nokturnal, dan sangat pemalu sehingga jarang terlihat. Betina melahirkan 1–2 anak; data reproduksi di alam masih terbatas.',
      threats: 'Deforestasi, kebakaran gambut, dan perburuan.',
      trend: 'Menurun',
      conservation: 'Pemantauan kamera jebak, perlindungan habitat, dan riset populasi.'
    },
    'rangkong-badak': {
      taxonomy: { class: 'Aves', order: 'Bucerotiformes', family: 'Bucerotidae' },
      distribution: 'Sumatra, Jawa, dan Kalimantan; hutan hujan dataran rendah.',
      lifespan: '30–40 tahun',
      behavior: 'Betina bersarang di lubang pohon dan menutupnya, sementara jantan memberi makan. Pasangan setia dan menjelajahi wilayah yang luas.',
      threats: 'Kehilangan pohon besar, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan pohon sarang, patroli, dan riset populasi.'
    },
    'buaya-siam': {
      taxonomy: { class: 'Reptilia', order: 'Crocodilia', family: 'Crocodylidae' },
      distribution: 'Kalimantan dan sebagian Asia Tenggara; sungai, rawa, dan lahan basah air tawar.',
      lifespan: '30–50 tahun',
      behavior: 'Semi-akuatik; betina membangun sarang gundukan dan menjaga telur. Bertelur 20–50 butir dengan masa inkubasi sekitar 80 hari.',
      threats: 'Perburuan kulit, kehilangan lahan basah, dan konflik dengan manusia.',
      trend: 'Menurun',
      conservation: 'Perlindungan lahan basah, penetasan terkendali, dan patroli.'
    },

    /* ——— Sulawesi ——— */
    'anoa-pegunungan': {
      taxonomy: { class: 'Mammalia', order: 'Artiodactyla', family: 'Bovidae' },
      distribution: 'Sulawesi; hutan pegunungan dan perbukitan di bagian tengah dan utara.',
      lifespan: '15–20 tahun',
      behavior: 'Soliter atau berpasangan dan aktif pada pagi serta sore. Betina melahirkan satu anak setelah kehamilan sekitar 9–10 bulan.',
      threats: 'Perburuan, deforestasi, dan fragmentasi habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, patroli, dan edukasi masyarakat.',
      program: 'sulawesi'
    },
    'babirusa-sulawesi': {
      taxonomy: { class: 'Mammalia', order: 'Artiodactyla', family: 'Suidae' },
      distribution: 'Sulawesi; hutan dataran rendah dan pegunungan.',
      lifespan: '15–20 tahun',
      behavior: 'Hidup dalam kelompok kecil; jantan memiliki taring atas yang melengkung ke belakang. Betina melahirkan 1–2 anak setelah kehamilan sekitar 5 bulan.',
      threats: 'Perburuan, deforestasi, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, patroli, dan penangkaran.',
      program: 'sulawesi'
    },
    'tarsius-spektral': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Tarsiidae' },
      distribution: 'Sulawesi; hutan dataran rendah, perbukitan, dan hutan sekunder.',
      lifespan: '10–15 tahun',
      behavior: 'Nokturnal dan arboreal; bermata besar dan melompat antar pohon. Betina melahirkan satu anak setelah kehamilan sekitar 6 bulan.',
      threats: 'Kehilangan habitat, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi masyarakat.',
      program: 'sulawesi'
    },
    'maleo-senkawor': {
      taxonomy: { class: 'Aves', order: 'Galliformes', family: 'Megapodiidae' },
      distribution: 'Sulawesi; pantai vulkanik, tepi sungai, dan hutan dataran rendah.',
      lifespan: '15–20 tahun',
      behavior: 'Tidak mengerami telur; betina menguburnya di pasir panas atau dekat sumber panas bumi. Anak menetas dan langsung mandiri.',
      threats: 'Perburuan telur, kehilangan habitat, dan gangguan lokasi bertelur.',
      trend: 'Menurun',
      conservation: 'Perlindungan lokasi bertelur, penetasan semi-alami, dan edukasi.',
      program: 'sulawesi'
    },
    'julang-sulawesi': {
      taxonomy: { class: 'Aves', order: 'Bucerotiformes', family: 'Bucerotidae' },
      distribution: 'Sulawesi; hutan dataran rendah hingga pegunungan.',
      lifespan: '25–35 tahun',
      behavior: 'Betina bersarang di lubang pohon, sementara jantan memberi makan. Sering terbang berkelompok dengan suara keras.',
      threats: 'Perburuan, kehilangan pohon sarang, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan sarang, patroli, dan riset.',
      program: 'sulawesi'
    },
    'kuskus-beruang': {
      taxonomy: { class: 'Mammalia', order: 'Diprotodontia', family: 'Phalangeridae' },
      distribution: 'Sulawesi; hutan dataran rendah dan pegunungan.',
      lifespan: '15–20 tahun',
      behavior: 'Arboreal dan nokturnal; bergerak lambat dan memakan daun serta buah. Betina melahirkan anak kecil dan membesarkannya di kantung.',
      threats: 'Perburuan, deforestasi, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi masyarakat.',
      program: 'sulawesi'
    },
    'yaki': {
      taxonomy: { class: 'Mammalia', order: 'Primates', family: 'Cercopithecidae' },
      distribution: 'Sulawesi Utara; hutan dan perbukitan, terutama di kawasan Tangkoko.',
      lifespan: '20–25 tahun',
      behavior: 'Hidup berkelompok; jantan dan betina memiliki jambul khas. Betina melahirkan satu anak setelah kehamilan sekitar 5–6 bulan.',
      threats: 'Perburuan, deforestasi, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan, patroli, dan edukasi.',
      program: 'sulawesi'
    },
    'kuskus-sulawesi': {
      taxonomy: { class: 'Mammalia', order: 'Diprotodontia', family: 'Phalangeridae' },
      distribution: 'Sulawesi; hutan dataran rendah dan hutan sekunder.',
      lifespan: '10–15 tahun',
      behavior: 'Nokturnal dan arboreal; memakan buah dan daun. Betina membesarkan anak di kantung; data reproduksi di alam masih terbatas.',
      threats: 'Deforestasi dan perburuan.',
      trend: 'Tidak diketahui',
      conservation: 'Perlindungan habitat dan riset populasi.',
      program: 'sulawesi'
    },
    'nuri-talaud': {
      taxonomy: { class: 'Aves', order: 'Psittaciformes', family: 'Psittaculidae' },
      distribution: 'Kepulauan Talaud, Sulawesi Utara.',
      lifespan: '20–30 tahun',
      behavior: 'Hidup berpasangan atau dalam kelompok kecil; bersarang di lubang pohon. Betina bertelur sekitar dua butir.',
      threats: 'Perdagangan burung, kehilangan habitat, dan bencana alam.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat, penegakan hukum, dan penangkaran.',
      program: 'sulawesi'
    },
    'biawak-togian': {
      taxonomy: { class: 'Reptilia', order: 'Squamata', family: 'Varanidae' },
      distribution: 'Kepulauan Togian, Sulawesi.',
      lifespan: '10–15 tahun',
      behavior: 'Aktif pada siang hari; arboreal dan semi-akuatik. Bertelur beberapa butir; data reproduksi masih terbatas.',
      threats: 'Perburuan dan kehilangan habitat.',
      trend: 'Tidak diketahui',
      conservation: 'Perlindungan kawasan dan riset populasi.',
      program: 'sulawesi'
    },

    /* ——— Nusa Tenggara ——— */
    'rusa-timor': {
      taxonomy: { class: 'Mammalia', order: 'Artiodactyla', family: 'Cervidae' },
      distribution: 'Nusa Tenggara; savana, hutan musim, dan padang rumput.',
      lifespan: '15–20 tahun',
      behavior: 'Hidup berkelompok dan aktif pada pagi serta sore. Betina melahirkan satu anak setelah kehamilan sekitar 8 bulan.',
      threats: 'Perburuan dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan kawasan dan pengelolaan populasi.'
    },
    'kakatua-jambul-kuning': {
      taxonomy: { class: 'Aves', order: 'Psittaciformes', family: 'Cacatuidae' },
      distribution: 'Nusa Tenggara; Sumba, Flores, Timor, dan pulau-pulau kecil sekitarnya.',
      lifespan: '40–50 tahun',
      behavior: 'Hidup berpasangan dan monogami. Bertelur 2–3 butir di lubang pohon dengan masa inkubasi sekitar 28 hari.',
      threats: 'Perdagangan burung ilegal dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Patroli, penegakan hukum, penangkaran, dan edukasi.'
    },
    'kura-kura-leher-ular-rote': {
      taxonomy: { class: 'Reptilia', order: 'Testudines', family: 'Chelidae' },
      distribution: 'Pulau Rote, Nusa Tenggara Timur; danau, kolam, dan rawa air tawar.',
      lifespan: '20–30 tahun',
      behavior: 'Akuatik; leher panjang digunakan untuk menangkap ikan dan invertebrata air. Betina bertelur sekitar 8–12 butir.',
      threats: 'Perdagangan hewan peliharaan, kehilangan habitat, dan populasi yang terbatas.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat, penangkaran, dan penegakan hukum.'
    },
    'elang-flores': {
      taxonomy: { class: 'Aves', order: 'Accipitriformes', family: 'Accipitridae' },
      distribution: 'Flores dan kepulauan Nusa Tenggara; hutan dataran rendah hingga pegunungan.',
      lifespan: '20–25 tahun',
      behavior: 'Pemangsa diurnal yang hidup berpasangan. Bertelur satu sampai dua butir dengan masa inkubasi sekitar 47 hari.',
      threats: 'Kehilangan habitat, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan sarang, patroli, dan edukasi.'
    },
    'julang-sumba': {
      taxonomy: { class: 'Aves', order: 'Bucerotiformes', family: 'Bucerotidae' },
      distribution: 'Pulau Sumba, Nusa Tenggara Timur; hutan dataran rendah dan hutan musim.',
      lifespan: '25–30 tahun',
      behavior: 'Betina bersarang di lubang pohon, sementara jantan memberi makan. Hidup berpasangan dan menjelajahi wilayah yang luas.',
      threats: 'Kehilangan habitat, perburuan, dan perdagangan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan patroli.'
    },
    'jalak-bali': {
      taxonomy: { class: 'Aves', order: 'Passeriformes', family: 'Sturnidae' },
      distribution: 'Bali; Taman Nasional Bali Barat dan sekitarnya.',
      lifespan: '10–15 tahun',
      behavior: 'Hidup berpasangan; bersarang di lubang pohon. Bertelur 2–3 butir dengan masa inkubasi sekitar 14 hari.',
      threats: 'Perdagangan burung ilegal dan kehilangan habitat.',
      trend: 'Meningkat',
      conservation: 'Penangkaran, pelepasliaran, patroli, dan edukasi.'
    },
    'gagak-flores': {
      taxonomy: { class: 'Aves', order: 'Passeriformes', family: 'Corvidae' },
      distribution: 'Flores dan pulau-pulau satelit di Nusa Tenggara.',
      lifespan: '10–15 tahun',
      behavior: 'Hidup berpasangan atau dalam kelompok kecil; bersarang di pohon. Bertelur 2–3 butir.',
      threats: 'Kehilangan habitat dan perburuan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan pemantauan populasi.'
    },
    'nuri-timor': {
      taxonomy: { class: 'Aves', order: 'Psittaciformes', family: 'Psittaculidae' },
      distribution: 'Timor, Rote, Semau, dan kepulauan Nusa Tenggara.',
      lifespan: '20–30 tahun',
      behavior: 'Hidup berpasangan; bersarang di lubang pohon. Betina bertelur 2–3 butir.',
      threats: 'Perdagangan burung dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Penegakan hukum dan perlindungan habitat.'
    },
    'penyu-sisik': {
      taxonomy: { class: 'Reptilia', order: 'Testudines', family: 'Cheloniidae' },
      distribution: 'Perairan tropis Indonesia; pantai peneluran di Nusa Tenggara, Papua, dan kepulauan lainnya.',
      lifespan: '30–50 tahun',
      behavior: 'Migrasi jauh antara terumbu karang dan pantai peneluran. Betina bertelur 100–150 butir dengan masa inkubasi sekitar 60 hari.',
      threats: 'Perburuan untuk sisik dan telur, tangkapan sampingan, dan kerusakan terumbu.',
      trend: 'Menurun',
      conservation: 'Patroli pantai, relokasi telur, dan perlindungan terumbu.'
    },

    /* ——— Papua ——— */
    'cenderawasih-kuning-kecil': {
      taxonomy: { class: 'Aves', order: 'Passeriformes', family: 'Paradisaeidae' },
      distribution: 'Papua; hutan dataran rendah dan pegunungan.',
      lifespan: '15–25 tahun',
      behavior: 'Jantan poligami dan memamerkan bulu di arena tarian. Betina membangun sarang dan merawat anak sendiri.',
      threats: 'Kehilangan habitat dan perburuan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi masyarakat.',
      program: 'cenderawasih'
    },
    'kasuari-gelambir-dua': {
      taxonomy: { class: 'Aves', order: 'Casuariiformes', family: 'Casuariidae' },
      distribution: 'Papua dan Australia; hutan hujan dataran rendah hingga pegunungan.',
      lifespan: '30–40 tahun',
      behavior: 'Soliter; jantan mengerami telur dan merawat anak. Betina bertelur 3–5 butir.',
      threats: 'Kehilangan habitat, perburuan, dan tabrakan kendaraan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi masyarakat.'
    },
    'kakatua-raja': {
      taxonomy: { class: 'Aves', order: 'Psittaciformes', family: 'Cacatuidae' },
      distribution: 'Papua, Kepulauan Aru, dan Australia utara; hutan dataran rendah.',
      lifespan: '50–60 tahun',
      behavior: 'Hidup berpasangan; bersarang di lubang pohon besar. Bertelur satu butir dengan masa inkubasi sekitar 30–35 hari.',
      threats: 'Perdagangan burung dan kehilangan pohon sarang.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan penegakan hukum.'
    },
    'kura-kura-moncong-babi': {
      taxonomy: { class: 'Reptilia', order: 'Testudines', family: 'Carettochelyidae' },
      distribution: 'Papua dan Australia utara; sungai, rawa, dan danau air tawar.',
      lifespan: '30–40 tahun',
      behavior: 'Akuatik; betina bertelur di pasir sungai. Bertelur 7–19 butir dengan masa inkubasi sekitar 60–70 hari.',
      threats: 'Perburuan telur dan daging, perdagangan, serta kerusakan sungai.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat, patroli, dan penangkaran.'
    },
    'mambruk-selatan': {
      taxonomy: { class: 'Aves', order: 'Columbiformes', family: 'Columbidae' },
      distribution: 'Papua bagian selatan; hutan dataran rendah dan hutan galeri.',
      lifespan: '15–20 tahun',
      behavior: 'Hidup berpasangan atau dalam kelompok kecil; bersarang di pohon. Bertelur satu sampai dua butir.',
      threats: 'Perburuan dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi.'
    },
    'kanguru-pohon-kelabu': {
      taxonomy: { class: 'Mammalia', order: 'Diprotodontia', family: 'Macropodidae' },
      distribution: 'Papua; hutan dataran rendah dan pegunungan.',
      lifespan: '15–20 tahun',
      behavior: 'Arboreal dan nokturnal; bergerak lambat di kanopi. Betina melahirkan satu anak dan membesarkannya di kantung.',
      threats: 'Perburuan dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi masyarakat.'
    },
    'kanguru-pohon-goodfellow': {
      taxonomy: { class: 'Mammalia', order: 'Diprotodontia', family: 'Macropodidae' },
      distribution: 'Papua; hutan pegunungan dan perbukitan.',
      lifespan: '15–20 tahun',
      behavior: 'Arboreal dan aktif pada pagi serta sore. Betina melahirkan satu anak dan membesarkannya di kantung.',
      threats: 'Perburuan dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan patroli.'
    },
    'cenderawasih-biru': {
      taxonomy: { class: 'Aves', order: 'Passeriformes', family: 'Paradisaeidae' },
      distribution: 'Papua; hutan pegunungan pada ketinggian menengah.',
      lifespan: '15–25 tahun',
      behavior: 'Jantan poligami dan memamerkan bulu biru di arena tarian. Betina membangun sarang dan merawat anak sendiri.',
      threats: 'Kehilangan habitat dan perburuan.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan edukasi masyarakat.',
      program: 'cenderawasih'
    },
    'nuri-kabare': {
      taxonomy: { class: 'Aves', order: 'Psittaciformes', family: 'Psittaculidae' },
      distribution: 'Papua; hutan pegunungan dan perbukitan.',
      lifespan: '25–30 tahun',
      behavior: 'Hidup berpasangan; memakan buah dan nektar. Bersarang di lubang pohon dan bertelur sekitar dua butir.',
      threats: 'Perburuan untuk perdagangan dan kehilangan habitat.',
      trend: 'Menurun',
      conservation: 'Perlindungan habitat dan penegakan hukum.'
    }
  };
})();
