/**
 * habitStore.js
 * Persistence + business logic for habits. No DOM here — pure data layer,
 * so it can be unit-tested or reused independent of the terminal UI.
 *
 * Habit shape:
 * { name: string, createdAt: ISOString, log: { 'YYYY-MM-DD': true } }
 */
(function (window) {
  'use strict';

  var STORAGE_KEY = 'init-habits:v1';

  function todayKey(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function loadRaw() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      // Corrupt or inaccessible storage — fail safe to an empty store
      // rather than throwing, so the demo still works (in-memory only).
      return {};
    }
  }

  function saveRaw(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function HabitStore() {
    this._data = loadRaw(); // { [lowercaseName]: habit }
  }

  HabitStore.prototype._persist = function () {
    saveRaw(this._data);
  };

  HabitStore.prototype.list = function () {
    var self = this;
    return Object.keys(this._data)
      .map(function (k) { return self._data[k]; })
      .sort(function (a, b) { return a.createdAt.localeCompare(b.createdAt); });
  };

  HabitStore.prototype.get = function (name) {
    return this._data[name.trim().toLowerCase()] || null;
  };

  HabitStore.prototype.exists = function (name) {
    return !!this.get(name);
  };

  HabitStore.prototype.add = function (name) {
    var key = name.trim().toLowerCase();
    if (!key) return { ok: false, reason: 'empty' };
    if (this._data[key]) return { ok: false, reason: 'duplicate' };
    this._data[key] = {
      name: name.trim(),
      createdAt: new Date().toISOString(),
      log: {}
    };
    this._persist();
    return { ok: true, habit: this._data[key] };
  };

  HabitStore.prototype.remove = function (name) {
    var key = name.trim().toLowerCase();
    if (!this._data[key]) return { ok: false, reason: 'not-found' };
    delete this._data[key];
    this._persist();
    return { ok: true };
  };

  HabitStore.prototype.markDone = function (name, dateKey) {
    var habit = this.get(name);
    if (!habit) return { ok: false, reason: 'not-found' };
    var key = dateKey || todayKey();
    var alreadyDone = !!habit.log[key];
    habit.log[key] = true;
    this._persist();
    return { ok: true, habit: habit, alreadyDone: alreadyDone, streak: HabitStore.computeStreak(habit) };
  };

  HabitStore.prototype.reset = function () {
    this._data = {};
    this._persist();
  };

  /**
   * Consecutive-day streak ending today (or yesterday if today not yet logged).
   */
  HabitStore.computeStreak = function (habit) {
    var streak = 0;
    var cursorOffset = 0;
    var hasToday = !!habit.log[todayKey(0)];
    if (!hasToday) {
      // allow the streak to still "count" through yesterday
      cursorOffset = -1;
    }
    while (true) {
      var key = todayKey(cursorOffset);
      if (habit.log[key]) {
        streak += 1;
        cursorOffset -= 1;
      } else {
        break;
      }
    }
    return streak;
  };

  HabitStore.prototype.toCSV = function () {
    var rows = [['habit', 'date']];
    this.list().forEach(function (h) {
      Object.keys(h.log).sort().forEach(function (d) {
        rows.push([h.name, d]);
      });
    });
    return rows.map(function (r) {
      return r.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\n');
  };

  window.HabitStore = HabitStore;
  window.__habitDateKey = todayKey; // exposed for tests/debug only
})(window);
