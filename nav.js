/**
 * nav.js
 * Mobile navigation toggle. Fully keyboard operable, closes on link
 * activation and on Escape.
 */
(function (window, document) {
  'use strict';

  function init() {
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('mobileNav');
    if (!toggle || !menu) return;

    function close() {
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('hidden', '');
      menu.removeAttribute('data-open');
    }

    function open() {
      toggle.setAttribute('aria-expanded', 'true');
      menu.removeAttribute('hidden');
      menu.setAttribute('data-open', 'true');
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) { close(); } else { open(); }
    });

    menu.addEventListener('click', function (evt) {
      if (evt.target.tagName === 'A') close();
    });

    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        close();
        toggle.focus();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})(window, document);
