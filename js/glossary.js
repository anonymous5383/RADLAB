/* RADLAB glossary */
(function () {
  'use strict';

  /* ---------- Glossary ---------- */
  const terms = [
    { term: 'ALARA', def: 'As Low As Reasonably Achievable. Make every exposure as small as practical while still getting the image you need.' },
    { term: 'Anode', def: 'The positive electrode of the X-ray tube. It contains the tungsten target that electrons hit to make X-rays.' },
    { term: 'Anode heel effect', def: 'The beam is stronger on the cathode side and weaker on the anode side, because the anode absorbs some photons. Put thicker anatomy under the cathode side.' },
    { term: 'Attenuation', def: 'The reduction of X-ray beam intensity as it passes through matter. Photons are either absorbed or scattered.' },
    { term: 'Automatic exposure control (AEC)', def: 'A system that stops the exposure when enough radiation reaches the chosen detector chambers. Select chambers that cover the anatomy of interest.' },
    { term: 'Bremsstrahlung', def: 'Radiation made when an electron slows down or bends near a nucleus. It makes up most of the X-ray beam and gives a continuous spectrum.' },
    { term: 'Bucky', def: 'A moving grid mechanism in the table or wall stand. It absorbs scatter and blurs the grid lines out of the image.' },
    { term: 'Collimation', def: 'Limiting the useful beam to the area of interest with lead shutters. It lowers patient dose and reduces scatter.' },
    { term: 'Compton interaction', def: 'An incoming photon hits a loosely bound outer electron and is scattered at an angle. Scatter adds fog and is the main source of occupational dose.' },
    { term: 'Contrast resolution', def: 'The ability to tell apart tissues with small differences in attenuation, such as soft tissue and fluid.' },
    { term: 'Deviation index (DI)', def: 'A number that shows how far the received exposure index is from the target. DI = 10 log10(EI received ÷ EI target).' },
    { term: 'DICOM', def: 'Digital Imaging and Communications in Medicine. The standard format for storing, sending and viewing medical images.' },
    { term: 'Exposure index (EI)', def: 'A vendor-specific number that relates to how much radiation reached the image receptor. A higher EI means more receptor exposure for that system.' },
    { term: 'Filtration', def: 'Aluminium layers that remove low-energy photons from the beam. They would be absorbed by the patient and add dose without reaching the detector.' },
    { term: 'Focal spot', def: 'The small area on the anode where X-rays are made. A smaller focal spot gives sharper detail. The actual focal spot is larger than the effective focal spot.' },
    { term: 'Grid', def: 'Thin lead strips placed between the patient and the image receptor. They absorb scattered photons that travel at an angle and improve contrast.' },
    { term: 'Grid cutoff', def: 'A loss of exposure at the image edges. It happens when the grid is off-centre, tilted or used with the wrong SID or focal range.' },
    { term: 'Half-value layer (HVL)', def: 'The thickness of material that cuts the beam intensity in half. A more penetrating beam has a larger HVL.' },
    { term: 'Image receptor (IR)', def: 'The device that captures the X-ray image, such as a flat-panel detector or a cassette with a CR plate.' },
    { term: 'Kilovoltage peak (kVp)', def: 'The highest voltage applied across the tube. It sets the maximum and average photon energy, so it controls beam quality and penetration.' },
    { term: 'Magnification', def: 'The size increase of the image compared with the object. Magnification factor = SID ÷ SOD.' },
    { term: 'Milliampere-seconds (mAs)', def: 'Tube current (mA) multiplied by exposure time (s). It controls the number of photons in the beam, so it sets beam quantity.' },
    { term: 'Object-to-image distance (OID)', def: 'The distance from the object (the anatomy) to the image receptor. A small OID reduces magnification and blur.' },
    { term: 'PACS', def: 'Picture Archiving and Communication System. The network that stores and shares medical images.' },
    { term: 'Photoelectric interaction', def: 'An incoming photon is fully absorbed by an inner-shell electron. This happens more in bone than in soft tissue and gives the image its subject contrast.' },
    { term: 'Quantum mottle', def: 'Graininess on an image caused by too few photons reaching the detector, usually from too low an exposure.' },
    { term: 'Reciprocity law', def: 'For the same mAs, any mA and time combination gives the same exposure. For example, 100 mA × 0.1 s = 10 mAs and 200 mA × 0.05 s = 10 mAs.' },
    { term: 'Scatter radiation', def: 'Photons that change direction in the patient, mostly by Compton interactions. It fogs the image and exposes staff.' },
    { term: 'Source-to-image distance (SID)', def: 'The distance from the X-ray tube focal spot to the image receptor. A longer SID reduces magnification and improves detail.' },
    { term: 'Source-to-object distance (SOD)', def: 'The distance from the focal spot to the object. SOD = SID − OID.' },
    { term: 'Spatial resolution', def: 'The ability to show small structures as separate details. It is often measured in line pairs per millimetre.' },
    { term: 'Thermionic emission', def: 'The release of electrons from the heated filament. It is the first step of X-ray production.' },
    { term: 'Window width and level', def: 'Display settings for digital images. Window width controls contrast and window level controls brightness. They do not change the exposure.' }
  ];

  const glossList = document.getElementById('gloss-list');
  const glossSearch = document.getElementById('gloss-search');
  const glossLetters = document.getElementById('gloss-letters');
  const glossCount = document.getElementById('gloss-count');
  const glossEmpty = document.getElementById('gloss-empty');

  if (glossList && glossSearch && glossLetters && glossCount && glossEmpty) {
    let activeLetter = 'All';

    const letterSet = new Set(terms.map((t) => t.term.charAt(0).toUpperCase()));
    const letterList = ['All'].concat(Array.from(letterSet).sort());

    function renderGlossary() {
      const query = glossSearch.value.trim().toLowerCase();
      const filtered = terms.filter((t) => {
        const matchesLetter = activeLetter === 'All' || t.term.charAt(0).toUpperCase() === activeLetter;
        const matchesQuery = !query || t.term.toLowerCase().includes(query) || t.def.toLowerCase().includes(query);
        return matchesLetter && matchesQuery;
      });

      glossList.innerHTML = '';
      filtered.forEach((t) => {
        const wrap = document.createElement('div');
        wrap.className = 'gloss-item';
        const dt = document.createElement('dt');
        dt.textContent = t.term;
        const dd = document.createElement('dd');
        dd.textContent = t.def;
        wrap.append(dt, dd);
        glossList.appendChild(wrap);
      });

      glossCount.textContent = 'Showing ' + filtered.length + ' of ' + terms.length + ' terms';
      const none = filtered.length === 0;
      glossList.hidden = none;
      glossEmpty.hidden = !none;
    }

    function setActiveLetter(letter) {
      activeLetter = letter;
      glossLetters.querySelectorAll('button').forEach((btn) => {
        const on = btn.dataset.letter === letter;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
      renderGlossary();
    }

    letterList.forEach((letter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-btn' + (letter === 'All' ? ' active' : '');
      btn.dataset.letter = letter;
      btn.textContent = letter;
      btn.setAttribute('aria-pressed', String(letter === 'All'));
      btn.addEventListener('click', () => setActiveLetter(letter));
      glossLetters.appendChild(btn);
    });

    glossSearch.addEventListener('input', renderGlossary);
    renderGlossary();
  }
})();
