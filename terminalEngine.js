/**
 * terminalEngine.js
 * A tiny, dependency-free "terminal output" renderer.
 * Not a shell — just a controlled append-only log with typed line styles,
 * reused by the hero animation and the live demo terminal.
 */
(function (window, document) {
  'use strict';

  /**
   * @param {HTMLElement} container - element lines get appended to
   * @param {Object} opts - { maxLines: number, autoScroll: boolean }
   */
  function TerminalEngine(container, opts) {
    this.container = container;
    this.opts = Object.assign({ maxLines: 400, autoScroll: true }, opts || {});
  }

  TerminalEngine.prototype._trim = function () {
    while (this.container.children.length > this.opts.maxLines) {
      this.container.removeChild(this.container.firstChild);
    }
  };

  TerminalEngine.prototype._scroll = function () {
    if (this.opts.autoScroll) {
      this.container.scrollTop = this.container.scrollHeight;
    }
  };

  /**
   * Append a static line.
   * @param {string} text
   * @param {string} variant - 'out' | 'prompt' | 'muted' | 'accent' | 'success' | 'error'
   */
  TerminalEngine.prototype.print = function (text, variant) {
    var line = document.createElement('div');
    line.className = 'line term-line-' + (variant || 'out');
    line.textContent = text;
    this.container.appendChild(line);
    this._trim();
    this._scroll();
    return line;
  };

  TerminalEngine.prototype.printPrompt = function (command) {
    return this.print('$ ' + command, 'prompt');
  };

  TerminalEngine.prototype.printBlank = function () {
    var line = document.createElement('div');
    line.className = 'line';
    line.innerHTML = '&nbsp;';
    this.container.appendChild(line);
    this._trim();
    this._scroll();
  };

  TerminalEngine.prototype.clear = function () {
    this.container.innerHTML = '';
  };

  /**
   * Type out text character-by-character into a new line.
   * Returns a Promise that resolves once typing completes.
   * Respects prefers-reduced-motion by rendering instantly.
   */
  TerminalEngine.prototype.type = function (text, variant, speedMs) {
    var self = this;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return new Promise(function (resolve) {
      var line = document.createElement('div');
      line.className = 'line term-line-' + (variant || 'out');
      self.container.appendChild(line);
      self._trim();

      if (reduceMotion) {
        line.textContent = text;
        self._scroll();
        resolve(line);
        return;
      }

      var i = 0;
      var interval = speedMs || 28;
      var timer = setInterval(function () {
        i += 1;
        line.textContent = text.slice(0, i);
        self._scroll();
        if (i >= text.length) {
          clearInterval(timer);
          resolve(line);
        }
      }, interval);
    });
  };

  TerminalEngine.prototype.wait = function (ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  };

  window.TerminalEngine = TerminalEngine;
})(window, document);
