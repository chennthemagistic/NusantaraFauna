/* NusantaraFauna — rujukan ilmiah, metadata editorial, dan kredit foto
   Sumber rujukan per satwa diarahkan ke basis data resmi; kredit foto hanya
   dicantumkan bila tercatat pada metadata berkas gambar. */
(function () {
  'use strict';

  const EDITORIAL = {
    author: 'Tim Editorial NusantaraFauna',
    reviewer: 'Kurator Konten & Konservasi NusantaraFauna',
    updated: '17 Desember 2026',
    updatedISO: '2026-12-17',
    version: '2.2',
    reviewCycle: 'Ditinjau berkala, minimal dua kali setahun'
  };

  const CORE_SOURCES = [
    {
      id: 'iucn',
      name: 'IUCN Red List of Threatened Species',
      publisher: 'International Union for Conservation of Nature (IUCN)',
      url: 'https://www.iucnredlist.org/',
      desc: 'Kerangka kategori status konservasi global (CR, EN, VU) dan penilaian risiko kepunahan spesies.',
      use: 'Status konservasi'
    },
    {
      id: 'cites',
      name: 'CITES Species+',
      publisher: 'UNEP-WCMC',
      url: 'https://speciesplus.net/species',
      desc: 'Daftar Appendiks CITES serta ketentuan perdagangan internasional tumbuhan dan satwa liar.',
      use: 'Perdagangan internasional'
    },
    {
      id: 'klhk',
      name: 'Ditjen KSDAE — KLHK',
      publisher: 'Kementerian Lingkungan Hidup dan Kehutanan RI',
      url: 'https://ksdae.menlhk.go.id/',
      desc: 'Informasi jenis tumbuhan dan satwa dilindungi, kawasan konservasi, serta program pengelolaan satwa liar nasional.',
      use: 'Perlindungan nasional'
    },
    {
      id: 'mdd',
      name: 'Mammal Diversity Database',
      publisher: 'American Society of Mammalogists',
      url: 'https://www.mammaldiversity.org/',
      desc: 'Basis data taksonomi mamalia dunia untuk verifikasi nama ilmiah, sinonim, dan klasifikasi.',
      use: 'Taksonomi mamalia'
    },
    {
      id: 'ioc',
      name: 'IOC World Bird List',
      publisher: 'International Ornithologists’ Union',
      url: 'https://www.worldbirdnames.org/',
      desc: 'Daftar nama burung dunia yang menjadi acuan nomenklatur dan klasifikasi burung.',
      use: 'Taksonomi burung'
    },
    {
      id: 'reptile-db',
      name: 'The Reptile Database',
      publisher: 'Reptarium.cz',
      url: 'https://reptile-database.reptarium.cz/',
      desc: 'Basis data taksonomi, sebaran, dan literatur reptil dunia.',
      use: 'Taksonomi reptil'
    }
  ];

  const TAXONOMY_BY_TYPE = {
    Mamalia: {
      sourceId: 'mdd',
      short: 'MDD',
      name: 'Mammal Diversity Database',
      url: 'https://www.mammaldiversity.org/',
      role: 'Taksonomi mamalia'
    },
    Burung: {
      sourceId: 'ioc',
      short: 'IOC',
      name: 'IOC World Bird List',
      url: 'https://www.worldbirdnames.org/',
      role: 'Taksonomi burung'
    },
    Reptil: {
      sourceId: 'reptile-db',
      short: 'Reptile DB',
      name: 'The Reptile Database',
      url: 'https://reptile-database.reptarium.cz/',
      role: 'Taksonomi reptil'
    }
  };

  /* Kredit yang tercatat pada metadata EXIF/IPTC berkas gambar (bukan klaim lisensi). */
  const KNOWN_PHOTO_CREDITS = {
    'assets/images/bekantan.jpg': { credit: 'DavidDennisPhotos.com', basis: 'Metadata hak cipta pada berkas gambar' },
    'assets/images/enggang.jpg': { credit: 'JPBennett', basis: 'Metadata hak cipta pada berkas gambar' },
    'assets/images/kasuari.jpg': { credit: 'G.Winterflood', basis: 'Metadata hak cipta pada berkas gambar' },
    'assets/images/macan-tutul-jawa.jpg': { credit: 'Jessy C.E', basis: 'Metadata hak cipta pada berkas gambar' },
    'assets/images/maleo.jpg': { credit: 'ARECA VESTIARIA', basis: 'Metadata hak cipta pada berkas gambar' }
  };

  const PHOTO_LICENSE_NOTE = 'Lisensi penggunaan ulang belum terverifikasi.';
  const PHOTO_UNKNOWN_NOTE = 'Kredit fotografer belum tercatat di arsip demo.';

  const DATA_NOTE_SHORT = 'Status mengikuti kerangka IUCN Red List yang disederhanakan untuk edukasi. Angka populasi & tren bersifat indikatif, bukan kutipan penilaian terbaru.';
  const DATA_NOTE_LONG = 'Kategori status konservasi di situs ini mengikuti kerangka IUCN Red List (Kritis ≈ Critically Endangered, Terancam ≈ Endangered, Rentan ≈ Vulnerable) yang disederhanakan untuk tujuan edukasi. Angka populasi, tren, dan tahun data bersifat indikatif — bukan kutipan sensus atau penilaian terbaru. Selalu rujuk IUCN Red List, CITES Species+, dan Ditjen KSDAE untuk data resmi.';

  function photoCreditFor(imagePath) {
    const known = KNOWN_PHOTO_CREDITS[imagePath];
    if (known) {
      return {
        known: true,
        credit: known.credit,
        basis: known.basis,
        short: 'Foto: © ' + known.credit,
        note: 'Kredit foto: © ' + known.credit + ' (' + known.basis + '). ' + PHOTO_LICENSE_NOTE
      };
    }
    return {
      known: false,
      credit: null,
      basis: null,
      short: 'Kredit foto belum tercatat',
      note: 'Kredit foto: ' + PHOTO_UNKNOWN_NOTE + ' ' + PHOTO_LICENSE_NOTE
    };
  }

  function referencesFor(animal) {
    const latin = animal.latin;
    const taxa = TAXONOMY_BY_TYPE[animal.type] || {
      sourceId: 'taxonomy',
      short: 'Taksonomi',
      name: 'Basis data taksonomi',
      url: 'https://www.catalogueoflife.org/',
      role: 'Taksonomi'
    };
    return [
      {
        id: 'iucn',
        role: 'Status konservasi',
        short: 'IUCN',
        name: 'IUCN Red List',
        detail: 'Cari penilaian terbaru untuk ' + latin + '.',
        url: 'https://www.iucnredlist.org/'
      },
      {
        id: 'cites',
        role: 'Perdagangan internasional',
        short: 'CITES Species+',
        name: 'CITES Species+',
        detail: 'Periksa Appendiks CITES untuk ' + latin + '.',
        url: 'https://speciesplus.net/species'
      },
      {
        id: 'klhk',
        role: 'Perlindungan nasional',
        short: 'KLHK KSDAE',
        name: 'Ditjen KSDAE — KLHK',
        detail: 'Status jenis dilindungi dan kawasan konservasi di Indonesia.',
        url: 'https://ksdae.menlhk.go.id/'
      },
      {
        id: taxa.sourceId,
        role: taxa.role,
        short: taxa.short || 'Taksonomi',
        name: taxa.name,
        detail: 'Verifikasi nama ilmiah dan klasifikasi ' + latin + '.',
        url: taxa.url
      },
      {
        id: 'scholar',
        role: 'Literatur ilmiah',
        short: 'Google Scholar',
        name: 'Google Scholar',
        detail: 'Telusuri publikasi ilmiah untuk “' + latin + '”.',
        url: 'https://scholar.google.com/scholar?q=' + encodeURIComponent('"' + latin + '"')
      }
    ];
  }

  /* Tahun estimasi hanya dilaporkan bila tercantum di data populasi. */
  function populationEstimateFor(animal) {
    const text = animal && animal.population ? String(animal.population) : '';
    const match = text.match(/\b(19|20)\d{2}\b/);
    if (match) {
      return {
        year: match[0],
        label: 'Estimasi tahun ' + match[0] + ' · angka indikatif'
      };
    }
    return {
      year: null,
      label: 'Angka indikatif · tahun data belum tercantum'
    };
  }

  window.NFReferences = {
    editorial: EDITORIAL,
    coreSources: CORE_SOURCES,
    taxonomyByType: TAXONOMY_BY_TYPE,
    photoCredits: KNOWN_PHOTO_CREDITS,
    photoLicenseNote: PHOTO_LICENSE_NOTE,
    dataNoteShort: DATA_NOTE_SHORT,
    dataNoteLong: DATA_NOTE_LONG,
    photoCreditFor: photoCreditFor,
    referencesFor: referencesFor,
    populationEstimateFor: populationEstimateFor
  };
})();
