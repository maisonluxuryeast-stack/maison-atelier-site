/* Floorplan Viewer — Tradd Street House */
(() => {
  'use strict';

  const rooms = {
    foyer: {
      name: 'Entry Foyer',
      meta: '142 sq ft · Restored',
      desc: 'The original 1843 single-house entry, restored with reclaimed heart-pine flooring and a hand-leveled plaster ceiling. Brass sconces flank a custom oxidized-zinc console.',
      img: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80'
    },
    parlor: {
      name: 'Front Parlor',
      meta: '386 sq ft · Restored',
      desc: 'South-facing parlor recovered to its original proportions after the 1971 partition wall was removed. Limewashed plaster, twelve-foot ceilings, and original cypress millwork around the marble mantle.',
      img: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80'
    },
    library: {
      name: 'Library',
      meta: '274 sq ft · New construction',
      desc: 'A new walnut-paneled library in the rear addition, with floor-to-ceiling shelving milled to match the cornice rhythm of the original house. North light filtered through linen sheers.',
      img: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80'
    },
    kitchen: {
      name: 'Kitchen',
      meta: '512 sq ft · New construction',
      desc: 'A working kitchen built against the garden, anchored by a quarried Tennessee limestone island and unlacquered brass hardware. La Cornue range, hand-thrown English tile, oak beams reclaimed from a Sumter county barn.',
      img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80'
    },
    dining: {
      name: 'Dining Room',
      meta: '298 sq ft · Restored',
      desc: 'The original dining room, now opening to the garden through a pair of reclaimed cypress French doors. Hand-painted scenic wallpaper after a de Gournay reference, custom commissioned for the room.',
      img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80'
    },
    garden: {
      name: 'Walled Garden',
      meta: '2,180 sq ft · Designed in collaboration',
      desc: 'A formal walled garden designed with the late landscape architect Sheila Wertimer in 2022. Charleston brick walls, a central reflecting pool, espaliered Meyer lemons against the south-facing wall.',
      img: 'https://images.unsplash.com/photo-1597211833712-5e41faa202ea?auto=format&fit=crop&w=1200&q=80'
    },
    piazza: {
      name: 'South Piazza',
      meta: '420 sq ft · Restored',
      desc: 'The double-height side piazza, structurally repaired and re-set on its original brick piers. New mahogany decking, brass-detailed ceiling fans, and the original fluted columns retained and refinished.',
      img: 'https://images.unsplash.com/photo-1600573472556-e636c2acda88?auto=format&fit=crop&w=1200&q=80'
    },
    studio: {
      name: 'Garden Studio',
      meta: '348 sq ft · New outbuilding',
      desc: 'A small new studio at the rear of the garden, built in the dependency tradition. Whitewashed brick exterior, north-facing skylight, oak floors.',
      img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    }
  };

  const panel = document.querySelector('.fp-panel');
  if (!panel) return;

  const setPanel = (roomKey) => {
    const r = rooms[roomKey];
    if (!r) return;
    panel.classList.add('has-data');
    panel.innerHTML = `
      <div class="fp-img"><img src="${r.img}" alt="${r.name}" loading="lazy" /></div>
      <div class="fp-meta">${r.meta}</div>
      <div class="fp-name">${r.name}</div>
      <div class="fp-desc">${r.desc}</div>
    `;
  };

  document.querySelectorAll('.fp-svg-wrap .hotspot').forEach(spot => {
    spot.addEventListener('click', () => {
      const key = spot.dataset.room;
      document.querySelectorAll('.fp-svg-wrap .room').forEach(r => r.classList.remove('active'));
      const roomEl = document.querySelector(`.fp-svg-wrap [data-room-shape="${key}"]`);
      if (roomEl) roomEl.classList.add('active');
      setPanel(key);
    });
  });
})();
