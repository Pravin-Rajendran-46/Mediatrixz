/* ============================================================
   MEDIATRIXZ — Portfolio (Work) renderer
   ============================================================ */

(function () {
  'use strict';

  const projects = [
    {
      tag: 'Branding · Web',
      title: 'Coastal Retail Co.',
      meta: 'Singapore · Brand Identity',
      variant: 1
    },
    {
      tag: 'Digital Campaign',
      title: 'Nexa Hospitality',
      meta: 'Tamil Nadu · Meta Ads',
      variant: 2
    },
    {
      tag: 'E-commerce',
      title: 'Marina Lifestyle',
      meta: 'Vedaranyam · Website',
      variant: 3
    },
    {
      tag: 'Brand Systems',
      title: 'Greenline Foods',
      meta: 'Nagapattinam · Identity',
      variant: 4
    }
  ];

  const grid = document.getElementById('workGrid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (p, i) => `
      <article class="work__item work__item--${p.variant}" data-reveal data-reveal-delay="${(i % 2) + 1}">
        <div class="work__item-inner">
          <div class="work__item-bg"></div>
          <div class="work__item-pattern"></div>
        </div>
        <div class="work__item-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
        <div class="work__item-content">
          <span class="work__item-tag">${p.tag}</span>
          <div>
            <h3 class="work__item-title">${p.title}</h3>
            <p class="work__item-meta">${p.meta}</p>
          </div>
        </div>
      </article>`
    )
    .join('');

  // Re-scan reveals
  if (window.MEDIATRIXZ && window.MEDIATRIXZ.refreshReveals) {
    window.MEDIATRIXZ.refreshReveals();
  }

})();