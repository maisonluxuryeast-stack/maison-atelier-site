/* Sensibility Study — weighted archetype quiz */
(() => {
  'use strict';

  const root = document.querySelector('.quiz');
  if (!root) return;

  const archetypes = {
    modernist: {
      name: 'The Restrained Modernist',
      desc: 'You are drawn to architecture that knows when to fall silent — monolithic materials, considered proportions, and the dignity of a single beautiful gesture. Light is your favored ornament. You believe restraint, properly held, is the most powerful posture a room can take.',
      projects: [
        { name: 'Snowmass Ridge Residence', loc: 'Aspen, Colorado', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80' },
        { name: 'Roaring Fork Residence', loc: 'Aspen, Colorado', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80' },
        { name: 'Aspen Highlands Gallery', loc: 'Aspen, Colorado', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' }
      ]
    },
    traditionalist: {
      name: 'The Romantic Traditionalist',
      desc: 'Your eye finds rest in detail, ornament, and the slow accumulation of heritage materials. You believe a house should feel as if it has always been there — that comfort and beauty are inseparable, and that a well-made cornice is not a luxury but a kindness to the eye.',
      projects: [
        { name: 'The Tradd Street House', loc: 'Charleston, South Carolina', img: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80' },
        { name: 'Pinckney Library House', loc: 'Charleston, South Carolina', img: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&q=80' },
        { name: 'Rainbow Row Atelier', loc: 'Charleston, South Carolina', img: 'https://images.unsplash.com/photo-1600573472556-e636c2acda88?auto=format&fit=crop&w=800&q=80' }
      ]
    },
    naturalist: {
      name: 'The Material Naturalist',
      desc: 'You believe in the honest speech of materials — the visible grain of oak, the cool weight of limestone, the warm imperfection of hand-finished plaster. Structure should not be hidden but offered. You want a house that feels rooted in the geology of its place.',
      projects: [
        { name: 'The Edisto Marsh House', loc: 'Edisto Island, SC', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80' },
        { name: 'Maybank Vineyard Pavilion', loc: 'Wadmalaw Island, SC', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80' },
        { name: 'Castle Creek Compound', loc: 'Aspen, Colorado', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80' }
      ]
    },
    heritage: {
      name: 'The Adaptive Heritage',
      desc: 'You are drawn to old bones reimagined — a 19th-century rice mill turned distillery, a single-house restored without erasure. You want history kept legible, but not embalmed. The most interesting buildings, in your reading, are the ones that have been allowed to keep growing.',
      projects: [
        { name: 'The Hasell Street Restoration', loc: 'Charleston, South Carolina', img: 'https://images.unsplash.com/photo-1600566753104-685f4f24cb4d?auto=format&fit=crop&w=800&q=80' },
        { name: 'Independent Spirit Distillery', loc: 'North Charleston, SC', img: 'https://images.unsplash.com/photo-1601762603339-fd61e28b698a?auto=format&fit=crop&w=800&q=80' },
        { name: 'The Cannon Green Hotel', loc: 'Charleston, South Carolina', img: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80' }
      ]
    }
  };

  const state = { step: 0, scores: { modernist: 0, traditionalist: 0, naturalist: 0, heritage: 0 } };
  const steps = root.querySelectorAll('.quiz-step');
  const result = root.querySelector('.quiz-result');
  const bar = root.querySelector('.quiz-progress .bar::after');
  const counter = root.querySelector('.quiz-progress .counter');
  const barFill = root.querySelector('.quiz-progress .bar');
  const totalSteps = steps.length;

  const updateProgress = () => {
    const pct = ((state.step) / totalSteps) * 100;
    if (barFill) barFill.style.setProperty('--pct', pct + '%');
    if (barFill) {
      const after = barFill.querySelector('.bar-fill');
      if (after) after.style.width = pct + '%';
    }
    if (counter) counter.textContent = `${String(state.step + 1).padStart(2, '0')} / ${String(totalSteps).padStart(2, '0')}`;
  };

  // Initialize per-step UI
  steps.forEach((step, idx) => {
    step.classList.toggle('active', idx === 0);
    const opts = step.querySelectorAll('.quiz-opt');
    opts.forEach(opt => {
      opt.addEventListener('click', () => {
        opts.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        // Tally weights — each opt has data-weights e.g. "modernist:2,naturalist:1"
        const weights = (opt.dataset.weights || '').split(',');
        weights.forEach(w => {
          const [arch, pts] = w.split(':');
          if (arch && pts && state.scores[arch] !== undefined) {
            state.scores[arch] += parseFloat(pts);
          }
        });
        setTimeout(() => {
          if (idx + 1 < totalSteps) {
            state.step = idx + 1;
            steps.forEach((s, i) => s.classList.toggle('active', i === state.step));
            updateProgress();
            // Scroll into view
            const top = root.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top, behavior: 'smooth' });
          } else {
            renderResult();
          }
        }, 380);
      });
    });
  });

  const renderResult = () => {
    // Determine top archetype
    let top = 'modernist';
    let topScore = -1;
    Object.entries(state.scores).forEach(([k, v]) => {
      if (v > topScore) { topScore = v; top = k; }
    });
    const a = archetypes[top];
    const projectsHtml = a.projects.map(p => `
      <a class="qrp-card" href="work.html" data-cursor="view">
        <div class="qrp-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
        <div class="qrp-body">
          <div class="qrp-name">${p.name}</div>
          <div class="qrp-loc">${p.loc}</div>
        </div>
      </a>
    `).join('');

    result.innerHTML = `
      <div class="qr-eye">Your Sensibility</div>
      <h2>${a.name}</h2>
      <p class="qr-desc">${a.desc}</p>
      <div class="quiz-result-projects">${projectsHtml}</div>
      <a href="#" class="btn btn--oxblood" id="quiz-conversation">
        <span>Begin a conversation about your sensibility</span>
        <span class="arrow">→</span>
      </a>
      <div style="margin-top:1.5rem;">
        <a href="#" id="quiz-restart" style="font-family:var(--font-mono);font-size:0.66rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--stone);">← Begin again</a>
      </div>
    `;

    steps.forEach(s => s.classList.remove('active'));
    result.classList.add('active');
    const top2 = result.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: top2, behavior: 'smooth' });

    document.getElementById('quiz-restart').addEventListener('click', (e) => {
      e.preventDefault();
      state.step = 0;
      state.scores = { modernist: 0, traditionalist: 0, naturalist: 0, heritage: 0 };
      result.classList.remove('active');
      steps.forEach((s, i) => {
        s.classList.toggle('active', i === 0);
        s.querySelectorAll('.quiz-opt.selected').forEach(o => o.classList.remove('selected'));
      });
      updateProgress();
    });

    document.getElementById('quiz-conversation').addEventListener('click', (e) => {
      e.preventDefault();
      const contactTab = document.querySelector('[data-tab=contact]');
      if (contactTab) contactTab.click();
    });
  };

  updateProgress();
})();
