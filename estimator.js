/* Project Estimator — multi-step form with calibrated dynamic output */
(() => {
  'use strict';

  const root = document.querySelector('.estimator');
  if (!root) return;

  const state = { step: 1, answers: {} };
  const totalSteps = 5;

  const steps = root.querySelectorAll('.est-step');
  const progress = root.querySelector('.est-progress');
  const progressSteps = progress ? progress.querySelectorAll('.step') : [];
  const result = root.querySelector('.est-result');

  const update = () => {
    progress.dataset.step = state.step;
    progressSteps.forEach((s, idx) => {
      s.classList.remove('active', 'done');
      if (idx + 1 < state.step) s.classList.add('done');
      if (idx + 1 === state.step) s.classList.add('active');
    });
    steps.forEach((s, idx) => s.classList.toggle('active', idx + 1 === state.step));
  };

  // Option clicks
  steps.forEach((step, idx) => {
    const opts = step.querySelectorAll('.est-opt');
    const key = step.dataset.key;
    opts.forEach(opt => {
      opt.addEventListener('click', () => {
        opts.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        state.answers[key] = { value: opt.dataset.value, label: opt.querySelector('.opt-name').textContent };
        // Auto-advance after a beat
        setTimeout(() => {
          if (state.step < totalSteps) {
            state.step++;
            update();
          } else {
            renderResult();
          }
        }, 380);
      });
    });
  });

  // Back navigation
  root.querySelectorAll('.est-back').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.step > 1) {
        state.step--;
        update();
      }
    });
  });

  // Restart
  const restart = root.querySelector('.est-restart');
  if (restart) {
    restart.addEventListener('click', (e) => {
      e.preventDefault();
      state.step = 1;
      state.answers = {};
      result.classList.remove('active');
      root.querySelectorAll('.est-opt.selected').forEach(o => o.classList.remove('selected'));
      update();
    });
  }

  // Calibrated calculation
  const calc = () => {
    const a = state.answers;

    // Base architectural fee by typology (USD)
    const typoBase = {
      residential: 425000,
      hospitality: 580000,
      commercial: 510000,
      master_planning: 340000,
      adaptive_reuse: 460000
    }[a.typology?.value] || 425000;

    // Scope multipliers
    const scopeMult = {
      new_construction: 1.0,
      renovation: 1.15,
      restoration: 1.35,
      interior_arch: 0.72
    }[a.scope?.value] || 1.0;

    // Location multipliers
    const locMult = {
      charleston: 1.0,
      aspen: 1.32,
      coastal_se: 1.08,
      mountain_w: 1.22,
      international: 1.55
    }[a.location?.value] || 1.0;

    // Scale multipliers (architectural fee)
    const scaleFeeMult = {
      under_5k: 0.65,
      five_to_ten: 1.0,
      ten_to_twenty: 1.6,
      over_20k: 2.4,
      multi: 3.2
    }[a.scale?.value] || 1.0;

    // Finish multipliers
    const finishMult = {
      refined: 1.0,
      bespoke: 1.32,
      heirloom: 1.78
    }[a.finish?.value] || 1.0;

    // Architectural fee range (lower and upper bounds)
    const feeMid = typoBase * scopeMult * locMult * scaleFeeMult * finishMult;
    const feeLow = Math.round(feeMid * 0.86 / 5000) * 5000;
    const feeHigh = Math.round(feeMid * 1.18 / 5000) * 5000;

    // Construction budget — scale-dependent, finish-amplified
    const constructionBase = {
      under_5k: 3.1,
      five_to_ten: 6.5,
      ten_to_twenty: 12.4,
      over_20k: 22,
      multi: 38
    }[a.scale?.value] || 6.5;
    const constructionMid = constructionBase * locMult * finishMult * (scopeMult * 0.95);
    const constructionLow = (constructionMid * 0.84).toFixed(1);
    const constructionHigh = (constructionMid * 1.22).toFixed(1);

    // Timeline (months)
    const timelineBase = {
      under_5k: 14,
      five_to_ten: 22,
      ten_to_twenty: 30,
      over_20k: 40,
      multi: 54
    }[a.scale?.value] || 22;
    const timelineFinishAdd = { refined: 0, bespoke: 3, heirloom: 7 }[a.finish?.value] || 0;
    const timelineScopeAdd = { new_construction: 0, renovation: 4, restoration: 8, interior_arch: -4 }[a.scope?.value] || 0;
    const timelineMid = timelineBase + timelineFinishAdd + timelineScopeAdd;
    const timelineLow = Math.max(8, Math.round(timelineMid * 0.85));
    const timelineHigh = Math.round(timelineMid * 1.18);

    // Engagement model recommendation
    let engagement = 'Full Architectural Service';
    if (a.scope?.value === 'interior_arch') engagement = 'Design-Only Engagement';
    else if (a.scale?.value === 'multi' || a.typology?.value === 'master_planning') engagement = 'Master Planning Engagement';
    else if (a.scope?.value === 'restoration' && a.finish?.value === 'refined') engagement = 'Consultancy & Stewardship';

    return {
      feeRange: `$${(feeLow / 1000).toFixed(0)}K – $${(feeHigh / 1000).toFixed(0)}K`,
      constructionRange: `$${constructionLow}M – $${constructionHigh}M`,
      timeline: `${timelineLow}–${timelineHigh} months`,
      engagement
    };
  };

  const renderResult = () => {
    const out = calc();
    const html = `
      <div class="est-stationery">
        <div class="est-letterhead">
          <div class="lh-mark">Holloway <span class="amp">&amp;</span> Vale</div>
          <div class="lh-sub">Charleston · Aspen · Architects</div>
        </div>
        <h2>Preliminary Engagement Summary</h2>
        <div class="est-result-row">
          <div class="er-key">Architectural Fee Range</div>
          <div class="er-val"><em>${out.feeRange}</em></div>
        </div>
        <div class="est-result-row">
          <div class="er-key">Estimated Construction Budget</div>
          <div class="er-val">${out.constructionRange}</div>
        </div>
        <div class="est-result-row">
          <div class="er-key">Anticipated Engagement Timeline</div>
          <div class="er-val">${out.timeline}<br><span style="font-family:var(--font-mono);font-size:0.62rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--stone);">From inquiry to occupancy</span></div>
        </div>
        <div class="est-result-row">
          <div class="er-key">Recommended Model</div>
          <div class="er-val"><em>${out.engagement}</em></div>
        </div>
        <div class="est-footnote">For orientation only · Every engagement is bespoke</div>
        <div class="est-cta">
          <a href="#contact" class="btn btn--oxblood" onclick="document.querySelector('[data-tab=contact]').click();return false;">
            <span>Begin a formal conversation</span>
            <span class="arrow">→</span>
          </a>
        </div>
        <a href="#" class="est-restart" id="est-restart-link">← Begin a new estimate</a>
      </div>
    `;
    result.innerHTML = html;
    result.classList.add('active');
    // Hide step panels
    steps.forEach(s => s.classList.remove('active'));
    if (progress) progress.style.opacity = '0.4';

    // Restart binding
    document.getElementById('est-restart-link').addEventListener('click', (e) => {
      e.preventDefault();
      state.step = 1;
      state.answers = {};
      result.classList.remove('active');
      root.querySelectorAll('.est-opt.selected').forEach(o => o.classList.remove('selected'));
      if (progress) progress.style.opacity = '1';
      update();
    });
  };

  update();
})();
