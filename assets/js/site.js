// Publication theme filtering
(function () {
  'use strict';

  var filters = document.querySelectorAll('.pub-filter');
  var entries = document.querySelectorAll('.pub-entry');

  if (!filters.length || !entries.length) return;

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      // Update active button
      filters.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      // Filter entries
      entries.forEach(function (entry) {
        if (filter === 'all' || entry.getAttribute('data-theme') === filter) {
          entry.style.display = '';
        } else {
          entry.style.display = 'none';
        }
      });
    });
  });
})();
