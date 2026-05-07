(function () {
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('#main-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open');
    });
  }

  var year = document.querySelector('#year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (window.AOS) {
    window.AOS.init({
      duration: 650,
      once: true,
      easing: 'ease-out-cubic'
    });
  }

  var filterButtons = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');

        filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
        button.classList.add('is-active');

        galleryItems.forEach(function (item) {
          var category = item.getAttribute('data-category');
          var isVisible = filter === 'all' || category === filter;
          item.classList.toggle('is-hidden', !isVisible);
        });
      });
    });
  }
})();