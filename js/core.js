/* RADLAB core: navigation, spectrum lab, DI, atlas filters, technique maths */
(function () {
  'use strict';

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    };
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    siteNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* ---------- X-ray spectrum lab ---------- */
  const specKvp = document.getElementById('spec-kvp');
  const specMas = document.getElementById('spec-mas');

  if (specKvp && specMas) {
    const kvpOut = document.getElementById('spec-kvp-out');
    const masOut = document.getElementById('spec-mas-out');
    const maxOut = document.getElementById('out-max');
    const qtyOut = document.getElementById('out-qty');
    const lineEl = document.getElementById('spec-line');
    const areaEl = document.getElementById('spec-area');
    const kLabel = document.getElementById('spec-k-label');

    const LEFT = 54, RIGHT = 536, TOP = 26, BOTTOM = 214, AXIS_MAX = 150;
    const W = RIGHT - LEFT, H = BOTTOM - TOP;
    const xFor = (E) => LEFT + (E / AXIS_MAX) * W;
    const yFor = (v) => BOTTOM - v * H;
    const gauss = (x, mu, sigma) => Math.exp(-Math.pow((x - mu) / sigma, 2));

    function rawSpectrum(E, emax) {
      // Filtered bremsstrahlung continuum (teaching shape).
      let value = (emax - E) * (1 - Math.exp(-Math.pow(E / 14, 3)));
      // Tungsten K peaks at about 59 and 67 keV.
      if (emax > 71) {
        value += gauss(E, 59, 1.45) * (emax - 59) * 1.15;
        value += gauss(E, 67, 1.45) * (emax - 67) * 0.45;
      }
      return Math.max(value, 0);
    }

    function updateSpectrum() {
      const kvp = Number(specKvp.value);
      const mas = Number(specMas.value);
      const samples = [];
      let maxRaw = 0;
      for (let E = 2; E <= kvp + 0.0001; E += 0.5) {
        const raw = rawSpectrum(E, kvp);
        if (raw > maxRaw) maxRaw = raw;
        samples.push([E, raw]);
      }
      // Relative output: proportional to mAs and roughly to kVp squared.
      const amp = Math.pow(kvp / 140, 2) * (mas / 50);
      const points = samples.map(([E, raw]) => {
        const v = maxRaw > 0 ? (raw / maxRaw) * amp : 0;
        return xFor(E).toFixed(1) + ',' + yFor(v).toFixed(1);
      });
      lineEl.setAttribute('points', points.join(' '));
      const first = samples[0][0];
      const last = samples[samples.length - 1][0];
      areaEl.setAttribute('d',
        'M ' + xFor(first).toFixed(1) + ',' + BOTTOM +
        ' L ' + points.join(' L ') +
        ' L ' + xFor(last).toFixed(1) + ',' + BOTTOM + ' Z'
      );

      kvpOut.textContent = kvp + ' kVp';
      masOut.textContent = mas + ' mAs';
      maxOut.textContent = kvp + ' keV';
      qtyOut.textContent = Math.round(amp * 100) + '%';
      if (kLabel) kLabel.style.opacity = kvp > 71 ? '0.9' : '0';
    }

    specKvp.addEventListener('input', updateSpectrum);
    specMas.addEventListener('input', updateSpectrum);
    updateSpectrum();
  }

  /* ---------- DI calculator ---------- */
  const diEi = document.getElementById('di-ei');
  const diTarget = document.getElementById('di-target');

  if (diEi && diTarget) {
    const diOut = document.getElementById('di-out');
    const diFactor = document.getElementById('di-factor');
    const diStatus = document.getElementById('di-status');

    function updateDi() {
      const ei = parseFloat(diEi.value);
      const target = parseFloat(diTarget.value);
      if (!isFinite(ei) || !isFinite(target) || ei <= 0 || target <= 0) {
        diOut.textContent = '—';
        diFactor.textContent = 'Enter positive EI values to calculate.';
        diStatus.textContent = 'Waiting for values.';
        diStatus.className = 'di-status warn';
        return;
      }
      const di = 10 * Math.log10(ei / target);
      const factor = ei / target;
      const clean = Math.abs(di) < 0.05 ? 0 : di;
      diOut.textContent = (clean >= 0 ? '+' : '−') + Math.abs(clean).toFixed(1);
      diFactor.textContent = 'Receptor exposure ≈ ' + factor.toFixed(2) + ' × target';
      const abs = Math.abs(di);
      if (abs <= 1) {
        diStatus.textContent = 'Within the usual ±1 range.';
        diStatus.className = 'di-status good';
      } else if (abs <= 3) {
        diStatus.textContent = 'Outside ±1. Review the technique and the image.';
        diStatus.className = 'di-status warn';
      } else {
        diStatus.textContent = 'Large deviation. Check exposure and protocol before you repeat.';
        diStatus.className = 'di-status bad';
      }
    }

    diEi.addEventListener('input', updateDi);
    diTarget.addEventListener('input', updateDi);
    updateDi();
  }

  /* ---------- Positioning atlas filters ---------- */
  const chips = document.querySelectorAll('.chip[data-filter]');
  const projections = document.querySelectorAll('.proj[data-region]');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((other) => {
        const active = other === chip;
        other.classList.toggle('active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      const filter = chip.dataset.filter;
      projections.forEach((card) => {
        card.hidden = !(filter === 'all' || card.dataset.region === filter);
      });
    });
  });

  /* ---------- Technique adjuster ---------- */
  const oldKvpEl = document.getElementById('calc-old-kvp');
  const oldMasEl = document.getElementById('calc-old-mas');
  const oldSidEl = document.getElementById('calc-old-sid');
  const oldGridEl = document.getElementById('calc-old-grid');
  const newKvpEl = document.getElementById('calc-new-kvp');
  const newSidEl = document.getElementById('calc-new-sid');
  const newGridEl = document.getElementById('calc-new-grid');

  if (oldKvpEl && newGridEl) {
    const calcOut = document.getElementById('calc-out');
    const calcBreakdown = document.getElementById('calc-breakdown');

    function formatMas(value) {
      if (value >= 100) return value.toFixed(0);
      if (value >= 10) return value.toFixed(1);
      return value.toFixed(2);
    }

    function addRow(label, factorText) {
      const li = document.createElement('li');
      const left = document.createElement('span');
      const right = document.createElement('span');
      left.textContent = label;
      right.textContent = factorText;
      li.append(left, right);
      calcBreakdown.appendChild(li);
    }

    function updateCalc() {
      const okvp = parseFloat(oldKvpEl.value);
      const omas = parseFloat(oldMasEl.value);
      const osid = parseFloat(oldSidEl.value);
      const ogrid = parseFloat(oldGridEl.value);
      const nkvp = parseFloat(newKvpEl.value);
      const nsid = parseFloat(newSidEl.value);
      const ngrid = parseFloat(newGridEl.value);

      calcBreakdown.innerHTML = '';
      const values = [okvp, omas, osid, ogrid, nkvp, nsid, ngrid];
      if (values.some((v) => !isFinite(v) || v <= 0)) {
        calcOut.textContent = '—';
        addRow('Enter positive values in every field.', '');
        return;
      }

      // 15% rule: a 15% rise in kVp halves mAs (and a 15% drop doubles it).
      const kvpFactor = Math.pow(2, (okvp - nkvp) / (0.15 * okvp));
      const distFactor = Math.pow(nsid / osid, 2);
      const gridFactor = ngrid / ogrid;
      const newMas = omas * kvpFactor * distFactor * gridFactor;

      calcOut.textContent = formatMas(newMas);
      const pct = ((nkvp - okvp) / okvp) * 100;
      addRow('kVp: ' + okvp + ' → ' + nkvp + ' (' + (pct >= 0 ? '+' : '') + pct.toFixed(0) + '%)', '× ' + kvpFactor.toFixed(2));
      addRow('SID: ' + osid + ' → ' + nsid + ' cm', '× ' + distFactor.toFixed(2));
      addRow('Grid: ' + oldGridEl.selectedOptions[0].textContent + ' → ' + newGridEl.selectedOptions[0].textContent, '× ' + gridFactor.toFixed(2));
    }

    [oldKvpEl, oldMasEl, oldSidEl, oldGridEl, newKvpEl, newSidEl, newGridEl].forEach((el) => {
      el.addEventListener('input', updateCalc);
      el.addEventListener('change', updateCalc);
    });
    updateCalc();
  }
})();
