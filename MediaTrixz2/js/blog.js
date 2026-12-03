/* ============================================================
   MEDIATRIXZ — Journal / Blog renderer
   ============================================================ */

(function () {
  'use strict';

  const articles = [
    {
      tag: 'Strategy',
      title: 'Why Brand Consistency Compounds Over Time',
      excerpt:
        'Small, repeated brand decisions create disproportionate long-term value. Here’s how we think about consistency.',
      link: '#contact'
    },
    {
      tag: 'Marketing',
      title: 'Performance Marketing for Growing Brands in 2025',
      excerpt:
        'The channels have changed. The fundamentals haven’t. A practical framework for scaling paid media with intent.',
      link: '#contact'
    },
    {
      tag: 'Design',
      title: 'The Anatomy of a High-Converting Homepage',
      excerpt:
        'From first impression to final CTA — the structural decisions that move visitors toward action.',
      link: '#contact'
    }
  ];

  const grid = document.getElementById('journalGrid');
  if (!grid) return;

  grid.innerHTML = articles
    .map(
      (a, i) => `
      <article class="journal__card" data-reveal data-reveal-delay="${i + 1}">
        <span class="journal__card-tag">${a.tag}</span>
        <h3 class="journal__card-title">${a.title}</h3>
        <p class="journal__card-excerpt">${a.excerpt}</p>
        <a href="${a.link}" class="journal__card-link">
          Read More
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </a>
      </article>`
    )
    .join('');

  if (window.MEDIATRIXZ && window.MEDIATRIXZ.refreshReveals) {
    window.MEDIATRIXZ.refreshReveals();
  }

})();