/**
 * main.js
 * Bootstraps the page: renders marketing content, then wires up the
 * live, functional terminal habit tracker in the #try section.
 */
(function (window, document) {
  'use strict';

  function initLiveTerminal() {
    var outputEl = document.getElementById('appTermOutput');
    var form = document.getElementById('appTermForm');
    var input = document.getElementById('appTermInput');
    if (!outputEl || !form || !input) return;

    var engine = new window.TerminalEngine(outputEl, { maxLines: 300, autoScroll: true });
    var store = new window.HabitStore();
    var commands = new window.HabitCommands(engine, store);

    commands.printWelcome();

    // Seed a friendly example on first-ever visit only, so the demo isn't empty.
    var seededKey = 'init-habits:seeded-v1';
    try {
      if (!window.localStorage.getItem(seededKey) && store.list().length === 0) {
        store.add('read 20 pages');
        window.localStorage.setItem(seededKey, '1');
      }
    } catch (e) { /* localStorage unavailable — skip seeding silently */ }

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();
      var value = input.value;
      input.value = '';
      commands.run(value);
    });

    input.addEventListener('keydown', function (evt) {
      if (evt.key === 'ArrowUp') {
        evt.preventDefault();
        if (commands.history.length === 0) return;
        commands.historyIndex = Math.max(0, commands.historyIndex - 1);
        input.value = commands.history[commands.historyIndex] || '';
      } else if (evt.key === 'ArrowDown') {
        evt.preventDefault();
        commands.historyIndex = Math.min(commands.history.length, commands.historyIndex + 1);
        input.value = commands.history[commands.historyIndex] || '';
      }
    });

    // Clicking anywhere in the terminal window focuses the input,
    // matching the mental model of a real terminal.
    var termWindow = document.getElementById('appTerm');
    if (termWindow) {
      termWindow.addEventListener('click', function (evt) {
        if (evt.target === input) return;
        var selection = window.getSelection ? window.getSelection().toString() : '';
        if (selection) return; // don't steal focus while user is selecting text
        input.focus();
      });
    }
  }

  function init() {
    if (window.InitHabitsRender) window.InitHabitsRender.renderAll();
    initLiveTerminal();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window, document);
