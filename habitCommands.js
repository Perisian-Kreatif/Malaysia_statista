/**
 * habitCommands.js
 * Parses terminal input into commands against HabitStore, and renders
 * results back into the live-demo TerminalEngine. This is the "app" layer.
 */
(function (window, document) {
  'use strict';

  function parseArgs(input) {
    // Supports: add "read 20 pages"  OR  add read 20 pages
    var trimmed = input.trim();
    var firstSpace = trimmed.indexOf(' ');
    if (firstSpace === -1) return { cmd: trimmed.toLowerCase(), rest: '' };
    var cmd = trimmed.slice(0, firstSpace).toLowerCase();
    var rest = trimmed.slice(firstSpace + 1).trim();
    // strip matching quotes
    var quoteMatch = rest.match(/^"(.*)"$/) || rest.match(/^'(.*)'$/);
    if (quoteMatch) rest = quoteMatch[1];
    return { cmd: cmd, rest: rest };
  }

  function padName(name, width) {
    if (name.length >= width) return name + '  ';
    return name + ' '.repeat(width - name.length + 2);
  }

  function HabitCommands(engine, store) {
    this.engine = engine;
    this.store = store;
    this.history = [];
    this.historyIndex = -1;
  }

  HabitCommands.prototype.printWelcome = function () {
    this.engine.print('init.habits demo — type "help" to see all commands', 'muted');
    this.engine.print('data persists only in this browser (localStorage)', 'muted');
    this.engine.printBlank();
  };

  HabitCommands.prototype.printHelp = function () {
    var e = this.engine;
    e.print('available commands:', 'accent');
    e.print('  add <name>       create a new habit', 'out');
    e.print('  done <name>      log today for a habit', 'out');
    e.print('  list             show all habits and streaks', 'out');
    e.print('  streak <name>    show one habit\'s streak', 'out');
    e.print('  rm <name>        delete a habit', 'out');
    e.print('  export           download your data as CSV', 'out');
    e.print('  clear            clear this screen', 'out');
    e.print('  help             show this message', 'out');
  };

  HabitCommands.prototype.printList = function () {
    var e = this.engine;
    var habits = this.store.list();
    if (habits.length === 0) {
      e.print('no habits yet. try: add "read 20 pages"', 'muted');
      return;
    }
    var maxLen = habits.reduce(function (m, h) { return Math.max(m, h.name.length); }, 4);
    habits.forEach(function (h) {
      var streak = window.HabitStore.computeStreak(h);
      var doneToday = !!h.log[window.__habitDateKey(0)];
      var mark = doneToday ? '[x]' : '[ ]';
      e.print(mark + ' ' + padName(h.name, maxLen) + streak + (streak === 1 ? ' day' : ' days'), doneToday ? 'success' : 'out');
    });
  };

  HabitCommands.prototype.exportCSV = function () {
    var csv = this.store.toCSV();
    try {
      var blob = new Blob([csv], { type: 'text/csv' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'init-habits-export.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      this.engine.print('exported init-habits-export.csv', 'success');
    } catch (e) {
      this.engine.print('export failed: your browser blocked the download', 'error');
    }
  };

  HabitCommands.prototype.run = function (rawInput) {
    var input = rawInput;
    this.engine.printPrompt(input);

    if (!input.trim()) {
      return;
    }
    this.history.push(input);
    this.historyIndex = this.history.length;

    var parsed = parseArgs(input);
    var cmd = parsed.cmd;
    var rest = parsed.rest;
    var e = this.engine;
    var store = this.store;

    switch (cmd) {
      case 'help':
      case '?':
        this.printHelp();
        break;

      case 'add': {
        if (!rest) { e.print('usage: add <habit name>', 'error'); break; }
        var res = store.add(rest);
        if (!res.ok && res.reason === 'duplicate') {
          e.print('habit already exists: ' + rest, 'error');
        } else if (!res.ok) {
          e.print('could not create habit', 'error');
        } else {
          e.print('habit created: ' + res.habit.name, 'success');
        }
        break;
      }

      case 'done': {
        if (!rest) { e.print('usage: done <habit name>', 'error'); break; }
        var d = store.markDone(rest);
        if (!d.ok) {
          e.print('no such habit: "' + rest + '". try: add "' + rest + '"', 'error');
        } else if (d.alreadyDone) {
          e.print('already logged today \u2014 streak: ' + d.streak + (d.streak === 1 ? ' day' : ' days'), 'muted');
        } else {
          e.print('logged today \u2014 streak: ' + d.streak + (d.streak === 1 ? ' day' : ' days'), 'success');
        }
        break;
      }

      case 'streak': {
        if (!rest) { e.print('usage: streak <habit name>', 'error'); break; }
        var habit = store.get(rest);
        if (!habit) { e.print('no such habit: "' + rest + '"', 'error'); break; }
        var s = window.HabitStore.computeStreak(habit);
        e.print(habit.name + ': ' + s + (s === 1 ? '-day streak' : '-day streak'), 'accent');
        break;
      }

      case 'list':
      case 'ls':
        this.printList();
        break;

      case 'rm':
      case 'remove':
      case 'delete': {
        if (!rest) { e.print('usage: rm <habit name>', 'error'); break; }
        var r = store.remove(rest);
        if (!r.ok) { e.print('no such habit: "' + rest + '"', 'error'); }
        else { e.print('removed: ' + rest, 'success'); }
        break;
      }

      case 'export':
        this.exportCSV();
        break;

      case 'clear':
      case 'cls':
        e.clear();
        break;

      default:
        e.print('command not found: ' + cmd + ' (try "help")', 'error');
    }
  };

  window.HabitCommands = HabitCommands;
})(window, document);
