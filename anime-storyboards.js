/* Open a case under its row so the five cards stay the same height. */
(function () {
  'use strict';
  function columns() {
    const w = window.innerWidth;
    if (w <= 520) return 1;
    if (w <= 760) return 2;
    if (w <= 1100) return 3;
    return 5;
  }
  function studyOf(card) {
    return document.getElementById(card.getAttribute('data-study'));
  }
  function closeAll() {
    document.querySelectorAll('.as-card.is-open').forEach(function (card) {
      card.classList.remove('is-open');
      var button = card.querySelector('.as-expand');
      if (button) button.setAttribute('aria-expanded', 'false');
      var study = studyOf(card);
      if (study) {
        study.hidden = true;
        card.appendChild(study);
      }
    });
    document.querySelectorAll('.as-drawer').forEach(function (drawer) { drawer.remove(); });
  }
  function place(card) {
    var grid = card.closest('.as-grid');
    var study = studyOf(card);
    if (!grid || !study) return;
    var drawer = document.createElement('div');
    drawer.className = 'as-drawer';
    study.hidden = false;
    drawer.appendChild(study);
    var cards = Array.prototype.filter.call(grid.children, function (node) {
      return node.classList && node.classList.contains('as-card');
    });
    var index = cards.indexOf(card);
    var end = Math.min(cards.length - 1, Math.floor(index / columns()) * columns() + columns() - 1);
    cards[end].after(drawer);
  }
  function toggle(card) {
    var open = card.classList.contains('is-open');
    closeAll();
    if (open) return;
    card.classList.add('is-open');
    var button = card.querySelector('.as-expand');
    if (button) button.setAttribute('aria-expanded', 'true');
    place(card);
    var study = studyOf(card);
    if (study) {
      study.setAttribute('tabindex', '-1');
      study.focus({ preventScroll: true });
    }
  }
  document.querySelectorAll('.as-card').forEach(function (card) {
    card.addEventListener('click', function (event) {
      if (event.target.closest('a')) return;
      toggle(card);
    });
    var button = card.querySelector('.as-expand');
    if (button) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        toggle(card);
      });
    }
  });
  var width = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    var open = document.querySelector('.as-card.is-open');
    if (!open) return;
    document.querySelectorAll('.as-drawer').forEach(function (drawer) { drawer.remove(); });
    place(open);
  });
})();
