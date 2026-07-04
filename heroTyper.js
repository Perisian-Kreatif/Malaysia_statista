/**
 * heroTyper.js
 * Scripted, looping demo animation for the hero terminal window.
 * Purely decorative (aria-hidden) — the real interactive terminal lives
 * in the #try section, powered by habitCommands.js.
 */
(function (window, document) {
  'use strict';

  var SCRIPT = [
    { type: 'prompt', text: 'add "read 20 pages"' },
    { type: 'success', text: 'habit created: read 20 pages' },
    { type: 'prompt', text: 'done "read 20 pages"' },
    { type: 'success', text: 'logged today \u2014 streak: 1 day' },
    { type: 'prompt', text: 'streak "read 20 pages"' },
    { type: 'accent', text: 'read 20 pages: 12-day streak' },
    { type: 'prompt', text: 'list' },
    { type: 'out', text: 'read 20 pages      12 days' },
    { type: 'out', text: 'no phone in bed      5 days' },
    { type: 'out', text: 'stretch               3 days' }
  ];

  async function runOnce(engine) {
    engine.clear();
    for (var i = 0; i < SCRIPT.length; i++) {
      var step = SCRIPT[i];
      if (step.type === 'prompt') {
        await engine.type('$ ' + step.text, 'prompt', 30);
      } else {
        await engine.wait(180);
        engine.print(step.text, step.type);
        await engine.wait(320);
      }
    }
    await engine.wait(2200);
  }

  function init() {
    var body = document.getElementById('heroTermBody');
    if (!body) return;
    var engine = new window.TerminalEngine(body, { maxLines: 30, autoScroll: false });

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    async function loop() {
      await runOnce(engine);
      if (!reduceMotion) {
        loop();
      }
    }

    // Pause the animation when off-screen to save CPU.
    var running = false;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !running) {
          running = true;
          loop();
        }
      });
    }, { threshold: 0.2 });

    observer.observe(document.getElementById('heroTerm'));

    if (reduceMotion) {
      // Render one static frame instead of animating.
      SCRIPT.forEach(function (step) {
        engine.print(step.type === 'prompt' ? '$ ' + step.text : step.text, step.type === 'prompt' ? 'prompt' : step.type);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window, document);
