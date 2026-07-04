/**
 * data.js
 * Static content for marketing sections. Kept separate from render logic
 * so copy can be edited without touching DOM code.
 */
(function (window) {
  'use strict';

  var FEATURES = [
    {
      icon: '$',
      title: 'Command-line logging',
      body: 'Log a habit the same way you log everything else: type it, hit enter, done. No modal, no swipe gesture to learn.'
    },
    {
      icon: '#',
      title: 'Streaks, not stickers',
      body: 'A plain integer counts consecutive days. It resets on a miss and says so. No forgiveness mechanics to game.'
    },
    {
      icon: '~',
      title: 'Keyboard-first everywhere',
      body: 'Every action in init.Habits has a keyboard path. Tab order is sane, focus is always visible, and nothing traps you.'
    },
    {
      icon: '&',
      title: 'Works fully offline',
      body: 'Data lives in your browser first. Sync is optional. Lose your connection mid-flight and keep logging.'
    },
    {
      icon: '%',
      title: 'CSV export, always',
      body: 'Your history is a file you own. Export it any time, on every plan, with one command.'
    },
    {
      icon: '@',
      title: 'Zero dark patterns',
      body: 'No streak-loss guilt emails, no engagement notifications at 9pm. init.Habits does not try to keep you up at night.'
    }
  ];

  var STEPS_COUNT = 3;

  var PRICING = [
    {
      name: 'free',
      price: '$0',
      period: '/forever',
      features: ['3 tracked habits', 'Local-only storage', 'CSV export', 'Keyboard shortcuts'],
      cta: 'run --install',
      featured: false
    },
    {
      name: 'pro',
      price: '$5',
      period: '/month',
      features: ['Unlimited habits', 'Cross-device sync', 'CSV export', 'Streak history graphs', 'Priority support'],
      cta: 'run --upgrade',
      featured: true
    },
    {
      name: 'team',
      price: '$4',
      period: '/user/month',
      features: ['Everything in pro', 'Shared team habits', 'Admin dashboard', 'SSO (SAML)', 'Usage API access'],
      cta: 'contact --sales',
      featured: false
    }
  ];

  var FAQS = [
    {
      q: 'Is this actually a terminal, or is it just styled to look like one?',
      a: 'The demo in the "try-it" section is a real, functioning command parser running in your browser. Commands like add, done, streak, and list all work and persist to localStorage.'
    },
    {
      q: 'Do I need to know the command line to use init.Habits?',
      a: 'No. Every command has an on-screen equivalent, and the layout is fully usable with a mouse or touch. The terminal aesthetic is a style choice, not a requirement.'
    },
    {
      q: 'Where is my data stored?',
      a: 'On the free plan, your data stays in your browser via localStorage and never leaves your device. Pro and Team plans add optional encrypted sync across devices.'
    },
    {
      q: 'Can I export my history?',
      a: 'Yes, on every plan including free. Export produces a plain CSV file with one row per day per habit.'
    },
    {
      q: 'What happens if I miss a day?',
      a: 'Your streak for that habit resets to zero and a new streak starts the next time you log it. init.Habits does not track "excuses" or offer streak freezes.'
    }
  ];

  window.INIT_HABITS_DATA = {
    features: FEATURES,
    stepsCount: STEPS_COUNT,
    pricing: PRICING,
    faqs: FAQS
  };
})(window);
