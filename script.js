// Smooth scroll to sections
document.querySelectorAll('.heading-card').forEach(card => {
  card.addEventListener('click', () => {
    const id = card.dataset.target;
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior:'smooth', block:'start' });

    // Highlight effect
    el.classList.add('highlight');
    setTimeout(() => el.classList.remove('highlight'), 1000);
  });
});

// Keyboard shortcuts (1,2,3 to jump to sections)
window.addEventListener('keydown', (e) => {
  if (['1','2','3'].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    const cards = document.querySelectorAll('.heading-card');
    if (cards[idx]) cards[idx].click();
  }
});
