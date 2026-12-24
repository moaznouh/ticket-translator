(function () {
  'use strict';

  var TICKETS = window.TICKETS;
  var VAGUE = window.VAGUE;
  var $ = function (id) { return document.getElementById(id); };
  var from = $('from'), to = $('to'), text = $('text'), out = $('out');
  var copy = $('copy'), live = $('live'), examples = $('examples');

  // ticket: a ticket object, or null when the typed words match nothing.
  // own: what the person typed, or null when an example is showing.
  var state = { from: 'client', to: 'tester', ticket: TICKETS[0], own: null };
  var shownKey = '';

  // Lower case, no apostrophes, punctuation as spaces, padded so only whole words match.
  function normalise(s) {
    var flat = s.toLowerCase().replace(/['’‘ʼ`´]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    return ' ' + flat + ' ';
  }

  function match(typed) {
    var hay = normalise(typed);
    function longest(list) {
      var best = 0;
      (list || []).forEach(function (word) {
        if (hay.indexOf(normalise(word)) !== -1) best = Math.max(best, word.length);
      });
      return best;
    }
    function pick(key) {
      var found = null, score = 0;
      TICKETS.forEach(function (t) {
        var s = longest(t[key]);
        if (s > score) { found = t; score = s; }
      });
      return found;
    }
    return pick('match') || pick('weak');
  }

  function isEmpty() { return state.own !== null && state.own.trim() === ''; }

  function reportText(report) {
    var parts = [report.title];
    if (report.steps) {
      parts.push('Steps\n' + report.steps.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n'));
      parts.push('Expected\n' + report.expected);
      parts.push('Actual\n' + report.actual);
    }
    parts.push('Still missing\n' + questions(report.missing));
    return parts.join('\n\n');
  }

  function questions(list) {
    return list.map(function (q) { return '- ' + q; }).join('\n');
  }

  // The ticket as plain text in one language.
  function plain(lang) {
    if (isEmpty()) return '';
    if (lang === 'client') {
      if (state.ticket && state.own === null) return state.ticket.client;
      if (state.ticket && state.from !== 'client') return state.ticket.client;
      return state.own || '';
    }
    var src = state.ticket || VAGUE;
    if (lang === 'tester') return reportText(src.tester);
    if (state.ticket) return src[lang];
    return src[lang] + '\n\nAsk back\n' + questions(VAGUE.tester.missing);
  }

  function el(tag, content, className) {
    var node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function list(tag, items) {
    var node = el(tag);
    items.forEach(function (item) { node.appendChild(el('li', item)); });
    return node;
  }

  function missingBox(heading, items) {
    var box = el('div', undefined, 'missing');
    box.append(el('h3', heading), list('ul', items));
    return box;
  }

  // Returns the lines of the translation, top to bottom.
  function build(lang) {
    if (isEmpty()) return [el('p', 'Type a ticket, or pick one to try.', 'empty')];
    if (lang === 'tester') {
      var r = (state.ticket || VAGUE).tester;
      var lines = [el('p', r.title, 'title')];
      if (r.steps) {
        var steps = el('div');
        steps.append(el('h3', 'Steps'), list('ol', r.steps));
        var results = el('div', undefined, 'results');
        [['Expected', r.expected], ['Actual', r.actual]].forEach(function (pair) {
          var cell = el('div');
          cell.append(el('h3', pair[0]), el('p', pair[1]));
          results.appendChild(cell);
        });
        lines.push(steps, results);
      }
      lines.push(missingBox('Still missing', r.missing));
      return lines;
    }
    var line = el('p', lang === 'client' ? plain('client') : (state.ticket || VAGUE)[lang]);
    line.dir = 'auto';
    if (line.textContent.length > 160) line.setAttribute('data-long', '');
    if (!state.ticket && lang !== 'client') return [line, missingBox('Ask back', VAGUE.tester.missing)];
    return [line];
  }

  function fit() {
    text.style.height = 'auto';
    text.style.height = text.scrollHeight + 'px';
  }

  var announceTimer;
  function announce(message, delay) {
    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () { live.textContent = message; }, delay);
  }

  function render(typing) {
    from.value = state.from;
    to.value = state.to;
    var vague = !state.ticket && !isEmpty();
    var clientLabel = vague ? 'Detected language: ' + VAGUE.detected : isEmpty() ? 'Client' : 'Client (detected)';
    from.options[0].textContent = clientLabel;

    if (!typing) text.value = state.from === 'client' && state.own !== null ? state.own : plain(state.from);
    text.setAttribute('data-voice', state.from);
    text.toggleAttribute('data-long', text.value.length > 160);
    fit();

    var lines = build(state.to);
    out.setAttribute('data-voice', state.to);
    // Animate only when the translation is a different one, not on every key press.
    var key = state.to + ':' + (isEmpty() ? 'empty' : state.ticket ? state.ticket.id : 'vague');
    if (key !== shownKey) {
      lines.forEach(function (node, i) {
        node.classList.add('in');
        node.style.animationDelay = (i * 45) + 'ms';
      });
    }
    var changed = key !== shownKey;
    shownKey = key;
    out.replaceChildren.apply(out, lines);

    copy.disabled = isEmpty();
    copy.textContent = 'Copy';
    examples.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(state.own === null && state.ticket && b.dataset.id === state.ticket.id));
    });
    if (changed || typing) announce(isEmpty() ? '' : (vague ? 'Detected language: Vague. ' : '') + plain(state.to), typing ? 900 : 100);
  }

  // Sound: one short click, off until asked for.
  var soundOn = false, audio = null;
  function click() {
    if (!soundOn) return;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audio = audio || new Ctx();
    audio.resume();
    var now = audio.currentTime;
    var osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.035);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain).connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }
  $('sound').addEventListener('click', function () {
    soundOn = !soundOn;
    this.setAttribute('aria-pressed', String(soundOn));
    this.textContent = soundOn ? 'Sound on' : 'Sound off';
  });

  function swap() {
    var old = state.from;
    state.from = state.to;
    state.to = old;
    click();
    render();
  }
  $('swap').addEventListener('click', swap);

  from.addEventListener('change', function () {
    if (from.value === state.to) return swap();
    state.from = from.value;
    render();
  });
  to.addEventListener('change', function () {
    if (to.value === state.from) return swap();
    state.to = to.value;
    render();
  });

  // Typed words are always read as Client.
  function useClient() {
    if (state.to === 'client') state.to = state.from;
    state.from = 'client';
  }

  text.addEventListener('input', function () {
    useClient();
    state.own = text.value;
    var wanted = normalise(text.value);
    state.ticket = TICKETS.find(function (t) { return normalise(t.client) === wanted; }) || match(text.value);
    render(true);
  });

  TICKETS.forEach(function (ticket) {
    // The photo ticket's aside in brackets stays in the panel, not on the button.
    var button = el('button', ticket.client.split(' (')[0]);
    button.type = 'button';
    button.dataset.id = ticket.id;
    button.addEventListener('click', function () {
      useClient();
      state.ticket = ticket;
      state.own = null;
      render();
    });
    var item = el('li');
    item.appendChild(button);
    examples.appendChild(item);
  });

  $('more').addEventListener('click', function () {
    var all = examples.classList.toggle('all');
    this.setAttribute('aria-expanded', String(all));
    this.textContent = all ? 'Show less' : 'Show more';
  });

  function copyByHand(value) {
    var box = document.createElement('textarea');
    box.value = value;
    box.className = 'hidden';
    document.body.appendChild(box);
    box.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    box.remove();
    copy.focus();
    return ok;
  }

  var copyTimer;
  function copied(ok) {
    copy.textContent = ok ? 'Copied' : 'Copy failed';
    announce(ok ? 'Copied to the clipboard.' : 'Copy failed. Select the text and copy it by hand.', 50);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function () { copy.textContent = 'Copy'; }, 1800);
  }

  copy.addEventListener('click', function () {
    var value = plain(state.to);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(function () { copied(true); }, function () { copied(copyByHand(value)); });
    } else {
      copied(copyByHand(value));
    }
  });

  window.addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  render();
})();
