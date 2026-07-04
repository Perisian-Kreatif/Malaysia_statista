/**
 * render.js
 * Builds marketing-section DOM from data.js content. Pure DOM, no framework.
 */
(function (window, document) {
  'use strict';

  function el(tag, opts) {
    opts = opts || {};
    var node = document.createElement(tag);
    if (opts.className) node.className = opts.className;
    if (opts.text !== undefined) node.textContent = opts.text;
    if (opts.html !== undefined) node.innerHTML = opts.html;
    if (opts.attrs) {
      Object.keys(opts.attrs).forEach(function (k) {
        node.setAttribute(k, opts.attrs[k]);
      });
    }
    return node;
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function renderFeatures() {
    var grid = document.getElementById('featureGrid');
    if (!grid) return;
    var data = window.INIT_HABITS_DATA.features;

    data.forEach(function (f, i) {
      var card = el('article', { className: 'feature-card' });
      card.appendChild(el('p', { className: 'feature-index', text: '[' + pad2(i + 1) + '/' + pad2(data.length) + ']' }));
      card.appendChild(el('p', { className: 'feature-icon', text: f.icon, attrs: { 'aria-hidden': 'true' } }));
      card.appendChild(el('h3', { text: f.title }));
      card.appendChild(el('p', { text: f.body }));
      grid.appendChild(card);
    });
  }

  function renderPricing() {
    var grid = document.getElementById('pricingGrid');
    if (!grid) return;
    var data = window.INIT_HABITS_DATA.pricing;

    data.forEach(function (p) {
      var card = el('article', { className: 'price-card' + (p.featured ? ' is-featured' : '') });
      if (p.featured) {
        card.appendChild(el('span', { className: 'price-badge', text: 'most used' }));
      }
      card.appendChild(el('p', { className: 'price-name', text: '// ' + p.name }));
      var amount = el('p', { className: 'price-amount' });
      amount.appendChild(document.createTextNode(p.price));
      amount.appendChild(el('span', { text: p.period }));
      card.appendChild(amount);

      var list = el('ul', { className: 'price-features' });
      p.features.forEach(function (feat) {
        list.appendChild(el('li', { text: feat }));
      });
      card.appendChild(list);

      var btn = el('a', {
        className: 'btn ' + (p.featured ? 'btn-primary' : 'btn-ghost'),
        text: p.cta,
        attrs: { href: '#try' }
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function renderFaq() {
    var list = document.getElementById('faqList');
    if (!list) return;
    var data = window.INIT_HABITS_DATA.faqs;

    data.forEach(function (item, i) {
      var wrap = el('div', { className: 'faq-item' });
      var id = 'faq-answer-' + i;

      var btn = el('button', {
        className: 'faq-q',
        attrs: {
          type: 'button',
          'aria-expanded': 'false',
          'aria-controls': id
        }
      });
      btn.appendChild(el('span', { text: item.q }));
      btn.appendChild(el('span', { className: 'glyph', text: '+', attrs: { 'aria-hidden': 'true' } }));

      var answer = el('div', { className: 'faq-a', attrs: { id: id } });
      answer.appendChild(el('p', { text: item.a }));

      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        if (isOpen) {
          answer.removeAttribute('data-open');
        } else {
          answer.setAttribute('data-open', 'true');
        }
      });

      wrap.appendChild(btn);
      wrap.appendChild(answer);
      list.appendChild(wrap);
    });
  }

  function renderTryCommandsList() {
    var list = document.getElementById('tryCommandsList');
    if (!list) return;
    var rows = [
      ['add <name>', 'create a new habit'],
      ['done <name>', 'log today for a habit'],
      ['list', 'show all habits and streaks'],
      ['streak <name>', 'show one habit\u2019s streak'],
      ['rm <name>', 'delete a habit'],
      ['help', 'show all commands']
    ];
    rows.forEach(function (r) {
      var li = el('li');
      li.appendChild(el('code', { text: r[0] }));
      li.appendChild(el('span', { text: r[1] }));
      list.appendChild(li);
    });
  }

  function renderYear() {
    var y = document.getElementById('year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  window.InitHabitsRender = {
    renderAll: function () {
      renderFeatures();
      renderPricing();
      renderFaq();
      renderTryCommandsList();
      renderYear();
    }
  };
})(window, document);
