(function (Drupal, once) {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function submitForm(input) {
    var form = input.closest('form');
    var submit = form && form.querySelector('[type="submit"]');
    if (submit) {
      submit.click();
    }
  }

  Drupal.behaviors.contentHubFacets = {
    attach: function (context) {
      // Animate cards on load (skipped for users who prefer reduced motion).
      once('ch-card-animate', '.content-hub-view .views-row', context).forEach(function (card, index) {
        if (reduceMotion) {
          return;
        }
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(function () {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, Math.min(index, 10) * 60);
      });

      // Auto-submit when the search input is cleared. The 'input' event also
      // fires for the native clear (X) button, so no separate 'search'
      // listener is needed (having both caused a double submit).
      once('ch-auto-clear', '.content-hub-view input[name="search"]', context).forEach(function (input) {
        var lastValue = input.value;
        input.addEventListener('input', function () {
          if (input.value === '' && lastValue !== '') {
            submitForm(input);
          }
          lastValue = input.value;
        });
      });
    }
  };

})(Drupal, once);
