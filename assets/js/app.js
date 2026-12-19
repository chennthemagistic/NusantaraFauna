/* ==========================================================================
   NusantaraFauna — app.js
   Header, pencarian global, modal, dan pengontrol tiap halaman.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.NFData || {};
  const REFERENCES = window.NFReferences || {};
  const ANIMALS = DATA.animals || [];
  const REGIONS = DATA.regions || [];
  const MAP_REGIONS = DATA.mapRegions || {};
  const PROGRAM_LIST = DATA.conservationPrograms || [];
  const DONATION_PROGRAMS = DATA.donationPrograms || [];
  const GEO = window.NFGeo || {};
  const ECOSYSTEMS = GEO.ecosystems || {};
  const REGION_PROFILES = GEO.regionProfiles || {};
  const ANIMAL_ECOSYSTEMS = GEO.animalEcosystems || {};
  const PROGRAM_GEO = GEO.programGeo || {};

  const REGION_TO_MAP = {
    'Sumatra': 'sumatra',
    'Jawa': 'jawa',
    'Kalimantan': 'kalimantan',
    'Sulawesi': 'sulawesi',
    'Nusa Tenggara': 'nusatenggara',
    'Papua': 'papua'
  };
  const STATUS_WEIGHT = { 'Kritis': 0, 'Terancam': 1, 'Rentan': 2 };
  const SORT_LABELS = { 'default': 'Pilihan kurator', 'name': 'Nama (A–Z)', 'status': 'Status keterancaman' };
  const ANIMAL_TYPES = ['Mamalia', 'Burung', 'Reptil'];
  const TYPE_CLASS = { 'Mamalia': 'mamalia', 'Burung': 'burung', 'Reptil': 'reptil' };
  const TREND_META = {
    'Menurun': { cls: 'is-down', icon: 'chevron-down' },
    'Meningkat': { cls: 'is-up', icon: 'arrow-up-right' },
    'Stabil': { cls: 'is-stable', icon: 'arrow-right' },
    'Tidak diketahui': { cls: 'is-unknown', icon: 'info' }
  };
  const ANIMAL_BY_ID = {};
  ANIMALS.forEach(function (animal) { ANIMAL_BY_ID[animal.id] = animal; });

  /* ——— Utilitas ——— */
  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  let closeMobileMenu = null;

  function isRendered(el) {
    return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function normalize(value) {
    return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function statusBadgeClass(status) {
    if (status === 'Kritis') return 'badge-critical';
    if (status === 'Terancam') return 'badge-amber';
    return 'badge-protected';
  }

  function iconHtml() {
    return '';
  }

  function typeClass(type) {
    return TYPE_CLASS[type] || 'mamalia';
  }

  function typeChipHtml(type, extraClass) {
    if (!type) return '';
    return '<span class="type-chip type-' + typeClass(type) + (extraClass ? ' ' + extraClass : '') + '"><span class="type-dot" aria-hidden="true"></span>' + escapeHtml(type) + '</span>';
  }

  function regionAnimals(key) {
    const region = MAP_REGIONS[key];
    if (!region) return [];
    return (region.species || []).map(function (sp) {
      if (typeof sp === 'string') return ANIMAL_BY_ID[sp] || null;
      return sp && sp.id ? (ANIMAL_BY_ID[sp.id] || null) : sp;
    }).filter(Boolean);
  }

  function getModalRoot() { return $('#modal-root') || document.body; }

  /* ======================================================================
     MODAL — animal, program konservasi, info (Tentang Kami / Kontak)
     ====================================================================== */
  const modalState = { current: null, lastFocus: null };

  function getFocusable(modal) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openModal(modal, trigger) {
    if (!modal) return;
    const wasOpen = modalState.current === modal && !modal.hidden;
    if (modalState.current && modalState.current !== modal) {
      closeModal(modalState.current, true);
    }
    /* Saat berpindah konten di modal yang sama (mis. spesies serupa),
       pertahankan elemen pemicu awal agar fokus kembali dengan benar. */
    if (!wasOpen) modalState.lastFocus = trigger || document.activeElement;
    if (closeMobileMenu) closeMobileMenu();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalState.current = modal;
    const dialog = $('.modal-dialog', modal) || modal;
    if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
    window.requestAnimationFrame(function () {
      if (modalState.current !== modal) return;
      const focusTarget = $('.modal-close', modal) || dialog;
      focusTarget.focus({ preventScroll: true });
    });
  }

  function closeModal(modal, skipRestore) {
    if (!modal) return;
    modal.hidden = true;
    if (modalState.current === modal) modalState.current = null;
    if (!modalState.current) document.body.classList.remove('modal-open');
    if (!skipRestore) {
      const target = modalState.lastFocus;
      modalState.lastFocus = null;
      if (target && typeof target.focus === 'function' && document.contains(target)) {
        if (isRendered(target)) target.focus({ preventScroll: true });
        else {
          const fallback = $('#menu-toggle');
          if (isRendered(fallback)) fallback.focus({ preventScroll: true });
        }
      }
    }
  }

  /* ——— Modal detail satwa ——— */
  function relatedAnimals(animal) {
    const family = animal.taxonomy && animal.taxonomy.family;
    return ANIMALS.filter(function (a) { return a.id !== animal.id; })
      .map(function (a) {
        let score = 0;
        if (family && a.taxonomy && a.taxonomy.family === family) score += 6;
        if (a.type === animal.type) score += 3;
        if (a.region === animal.region) score += 2;
        return { animal: a, score: score };
      })
      .sort(function (a, b) {
        return b.score - a.score || a.animal.name.localeCompare(b.animal.name, 'id');
      })
      .slice(0, 3)
      .map(function (entry) { return entry.animal; });
  }

  function ensureAnimalModal() {
    let modal = $('#animal-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'animal-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="modal-backdrop" data-modal-close></div>' +
      '<div class="modal-dialog animal-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="animal-modal-title">' +
        '<button class="modal-close" type="button" aria-label="Tutup detail satwa" data-modal-close><span aria-hidden="true">Tutup</span></button>' +
        '<div class="animal-modal-grid">' +
          '<figure class="animal-modal-media">' +
            '<img class="animal-modal-img-bg" id="animal-modal-img-bg" src="" alt="" aria-hidden="true">' +
            '<span class="animal-modal-media-shade" aria-hidden="true"></span>' +
            '<img class="animal-modal-img-main" id="animal-modal-img" src="" alt="">' +
            '<figcaption class="animal-modal-photo-credit" id="animal-modal-photo-credit"></figcaption>' +
          '</figure>' +
          '<div class="animal-modal-body">' +
            '<p class="modal-eyebrow">' + iconHtml('map-pin') + '<span id="animal-modal-eyebrow"></span></p>' +
            '<h2 class="modal-title" id="animal-modal-title"></h2>' +
            '<p class="modal-latin" id="animal-modal-latin"></p>' +
            '<div class="modal-badge-row">' +
              '<span class="badge" id="animal-modal-badge"></span>' +
              '<span id="animal-modal-type"></span>' +
              '<span class="modal-region-chip">' + iconHtml('map') + '<span id="animal-modal-region"></span></span>' +
            '</div>' +
            '<p class="modal-desc" id="animal-modal-desc"></p>' +
            '<div class="modal-facts">' +
              '<div class="modal-fact"><div class="modal-fact-label">' + iconHtml('trees') + 'Habitat</div><div class="modal-fact-value" id="animal-modal-habitat"></div></div>' +
              '<div class="modal-fact"><div class="modal-fact-label">' + iconHtml('users') + 'Populasi (estimasi)</div><div class="modal-fact-value" id="animal-modal-population"></div><div class="modal-fact-note" id="animal-modal-population-note"></div></div>' +
              '<div class="modal-fact"><div class="modal-fact-label">' + iconHtml('leaf') + 'Makanan</div><div class="modal-fact-value" id="animal-modal-diet"></div></div>' +
              '<div class="modal-fact"><div class="modal-fact-label">' + iconHtml('ruler') + 'Ukuran</div><div class="modal-fact-value" id="animal-modal-size"></div></div>' +
            '</div>' +
            '<div class="fact-box">' + iconHtml('info') + '<p><strong>Fakta unik:</strong> <span id="animal-modal-fact"></span></p></div>' +
            '<section class="modal-section">' +
              '<h3 class="modal-section-title">' + iconHtml('compass') + 'Klasifikasi Ilmiah</h3>' +
              '<div class="taxonomy-row" id="animal-modal-taxonomy"></div>' +
            '</section>' +
            '<section class="modal-section">' +
              '<h3 class="modal-section-title">' + iconHtml('map-pin') + 'Sebaran &amp; Umur</h3>' +
              '<p class="modal-section-text" id="animal-modal-distribution"></p>' +
              '<p class="modal-lifespan">' + iconHtml('clock') + '<span id="animal-modal-lifespan"></span></p>' +
              '<div class="modal-geo-links" id="animal-modal-geo">' +
                '<a class="modal-geo-link" id="animal-modal-geo-region" href="peta-habitat.html#profil-wilayah">' +
                  iconHtml('map-pin') +
                  '<span class="modal-geo-link-text"><small>Profil wilayah</small><span id="animal-modal-geo-region-label"></span></span>' +
                  iconHtml('arrow-right') +
                '</a>' +
                '<a class="modal-geo-link" id="animal-modal-geo-eco" href="ekosistem.html">' +
                  iconHtml('leaf') +
                  '<span class="modal-geo-link-text"><small>Ekosistem</small><span id="animal-modal-geo-eco-label"></span></span>' +
                  iconHtml('arrow-right') +
                '</a>' +
                '<p class="modal-geo-more" id="animal-modal-geo-more" hidden></p>' +
              '</div>' +
            '</section>' +
            '<section class="modal-section">' +
              '<h3 class="modal-section-title">' + iconHtml('paw') + 'Perilaku &amp; Reproduksi</h3>' +
              '<p class="modal-section-text" id="animal-modal-behavior"></p>' +
            '</section>' +
            '<section class="modal-section">' +
              '<h3 class="modal-section-title">' + iconHtml('alert-triangle') + 'Ancaman &amp; Tren Populasi</h3>' +
              '<p class="modal-section-text" id="animal-modal-threats"></p>' +
              '<p class="trend-pill" id="animal-modal-trend"></p>' +
            '</section>' +
            '<section class="modal-section">' +
              '<h3 class="modal-section-title">' + iconHtml('shield') + 'Upaya Konservasi</h3>' +
              '<p class="modal-section-text" id="animal-modal-conservation"></p>' +
              '<a class="modal-program-link" id="animal-modal-program" href="konservasi.html" hidden>' +
                iconHtml('sprout') +
                '<span class="modal-program-link-text"><small>Program terkait</small><span id="animal-modal-program-title"></span></span>' +
                iconHtml('arrow-right') +
              '</a>' +
            '</section>' +
            '<section class="modal-section" id="animal-modal-related-wrap">' +
              '<h3 class="modal-section-title">' + iconHtml('paw') + 'Spesies Serupa</h3>' +
              '<div class="modal-related-grid" id="animal-modal-related"></div>' +
            '</section>' +
            '<section class="modal-section" id="animal-modal-refs-section">' +
              '<h3 class="modal-section-title">' + iconHtml('verified') + 'Rujukan &amp; Kredibilitas</h3>' +
              '<p class="modal-editorial" id="animal-modal-editorial"></p>' +
              '<div class="animal-refs-grid" id="animal-modal-refs"></div>' +
              '<div class="ref-note">' + iconHtml('alert-triangle') + '<p id="animal-modal-data-note"></p></div>' +
              '<p class="modal-photo-credit" id="animal-modal-photo-credit-note"></p>' +
              '<a class="text-link modal-method-link" href="metodologi.html">Baca metodologi &amp; sumber lengkap ' + iconHtml('arrow-right') + '</a>' +
            '</section>' +
            '<div class="modal-actions">' +
              '<a class="btn btn-accent" id="animal-modal-donate" href="donasi.html">Dukung Pelestariannya ' + iconHtml('arrow-right') + '</a>' +
              '<a class="btn btn-outline" id="animal-modal-map" href="peta-habitat.html">Lihat di Peta Habitat</a>' +
            '</div>' +
            '<p class="modal-hint">Situs edukasi/demo: data dapat berbeda dari penilaian resmi terbaru. Periksa rujukan di atas sebelum mengutip.</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    getModalRoot().appendChild(modal);
    return modal;
  }

  function donationForAnimal(animal) {
    if (animal.id === 'harimau-sumatra') return 'tiger';
    if (animal.region === 'Kalimantan') return 'kalimantan';
    return 'darurat';
  }

  function openAnimalModal(id, trigger) {
    const animal = ANIMALS.find(function (a) { return a.id === id; });
    if (!animal) return;
    const modal = ensureAnimalModal();

    const img = $('#animal-modal-img', modal);
    img.src = animal.image;
    img.alt = 'Potret ' + animal.name + ' (' + animal.latin + ') di habitat aslinya';
    img.style.objectPosition = 'center';
    const imgBg = $('#animal-modal-img-bg', modal);
    if (imgBg) {
      imgBg.src = animal.image;
      imgBg.style.objectPosition = animal.position || 'center';
    }

    $('#animal-modal-eyebrow', modal).textContent = (animal.type ? animal.type + ' ' : 'Satwa ') + 'Endemik Indonesia';
    $('#animal-modal-title', modal).textContent = animal.name;
    $('#animal-modal-latin', modal).textContent = animal.latin;

    const badge = $('#animal-modal-badge', modal);
    badge.className = 'badge ' + statusBadgeClass(animal.status);
    badge.textContent = animal.status;

    const typeHost = $('#animal-modal-type', modal);
    if (typeHost) typeHost.innerHTML = typeChipHtml(animal.type, 'type-chip-lg');

    $('#animal-modal-region', modal).textContent = 'Endemik ' + animal.region;
    $('#animal-modal-desc', modal).textContent = animal.desc;
    $('#animal-modal-habitat', modal).textContent = animal.habitat;
    $('#animal-modal-population', modal).textContent = animal.population;
    const popNote = $('#animal-modal-population-note', modal);
    if (popNote) {
      const estimate = typeof REFERENCES.populationEstimateFor === 'function'
        ? REFERENCES.populationEstimateFor(animal)
        : { label: 'Angka indikatif · tahun data belum tercantum' };
      popNote.textContent = estimate.label;
    }
    $('#animal-modal-diet', modal).textContent = animal.diet;
    const sizeEl = $('#animal-modal-size', modal);
    if (sizeEl) sizeEl.textContent = animal.size || 'Data belum tersedia';
    $('#animal-modal-fact', modal).textContent = animal.fact;

    /* Profil mendalam: klasifikasi, sebaran, perilaku, ancaman, konservasi */
    const tax = animal.taxonomy || {};
    const taxEl = $('#animal-modal-taxonomy', modal);
    if (taxEl) {
      taxEl.innerHTML = [
        { label: 'Kelas', value: tax.class },
        { label: 'Ordo', value: tax.order },
        { label: 'Famili', value: tax.family }
      ].map(function (item) {
        return '<div class="taxonomy-item"><span class="taxonomy-label">' + item.label + '</span><span class="taxonomy-value">' + escapeHtml(item.value || '—') + '</span></div>';
      }).join('');
    }
    $('#animal-modal-distribution', modal).textContent = animal.distribution || 'Data sebaran belum tersedia.';
    $('#animal-modal-lifespan', modal).textContent = 'Umur harapan hidup: ' + (animal.lifespan || 'belum diketahui');
    $('#animal-modal-behavior', modal).textContent = animal.behavior || 'Data perilaku belum tersedia.';
    $('#animal-modal-threats', modal).textContent = animal.threats || 'Data ancaman belum tersedia.';
    $('#animal-modal-conservation', modal).textContent = animal.conservation || 'Data upaya konservasi belum tersedia.';

    const trendEl = $('#animal-modal-trend', modal);
    if (trendEl) {
      const trendKey = TREND_META[animal.trend] ? animal.trend : 'Tidak diketahui';
      const trendMeta = TREND_META[trendKey];
      trendEl.className = 'trend-pill ' + trendMeta.cls;
      trendEl.innerHTML = iconHtml(trendMeta.icon) + '<span>Tren populasi: <strong>' + escapeHtml(trendKey) + '</strong></span>';
    }

    const programEl = $('#animal-modal-program', modal);
    const relatedProgram = animal.program
      ? PROGRAM_LIST.find(function (p) { return p.id === animal.program; })
      : null;
    if (programEl) {
      if (relatedProgram) {
        programEl.hidden = false;
        programEl.href = 'konservasi.html?program=' + encodeURIComponent(relatedProgram.id);
        const programTitleEl = $('#animal-modal-program-title', modal);
        if (programTitleEl) programTitleEl.textContent = relatedProgram.title;
      } else {
        programEl.hidden = true;
      }
    }

    const relatedWrap = $('#animal-modal-related-wrap', modal);
    const relatedHost = $('#animal-modal-related', modal);
    const related = relatedAnimals(animal);
    if (relatedWrap && relatedHost) {
      if (related.length) {
        relatedWrap.hidden = false;
        relatedHost.innerHTML = related.map(function (item) {
          return '<button class="modal-related-card" type="button" data-animal-modal="' + escapeHtml(item.id) + '" aria-label="Lihat profil ' + escapeHtml(item.name) + '">' +
            '<img src="' + escapeHtml(item.image) + '" alt="" loading="lazy" style="object-position:' + escapeHtml(item.position || 'center') + '">' +
            '<span class="modal-related-body">' +
              '<span class="modal-related-name">' + escapeHtml(item.name) + '</span>' +
              '<span class="modal-related-latin">' + escapeHtml(item.latin) + '</span>' +
            '</span>' +
          '</button>';
        }).join('');
      } else {
        relatedWrap.hidden = true;
      }
    }

    /* Kredit foto (dari metadata berkas) */
    const photoCredit = typeof REFERENCES.photoCreditFor === 'function'
      ? REFERENCES.photoCreditFor(animal.image)
      : { short: 'Kredit foto belum tercatat', note: 'Kredit foto belum tercatat di arsip demo.' };
    const creditOverlay = $('#animal-modal-photo-credit', modal);
    if (creditOverlay) creditOverlay.textContent = photoCredit.short;
    const creditNote = $('#animal-modal-photo-credit-note', modal);
    if (creditNote) creditNote.textContent = photoCredit.note;

    /* Rujukan & metadata editorial */
    const editorial = REFERENCES.editorial || {};
    const editorialEl = $('#animal-modal-editorial', modal);
    if (editorialEl) {
      editorialEl.innerHTML = 'Disusun oleh <strong>' + escapeHtml(editorial.author || 'Tim Editorial NusantaraFauna') + '</strong>' +
        ' · Ditinjau <strong>' + escapeHtml(editorial.updated || '—') + '</strong>' +
        ' · Versi ' + escapeHtml(editorial.version || '—');
    }
    const refsHost = $('#animal-modal-refs', modal);
    const refsSection = $('#animal-modal-refs-section', modal);
    const refs = typeof REFERENCES.referencesFor === 'function' ? REFERENCES.referencesFor(animal) : [];
    if (refsHost && refsSection) {
      if (refs.length) {
        refsHost.innerHTML = refs.map(function (ref) {
          return '<a class="ref-card" href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="ref-card-top"><span class="ref-card-role">' + escapeHtml(ref.role) + '</span>' + iconHtml('arrow-up-right') + '</span>' +
            '<span class="ref-card-name">' + escapeHtml(ref.name) + '</span>' +
            '<span class="ref-card-detail">' + escapeHtml(ref.detail) + '</span>' +
          '</a>';
        }).join('');
      } else {
        refsSection.hidden = true;
      }
    }
    const dataNoteEl = $('#animal-modal-data-note', modal);
    if (dataNoteEl) {
      dataNoteEl.textContent = REFERENCES.dataNoteShort || 'Status mengikuti kerangka IUCN Red List yang disederhanakan untuk edukasi. Angka populasi & tren bersifat indikatif.';
    }

    $('#animal-modal-donate', modal).href = 'donasi.html?program=' + encodeURIComponent(donationForAnimal(animal));
    const mapKey = REGION_TO_MAP[animal.region];
    $('#animal-modal-map', modal).href = mapKey ? 'peta-habitat.html?region=' + encodeURIComponent(mapKey) : 'peta-habitat.html';

    /* Tautan silang ke profil wilayah & panduan ekosistem */
    const profile = mapKey ? REGION_PROFILES[mapKey] : null;
    const geoRegionLink = $('#animal-modal-geo-region', modal);
    if (geoRegionLink) {
      if (profile) {
        geoRegionLink.hidden = false;
        geoRegionLink.href = 'peta-habitat.html?region=' + encodeURIComponent(mapKey) + '#profil-wilayah';
        geoRegionLink.setAttribute('aria-label', 'Buka profil wilayah ' + profile.islandName + ' di Peta Habitat');
        const regionLabelEl = $('#animal-modal-geo-region-label', modal);
        if (regionLabelEl) regionLabelEl.textContent = profile.islandName;
      } else {
        geoRegionLink.hidden = true;
      }
    }
    const ecoKeys = (ANIMAL_ECOSYSTEMS[animal.id] || []).filter(function (key) { return !!ECOSYSTEMS[key]; });
    const geoEcoLink = $('#animal-modal-geo-eco', modal);
    if (geoEcoLink) {
      if (ecoKeys.length) {
        const primaryEco = ECOSYSTEMS[ecoKeys[0]];
        geoEcoLink.hidden = false;
        geoEcoLink.href = 'ekosistem.html#' + encodeURIComponent(primaryEco.key);
        geoEcoLink.setAttribute('aria-label', 'Buka panduan ekosistem ' + primaryEco.label + ' di halaman Ekosistem');
        const ecoLabelEl = $('#animal-modal-geo-eco-label', modal);
        if (ecoLabelEl) ecoLabelEl.textContent = primaryEco.label;
      } else {
        geoEcoLink.hidden = true;
      }
    }
    const geoMore = $('#animal-modal-geo-more', modal);
    if (geoMore) {
      const extras = ecoKeys.slice(1).map(function (key) { return ECOSYSTEMS[key]; });
      if (extras.length) {
        geoMore.hidden = false;
        geoMore.innerHTML = '<span>Juga mendiami:</span> ' + extras.map(function (eco) {
          return '<a class="modal-geo-more-link" href="ekosistem.html#' + encodeURIComponent(eco.key) + '">' + escapeHtml(eco.label) + '</a>';
        }).join('<span class="modal-geo-sep" aria-hidden="true"> · </span>');
      } else {
        geoMore.hidden = true;
        geoMore.innerHTML = '';
      }
    }

    const dialog = $('.modal-dialog', modal);
    if (dialog) dialog.scrollTop = 0;
    const modalBody = $('.animal-modal-body', modal);
    if (modalBody) modalBody.scrollTop = 0;
    openModal(modal, trigger);
  }

  /* ——— Modal program konservasi ——— */
  function openProgramModal(id, trigger) {
    const program = PROGRAM_LIST.find(function (p) { return p.id === id; });
    if (!program) return;

    let modal = $('#program-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal';
      modal.id = 'program-modal';
      modal.hidden = true;
      getModalRoot().appendChild(modal);
    }
    const barClass = program.bar === 'accent' ? 'accent' : 'primary';
    const impacts = (program.impacts || []).map(function (text) {
      return '<li>' + iconHtml('check') + '<span>' + escapeHtml(text) + '</span></li>';
    }).join('');
    const methods = (program.methods || []).map(function (method) {
      return '<div class="program-method-card">' +
        '<strong class="program-method-title">' + escapeHtml(method.title) + '</strong>' +
        '<span class="program-method-desc">' + escapeHtml(method.desc) + '</span>' +
      '</div>';
    }).join('');
    const methodsHtml = methods
      ? '<section class="program-detail program-methods" aria-labelledby="program-methods-title">' +
          '<h3 class="program-detail-title" id="program-methods-title">' + iconHtml('compass') + 'Cara kerja di lapangan</h3>' +
          '<div class="program-method-grid">' + methods + '</div>' +
        '</section>'
      : '';
    const people = (program.people || []).map(function (person) {
      return '<li class="program-people-item">' +
        '<strong class="program-people-role">' + escapeHtml(person.role) + '</strong>' +
        '<span class="program-people-desc">' + escapeHtml(person.desc) + '</span>' +
      '</li>';
    }).join('');
    const peopleHtml = people
      ? '<section class="program-detail program-people" aria-labelledby="program-people-title">' +
          '<h3 class="program-detail-title" id="program-people-title">' + iconHtml('users') + 'Warga &amp; mitra di lapangan</h3>' +
          '<ul class="program-people-list">' + people + '</ul>' +
        '</section>'
      : '';
    const challenges = (program.challenges || []).map(function (text) {
      return '<li>' + iconHtml('alert-triangle') + '<span>' + escapeHtml(text) + '</span></li>';
    }).join('');
    const challengesHtml = challenges
      ? '<section class="program-detail program-challenges" aria-labelledby="program-challenges-title">' +
          '<h3 class="program-detail-title" id="program-challenges-title">' + iconHtml('info') + 'Yang masih menantang</h3>' +
          '<ul class="program-challenge-list">' + challenges + '</ul>' +
        '</section>'
      : '';
    const progressNoteHtml = program.progressNote
      ? '<p class="program-progress-basis">' + iconHtml('info') + '<span><strong>Cara membaca angka ini:</strong> ' + escapeHtml(program.progressNote) + '</span></p>'
      : '';
    const relatedSpecies = ANIMALS.filter(function (animal) { return animal.program === program.id; });
    const speciesHtml = relatedSpecies.length
      ? '<div class="program-species-links">' +
          '<p class="program-species-title">' + iconHtml('paw') + 'Spesies yang terkait dengan program ini</p>' +
          '<div class="program-species-list">' + relatedSpecies.map(function (animal) {
            return '<a class="program-species-chip" href="index.html?animal=' + encodeURIComponent(animal.id) + '">' + escapeHtml(animal.name) + '</a>';
          }).join('') + '</div>' +
        '</div>'
      : '';

    /* Kaitan program → profil wilayah & panduan ekosistem */
    const programGeo = PROGRAM_GEO[program.id];
    const geoCards = [];
    if (programGeo) {
      const profile = REGION_PROFILES[programGeo.region];
      if (profile) {
        geoCards.push('<a class="program-geo-card" href="peta-habitat.html?region=' + encodeURIComponent(profile.key) + '#profil-wilayah" data-geo-region="' + escapeHtml(profile.key) + '">' +
          iconHtml('map-pin') +
          '<span class="program-geo-text"><small>Profil wilayah</small><strong>' + escapeHtml(profile.islandName) + '</strong></span>' +
          iconHtml('arrow-right') +
        '</a>');
      }
      (programGeo.ecosystems || []).forEach(function (ecoKey) {
        const eco = ECOSYSTEMS[ecoKey];
        if (!eco) return;
        geoCards.push('<a class="program-geo-card" href="ekosistem.html#' + encodeURIComponent(eco.key) + '" data-geo-ecosystem="' + escapeHtml(eco.key) + '">' +
          iconHtml('leaf') +
          '<span class="program-geo-text"><small>Ekosistem</small><strong>' + escapeHtml(eco.label) + '</strong></span>' +
          iconHtml('arrow-right') +
        '</a>');
      });
    }
    const geoHtml = geoCards.length
      ? '<div class="program-geo-links">' +
          '<p class="program-geo-title">' + iconHtml('compass') + 'Wilayah &amp; ekosistem terkait</p>' +
          '<div class="program-geo-grid">' + geoCards.join('') + '</div>' +
        '</div>'
      : '';

    modal.innerHTML =
      '<div class="modal-backdrop" data-modal-close></div>' +
      '<div class="modal-dialog program-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="program-modal-title">' +
        '<button class="modal-close" type="button" aria-label="Tutup detail program" data-modal-close><span aria-hidden="true">Tutup</span></button>' +
        '<div class="program-modal-media">' +
          '<img src="' + escapeHtml(program.image) + '" alt="' + escapeHtml(program.imageAlt || program.title) + '">' +
          '<span class="program-tag ' + escapeHtml(program.tagTone) + '">' + escapeHtml(program.tag) + '</span>' +
        '</div>' +
        '<div class="program-modal-body">' +
          '<p class="modal-eyebrow">' + iconHtml('sprout') + 'Program Konservasi Unggulan</p>' +
          '<h2 class="modal-title" id="program-modal-title">' + escapeHtml(program.title) + '</h2>' +
          '<p class="modal-desc">' + escapeHtml(program.long) + '</p>' +
          '<div class="program-stat-grid">' +
            '<div class="program-stat"><span>Lokasi</span><strong>' + escapeHtml(program.location) + '</strong></div>' +
            '<div class="program-stat"><span>Fokus</span><strong>' + escapeHtml(program.focus) + '</strong></div>' +
            '<div class="program-stat"><span>Target</span><strong>' + escapeHtml(program.target) + '</strong></div>' +
          '</div>' +
          '<div class="program-impact">' +
            '<h3 class="program-impact-title">Capaian &amp; Dampak — ' + escapeHtml(program.period) + '</h3>' +
            '<ul class="program-impact-list">' + impacts + '</ul>' +
          '</div>' +
          methodsHtml +
          peopleHtml +
          '<div class="program-modal-progress">' +
            '<div class="progress-row"><span>Progres Target</span><strong>' + program.progress + '%</strong></div>' +
            '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + program.progress + '" aria-label="Progres ' + escapeHtml(program.title) + '">' +
              '<div class="progress-fill ' + barClass + '" style="width:' + program.progress + '%"></div>' +
            '</div>' +
            progressNoteHtml +
          '</div>' +
          challengesHtml +
          speciesHtml +
          geoHtml +
          '<div class="modal-actions">' +
            '<a class="btn btn-accent" href="donasi.html?program=' + encodeURIComponent(program.donation) + '">Dukung Program Ini ' + iconHtml('arrow-right') + '</a>' +
            '<button class="btn btn-outline" type="button" data-modal-close>Tutup</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    const programDialog = $('.program-modal-dialog', modal);
    if (programDialog) programDialog.scrollTop = 0;
    openModal(modal, trigger);
  }

  /* ——— Modal info (footer) ——— */
  const INFO_MODALS = {
    about: {
      icon: 'leaf',
      title: 'Tentang NusantaraFauna',
      text: 'NusantaraFauna adalah ensiklopedia digital dan platform konservasi independen yang didedikasikan untuk satwa endemik Indonesia. Kami percaya bahwa pengetahuan yang mudah diakses adalah langkah pertama menuju perlindungan yang nyata.',
      items: [
        { icon: 'compass', html: '<strong>Ensiklopedia terkurasi:</strong> profil, habitat, dan status konservasi 60 satwa endemik dari Sumatra hingga Papua.' },
        { icon: 'verified', html: '<strong>Transparan &amp; dapat ditelusuri:</strong> rujukan per spesies, metadata editorial, kredit foto, dan disclaimer data tersedia di halaman <a href="metodologi.html">Metodologi &amp; Sumber</a>.' },
        { icon: 'shield', html: '<strong>Kanal donasi transparan:</strong> target alokasi 80% lapangan &amp; habitat, 12% riset &amp; edukasi, 8% operasional — rincian dan status mode demo dijelaskan di halaman <a href="donasi.html">Donasi</a>.' },
        { icon: 'users', html: '<strong>Kolaborasi lintas pihak:</strong> bersama masyarakat lokal, peneliti, jagawana, dan relawan di seluruh kepulauan.' }
      ],
      actions: [
        { label: 'Jelajahi Satwa', href: 'index.html', style: 'btn-accent' },
        { label: 'Metodologi & Sumber', href: 'metodologi.html', style: 'btn-outline' },
        { label: 'Tutup', close: true, style: 'btn-outline' }
      ]
    },
    contact: {
      icon: 'mail',
      title: 'Hubungi Kami',
      text: 'Punya pertanyaan tentang data satwa, kemitraan konservasi, atau donasi? Kanal berikut adalah ilustrasi layanan untuk situs demo ini.',
      items: [
        { icon: 'mail', html: '<strong>Surel umum:</strong> <a href="mailto:halo@nusantarafauna.id">halo@nusantarafauna.id</a>' },
        { icon: 'hand-heart', html: '<strong>Layanan donasi:</strong> <a href="mailto:donasi@nusantarafauna.id">donasi@nusantarafauna.id</a>' },
        { icon: 'shield', html: '<strong>Kemitraan &amp; riset:</strong> <a href="mailto:riset@nusantarafauna.id">riset@nusantarafauna.id</a>' },
        { icon: 'clock', html: '<strong>Jam layanan (ilustratif):</strong> Senin–Jumat, 09.00–17.00 WIB' }
      ],
      actions: [
        { label: 'Kirim Email', href: 'mailto:halo@nusantarafauna.id', style: 'btn-accent' },
        { label: 'Tutup', close: true, style: 'btn-outline' }
      ]
    }
  };

  function openInfoModal(kind, trigger) {
    const info = INFO_MODALS[kind];
    if (!info) return;
    let modal = document.getElementById('info-modal-' + kind);
    if (!modal) {
      const items = info.items.map(function (item) {
        return '<li><span>' + item.html + '</span></li>';
      }).join('');
      const actions = info.actions.map(function (action) {
        if (action.close) {
          return '<button class="btn ' + action.style + '" type="button" data-modal-close>' + escapeHtml(action.label) + '</button>';
        }
        return '<a class="btn ' + action.style + '" href="' + escapeHtml(action.href) + '">' + escapeHtml(action.label) + '</a>';
      }).join('');
      modal = document.createElement('div');
      modal.className = 'modal';
      modal.id = 'info-modal-' + kind;
      modal.hidden = true;
      modal.innerHTML =
        '<div class="modal-backdrop" data-modal-close></div>' +
        '<div class="modal-dialog info-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="info-modal-title-' + kind + '">' +
          '<button class="modal-close" type="button" aria-label="Tutup dialog" data-modal-close><span aria-hidden="true">Tutup</span></button>' +
          '<h2 class="info-modal-title" id="info-modal-title-' + kind + '">' + escapeHtml(info.title) + '</h2>' +
          '<p class="info-modal-text">' + escapeHtml(info.text) + '</p>' +
          '<ul class="info-modal-list">' + items + '</ul>' +
          '<div class="info-modal-actions">' + actions + '</div>' +
        '</div>';
      getModalRoot().appendChild(modal);
    }
    openModal(modal, trigger);
  }

  function initGlobalModals() {
    document.addEventListener('click', function (e) {
      const closeTrigger = e.target.closest('[data-modal-close]');
      if (closeTrigger) {
        const modal = closeTrigger.closest('.modal');
        if (modal) closeModal(modal);
        return;
      }

      const infoBtn = e.target.closest('[data-info-modal]');
      if (infoBtn) {
        openInfoModal(infoBtn.getAttribute('data-info-modal'), infoBtn);
        return;
      }

      const programBtn = e.target.closest('[data-program-modal]');
      if (programBtn) {
        openProgramModal(programBtn.getAttribute('data-program-modal'), programBtn);
        return;
      }

      const animalOpener = e.target.closest('[data-animal-modal]');
      if (animalOpener) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        openAnimalModal(animalOpener.getAttribute('data-animal-modal'), animalOpener);
        return;
      }

      const animalLink = e.target.closest('a.animal-card[data-animal], a.island-animal-card[data-animal]');
      if (animalLink) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const page = document.body.dataset.page;
        if (page === 'home' || page === 'map') {
          e.preventDefault();
          openAnimalModal(animalLink.getAttribute('data-animal'), animalLink);
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!modalState.current) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal(modalState.current);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable(modalState.current);
        if (!focusables.length) { e.preventDefault(); return; }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !modalState.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !modalState.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ======================================================================
     HEADER & NAVIGASI SELULER
     ====================================================================== */
  function initHeader() {
    const header = $('#site-header');
    if (!header) return;

    function onScroll() { header.classList.toggle('scrolled', window.scrollY > 6); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = $('#menu-toggle');
    const menu = $('#mobile-menu');
    if (!toggle || !menu) return;
    const menuLabel = $('[data-menu-label]', toggle);

    function setMenu(open, restoreFocus) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      if (menuLabel) menuLabel.textContent = open ? 'Tutup' : 'Menu';
      if (!open && restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(menu.hidden);
    });
    closeMobileMenu = function () { if (!menu.hidden) setMenu(false); };

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden && !modalState.current) setMenu(false, true);
    });

    document.addEventListener('click', function (e) {
      if (!menu.hidden && !header.contains(e.target)) setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && !menu.hidden) setMenu(false);
    });
  }

  /* ======================================================================
     PENCARIAN GLOBAL (header + menu seluler)
     ====================================================================== */
  function searchAnimals(query) {
    const q = normalize(query);
    if (!q) return [];
    return ANIMALS.map(function (animal) {
      const name = normalize(animal.name);
      const latin = normalize(animal.latin);
      const region = normalize(animal.region);
      let score = 0;
      if (name.indexOf(q) === 0) score += 5;
      else if (name.indexOf(q) > -1) score += 4;
      if (latin.indexOf(q) > -1) score += 3;
      if (region.indexOf(q) > -1) score += 1;
      return { animal: animal, score: score };
    }).filter(function (entry) { return entry.score > 0; })
      .sort(function (a, b) { return b.score - a.score || a.animal.name.localeCompare(b.animal.name, 'id'); })
      .slice(0, 6)
      .map(function (entry) { return entry.animal; });
  }

  function initSearch() {
    $$('[data-search]').forEach(function (field) {
      const input = $('.search-input', field);
      const dropdown = $('.search-dropdown', field);
      if (!input || !dropdown) return;

      function close() {
        dropdown.hidden = true;
        dropdown.innerHTML = '';
        input.setAttribute('aria-expanded', 'false');
        input.removeAttribute('aria-activedescendant');
      }

      function open(query) {
        const trimmed = query.trim();
        if (!trimmed) { close(); return; }
        const results = searchAnimals(trimmed);
        let html = '';
        if (results.length) {
          html += '<p class="search-dropdown-title">Saran satwa</p>';
          html += results.map(function (animal) {
            return '<a class="search-suggestion" role="option" aria-selected="false" href="index.html?animal=' + encodeURIComponent(animal.id) + '" data-animal="' + escapeHtml(animal.id) + '">' +
              '<img src="' + encodeURIComponent(animal.image) + '" alt="" loading="lazy" style="object-position:' + escapeHtml(animal.position || 'center') + '">' +
              '<span class="search-suggestion-main">' +
                '<span class="search-suggestion-name">' + escapeHtml(animal.name) + '</span>' +
                '<span class="search-suggestion-latin">' + escapeHtml(animal.latin) + '</span>' +
              '</span>' +
              '<span class="search-suggestion-meta">' +
                '<span class="search-suggestion-region">' + escapeHtml(animal.region) + '</span>' +
                '<span class="badge search-suggestion-badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span>' +
              '</span>' +
            '</a>';
          }).join('');
          html += '<a class="search-suggestion search-suggestion-all" href="index.html?q=' + encodeURIComponent(trimmed) + '" data-search-all>' +
            '<span class="search-suggestion-main">' +
              '<span class="search-suggestion-name">Lihat semua hasil untuk “' + escapeHtml(trimmed) + '”</span>' +
              '<span class="search-suggestion-latin">Telusuri di katalog satwa</span>' +
            '</span>' + iconHtml('arrow-right') +
          '</a>';
        } else {
          html = '<div class="search-empty">' + iconHtml('search') + '<p>Tidak ada satwa yang cocok dengan “' + escapeHtml(trimmed) + '”. Coba nama lain seperti <strong>Komodo</strong>, <strong>Anoa</strong>, atau <strong>Cenderawasih</strong>.</p></div>';
        }
        dropdown.innerHTML = html;
        dropdown.hidden = false;
        input.setAttribute('aria-expanded', 'true');
      }

      function moveFocus(delta) {
        const links = $$('.search-suggestion', dropdown);
        if (!links.length) return;
        const current = links.indexOf(document.activeElement);
        let next;
        if (current === -1) next = delta > 0 ? 0 : links.length - 1;
        else next = (current + delta + links.length) % links.length;
        links[next].focus();
      }

      input.addEventListener('input', function () { open(input.value); });
      input.addEventListener('focus', function () { if (input.value.trim()) open(input.value); });

      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          const query = input.value.trim();
          if (!query) return;
          window.location.href = 'index.html?q=' + encodeURIComponent(query);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (dropdown.hidden) open(input.value);
          moveFocus(1);
        } else if (e.key === 'ArrowUp') {
          if (!dropdown.hidden) { e.preventDefault(); moveFocus(-1); }
        } else if (e.key === 'Escape') {
          if (!dropdown.hidden) { e.preventDefault(); close(); }
        }
      });

      dropdown.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); moveFocus(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); moveFocus(-1); }
        else if (e.key === 'Escape') { e.preventDefault(); close(); input.focus(); }
        else if (e.key === 'Tab') {
          window.setTimeout(function () { if (!field.contains(document.activeElement)) close(); }, 0);
        }
      });

      // Pertahankan fokus pada input saat mengeklik saran dengan mouse.
      dropdown.addEventListener('mousedown', function (e) {
        if (e.target.closest('.search-suggestion')) e.preventDefault();
      });

      dropdown.addEventListener('click', function (e) {
        const allLink = e.target.closest('[data-search-all]');
        if (allLink) {
          const query = input.value.trim();
          if (query) allLink.href = 'index.html?q=' + encodeURIComponent(query);
          if (document.body.dataset.page === 'home' && query) {
            e.preventDefault();
            window.location.href = allLink.href;
          }
          return;
        }
        const suggestion = e.target.closest('.search-suggestion[data-animal]');
        if (!suggestion) return;
        if (document.body.dataset.page === 'home' && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
          e.preventDefault();
          const id = suggestion.getAttribute('data-animal');
          close();
          input.blur();
          openAnimalModal(id, null);
        }
      });

      field.addEventListener('focusout', function () {
        window.setTimeout(function () {
          if (!field.contains(document.activeElement)) close();
        }, 140);
      });

      document.addEventListener('click', function (e) {
        if (!field.contains(e.target)) close();
      });
    });
  }

  /* ======================================================================
     BERANDA — hero + katalog interaktif
     ====================================================================== */
  function initHome() {
    const grid = $('#catalog-grid');
    const tabs = $('#region-tabs');
    if (!grid || !tabs) return;

    const pills = $$('.filter-pill', tabs);
    const filterToggle = $('#filter-toggle');
    const filterMenu = $('#filter-menu');
    const filterCount = $('#filter-count');
    const filterReset = $('#filter-reset');
    const sortSelect = $('#sort-select');
    const statusButtons = filterMenu ? $$('.segmented-btn[data-status]', filterMenu) : [];
    const typeButtons = filterMenu ? $$('.segmented-btn[data-type]', filterMenu) : [];
    const info = $('#catalog-info');
    const infoText = $('#catalog-info-text');
    const infoClear = $('#catalog-info-clear');

    const state = {
      region: null,      // null = semua wilayah | nama wilayah
      query: '',         // pencarian katalog
      status: 'all',     // all | Kritis | Terancam | Rentan
      type: 'all',       // all | Mamalia | Burung | Reptil
      sort: 'default'    // default | name | status
    };

    // Urutan kurasi ensiklopedia: satwa unggulan lebih dulu, lalu dikelompokkan per wilayah dan jenis.
    const CURATED_ORDER = ANIMALS.slice().sort(function (a, b) {
      const fa = a.featured || 99;
      const fb = b.featured || 99;
      if (fa !== fb) return fa - fb;
      const ra = REGIONS.indexOf(a.region);
      const rb = REGIONS.indexOf(b.region);
      if (ra !== rb) return ra - rb;
      const ta = ANIMAL_TYPES.indexOf(a.type);
      const tb = ANIMAL_TYPES.indexOf(b.type);
      if (ta !== tb) return ta - tb;
      return 0;
    });

    const params = new URLSearchParams(window.location.search);
    const qParam = (params.get('q') || '').trim();
    const regionParam = (params.get('region') || '').trim();
    const animalParam = params.get('animal');

    if (qParam) state.query = qParam;
    if (regionParam && regionParam.toLowerCase() !== 'all') {
      const matched = REGIONS.find(function (r) { return r.toLowerCase() === regionParam.toLowerCase(); });
      if (matched) state.region = matched;
    }

    function getVisibleAnimals() {
      let list = CURATED_ORDER.slice();

      if (state.query) {
        const q = normalize(state.query);
        list = list.filter(function (animal) {
          return normalize([animal.name, animal.latin, animal.region, animal.type, animal.status].join(' ')).indexOf(q) > -1;
        });
      }
      if (state.region) {
        list = list.filter(function (animal) { return animal.region === state.region; });
      }
      if (state.type !== 'all') {
        list = list.filter(function (animal) { return animal.type === state.type; });
      }
      if (state.status !== 'all') {
        list = list.filter(function (animal) { return animal.status === state.status; });
      }

      if (state.sort === 'name') {
        list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
      } else if (state.sort === 'status') {
        list = list.slice().sort(function (a, b) {
          return (STATUS_WEIGHT[a.status] - STATUS_WEIGHT[b.status]) || a.name.localeCompare(b.name, 'id');
        });
      }
      return list;
    }

    function syncUrl() {
      if (!window.history || !window.history.replaceState) return;
      const next = new URLSearchParams();
      if (state.query) next.set('q', state.query);
      if (state.region) next.set('region', state.region);
      const qs = next.toString();
      window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    }

    function cardHtml(animal, index) {
      return '<a class="animal-card" style="--i:' + index + '" href="index.html?animal=' + encodeURIComponent(animal.id) + '" data-animal="' + escapeHtml(animal.id) + '" aria-haspopup="dialog">' +
        '<div class="animal-media">' +
          '<img src="' + escapeHtml(animal.image) + '" alt="' + escapeHtml(animal.name) + ' (' + escapeHtml(animal.latin) + ')" loading="lazy" width="640" height="800" style="object-position:' + escapeHtml(animal.position || 'center') + '">' +
        '</div>' +
        '<div class="animal-body">' +
          '<h3 class="animal-name">' + escapeHtml(animal.name) + '</h3>' +
          '<p class="animal-latin">' + escapeHtml(animal.latin) + '</p>' +
          '<div class="animal-badge-row">' +
            '<span class="badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span>' +
            typeChipHtml(animal.type) +
          '</div>' +
        '</div>' +
      '</a>';
    }

    function updateInfo(list) {
      const isDefaultView = !state.region && !state.query && state.status === 'all' && state.type === 'all' && state.sort === 'default';
      if (isDefaultView || !info) {
        if (info) info.hidden = true;
        return;
      }
      const filterParts = [];
      if (state.status !== 'all') filterParts.push('status <strong>' + escapeHtml(state.status) + '</strong>');
      if (state.type !== 'all') filterParts.push('jenis <strong>' + escapeHtml(state.type) + '</strong>');
      let html = '';
      if (state.query) {
        html = 'Hasil pencarian untuk “<strong>' + escapeHtml(state.query) + '</strong>”: <strong>' + list.length + '</strong> satwa ditemukan';
        if (filterParts.length) html += ' dengan ' + filterParts.join(' dan ');
        html += '.';
      } else {
        const scope = state.region ? 'wilayah <strong>' + escapeHtml(state.region) + '</strong>' : 'seluruh wilayah';
        html = 'Menampilkan <strong>' + list.length + '</strong> satwa endemik dari ' + scope;
        if (filterParts.length) html += ' dengan ' + filterParts.join(' dan ');
        if (state.sort !== 'default') html += ' · urutan ' + escapeHtml(SORT_LABELS[state.sort]);
        html += '.';
      }
      infoText.innerHTML = html;
      if (infoClear) infoClear.textContent = state.query ? 'Hapus pencarian' : 'Atur ulang';
      info.hidden = false;
    }

    function revealActiveRegionPill() {
      if (tabs.scrollWidth <= tabs.clientWidth + 1) return;
      const active = pills.find(function (pill) { return pill.classList.contains('active'); });
      if (!active) return;
      const box = tabs.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      const pad = 4;
      if (rect.left < box.left + pad) tabs.scrollLeft -= (box.left + pad - rect.left);
      else if (rect.right > box.right - pad) tabs.scrollLeft += (rect.right - (box.right - pad));
    }

    function render() {
      let activePill = null;
      if (!state.query) {
        activePill = state.region || 'all';
      }

      let hasTabStop = false;
      pills.forEach(function (pill) {
        const isActive = pill.dataset.region === activePill;
        pill.classList.toggle('active', isActive);
        pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
        pill.tabIndex = isActive ? 0 : -1;
        if (isActive) hasTabStop = true;
      });
      if (!hasTabStop && pills.length) pills[0].tabIndex = 0;
      revealActiveRegionPill();

      statusButtons.forEach(function (btn) {
        const on = btn.dataset.status === state.status;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      typeButtons.forEach(function (btn) {
        const on = btn.dataset.type === state.type;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (sortSelect && sortSelect.value !== state.sort) sortSelect.value = state.sort;

      const extraFilters = (state.status !== 'all' ? 1 : 0) + (state.type !== 'all' ? 1 : 0) + (state.sort !== 'default' ? 1 : 0);
      if (filterCount) {
        filterCount.textContent = String(extraFilters);
        filterCount.hidden = extraFilters === 0;
      }

      const list = getVisibleAnimals();
      if (!list.length) {
        grid.innerHTML =
          '<div class="empty-state">' +
            '<h3 class="empty-title">' + (state.query ? 'Satwa tidak ditemukan' : 'Belum ada satwa yang cocok') + '</h3>' +
            '<p class="empty-text">' + (state.query
              ? 'Tidak ada satwa di katalog yang cocok dengan pencarian atau filter Anda. Coba kata kunci lain seperti “Komodo”, “Anoa”, atau “Cenderawasih”.'
              : 'Tidak ada satwa dalam cakupan ini untuk kombinasi filter yang dipilih. Coba longgarkan filter status atau jenis hewan, atau pilih wilayah lain.') + '</p>' +
            '<button class="btn btn-accent" type="button" data-reset-all>Atur Ulang Filter</button>' +
          '</div>';
      } else {
        grid.innerHTML = list.map(function (animal, index) { return cardHtml(animal, Math.min(index, 8)); }).join('');
      }
      updateInfo(list);
    }

    function resetEverything() {
      state.region = null;
      state.query = '';
      state.status = 'all';
      state.type = 'all';
      state.sort = 'default';
      render();
      syncUrl();
    }

    function resetFilterMenu() {
      state.status = 'all';
      state.type = 'all';
      state.sort = 'default';
      render();
      syncUrl();
    }

    function selectRegion(region) {
      state.region = region && region !== 'all' ? region : null;
      state.query = '';
      render();
      syncUrl();
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () { selectRegion(pill.dataset.region); });
    });

    tabs.addEventListener('keydown', function (e) {
      const current = e.target.closest('.filter-pill');
      if (!current) return;
      const index = pills.indexOf(current);
      let nextIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (index + 1) % pills.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (index - 1 + pills.length) % pills.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = pills.length - 1;
      if (nextIndex === null) return;
      e.preventDefault();
      pills[nextIndex].focus();
      selectRegion(pills[nextIndex].dataset.region);
    });

    function setFilterOpen(open) {
      if (!filterMenu || !filterToggle) return;
      filterMenu.hidden = !open;
      filterToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (filterToggle && filterMenu) {
      filterToggle.addEventListener('click', function () { setFilterOpen(filterMenu.hidden); });

      document.addEventListener('click', function (e) {
        if (!filterMenu.hidden && !e.target.closest('.catalog-tools')) setFilterOpen(false);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !filterMenu.hidden && !modalState.current) {
          setFilterOpen(false);
          filterToggle.focus();
        }
      });
    }

    statusButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.status = btn.dataset.status;
        render();
        syncUrl();
      });
    });

    typeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.type = btn.dataset.type;
        render();
        syncUrl();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        render();
        syncUrl();
      });
    }

    if (filterReset) {
      filterReset.addEventListener('click', function () {
        resetFilterMenu();
        setFilterOpen(false);
      });
    }

    if (infoClear) {
      infoClear.addEventListener('click', function () { resetEverything(); });
    }

    grid.addEventListener('click', function (e) {
      if (e.target.closest('[data-reset-all]')) resetEverything();
    });

    render();

    // Lebar pil bisa bergeser setelah font kustom selesai dimuat; pastikan pil wilayah aktif tetap terlihat di layar sempit.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(revealActiveRegionPill);
    window.addEventListener('load', revealActiveRegionPill);

    if (animalParam) openAnimalModal(animalParam, null);
  }

  /* ======================================================================
     PETA HABITAT
     ====================================================================== */
  function initMap() {
    const stage = $('#map-stage');
    const detail = $('#habitat-detail-panel');
    if (!stage || !detail) return;

    const keys = Object.keys(MAP_REGIONS);
    if (!keys.length) return;

    const state = { ecosystem: 'all', status: 'all', selected: null };
    const pills = $$('.eco-pill');
    const statusSelect = $('#status-filter');

    const params = new URLSearchParams(window.location.search);
    const regionParam = (params.get('region') || '').toLowerCase();
    if (regionParam && MAP_REGIONS[regionParam]) state.selected = regionParam;
    else state.selected = 'sumatra';

    /* ?ekosistem=<kunci> → aktifkan pil ekosistem & filter peta sejak awal */
    const ecoParam = (params.get('ekosistem') || '').toLowerCase();
    if (ecoParam && ECOSYSTEMS[ecoParam]) {
      state.ecosystem = ECOSYSTEMS[ecoParam].label;
      pills.forEach(function (pill) {
        const on = pill.dataset.ecosystem === state.ecosystem;
        pill.classList.toggle('active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    const pinsHtml = keys.map(function (key) {
      const region = MAP_REGIONS[key];
      const tone = region.tone === 'critical' ? 'critical' : 'protected';
      return '<button class="map-pin tone-' + tone + '" type="button" data-region="' + escapeHtml(key) + '" style="--x:' + escapeHtml(region.x) + ';--y:' + escapeHtml(region.y) + '" aria-label="' + escapeHtml(region.title) + '" aria-pressed="false">' +
        '<span class="pin-marker" aria-hidden="true"><span class="pin-pulse"></span><span class="pin-dot"></span></span>' +
        '<span class="pin-label">' + escapeHtml(region.label) + '</span>' +
      '</button>';
    }).join('');
    stage.insertAdjacentHTML('beforeend', pinsHtml);
    const pins = $$('.map-pin', stage);

    /* ——— Penjelajah satwa per pulau (sinkron dengan peta) ——— */
    const explorerSection = $('#island-explorer');
    const explorerTabsHost = $('#island-tabs');
    const explorerPanel = $('#island-panel');
    const explorerLink = $('#island-catalog-link');
    const hasExplorer = !!(explorerSection && explorerTabsHost && explorerPanel && explorerLink);

    const explorer = {
      island: MAP_REGIONS[state.selected] ? state.selected : keys[0],
      type: 'all'
    };
    let explorerTabs = [];
    let explorerTitle = null;
    let explorerSummary = null;
    let explorerTypeHost = null;
    let explorerGrid = null;

    /* ——— Profil wilayah & kawasan lindung (tab sinkron dengan penjelajah) ——— */
    const profileTabsHost = $('#region-profile-tabs');
    const profilePanel = $('#region-profile-panel');
    const profileKeys = keys.filter(function (key) { return !!REGION_PROFILES[key]; });
    const hasProfiles = !!(profileTabsHost && profilePanel && profileKeys.length);
    let profileTabs = [];
    let profileRenderedKey = null;

    function renderProfile(force) {
      if (!hasProfiles) return;
      const key = explorer.island;
      const profile = REGION_PROFILES[key];
      if (!profile) return;
      if (!force && profileRenderedKey === key) return;
      profileRenderedKey = key;
      profileTabs.forEach(function (tab) {
        const on = tab.dataset.region === key;
        tab.classList.toggle('active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      profilePanel.setAttribute('aria-labelledby', 'region-profile-tab-' + key);
      profilePanel.innerHTML = regionProfileHtml(key);
    }

    function regionProfileHtml(key) {
      const profile = REGION_PROFILES[key];
      const region = MAP_REGIONS[key];
      if (!profile || !region) return '';
      const animals = regionAnimals(key);
      const profileIndex = profileKeys.indexOf(key);
      const pad = function (n) { return n < 10 ? '0' + n : String(n); };
      const ecosystems = (profile.ecosystems || []).map(function (ecoKey) {
        const eco = ECOSYSTEMS[ecoKey];
        if (!eco) return '';
        return '<a class="region-eco-chip" href="ekosistem.html#' + encodeURIComponent(eco.key) + '">' +
          '<span class="region-eco-dot" aria-hidden="true"></span>' +
          '<span>' + escapeHtml(eco.label) + '</span>' +
          iconHtml('arrow-right') +
        '</a>';
      }).join('');
      const parks = (profile.parks || []).map(function (park, index) {
        return '<li class="region-park">' +
          '<span class="region-park-index" aria-hidden="true">' + pad(index + 1) + '</span>' +
          '<div class="region-park-body">' +
            '<div class="region-park-head">' +
              '<strong class="region-park-name">' + escapeHtml(park.name) + '</strong>' +
              '<span class="region-park-place">' + iconHtml('map-pin') + escapeHtml(park.place) + '</span>' +
            '</div>' +
            '<p class="region-park-highlight">' + escapeHtml(park.highlight) + '</p>' +
          '</div>' +
        '</li>';
      }).join('');
      const threats = (profile.threats || []).map(function (text) {
        return '<li>' + iconHtml('alert-triangle') + '<span>' + escapeHtml(text) + '</span></li>';
      }).join('');
      const programs = (profile.programs || []).map(function (id) {
        const program = PROGRAM_LIST.find(function (p) { return p.id === id; });
        if (!program) return '';
        return '<a class="region-program-card" href="konservasi.html?program=' + encodeURIComponent(program.id) + '">' +
          '<span class="region-program-text">' +
            '<span class="region-program-name">' + escapeHtml(program.title) + '</span>' +
            '<span class="region-program-focus">' + escapeHtml(program.focus) + '</span>' +
          '</span>' +
          iconHtml('arrow-right') +
        '</a>';
      }).filter(Boolean).join('');
      const programsBlock = programs
        ? '<div class="region-program-list">' + programs + '</div>'
        : '<div class="region-program-empty">' + iconHtml('info') + '<p>' + escapeHtml(profile.programNote || 'Belum ada program lapangan khusus di wilayah ini. Dukung program prioritas lain melalui halaman Konservasi.') + '</p></div>';
      const species = animals.map(function (animal, index) {
        return '<button class="region-species-card" style="--i:' + Math.min(index, 9) + '" type="button" data-animal-modal="' + escapeHtml(animal.id) + '" data-type="' + escapeHtml(animal.type) + '" aria-haspopup="dialog" aria-label="Buka profil ' + escapeHtml(animal.name) + '">' +
          '<span class="region-species-media">' +
            '<img src="' + escapeHtml(animal.image) + '" alt="" loading="lazy" width="240" height="240" style="object-position:' + escapeHtml(animal.position || 'center') + '">' +
            '<span class="badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span>' +
          '</span>' +
          '<span class="region-species-body">' +
            '<span class="region-species-name">' + escapeHtml(animal.name) + '</span>' +
            '<span class="region-species-latin">' + escapeHtml(animal.latin) + '</span>' +
            '<span class="region-species-type">' + escapeHtml(animal.type) + '</span>' +
          '</span>' +
        '</button>';
      }).join('');

      return '<div class="region-profile-content">' +
        '<div class="region-profile-layout">' +
          '<figure class="region-profile-media">' +
            '<img src="' + escapeHtml(profile.image) + '" alt="' + escapeHtml(profile.imageAlt || profile.islandName) + '" loading="lazy" width="640" height="800" style="object-position:' + escapeHtml(profile.position || 'center') + '">' +
            '<figcaption class="region-profile-caption">' + iconHtml('map-pin') + '<span>' + escapeHtml(profile.islandName) + '</span></figcaption>' +
          '</figure>' +
          '<div class="region-profile-main">' +
            '<p class="region-profile-kicker">Profil Wilayah ' + pad(profileIndex + 1) + ' · ' + animals.length + ' satwa endemik pilihan</p>' +
            '<h3 class="region-profile-title">' + escapeHtml(profile.islandName) + '</h3>' +
            '<p class="region-profile-epithet">' + escapeHtml(profile.epithet || region.ecosystem) + '</p>' +
            '<p class="region-profile-summary">' + escapeHtml(profile.summary) + '</p>' +
            '<dl class="region-profile-stats">' +
              '<div class="region-stat region-stat-area"><dt>' + iconHtml('ruler') + 'Luas daratan (perkiraan)</dt><dd>' + escapeHtml(profile.area) + '<small>' + escapeHtml(profile.areaNote) + '</small></dd></div>' +
              '<div class="region-stat"><dt>' + iconHtml('map') + 'Provinsi</dt><dd>' + escapeHtml(String(profile.provinceCount)) + '<small>provinsi</small></dd></div>' +
              '<div class="region-stat"><dt>' + iconHtml('paw') + 'Satwa endemik</dt><dd>' + animals.length + '<small>jenis pilihan</small></dd></div>' +
            '</dl>' +
            '<div class="region-provinces">' +
              '<h4 class="region-block-label">' + iconHtml('map') + 'Cakupan wilayah administratif</h4>' +
              '<p class="region-province-list">' + (profile.provinces || []).map(function (name) { return '<span>' + escapeHtml(name) + '</span>'; }).join('') + '</p>' +
            '</div>' +
            '<div class="region-eco-block">' +
              '<h4 class="region-block-label">' + iconHtml('trees') + 'Ekosistem khas</h4>' +
              '<div class="region-eco-chips">' + ecosystems + '</div>' +
            '</div>' +
            '<div class="region-conservation-note">' + iconHtml('shield') + '<p>' + escapeHtml(profile.conservationNote || '') + '</p></div>' +
            '<div class="region-profile-actions">' +
              '<a class="btn btn-accent" href="index.html?region=' + encodeURIComponent(region.label) + '">Jelajahi Satwa ' + escapeHtml(region.label) + ' ' + iconHtml('arrow-right') + '</a>' +
              '<button class="btn btn-outline" type="button" data-region-show-map="' + escapeHtml(key) + '">' + iconHtml('map-pin') + 'Lihat di Peta</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="region-profile-detail-grid">' +
          '<section class="region-detail-block region-parks-block" aria-label="Taman nasional dan kawasan lindung utama">' +
            '<div class="region-detail-head">' +
              '<h4 class="region-detail-title">' + iconHtml('trees') + 'Taman Nasional &amp; Kawasan Lindung Utama</h4>' +
              '<span class="region-count-pill">' + (profile.parks || []).length + ' kawasan</span>' +
            '</div>' +
            '<ol class="region-park-list">' + parks + '</ol>' +
          '</section>' +
          '<div class="region-detail-side">' +
            '<section class="region-detail-block region-threat-block" aria-label="Ancaman utama">' +
              '<h4 class="region-detail-title">' + iconHtml('alert-triangle') + 'Ancaman Utama</h4>' +
              '<ul class="region-threat-list">' + threats + '</ul>' +
            '</section>' +
            '<section class="region-detail-block region-program-block" aria-label="Program konservasi terkait">' +
              '<h4 class="region-detail-title">' + iconHtml('sprout') + 'Program Terkait</h4>' +
              programsBlock +
              '<a class="text-link region-program-link" href="konservasi.html">Lihat semua program konservasi ' + iconHtml('arrow-right') + '</a>' +
            '</section>' +
          '</div>' +
        '</div>' +
        '<section class="region-species-block" aria-label="Satwa endemik pilihan di wilayah ini">' +
          '<div class="region-detail-head">' +
            '<div>' +
              '<h4 class="region-detail-title">' + iconHtml('paw') + 'Satwa Endemik Pilihan di ' + escapeHtml(profile.islandName) + '</h4>' +
              '<p class="region-species-note">Klik kartu untuk membuka profil lengkap satwa.</p>' +
            '</div>' +
            '<span class="region-count-pill">' + animals.length + ' jenis</span>' +
          '</div>' +
          '<div class="region-species-grid">' + species + '</div>' +
        '</section>' +
      '</div>';
    }

    function setupProfiles() {
      if (!hasProfiles) return;
      profileTabsHost.innerHTML = profileKeys.map(function (key) {
        const profile = REGION_PROFILES[key];
        return '<button class="region-profile-tab" type="button" role="tab" id="region-profile-tab-' + escapeHtml(key) + '" data-region="' + escapeHtml(key) + '" aria-controls="region-profile-panel" aria-selected="false" tabindex="-1">' +
          '<span class="region-profile-tab-name">' + escapeHtml(profile.label) + '</span>' +
          '<span class="region-profile-tab-meta">' + escapeHtml(profile.provinceCount + ' provinsi') + '</span>' +
        '</button>';
      }).join('');
      profileTabs = $$('.region-profile-tab', profileTabsHost);

      profileTabsHost.addEventListener('click', function (e) {
        const tab = e.target.closest('.region-profile-tab');
        if (!tab) return;
        selectExplorerIsland(tab.dataset.region, true);
      });

      profileTabsHost.addEventListener('keydown', function (e) {
        const current = e.target.closest('.region-profile-tab');
        if (!current) return;
        const index = profileTabs.indexOf(current);
        let nextIndex = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (index + 1) % profileTabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (index - 1 + profileTabs.length) % profileTabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = profileTabs.length - 1;
        if (nextIndex === null) return;
        e.preventDefault();
        const nextTab = profileTabs[nextIndex];
        nextTab.focus();
        selectExplorerIsland(nextTab.dataset.region, true);
      });

      profilePanel.addEventListener('click', function (e) {
        const showMapBtn = e.target.closest('[data-region-show-map]');
        if (!showMapBtn) return;
        const key = showMapBtn.getAttribute('data-region-show-map');
        if (!MAP_REGIONS[key]) return;
        const pin = pins.find(function (p) { return p.dataset.region === key; });
        const pinVisible = !!(pin && !pin.disabled);
        // Hormati filter aktif: hanya pilih pin & detail jika kawasan lolos filter.
        if (pinVisible) {
          state.selected = key;
          updatePinStates();
          renderDetail(key);
          if (explorer.island !== key) selectExplorerIsland(key, true);
        }
        const mapPanel = $('.map-layout');
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (mapPanel && typeof mapPanel.scrollIntoView === 'function') {
          mapPanel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
        if (pinVisible) pin.focus({ preventScroll: true });
        else {
          const activePill = pills.find(function (p) { return p.classList.contains('active'); });
          if (activePill) activePill.focus({ preventScroll: true });
        }
      });
    }

    function islandPhrase(key) {
      const region = MAP_REGIONS[key];
      if (!region) return '';
      return region.label === 'Nusa Tenggara' ? 'Nusa Tenggara' : 'Pulau ' + region.label;
    }

    function islandName(key) {
      const region = MAP_REGIONS[key];
      if (!region) return '';
      return region.islandName || islandPhrase(key);
    }

    function typeBreakdown(animals) {
      return ANIMAL_TYPES.map(function (type) {
        const count = animals.filter(function (animal) { return animal.type === type; }).length;
        return count ? count + ' ' + type.toLowerCase() : '';
      }).filter(Boolean).join(', ');
    }

    function revealExplorerTab(tab) {
      if (!tab || !explorerTabsHost) return;
      if (explorerTabsHost.scrollWidth <= explorerTabsHost.clientWidth + 1) return;
      const box = explorerTabsHost.getBoundingClientRect();
      const rect = tab.getBoundingClientRect();
      const pad = 16;
      if (rect.left < box.left + pad) explorerTabsHost.scrollLeft -= (box.left + pad - rect.left);
      else if (rect.right > box.right - pad) explorerTabsHost.scrollLeft += (rect.right - (box.right - pad));
    }

    function updateExplorerChips() {
      if (!explorerTypeHost) return;
      $$('.type-filter-chip', explorerTypeHost).forEach(function (chip) {
        const on = (chip.dataset.typeFilter || 'all') === explorer.type;
        chip.classList.toggle('active', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function renderExplorerChips(animals) {
      if (!explorerTypeHost) return;
      const present = ANIMAL_TYPES.filter(function (type) {
        return animals.some(function (animal) { return animal.type === type; });
      });
      const allOn = explorer.type === 'all';
      let html = '<button class="type-filter-chip' + (allOn ? ' active' : '') + '" type="button" data-type-filter="all" aria-pressed="' + (allOn ? 'true' : 'false') + '">Semua <span class="type-filter-count">' + animals.length + '</span></button>';
      present.forEach(function (type) {
        const on = explorer.type === type;
        const count = animals.filter(function (animal) { return animal.type === type; }).length;
        html += '<button class="type-filter-chip type-' + typeClass(type) + (on ? ' active' : '') + '" type="button" data-type-filter="' + escapeHtml(type) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="type-dot" aria-hidden="true"></span>' + escapeHtml(type) + ' <span class="type-filter-count">' + count + '</span></button>';
      });
      explorerTypeHost.innerHTML = html;
    }

    function renderExplorerGrid() {
      if (!explorerGrid) return;
      const all = regionAnimals(explorer.island);
      if (explorer.type !== 'all' && !all.some(function (animal) { return animal.type === explorer.type; })) {
        explorer.type = 'all';
        updateExplorerChips();
      }
      const list = explorer.type === 'all' ? all : all.filter(function (animal) { return animal.type === explorer.type; });

      if (list.length) {
        explorerGrid.innerHTML = list.map(function (animal, index) {
          return '<a class="island-animal-card" style="--i:' + Math.min(index, 7) + '" href="index.html?animal=' + encodeURIComponent(animal.id) + '" data-animal="' + escapeHtml(animal.id) + '" aria-haspopup="dialog">' +
            '<span class="island-animal-media"><img src="' + escapeHtml(animal.image) + '" alt="' + escapeHtml(animal.name) + ' (' + escapeHtml(animal.latin) + ')" loading="lazy" width="296" height="296" style="object-position:' + escapeHtml(animal.position || 'center') + '"></span>' +
            '<span class="island-animal-body">' +
              '<span class="island-animal-tags">' + typeChipHtml(animal.type) + '<span class="badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span></span>' +
              '<span class="island-animal-name">' + escapeHtml(animal.name) + '</span>' +
              '<span class="island-animal-latin">' + escapeHtml(animal.latin) + '</span>' +
              '<span class="island-animal-desc">' + escapeHtml(animal.desc) + '</span>' +
            '</span>' +
          '</a>';
        }).join('');
      } else {
        explorerGrid.innerHTML = '<p class="empty-text">Belum ada data jenis hewan untuk pulau ini.</p>';
      }

      if (explorerSummary) {
        const breakdown = typeBreakdown(all);
        explorerSummary.textContent = explorer.type === 'all'
          ? 'Ensiklopedia ' + islandPhrase(explorer.island) + ': ' + all.length + ' jenis hewan endemik pilihan — ' + breakdown + '.'
          : 'Menampilkan ' + list.length + ' dari ' + all.length + ' jenis hewan endemik pilihan: ' + breakdown + '.';
      }
    }

    function renderExplorer() {
      if (!hasExplorer) return;
      const region = MAP_REGIONS[explorer.island];
      if (!region) return;
      const all = regionAnimals(explorer.island);
      if (explorer.type !== 'all' && !all.some(function (animal) { return animal.type === explorer.type; })) {
        explorer.type = 'all';
      }

      explorerTabs.forEach(function (tab) {
        const on = tab.dataset.island === explorer.island;
        tab.classList.toggle('active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      explorerPanel.setAttribute('aria-labelledby', 'island-tab-' + explorer.island);
      explorerTitle.textContent = islandName(explorer.island);
      renderExplorerChips(all);
      renderExplorerGrid();
      explorerLink.href = 'index.html?region=' + encodeURIComponent(region.label);
      explorerLink.innerHTML = 'Buka Katalog ' + escapeHtml(islandPhrase(explorer.island)) + ' ' + iconHtml('arrow-right');
      renderProfile();
    }

    function setupExplorer() {
      if (!hasExplorer) return;
      explorerTabsHost.innerHTML = keys.map(function (key) {
        return '<button class="island-tab" type="button" role="tab" id="island-tab-' + escapeHtml(key) + '" data-island="' + escapeHtml(key) + '" aria-selected="false" aria-controls="island-panel" tabindex="-1">' + escapeHtml(MAP_REGIONS[key].label) + '</button>';
      }).join('');
      explorerTabs = $$('.island-tab', explorerTabsHost);

      explorerPanel.innerHTML =
        '<div class="island-panel-head">' +
          '<div class="island-panel-heading">' +
            '<p class="island-panel-kicker">Habitat Pilihan</p>' +
            '<h3 class="island-panel-title" id="island-panel-title"></h3>' +
            '<p class="island-panel-summary" id="island-panel-summary"></p>' +
          '</div>' +
          '<div class="type-filter" id="island-type-filter" role="group" aria-label="Filter jenis hewan"></div>' +
        '</div>' +
        '<div class="island-grid" id="island-grid"></div>';
      explorerTitle = $('#island-panel-title', explorerPanel);
      explorerSummary = $('#island-panel-summary', explorerPanel);
      explorerTypeHost = $('#island-type-filter', explorerPanel);
      explorerGrid = $('#island-grid', explorerPanel);

      explorerTabsHost.addEventListener('click', function (e) {
        const tab = e.target.closest('.island-tab');
        if (tab) selectExplorerIsland(tab.dataset.island, false);
      });

      explorerTabsHost.addEventListener('keydown', function (e) {
        const current = e.target.closest('.island-tab');
        if (!current) return;
        const index = explorerTabs.indexOf(current);
        let nextIndex = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (index + 1) % explorerTabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (index - 1 + explorerTabs.length) % explorerTabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = explorerTabs.length - 1;
        if (nextIndex === null) return;
        e.preventDefault();
        const nextTab = explorerTabs[nextIndex];
        nextTab.focus();
        selectExplorerIsland(nextTab.dataset.island, false);
      });

      explorerTypeHost.addEventListener('click', function (e) {
        const chip = e.target.closest('.type-filter-chip');
        if (!chip) return;
        explorer.type = chip.dataset.typeFilter || 'all';
        updateExplorerChips();
        renderExplorerGrid();
      });

      // Lebar tab bisa bergeser setelah font kustom selesai dimuat; pastikan tab aktif tetap terlihat.
      function revealActiveTab() {
        const tab = explorerTabs.find(function (item) { return item.dataset.island === explorer.island; });
        revealExplorerTab(tab);
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(revealActiveTab);
      window.addEventListener('load', revealActiveTab);
    }

    function selectExplorerIsland(key, reveal) {
      if (!hasExplorer || !MAP_REGIONS[key]) return;
      if (explorer.island !== key) {
        explorer.island = key;
        explorer.type = 'all';
        renderExplorer();
      }
      if (reveal) {
        const tab = explorerTabs.find(function (item) { return item.dataset.island === key; });
        revealExplorerTab(tab);
      }
      // Pin peta hanya ikut terpilih jika pulau lolos filter ekosistem & status yang aktif.
      if (matches(key) && state.selected !== key) {
        state.selected = key;
        updatePinStates();
        renderDetail(key);
      }
    }

    function matches(key) {
      const region = MAP_REGIONS[key];
      if (!region) return false;
      if (state.ecosystem !== 'all' && region.ecosystem !== state.ecosystem) return false;
      if (state.status !== 'all' && region.status !== state.status) return false;
      return true;
    }

    function renderDetail(key) {
      const region = key ? MAP_REGIONS[key] : null;
      if (!region) {
        detail.innerHTML =
          '<div class="detail-empty">' +
            '<h2 class="detail-empty-title">Kawasan tidak ditemukan</h2>' +
            '<p class="detail-empty-text">Tidak ada kawasan konservasi yang cocok dengan kombinasi filter ekosistem dan status ini. Coba longgarkan filter untuk menjelajahi kawasan lainnya.</p>' +
            '<button class="btn btn-outline" type="button" data-map-reset>Atur Ulang Filter</button>' +
          '</div>';
        return;
      }

      const animals = regionAnimals(key);
      const species = animals.map(function (animal, index) {
        return '<li>' +
          '<button class="detail-species-tile" style="--i:' + Math.min(index, 9) + '" type="button" data-animal-modal="' + escapeHtml(animal.id) + '" data-type="' + escapeHtml(animal.type) + '" aria-haspopup="dialog">' +
            '<span class="detail-species-type">' + escapeHtml(animal.type) + '</span>' +
            '<span class="detail-species-name">' + escapeHtml(animal.name) + '</span>' +
            '<span class="detail-species-latin">' + escapeHtml(animal.latin) + '</span>' +
          '</button>' +
        '</li>';
      }).join('');

      detail.innerHTML =
        '<div class="detail-content is-refreshing">' +
          '<div class="detail-top">' +
            '<span class="badge ' + statusBadgeClass(region.status) + '">' + escapeHtml(region.status) + '</span>' +
            '<span class="detail-ecosystem">' + escapeHtml(region.ecosystem) + '</span>' +
          '</div>' +
          '<h2 class="detail-title">' + escapeHtml(region.title) + '</h2>' +
          '<p class="detail-desc">' + escapeHtml(region.desc) + '</p>' +
          '<div class="detail-stats">' +
            '<div class="stat-card"><div class="stat-label">' + iconHtml('trees') + 'Luas Kawasan</div><div class="stat-value">' + escapeHtml(region.area) + '</div></div>' +
            '<div class="stat-card"><div class="stat-label">' + iconHtml('paw') + 'Spesies Endemik</div><div class="stat-value">' + escapeHtml(region.count) + '</div></div>' +
          '</div>' +
          '<div class="species-block">' +
            '<div class="species-block-head">' +
              '<h3 class="species-block-title">Jenis Hewan di ' + escapeHtml(islandPhrase(key)) + '</h3>' +
              '<span class="species-block-count">' + animals.length + ' jenis</span>' +
            '</div>' +
            '<ul class="species-tiles">' + species + '</ul>' +
            '<p class="species-note">Klik salah satu jenis untuk membaca profil lengkapnya.</p>' +
          '</div>' +
          '<div class="detail-actions">' +
            '<a class="detail-profile-link" href="#profil-wilayah" data-profile-link="' + escapeHtml(key) + '" aria-label="Baca profil wilayah ' + escapeHtml(region.label) + ' dan kawasan lindungnya">' +
              iconHtml('map') +
              '<span>Profil wilayah</span>' +
            '</a>' +
            '<a class="detail-cta" href="index.html?' + escapeHtml(region.catalogQuery || '') + '">Lihat Satwa di Wilayah Ini ' + iconHtml('arrow-right') + '</a>' +
          '</div>' +
        '</div>';
    }

    function updatePinStates() {
      pins.forEach(function (pin) {
        const active = pin.dataset.region === state.selected;
        pin.classList.toggle('active', active);
        pin.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function applyFilters() {
      const visible = keys.filter(matches);
      pins.forEach(function (pin) {
        const ok = matches(pin.dataset.region);
        pin.classList.toggle('is-dimmed', !ok);
        pin.disabled = !ok;
      });
      if (!state.selected || !matches(state.selected)) {
        state.selected = visible.length ? visible[0] : null;
      }
      updatePinStates();
      renderDetail(state.selected);

      if (hasExplorer) {
        if (state.selected && MAP_REGIONS[state.selected] && explorer.island !== state.selected) {
          explorer.island = state.selected;
          explorer.type = 'all';
        }
        renderExplorer();
        if (state.selected) {
          const activeTab = explorerTabs.find(function (tab) { return tab.dataset.island === state.selected; });
          revealExplorerTab(activeTab);
        }
      }
      renderProfile();
    }

    function resetFilters() {
      state.ecosystem = 'all';
      state.status = 'all';
      if (statusSelect) statusSelect.value = 'all';
      pills.forEach(function (pill) {
        const on = pill.dataset.ecosystem === 'Semua Ekosistem';
        pill.classList.toggle('active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      applyFilters();
    }

    pins.forEach(function (pin) {
      pin.addEventListener('click', function () {
        if (pin.disabled) return;
        state.selected = pin.dataset.region;
        updatePinStates();
        renderDetail(state.selected);
        selectExplorerIsland(state.selected, true);
      });
    });

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        const value = pill.dataset.ecosystem;
        state.ecosystem = value === 'Semua Ekosistem' ? 'all' : value;
        pills.forEach(function (p) {
          const on = p === pill;
          p.classList.toggle('active', on);
          p.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        applyFilters();
      });
    });

    if (statusSelect) {
      statusSelect.addEventListener('change', function () {
        state.status = statusSelect.value;
        applyFilters();
      });
    }

    detail.addEventListener('click', function (e) {
      if (e.target.closest('[data-map-reset]')) {
        resetFilters();
        return;
      }
      const profileLink = e.target.closest('[data-profile-link]');
      if (profileLink) {
        const key = profileLink.getAttribute('data-profile-link');
        if (MAP_REGIONS[key]) selectExplorerIsland(key, true);
      }
    });

    setupExplorer();
    setupProfiles();
    applyFilters();
  }

  /* ======================================================================
     KONSERVASI
     ====================================================================== */
  function initConservation() {
    const grid = $('#program-grid');
    if (!grid || !PROGRAM_LIST.length) return;

    const REGION_KEYS = Object.keys(MAP_REGIONS);
    const programRegions = REGION_KEYS.filter(function (key) {
      return PROGRAM_LIST.some(function (program) { return program.region === key; });
    });
    const criticalCount = ANIMALS.filter(function (animal) { return animal.status === 'Kritis'; }).length;
    const citizenPrograms = PROGRAM_LIST.filter(function (program) { return (program.people || []).length > 0; }).length;

    /* ——— Angka ringkasan: dihitung dari katalog & data program ——— */
    const stats = {
      programs: PROGRAM_LIST.length,
      'program-regions': programRegions.length,
      'citizen-programs': citizenPrograms + '/' + PROGRAM_LIST.length,
      species: ANIMALS.length,
      critical: criticalCount,
      ecosystems: Object.keys(ECOSYSTEMS).length
    };
    $$('[data-conservation-stat], [data-conservation-metric]').forEach(function (el) {
      const key = el.getAttribute('data-conservation-stat') || el.getAttribute('data-conservation-metric');
      if (Object.prototype.hasOwnProperty.call(stats, key)) el.textContent = String(stats[key]);
    });

    /* ——— Kartu program: urutan & isi tetap, ditambah konteks lokal ——— */
    grid.innerHTML = PROGRAM_LIST.map(function (program, index) {
      const barClass = program.bar === 'accent' ? 'accent' : 'primary';
      const peopleCount = (program.people || []).length;
      return '<article class="program-card" data-program-region="' + escapeHtml(program.region || '') + '" data-reveal style="--i:' + (index % 3) + '">' +
        '<div class="program-media">' +
          '<img src="' + escapeHtml(program.image) + '" alt="' + escapeHtml(program.imageAlt || program.title) + '" loading="lazy" width="800" height="600">' +
          '<span class="program-tag ' + escapeHtml(program.tagTone) + '">' + escapeHtml(program.tag) + '</span>' +
        '</div>' +
        '<div class="program-body">' +
          '<p class="program-locality">' + iconHtml('map-pin') + '<span>' + escapeHtml(program.location || '') + '</span></p>' +
          '<h3 class="program-title">' + escapeHtml(program.title) + '</h3>' +
          '<p class="program-desc">' + escapeHtml(program.short) + '</p>' +
          (peopleCount
            ? '<p class="program-people-line">' + iconHtml('users') + '<span>' + peopleCount + ' peran warga &amp; mitra di lapangan</span></p>'
            : '') +
          '<div class="program-footer">' +
            '<div>' +
              '<div class="progress-row"><span>Progres Target</span><strong>' + program.progress + '%</strong></div>' +
              '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + program.progress + '" aria-label="Progres ' + escapeHtml(program.title) + '">' +
                '<div class="progress-fill ' + barClass + '" style="width:' + program.progress + '%"></div>' +
              '</div>' +
            '</div>' +
            '<button class="text-link program-link" type="button" data-program-modal="' + escapeHtml(program.id) + '" aria-haspopup="dialog">Pelajari Selengkapnya ' + iconHtml('arrow-right') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    /* ——— Saringan program per wilayah ——— */
    const programToolbar = $('#program-toolbar');
    const programFilterRow = $('#program-filter-row');
    const programStatus = $('#program-filter-status');
    const programEmpty = $('#program-empty');
    const programEmptyTitle = $('#program-empty-title');
    const programEmptyText = $('#program-empty-text');
    const programEmptyProfile = $('#program-empty-profile');
    const programEmptyCatalog = $('#program-empty-catalog');

    function programsInRegion(key) {
      return PROGRAM_LIST.filter(function (program) { return program.region === key; });
    }

    function regionLabel(key) {
      const region = MAP_REGIONS[key];
      return region && region.label ? region.label : key;
    }

    if (programFilterRow) {
      const chips = ['<button class="filter-pill program-filter-chip" type="button" data-program-filter="all" aria-pressed="true">Semua <span class="filter-chip-count">' + PROGRAM_LIST.length + '</span></button>'];
      REGION_KEYS.forEach(function (key) {
        chips.push('<button class="filter-pill program-filter-chip" type="button" data-program-filter="' + escapeHtml(key) + '" aria-pressed="false">' +
          escapeHtml(regionLabel(key)) + ' <span class="filter-chip-count">' + programsInRegion(key).length + '</span></button>');
      });
      programFilterRow.innerHTML = chips.join('');
    }
    if (programToolbar) programToolbar.hidden = false;

    function applyProgramFilter(key, updateUrl) {
      if (key !== 'all' && !MAP_REGIONS[key]) key = 'all';
      const cards = $$('.program-card', grid);
      let visible = 0;
      cards.forEach(function (card) {
        const show = key === 'all' || card.getAttribute('data-program-region') === key;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (programFilterRow) {
        $$('[data-program-filter]', programFilterRow).forEach(function (chip) {
          const on = chip.getAttribute('data-program-filter') === key;
          chip.classList.toggle('active', on);
          chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
      if (key === 'all') {
        if (programEmpty) programEmpty.hidden = true;
      } else {
        const label = regionLabel(key);
        const region = MAP_REGIONS[key];
        const regionSpecies = region && region.species ? region.species.length : 10;
        if (programEmpty) programEmpty.hidden = visible > 0;
        if (visible === 0) {
          if (programEmptyTitle) programEmptyTitle.textContent = 'Belum ada program lapangan khusus di ' + label;
          if (programEmptyText) {
            programEmptyText.textContent = 'Kami belum memiliki program unggulan yang berbasis di ' + label + '. Wilayah ini tetap memiliki ' + regionSpecies + ' spesies endemik terkurasi dan tantangan konservasi yang tercatat di profil wilayahnya.';
          }
          if (programEmptyProfile) programEmptyProfile.href = 'peta-habitat.html?region=' + encodeURIComponent(key) + '#profil-wilayah';
          if (programEmptyCatalog) programEmptyCatalog.href = 'index.html?region=' + encodeURIComponent(label);
        }
      }
      if (programStatus) {
        if (key === 'all') programStatus.textContent = 'Menampilkan ' + PROGRAM_LIST.length + ' program lapangan di semua wilayah.';
        else if (visible > 0) programStatus.textContent = 'Menampilkan ' + visible + ' program lapangan di ' + regionLabel(key) + '.';
        else programStatus.textContent = 'Belum ada program lapangan khusus di ' + regionLabel(key) + '.';
      }
      if (updateUrl && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        if (key === 'all') url.searchParams.delete('wilayah');
        else url.searchParams.set('wilayah', key);
        url.searchParams.delete('program');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    }

    if (programFilterRow) {
      programFilterRow.addEventListener('click', function (e) {
        const chip = e.target.closest('[data-program-filter]');
        if (!chip) return;
        applyProgramFilter(chip.getAttribute('data-program-filter'), true);
      });
    }

    const params = new URLSearchParams(window.location.search);
    const regionParam = (params.get('wilayah') || '').toLowerCase();
    const initialRegion = regionParam === 'all' || MAP_REGIONS[regionParam] ? regionParam : 'all';
    applyProgramFilter(initialRegion, false);

    /* ——— Saringan langkah nyata berdasarkan peran ——— */
    const actionFilter = $('#action-filter');
    const actionFilterRow = $('#action-filter-row');
    const actionStatus = $('#action-filter-status');
    const actionEmpty = $('#action-empty');
    const actionCards = $$('#actions-grid .action-card');
    const ACTION_ROLES = [
      { key: 'all', label: 'Semua peran', phrase: 'semua peran' },
      { key: 'warga', label: 'Warga sekitar kawasan', phrase: 'warga sekitar kawasan' },
      { key: 'pelajar', label: 'Pelajar & pendidik', phrase: 'pelajar & pendidik' },
      { key: 'wisatawan', label: 'Wisatawan', phrase: 'wisatawan' },
      { key: 'pendukung', label: 'Pendukung jarak jauh', phrase: 'pendukung jarak jauh' }
    ];

    function cardHasRole(card, key) {
      if (key === 'all') return true;
      const roles = (' ' + (card.getAttribute('data-roles') || '') + ' ').replace(/\s+/g, ' ');
      return roles.indexOf(' ' + key + ' ') > -1;
    }

    function countActionCards(key) {
      return actionCards.filter(function (card) { return cardHasRole(card, key); }).length;
    }

    if (actionFilterRow && actionCards.length) {
      actionFilterRow.innerHTML = ACTION_ROLES.map(function (role) {
        return '<button class="filter-pill action-filter-chip' + (role.key === 'all' ? ' active' : '') + '" type="button" data-action-filter="' + escapeHtml(role.key) + '" aria-pressed="' + (role.key === 'all' ? 'true' : 'false') + '">' +
          escapeHtml(role.label) + ' <span class="filter-chip-count">' + countActionCards(role.key) + '</span></button>';
      }).join('');
      if (actionFilter) actionFilter.hidden = false;
    }

    function applyActionFilter(key) {
      const role = ACTION_ROLES.find(function (item) { return item.key === key; }) || ACTION_ROLES[0];
      let visible = 0;
      actionCards.forEach(function (card) {
        const show = cardHasRole(card, role.key);
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (actionFilterRow) {
        $$('[data-action-filter]', actionFilterRow).forEach(function (chip) {
          const on = chip.getAttribute('data-action-filter') === role.key;
          chip.classList.toggle('active', on);
          chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
      if (actionEmpty) actionEmpty.hidden = visible > 0;
      if (actionStatus) actionStatus.textContent = 'Menampilkan ' + visible + ' langkah untuk ' + role.phrase + '.';
    }

    if (actionFilterRow && actionCards.length) {
      actionFilterRow.addEventListener('click', function (e) {
        const chip = e.target.closest('[data-action-filter]');
        if (!chip) return;
        applyActionFilter(chip.getAttribute('data-action-filter'));
      });
      applyActionFilter('all');
    }

    /* Tautan langsung, mis. konservasi.html?program=restorasi → buka detail program */
    const programParam = params.get('program');
    if (programParam) {
      const program = PROGRAM_LIST.find(function (p) { return p.id === programParam; });
      if (program) {
        window.requestAnimationFrame(function () {
          const trigger = $('[data-program-modal="' + program.id + '"]', grid);
          openProgramModal(program.id, trigger);
        });
      }
    }
  }

  /* ======================================================================
     DONASI
     ====================================================================== */
  function initDonate() {
    const form = $('#donation-form');
    const list = $('#program-list');
    if (!form || !list || !DONATION_PROGRAMS.length) return;

    const state = { program: DONATION_PROGRAMS[0].id, freq: 'Sekali' };
    const params = new URLSearchParams(window.location.search);
    const programParam = params.get('program');
    if (programParam && DONATION_PROGRAMS.some(function (p) { return p.id === programParam; })) {
      state.program = programParam;
    }

    const titleEl = $('#selected-program-title');
    const detailHost = $('#donation-program-detail');
    const aside = form.closest('.donate-aside');
    const freqButtons = $$('.freq-btn', form);
    const amountButtons = $$('.amount-btn', form);
    const customAmount = $('#custom-amount');
    const amountError = $('#amount-error');
    const nameInput = $('#donor-name');
    const nameError = $('#name-error');
    const emailInput = $('#donor-email');
    const emailError = $('#email-error');
    const submitBtn = $('#submit-btn');
    const submitLabel = $('.submit-label', submitBtn);
    const feedback = $('#donation-feedback');
    const feedbackText = $('#feedback-text');
    const receipt = $('#donation-receipt');
    const receiptRef = $('#receipt-ref');
    const receiptName = $('#receipt-name');
    const receiptProgram = $('#receipt-program');
    const receiptFreq = $('#receipt-freq');
    const receiptAmount = $('#receipt-amount');
    const receiptAllocList = $('#receipt-alloc-list');
    const receiptCopy = $('#receipt-copy');
    const receiptCopyStatus = $('#receipt-copy-status');
    const preview = $('#allocation-preview');
    const previewTotal = $('#allocation-preview-total');
    const previewField = $('#allocation-field');
    const previewResearch = $('#allocation-research');
    const previewOps = $('#allocation-ops');
    let lastReceiptSummary = '';

    function formatRupiah(value) {
      return 'Rp ' + Math.round(value).toLocaleString('id-ID');
    }

    function splitAllocation(amount) {
      const field = Math.round(amount * 0.8);
      const research = Math.round(amount * 0.12);
      return { field: field, research: research, operations: amount - field - research };
    }

    function validAmountValue() {
      const raw = customAmount.value.trim();
      const value = Number(raw);
      if (!raw || !isFinite(value) || value < 10000 || Math.floor(value) !== value) return null;
      return value;
    }

    function updateAllocationPreview() {
      if (!preview) return;
      preview.hidden = false;
      const amount = validAmountValue();
      const freqLabel = state.freq === 'Bulanan' ? 'per bulan' : 'sekali';
      if (amount == null) {
        if (previewTotal) previewTotal.textContent = 'Menunggu nominal valid';
        if (previewField) previewField.textContent = '—';
        if (previewResearch) previewResearch.textContent = '—';
        if (previewOps) previewOps.textContent = '—';
        return;
      }
      const alloc = splitAllocation(amount);
      if (previewTotal) previewTotal.textContent = formatRupiah(amount) + ' · ' + freqLabel;
      if (previewField) previewField.textContent = formatRupiah(alloc.field);
      if (previewResearch) previewResearch.textContent = formatRupiah(alloc.research);
      if (previewOps) previewOps.textContent = formatRupiah(alloc.operations);
    }

    function syncProgramParam(id) {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.get('program') !== id) {
          url.searchParams.set('program', id);
          window.history.replaceState(null, '', url.href);
        }
      } catch (err) { /* abaikan di lingkungan tanpa History API */ }
    }

    function programHref(program) {
      if (program.relatedProgram) return 'konservasi.html?program=' + encodeURIComponent(program.relatedProgram);
      return program.relatedHref || 'konservasi.html#program-unggulan';
    }

    function programLinkLabel(program) {
      const related = PROGRAM_LIST.find(function (p) { return p.id === program.relatedProgram; });
      if (related) return related.title;
      return program.relatedLabel || 'Semua program konservasi';
    }

    function copyReceiptSummary() {
      if (!lastReceiptSummary) return;
      function done(ok) {
        if (receiptCopyStatus) {
          receiptCopyStatus.textContent = ok
            ? 'Ringkasan disalin ke papan klip.'
            : 'Tidak dapat menyalin otomatis — pilih teks ringkasan secara manual.';
        }
      }
      function fallbackCopy() {
        let ok = false;
        try {
          const helper = document.createElement('textarea');
          helper.value = lastReceiptSummary;
          helper.setAttribute('readonly', '');
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          document.body.appendChild(helper);
          helper.select();
          ok = document.execCommand('copy');
          document.body.removeChild(helper);
        } catch (err) { ok = false; }
        done(ok);
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(lastReceiptSummary).then(function () { done(true); }, fallbackCopy);
      } else {
        fallbackCopy();
      }
    }

    function renderProgramDetail() {
      if (!detailHost) return;
      const program = DONATION_PROGRAMS.find(function (p) { return p.id === state.program; }) || DONATION_PROGRAMS[0];
      const toneClass = program.tone === 'critical' ? 'badge-critical' : 'badge-amber';
      const supports = (program.supports || []).map(function (item) {
        return '<li>' + iconHtml('check') + '<span>' + escapeHtml(item) + '</span></li>';
      }).join('');
      const links = [];
      links.push(
        '<a class="donation-related-link is-program" href="' + escapeHtml(programHref(program)) + '">' +
          iconHtml('compass') + '<span>' + (program.relatedProgram ? 'Program: ' : '') + escapeHtml(programLinkLabel(program)) + '</span>' + iconHtml('arrow-up-right') +
        '</a>'
      );
      if (program.region && program.region.key) {
        links.push(
          '<a class="donation-related-link" href="peta-habitat.html?region=' + encodeURIComponent(program.region.key) + '#profil-wilayah">' +
            iconHtml('map-pin') + '<span>Profil wilayah ' + escapeHtml(program.region.label) + '</span>' + iconHtml('arrow-up-right') +
          '</a>'
        );
      }
      (program.speciesIds || []).forEach(function (id) {
        const animal = ANIMAL_BY_ID[id];
        if (!animal) return;
        links.push(
          '<a class="donation-related-link" href="index.html?animal=' + encodeURIComponent(animal.id) + '" aria-label="Lihat profil ' + escapeHtml(animal.name) + '">' +
            iconHtml('paw') + '<span>' + escapeHtml(animal.name) + '</span>' +
          '</a>'
        );
      });
      detailHost.innerHTML =
        '<div class="donation-detail-head">' +
          '<div>' +
            '<p class="donation-detail-eyebrow">Rincian program terpilih</p>' +
            '<h3 class="donation-detail-title">' + escapeHtml(program.title) + '</h3>' +
          '</div>' +
          '<span class="badge ' + toneClass + '">' + escapeHtml(program.badge) + '</span>' +
        '</div>' +
        '<div class="donation-detail-meta">' +
          '<span>' + iconHtml('map-pin') + '<span>' + escapeHtml(program.locality || '') + '</span></span>' +
          '<span>' + iconHtml('target') + '<span>Fokus: ' + escapeHtml(program.focus || '') + '</span></span>' +
        '</div>' +
        '<h4 class="donation-detail-subtitle">Yang didanai</h4>' +
        '<ul class="donation-supports">' + supports + '</ul>' +
        (program.note ? '<p class="donation-detail-note">' + iconHtml('info') + '<span>' + escapeHtml(program.note) + '</span></p>' : '') +
        '<div class="donation-related">' +
          '<p class="donation-related-label">Telusuri lebih lanjut</p>' +
          '<div class="donation-related-links">' + links.join('') + '</div>' +
        '</div>';
      detailHost.hidden = false;
    }

    function renderProgramCards() {
      list.innerHTML = DONATION_PROGRAMS.map(function (program, index) {
        const active = program.id === state.program;
        const toneClass = program.tone === 'critical' ? 'badge-critical' : 'badge-amber';
        return '<button class="donate-program' + (active ? ' active' : '') + '" style="--i:' + index + '" type="button" data-program="' + escapeHtml(program.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span class="program-thumb"><img src="' + escapeHtml(program.image) + '" alt="" loading="lazy" style="object-position:' + escapeHtml(program.position || 'center') + '"></span>' +
          '<span class="program-info">' +
            '<span class="program-card-head">' +
              '<span class="program-select-title">' + escapeHtml(program.title) + '</span>' +
            '</span>' +
            '<span class="program-select-desc">' + escapeHtml(program.desc) + '</span>' +
            '<span class="program-meta">' +
              '<span class="badge ' + toneClass + '">' + escapeHtml(program.badge) + '</span>' +
              '<span class="program-meta-text">' + escapeHtml(program.meta) + '</span>' +
            '</span>' +
          '</span>' +
        '</button>';
      }).join('');
    }

    function syncAsideStickiness() {
      if (!aside) return;
      aside.classList.toggle('is-static', form.offsetHeight + 136 > window.innerHeight);
    }

    function hideFeedback() {
      if (!feedback) return;
      feedback.hidden = true;
      if (receipt) receipt.hidden = true;
      if (receiptCopyStatus) receiptCopyStatus.textContent = '';
      feedbackText.textContent = '';
      syncAsideStickiness();
    }

    function selectProgram(id) {
      const program = DONATION_PROGRAMS.find(function (p) { return p.id === id; });
      if (!program) return;
      state.program = id;
      $$('.donate-program', list).forEach(function (card) {
        const on = card.dataset.program === id;
        card.classList.toggle('active', on);
        card.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (titleEl) titleEl.textContent = program.title;
      renderProgramDetail();
      syncProgramParam(id);
      hideFeedback();
    }

    function setError(input, errorEl, message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }

    function clearError(input, errorEl) {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    }

    function syncAmountButtons() {
      const value = Number(customAmount.value);
      amountButtons.forEach(function (btn) {
        const on = customAmount.value.trim() !== '' && Number(btn.dataset.amount) === value;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function validateAmount() {
      const raw = customAmount.value.trim();
      const value = Number(raw);
      if (!raw || !isFinite(value) || value <= 0) {
        setError(customAmount, amountError, 'Masukkan nominal donasi.');
        return null;
      }
      if (value < 10000) {
        setError(customAmount, amountError, 'Minimal donasi adalah Rp 10.000.');
        return null;
      }
      if (Math.floor(value) !== value) {
        setError(customAmount, amountError, 'Nominal donasi harus berupa angka bulat.');
        return null;
      }
      clearError(customAmount, amountError);
      return value;
    }

    function validateName() {
      const value = nameInput.value.trim();
      if (!value) {
        setError(nameInput, nameError, 'Nama lengkap wajib diisi.');
        return null;
      }
      if (value.length < 2) {
        setError(nameInput, nameError, 'Nama minimal 2 karakter.');
        return null;
      }
      clearError(nameInput, nameError);
      return value;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (!value) {
        setError(emailInput, emailError, 'Alamat email wajib diisi.');
        return null;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        setError(emailInput, emailError, 'Masukkan alamat email yang valid, misalnya nama@email.com.');
        return null;
      }
      clearError(emailInput, emailError);
      return value;
    }

    renderProgramCards();
    const currentProgram = DONATION_PROGRAMS.find(function (p) { return p.id === state.program; });
    if (titleEl && currentProgram) titleEl.textContent = currentProgram.title;
    renderProgramDetail();

    list.addEventListener('click', function (e) {
      const card = e.target.closest('.donate-program');
      if (card) selectProgram(card.dataset.program);
    });

    freqButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.freq = btn.dataset.freq;
        freqButtons.forEach(function (b) {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateAllocationPreview();
        hideFeedback();
      });
    });

    amountButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        customAmount.value = btn.dataset.amount;
        syncAmountButtons();
        updateAllocationPreview();
        clearError(customAmount, amountError);
        hideFeedback();
      });
    });

    customAmount.addEventListener('input', function () {
      syncAmountButtons();
      updateAllocationPreview();
      clearError(customAmount, amountError);
      hideFeedback();
    });

    if (receiptCopy) receiptCopy.addEventListener('click', copyReceiptSummary);

    nameInput.addEventListener('input', function () {
      if (nameInput.classList.contains('is-invalid')) clearError(nameInput, nameError);
    });
    nameInput.addEventListener('blur', function () {
      if (nameInput.value.trim()) validateName();
    });

    emailInput.addEventListener('input', function () {
      if (emailInput.classList.contains('is-invalid')) clearError(emailInput, emailError);
    });
    emailInput.addEventListener('blur', function () {
      if (emailInput.value.trim()) validateEmail();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      hideFeedback();

      const amount = validateAmount();
      const name = validateName();
      const email = validateEmail();

      const firstInvalid = !amount ? customAmount : (!name ? nameInput : (!email ? emailInput : null));
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const program = DONATION_PROGRAMS.find(function (p) { return p.id === state.program; }) || DONATION_PROGRAMS[0];
      const freq = state.freq;
      const originalLabel = submitLabel.textContent;
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('aria-busy', 'true');
      submitLabel.textContent = 'Memproses donasi…';

      window.setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading');
        submitBtn.removeAttribute('aria-busy');
        submitLabel.textContent = originalLabel;

        const amountText = formatRupiah(amount);
        const alloc = splitAllocation(amount);
        const freqWord = freq.toLowerCase();
        const freqLabel = freq === 'Bulanan' ? 'Bulanan · per bulan' : 'Sekali · satu kali';
        const ref = 'NF-DEMO-' + Date.now().toString(36).toUpperCase().slice(-6);

        feedbackText.innerHTML = 'Terima kasih, <strong>' + escapeHtml(name) + '</strong>! Simulasi donasi ' + escapeHtml(freqWord) +
          ' sebesar <strong>' + escapeHtml(amountText) + '</strong> untuk <strong>“' + escapeHtml(program.title) + '”</strong> berhasil ditampilkan. ' +
          'Tidak ada pembayaran nyata, email tidak dikirim ke <strong>' + escapeHtml(email) + '</strong>, dan data tidak disimpan.';

        if (receipt) {
          if (receiptRef) receiptRef.textContent = ref;
          if (receiptName) receiptName.textContent = name;
          if (receiptProgram) receiptProgram.textContent = program.title;
          if (receiptFreq) receiptFreq.textContent = freqLabel;
          if (receiptAmount) receiptAmount.textContent = amountText + (freq === 'Bulanan' ? ' / bulan' : '');
          if (receiptAllocList) {
            receiptAllocList.innerHTML =
              '<li><span>Lapangan &amp; Habitat · 80%</span> <strong>' + escapeHtml(formatRupiah(alloc.field)) + '</strong></li>' +
              '<li><span>Riset &amp; Edukasi · 12%</span> <strong>' + escapeHtml(formatRupiah(alloc.research)) + '</strong></li>' +
              '<li><span>Operasional · 8%</span> <strong>' + escapeHtml(formatRupiah(alloc.operations)) + '</strong></li>';
          }
          receipt.hidden = false;
        }
        syncAsideStickiness();
        if (receiptCopyStatus) receiptCopyStatus.textContent = '';
        lastReceiptSummary = [
          'Ringkasan donasi (simulasi demo) — ' + ref,
          'Donatur: ' + name,
          'Program: ' + program.title,
          'Frekuensi: ' + freqLabel,
          'Nominal: ' + amountText + (freq === 'Bulanan' ? ' per bulan' : ''),
          'Perkiraan alokasi: Lapangan & Habitat ' + formatRupiah(alloc.field) + '; Riset & Edukasi ' + formatRupiah(alloc.research) + '; Operasional ' + formatRupiah(alloc.operations),
          'Mode demo: tidak ada pembayaran nyata, email tidak dikirim, dan data tidak disimpan.'
        ].join('\n');

        feedback.hidden = false;
        feedback.setAttribute('tabindex', '-1');
        feedback.focus({ preventScroll: true });
        if (typeof feedback.scrollIntoView === 'function') {
          const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          feedback.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        }
      }, 650);
    });

    syncAmountButtons();
    updateAllocationPreview();
    syncAsideStickiness();
    window.addEventListener('resize', syncAsideStickiness);
  }

  /* ======================================================================
     METODOLOGI & SUMBER — metadata editorial, statistik, kredit, direktori
     ====================================================================== */
  function initMethodology() {
    const editorial = REFERENCES.editorial || {};

    /* Metadata editorial (halaman & footer) */
    $$('[data-editorial]').forEach(function (el) {
      const key = el.getAttribute('data-editorial');
      if (editorial[key]) el.textContent = editorial[key];
    });
    const timeEl = $('time[data-editorial="updated"]');
    if (timeEl && editorial.updatedISO) timeEl.setAttribute('datetime', editorial.updatedISO);

    /* Statistik katalog — dihitung ulang dari data agar tidak menyimpang */
    const animals = ANIMALS || [];
    const photoCreditFor = typeof REFERENCES.photoCreditFor === 'function'
      ? REFERENCES.photoCreditFor
      : function () { return { known: false }; };
    const estimateFor = typeof REFERENCES.populationEstimateFor === 'function'
      ? REFERENCES.populationEstimateFor
      : function () { return { year: null, label: '' }; };
    const stats = {
      total: animals.length,
      mamalia: 0, burung: 0, reptil: 0,
      kritis: 0, terancam: 0, rentan: 0,
      'trend-menurun': 0, 'trend-meningkat': 0, 'trend-stabil': 0, 'trend-unknown': 0,
      'credits-known': 0, 'credits-unknown': 0,
      'year-known': 0, 'year-unknown': 0
    };
    const trendKeys = { 'Menurun': 'trend-menurun', 'Meningkat': 'trend-meningkat', 'Stabil': 'trend-stabil' };
    animals.forEach(function (animal) {
      const typeKey = TYPE_CLASS[animal.type];
      if (typeKey && Object.prototype.hasOwnProperty.call(stats, typeKey)) stats[typeKey]++;
      if (animal.status === 'Kritis') stats.kritis++;
      else if (animal.status === 'Terancam') stats.terancam++;
      else if (animal.status === 'Rentan') stats.rentan++;
      stats[trendKeys[animal.trend] || 'trend-unknown']++;
      if (photoCreditFor(animal.image).known) stats['credits-known']++;
      else stats['credits-unknown']++;
      if (estimateFor(animal).year) stats['year-known']++;
      else stats['year-unknown']++;
    });
    $$('[data-method-stat]').forEach(function (el) {
      const key = el.getAttribute('data-method-stat');
      if (Object.prototype.hasOwnProperty.call(stats, key)) el.textContent = String(stats[key]);
    });

    /* Basis data & sumber utama */
    const sourcesHost = $('#method-sources');
    if (sourcesHost && Array.isArray(REFERENCES.coreSources) && REFERENCES.coreSources.length) {
      sourcesHost.innerHTML = REFERENCES.coreSources.map(function (src, index) {
        return '<a class="source-card" href="' + escapeHtml(src.url) + '" target="_blank" rel="noopener noreferrer" data-reveal style="--i:' + (index % 3) + '">' +
          '<span class="source-card-top"><span class="source-use">' + escapeHtml(src.use) + '</span>' + iconHtml('arrow-up-right') + '</span>' +
          '<span class="source-name">' + escapeHtml(src.name) + '</span>' +
          '<span class="source-publisher">' + escapeHtml(src.publisher) + '</span>' +
          '<span class="source-desc">' + escapeHtml(src.desc) + '</span>' +
          '<span class="source-link">Kunjungi basis data</span>' +
        '</a>';
      }).join('');
    }

    /* Kredit foto (hanya yang tercatat di metadata berkas) */
    const creditHost = $('#photo-credit-list');
    if (creditHost) {
      const credited = animals.filter(function (animal) { return photoCreditFor(animal.image).known; });
      const summary = $('#photo-credit-summary');
      if (summary) {
        summary.textContent = credited.length + ' dari ' + animals.length + ' foto satwa memiliki kredit yang tercatat pada metadata berkas gambar; ' +
          (animals.length - credited.length) + ' lainnya belum tercatat.';
      }
      creditHost.innerHTML = credited.map(function (animal) {
        const pc = photoCreditFor(animal.image);
        return '<button class="photo-credit-card" type="button" data-animal-modal="' + escapeHtml(animal.id) + '" aria-label="Lihat profil ' + escapeHtml(animal.name) + ' — foto © ' + escapeHtml(pc.credit) + '">' +
          '<img src="' + escapeHtml(animal.image) + '" alt="" loading="lazy">' +
          '<span class="photo-credit-body">' +
            '<span class="photo-credit-name">' + escapeHtml(animal.name) + '</span>' +
            '<span class="photo-credit-by">© ' + escapeHtml(pc.credit) + '</span>' +
            '<span class="photo-credit-basis">' + escapeHtml(pc.basis || 'Metadata berkas gambar') + '</span>' +
          '</span>' +
          iconHtml('arrow-up-right') +
        '</button>';
      }).join('');
    }

    /* Direktori rujukan per satwa, dikelompokkan per jenis */
    const dirHost = $('#species-reference-directory');
    if (dirHost && typeof REFERENCES.referencesFor === 'function') {
      dirHost.innerHTML = ANIMAL_TYPES.map(function (type) {
        const list = animals.filter(function (animal) { return animal.type === type; });
        if (!list.length) return '';
        let refTotal = 0;
        const cards = list.map(function (animal) {
          const refs = REFERENCES.referencesFor(animal) || [];
          refTotal += refs.length;
          const chips = refs.map(function (ref) {
            return '<a class="ref-chip" href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer"' +
              ' title="' + escapeHtml(ref.name + ' — ' + ref.role) + '"' +
              ' aria-label="' + escapeHtml(ref.name + ' untuk ' + animal.latin + ' (tab baru)') + '">' +
              escapeHtml(ref.short || ref.name) + iconHtml('arrow-up-right') + '</a>';
          }).join('');
          return '<article class="ref-species-card">' +
            '<div class="ref-species-head">' +
              '<div class="ref-species-id">' +
                '<h4 class="ref-species-name">' + escapeHtml(animal.name) + '</h4>' +
                '<p class="ref-species-latin">' + escapeHtml(animal.latin) + '</p>' +
              '</div>' +
              '<span class="badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span>' +
            '</div>' +
            '<div class="ref-species-links">' + chips + '</div>' +
          '</article>';
        }).join('');
        return '<details class="ref-group" data-ref-group="' + escapeHtml(type) + '">' +
          '<summary class="ref-group-summary">' +
            '<span class="ref-group-main">' + typeChipHtml(type) + '<span class="ref-group-count">' + list.length + ' spesies · ' + refTotal + ' tautan rujukan</span></span>' +
            '<span class="ref-group-toggle">Rujukan</span>' +
          '</summary>' +
          '<div class="ref-species-grid">' + cards + '</div>' +
        '</details>';
      }).join('');
    }

    /* Disclaimer & contoh sitasi */
    const disclaimerEl = $('#method-disclaimer-text');
    if (disclaimerEl && REFERENCES.dataNoteLong) disclaimerEl.textContent = REFERENCES.dataNoteLong;
    const citeEl = $('#method-citation');
    if (citeEl) {
      const year = String(editorial.updatedISO || '2026').slice(0, 4);
      citeEl.innerHTML = 'NusantaraFauna. (' + escapeHtml(year) + '). <em>Profil Spesies: Orangutan Kalimantan (Pongo pygmaeus)</em>. Ensiklopedia Satwa Endemik Indonesia, versi ' +
        escapeHtml(editorial.version || '2.2') + '. Diakses ' + escapeHtml(editorial.updated || '17 Desember 2026') + '.';
    }
  }

  /* ======================================================================
     EKOSISTEM — panduan empat ekosistem utama Nusantara
     ====================================================================== */
  function initEcosystem() {
    const tabsHost = $('#ecosystem-tabs');
    const panel = $('#ecosystem-panel');
    if (!tabsHost || !panel) return;
    const tabs = $$('.ecosystem-tab', tabsHost);
    if (!tabs.length) return;

    const keys = tabs.map(function (tab) { return tab.dataset.ecosystem; }).filter(function (key) { return !!ECOSYSTEMS[key]; });
    if (!keys.length) return;

    function pad2(n) { return n < 10 ? '0' + n : String(n); }

    function ecoAnimals(key) {
      return ANIMALS.filter(function (animal) {
        const list = ANIMAL_ECOSYSTEMS[animal.id] || [];
        return list.indexOf(key) > -1;
      });
    }

    function regionChipHtml(key) {
      const profile = REGION_PROFILES[key];
      const region = MAP_REGIONS[key];
      if (!profile && !region) return '';
      const label = profile ? profile.label : region.label;
      return '<a class="ecosystem-region-chip" href="peta-habitat.html?region=' + encodeURIComponent(key) + '#profil-wilayah">' +
        iconHtml('map-pin') +
        '<span>' + escapeHtml(label) + '</span>' +
        iconHtml('arrow-right') +
      '</a>';
    }

    function flagshipCardHtml(animal, index) {
      return '<a class="ecosystem-flagship-card" style="--i:' + Math.min(index, 5) + '" href="index.html?animal=' + encodeURIComponent(animal.id) + '" data-animal-modal="' + escapeHtml(animal.id) + '" aria-haspopup="dialog">' +
        '<span class="ecosystem-flagship-media">' +
          '<img src="' + escapeHtml(animal.image) + '" alt="' + escapeHtml(animal.name) + ' (' + escapeHtml(animal.latin) + ')" loading="lazy" width="360" height="270" style="object-position:' + escapeHtml(animal.position || 'center') + '">' +
          '<span class="badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span>' +
        '</span>' +
        '<span class="ecosystem-flagship-body">' +
          typeChipHtml(animal.type) +
          '<span class="ecosystem-flagship-name">' + escapeHtml(animal.name) + '</span>' +
          '<span class="ecosystem-flagship-latin">' + escapeHtml(animal.latin) + '</span>' +
        '</span>' +
      '</a>';
    }

    function speciesItemHtml(animal, index) {
      return '<li style="--i:' + Math.min(index, 12) + '">' +
        '<button class="ecosystem-species-item" type="button" data-animal-modal="' + escapeHtml(animal.id) + '" aria-haspopup="dialog" aria-label="Buka profil ' + escapeHtml(animal.name) + '">' +
          '<img src="' + escapeHtml(animal.image) + '" alt="" loading="lazy" width="46" height="46" style="object-position:' + escapeHtml(animal.position || 'center') + '">' +
          '<span class="ecosystem-species-text">' +
            '<span class="ecosystem-species-name">' + escapeHtml(animal.name) + '</span>' +
            '<span class="ecosystem-species-latin">' + escapeHtml(animal.latin) + '</span>' +
          '</span>' +
          '<span class="badge ' + statusBadgeClass(animal.status) + '">' + escapeHtml(animal.status) + '</span>' +
        '</button>' +
      '</li>';
    }

    function parkLinkHtml(park) {
      const profile = REGION_PROFILES[park.region];
      const region = MAP_REGIONS[park.region];
      if (!profile && !region) return '';
      const regionLabel = profile ? profile.label : region.label;
      return '<li><a class="ecosystem-park-link" href="peta-habitat.html?region=' + encodeURIComponent(park.region) + '#profil-wilayah">' +
        '<span class="ecosystem-park-text"><strong>' + escapeHtml(park.name) + '</strong><small>' + escapeHtml(regionLabel) + '</small></span>' +
      '</a></li>';
    }

    function programCardHtml(program) {
      return '<a class="ecosystem-program-card" href="konservasi.html?program=' + encodeURIComponent(program.id) + '">' +
        '<span class="ecosystem-program-media"><img src="' + escapeHtml(program.image) + '" alt="" loading="lazy" width="216" height="184"></span>' +
        '<span class="ecosystem-program-body">' +
          '<span class="ecosystem-program-tag">' + escapeHtml(program.tag) + '</span>' +
          '<span class="ecosystem-program-name">' + escapeHtml(program.title) + '</span>' +
          '<span class="ecosystem-program-focus">' + escapeHtml(program.focus) + '</span>' +
          '<span class="ecosystem-program-more">Buka detail program ' + iconHtml('arrow-right') + '</span>' +
        '</span>' +
      '</a>';
    }

    function renderPanel(key, animate) {
      const eco = ECOSYSTEMS[key];
      if (!eco) return;
      const index = keys.indexOf(key);
      const animals = ecoAnimals(key);
      const flagship = (eco.flagship || []).map(function (id) { return ANIMAL_BY_ID[id]; }).filter(Boolean);
      const programs = (eco.programs || []).map(function (id) {
        return PROGRAM_LIST.find(function (p) { return p.id === id; });
      }).filter(Boolean);
      const regions = (eco.regions || []).filter(function (regionKey) { return !!(REGION_PROFILES[regionKey] || MAP_REGIONS[regionKey]); });
      const parks = (eco.parks || []).map(parkLinkHtml).filter(Boolean);

      const chars = (eco.characteristics || []).map(function (item, i) {
        return '<li class="ecosystem-character">' +
          '<span class="ecosystem-character-index" aria-hidden="true">' + pad2(i + 1) + '</span>' +
          '<strong class="ecosystem-character-title">' + escapeHtml(item.title) + '</strong>' +
          '<p class="ecosystem-character-text">' + escapeHtml(item.text) + '</p>' +
        '</li>';
      }).join('');

      const threats = (eco.threats || []).map(function (text) {
        return '<li>' + iconHtml('alert-triangle') + '<span>' + escapeHtml(text) + '</span></li>';
      }).join('');

      const programsHtml = programs.length
        ? '<div class="ecosystem-program-grid">' + programs.map(programCardHtml).join('') + '</div>'
        : '<div class="ecosystem-program-empty">' +
            iconHtml('info') +
            '<p>' + escapeHtml(eco.programNote || 'Belum ada program lapangan khusus untuk ekosistem ini. Dukung program prioritas lain atau respons cepat satwa kritis melalui kanal donasi.') + '</p>' +
            '<a class="text-link" href="konservasi.html">Lihat semua program konservasi ' + iconHtml('arrow-right') + '</a>' +
          '</div>';

      panel.setAttribute('aria-labelledby', key);
      panel.innerHTML =
        '<div class="ecosystem-panel-inner' + (animate ? ' is-entering' : '') + '">' +
          '<div class="ecosystem-overview">' +
            '<figure class="ecosystem-media">' +
              '<img src="' + escapeHtml(eco.image) + '" alt="' + escapeHtml(eco.imageAlt || eco.label) + '" loading="lazy" width="880" height="660" style="object-position:' + escapeHtml(eco.position || 'center') + '">' +
              '<figcaption class="ecosystem-media-caption">' + iconHtml('leaf') + '<span>' + escapeHtml(eco.tagline || eco.label) + '</span></figcaption>' +
            '</figure>' +
            '<div class="ecosystem-overview-body">' +
              '<p class="ecosystem-kicker">Ekosistem ' + pad2(index + 1) + ' dari ' + pad2(keys.length) + '</p>' +
              '<h3 class="ecosystem-name">' + escapeHtml(eco.label) + '</h3>' +
              '<p class="ecosystem-tagline">' + escapeHtml(eco.tagline || '') + '</p>' +
              '<p class="ecosystem-summary">' + escapeHtml(eco.summary) + '</p>' +
              '<dl class="ecosystem-stats">' +
                '<div class="ecosystem-stat"><dt>Satwa terpetakan</dt><dd>' + animals.length + ' <small>jenis</small></dd></div>' +
                '<div class="ecosystem-stat"><dt>Wilayah sebaran</dt><dd>' + regions.length + ' <small>wilayah</small></dd></div>' +
                '<div class="ecosystem-stat"><dt>Kawasan contoh</dt><dd>' + parks.length + ' <small>kawasan</small></dd></div>' +
              '</dl>' +
              '<div class="ecosystem-region-block">' +
                '<h4 class="ecosystem-label">' + iconHtml('map-pin') + 'Wilayah sebaran indikatif</h4>' +
                '<div class="ecosystem-region-chips">' + regions.map(regionChipHtml).join('') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<section class="ecosystem-section ecosystem-character-section" aria-label="Ciri khas ' + escapeHtml(eco.label) + '">' +
            '<div class="ecosystem-section-head">' +
              '<h4 class="ecosystem-section-title">' + iconHtml('compass') + 'Ciri Khas Ekosistem</h4>' +
            '</div>' +
            '<ul class="ecosystem-character-grid">' + chars + '</ul>' +
          '</section>' +

          '<section class="ecosystem-section ecosystem-flagship-section" aria-label="Satwa ikonik ' + escapeHtml(eco.label) + '">' +
            '<div class="ecosystem-section-head">' +
              '<div><p class="ecosystem-section-kicker">Sorotan Satwa</p><h4 class="ecosystem-section-title">' + iconHtml('paw') + 'Satwa Ikonik Ekosistem Ini</h4></div>' +
              '<p class="ecosystem-section-note">Klik kartu untuk membuka profil lengkap.</p>' +
            '</div>' +
            (flagship.length
              ? '<div class="ecosystem-flagship-grid">' + flagship.map(flagshipCardHtml).join('') + '</div>'
              : '<p class="empty-text">Belum ada satwa ikonik yang dipetakan untuk ekosistem ini.</p>') +
          '</section>' +

          '<div class="ecosystem-split">' +
            '<section class="ecosystem-section ecosystem-species-section" aria-label="Daftar lengkap satwa ' + escapeHtml(eco.label) + '">' +
              '<div class="ecosystem-section-head">' +
                '<div><p class="ecosystem-section-kicker">Ensiklopedia Ekosistem</p><h4 class="ecosystem-section-title">' + iconHtml('users') + 'Semua Satwa Terpetakan</h4></div>' +
                '<span class="ecosystem-count-pill">' + animals.length + ' jenis</span>' +
              '</div>' +
              '<p class="ecosystem-section-text">Daftar ini mencakup seluruh satwa endemik pilihan yang mendiami ekosistem ini, termasuk satwa yang juga hidup di ekosistem lain.</p>' +
              '<details class="ecosystem-species-details">' +
                '<summary class="ecosystem-species-summary">' +
                  '<span class="ecosystem-species-summary-main">' + iconHtml('leaf') + 'Lihat daftar lengkap ' + animals.length + ' satwa</span>' +
                  '<span class="ecosystem-species-summary-toggle" aria-hidden="true"></span>' +
                '</summary>' +
                '<ul class="ecosystem-species-grid">' + animals.map(speciesItemHtml).join('') + '</ul>' +
              '</details>' +
            '</section>' +
            '<section class="ecosystem-section ecosystem-threat-section" aria-label="Ancaman dan catatan konservasi ' + escapeHtml(eco.label) + '">' +
              '<div class="ecosystem-section-head">' +
                '<h4 class="ecosystem-section-title">' + iconHtml('alert-triangle') + 'Ancaman Utama</h4>' +
              '</div>' +
              '<ul class="ecosystem-threat-list">' + threats + '</ul>' +
              '<div class="ecosystem-note">' +
                '<h5 class="ecosystem-note-title">' + iconHtml('shield') + 'Catatan konservasi</h5>' +
                '<p>' + escapeHtml(eco.conservationNote || '') + '</p>' +
              '</div>' +
            '</section>' +
          '</div>' +

          '<div class="ecosystem-split">' +
            '<section class="ecosystem-section ecosystem-park-section" aria-label="Kawasan lindung contoh ' + escapeHtml(eco.label) + '">' +
              '<div class="ecosystem-section-head">' +
                '<h4 class="ecosystem-section-title">' + iconHtml('trees') + 'Kawasan Lindung Contoh</h4>' +
              '</div>' +
              '<ul class="ecosystem-park-list">' + parks.join('') + '</ul>' +
              '<p class="ecosystem-section-foot">Tautan kawasan membuka profil wilayah terkait di Peta Habitat.</p>' +
            '</section>' +
            '<section class="ecosystem-section ecosystem-program-section" aria-label="Program konservasi terkait ' + escapeHtml(eco.label) + '">' +
              '<div class="ecosystem-section-head">' +
                '<h4 class="ecosystem-section-title">' + iconHtml('sprout') + 'Program Konservasi Terkait</h4>' +
              '</div>' +
              programsHtml +
            '</section>' +
          '</div>' +

          '<div class="ecosystem-panel-actions">' +
            '<a class="btn btn-accent" href="peta-habitat.html?ekosistem=' + encodeURIComponent(key) + '">Lihat di Peta Habitat ' + iconHtml('arrow-right') + '</a>' +
            '<a class="btn btn-outline" href="peta-habitat.html?region=' + encodeURIComponent(regions[0] || keys[0]) + '#profil-wilayah">' + iconHtml('map') + 'Buka Profil Wilayah</a>' +
            '<a class="text-link" href="metodologi.html">Catatan metodologi &amp; sumber ' + iconHtml('arrow-right') + '</a>' +
          '</div>' +
        '</div>';
    }

    let currentKey = null;

    function selectEcosystem(key, opts) {
      opts = opts || {};
      if (!ECOSYSTEMS[key]) return;
      if (currentKey === key) return;
      const animate = currentKey !== null;
      currentKey = key;
      tabs.forEach(function (tab) {
        const on = tab.dataset.ecosystem === key;
        tab.classList.toggle('active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      renderPanel(key, animate && !opts.instant);
      if (opts.updateHash) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search + '#' + key);
        } catch (err) { /* abaikan bila riwayat tidak tersedia */ }
      }
    }

    const params = new URLSearchParams(window.location.search);
    const hashKey = decodeURIComponent((window.location.hash || '').replace(/^#/, '')).toLowerCase();
    const paramKey = (params.get('ekosistem') || '').toLowerCase();
    let initialKey = keys[0];
    if (keys.indexOf(hashKey) > -1) initialKey = hashKey;
    else if (keys.indexOf(paramKey) > -1) initialKey = paramKey;

    tabsHost.addEventListener('click', function (e) {
      const tab = e.target.closest('.ecosystem-tab');
      if (!tab) return;
      selectEcosystem(tab.dataset.ecosystem, { updateHash: true });
    });

    tabsHost.addEventListener('keydown', function (e) {
      const current = e.target.closest('.ecosystem-tab');
      if (!current) return;
      const index = tabs.indexOf(current);
      let nextIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      e.preventDefault();
      const nextTab = tabs[nextIndex];
      nextTab.focus();
      selectEcosystem(nextTab.dataset.ecosystem, { updateHash: true });
    });

    window.addEventListener('hashchange', function () {
      const next = decodeURIComponent((window.location.hash || '').replace(/^#/, '')).toLowerCase();
      if (keys.indexOf(next) > -1 && next !== currentKey) selectEcosystem(next);
    });

    selectEcosystem(initialKey);
  }

  /* ======================================================================
     ANIMASI — scroll reveal halus yang menghormati reduced motion
     ====================================================================== */
  function initReveal() {
    const root = document.documentElement;
    const items = $$('[data-reveal]');
    root.classList.add('reveal-ready');
    if (!items.length) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ======================================================================
     INISIALISASI
     ====================================================================== */
  function init() {
    initGlobalModals();
    initHeader();
    initSearch();

    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    else if (page === 'map') initMap();
    else if (page === 'conservation') initConservation();
    else if (page === 'donate') initDonate();
    else if (page === 'methodology') initMethodology();
    else if (page === 'ecosystem') initEcosystem();

    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
