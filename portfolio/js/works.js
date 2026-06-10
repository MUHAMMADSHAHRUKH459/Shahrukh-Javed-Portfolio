/* ============================================
   WORKS PAGE — works.js
   Filter tabs logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const cats = card.dataset.category || '';

        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
          // Re-trigger reveal if needed
          setTimeout(() => card.classList.add('visible'), 10);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

});