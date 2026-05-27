// archive.js — Archive page filter functionality

document.addEventListener('DOMContentLoaded', () => {

  const filterBtns = document.querySelectorAll('.af-btn');
  const archiveItems = document.querySelectorAll('.archive-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter items
      archiveItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-type') === filter) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          item.style.transform = 'translateY(12px)';
          setTimeout(() => {
            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 10);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

});
