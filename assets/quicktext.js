/*
 * "Quick text" demo: the same shorthand the app's Add entry screen reads
 * ("bazar-1.2K, eggs-240, milk-180/-"), turned into items with amounts and categories.
 * A port of the app's CauseParser (domain/CauseParser.kt). Runs only in this page; nothing is sent anywhere.
 */
(function () {
  'use strict';

  var NUM = '\\d{1,3}(?:,\\d{2,3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?';
  var TAKA = 'tk\\.?|taka|৳';
  var UNIT = 'k|lakhs?|lacs?|l';
  // Groups: 1 taka prefix, 2 number, 3 unit, 4 "/-", 5 taka suffix
  var AMT = '(?:(' + TAKA + ')\\s*)?(' + NUM + ')\\s*(?:(' + UNIT + ')(?![a-z]))?\\s*(\\/-|\\/=)?\\s*(?:(' + TAKA + ')(?![a-z]))?';

  var amountOnly = new RegExp('^\\s*' + AMT + '\\s*$', 'i');
  var labelThenAmount = new RegExp('^(.*?)[\\s:=-]+' + AMT + '\\s*$', 'i');
  var amountThenLabel = new RegExp('^\\s*' + AMT + '(?:\\s*[:=-]\\s*|\\s+)([a-z\\u0980-\\u09FF].*)$', 'i');
  var endsWithAmount = new RegExp('(?:^|[\\s:=-])' + AMT + '$', 'i');
  var startsWithUnit = new RegExp('^(?:' + UNIT + '|tk|taka)(?![a-z])', 'i');
  var hardSplit = /,(?!(?<=\d,)\d{2,3}(?!\d))|;|\r?\n/;
  var andSplit = /\s+(?:and|&)\s+|\s*&\s*/i;
  var hasDigit = /\d/;
  var isLetter = /\p{L}/u;

  var MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

  function nonEmpty(s) { return s.length > 0; }
  function trim(s) { return s.trim(); }

  /** Poisha for the amount whose groups start at g. */
  function amountOf(m, g) {
    var prefix = m[g] || '', number = m[g + 1], unit = (m[g + 2] || '').toLowerCase(), slash = m[g + 3] || '', suffix = m[g + 4] || '';
    var grouped = number.indexOf(',') >= 0;
    var value = parseFloat(number.replace(/,/g, ''));
    var explicit = prefix || suffix || slash;
    var taka;
    if (unit === 'k') taka = value * 1000;
    else if (unit) taka = value * 100000;
    else if (explicit || grouped) taka = value;
    else if (number.indexOf('.') >= 0 && value < 1000) taka = value * 1000;
    else taka = value;
    return Math.round(taka * 100);
  }

  function tidy(s) {
    s = s.trim().replace(/^[-:=]+|[-:=]+$/g, '').trim();
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function words(label) { return label.toLowerCase().split(/[^\p{L}]+/u).filter(nonEmpty); }

  function monthIn(label) {
    var w = words(label);
    for (var i = 0; i < w.length; i++) {
      for (var j = 0; j < 12; j++) {
        if (w[i] === MONTHS[j] || w[i] === MONTHS[j].slice(0, 3) || (j === 8 && w[i] === 'sept')) return MONTHS[j];
      }
    }
    return null;
  }

  function categoryFor(label) {
    var l = label.trim().toLowerCase();
    function has(x) { return l.indexOf(x) >= 0; }
    function starts(x) { return l.indexOf(x) === 0; }
    if (l === 'pm' || starts('pm ') || starts('pm-')) return 'Pocket money';
    if (starts('salary')) return 'Salary';
    if (starts('incentive')) return 'Incentive';
    if (has('rent')) return 'Rent';
    if (has('bill') || starts('gas') || has('service-charge') || has('internet') || has('wifi') || has('recharge')) return 'Bills';
    if (has('bazar') || has('grocer')) return 'Groceries';
    if (starts('med') || has('doctor') || has('hospital') || has('pharmacy')) return 'Medical';
    if (has('ticket') || has('tour') || has('flight') || has('train')) return 'Travel';
    if (has('gift')) return 'Gift';
    if (has('freelance')) return 'Freelance';
    if (has('profit')) return 'Profit';
    return null;
  }

  function item(rawLabel, amount) {
    return { label: tidy(rawLabel), amount: amount, category: categoryFor(rawLabel.trim()), month: monthIn(rawLabel) };
  }

  function parsePart(part) {
    var m = part.match(amountOnly);
    if (m) return { label: 'Unlabelled', amount: amountOf(m, 1), category: null, month: null };
    m = part.match(labelThenAmount);
    if (m) return item(m[1].trim() ? m[1] : part, amountOf(m, 2));
    m = part.match(amountThenLabel);
    if (m) return item(m[6], amountOf(m, 1));
    return item(part, null);
  }

  function splitAfterAmounts(part) {
    var cuts = [], re = /\s+/g, ws;
    while ((ws = re.exec(part)) !== null) {
      var before = part.slice(0, ws.index), after = part.slice(ws.index + ws[0].length);
      if (after && isLetter.test(after.charAt(0)) && !startsWithUnit.test(after) && endsWithAmount.test(before)) cuts.push(ws);
    }
    if (!cuts.length) return [part];
    var pieces = [], start = 0;
    cuts.forEach(function (c) { pieces.push(part.slice(start, c.index)); start = c.index + c[0].length; });
    pieces.push(part.slice(start));
    pieces = pieces.map(trim).filter(nonEmpty);
    return pieces.every(function (p) { return hasDigit.test(p); }) ? pieces : [part];
  }

  function softSplit(part) {
    var byAnd = part.split(andSplit).map(trim).filter(nonEmpty);
    var pieces = byAnd.length > 1 && byAnd.every(function (p) { return hasDigit.test(p); }) ? byAnd : [part];
    return pieces.reduce(function (acc, p) { return acc.concat(splitAfterAmounts(p)); }, []);
  }

  function parse(text) {
    var out = [];
    text.split(hardSplit).forEach(function (chunk) {
      var plusParts = chunk.split('+').map(trim).filter(nonEmpty);
      plusParts.forEach(function (plusPart, pi) {
        softSplit(plusPart).forEach(function (fragment, fi) {
          var prev = out[out.length - 1], bare = fragment.match(amountOnly);
          if (pi > 0 && fi === 0 && bare && prev && prev.amount !== null) prev.amount += amountOf(bare, 1);
          else out.push(parsePart(fragment));
        });
      });
    });
    return out;
  }

  /** ৳ with lakh grouping: 162000 poisha → "৳1,620"; keeps paisa only when there are any. */
  function taka(poisha) {
    var neg = poisha < 0, p = Math.abs(poisha), whole = Math.floor(p / 100), frac = p % 100;
    var s = whole.toLocaleString('en-IN');
    if (frac) s += '.' + String(frac).padStart(2, '0');
    return (neg ? '−' : '') + '৳' + s;
  }

  window.HishabQuickText = { parse: parse, taka: taka };

  // ---- Wire up the demo on the page ----
  var root = document.getElementById('qt');
  if (!root) return;
  var input = root.querySelector('#qt-input'), list = root.querySelector('.qt-items'), total = root.querySelector('.qt-total b'),
      count = root.querySelector('.qt-total span');

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function render() {
    var items = parse(input.value), sum = 0;
    list.textContent = '';
    if (!items.length) {
      list.appendChild(el('li', 'qt-empty', 'Type something like “bazar-1.2K, eggs-240”'));
    }
    items.forEach(function (it) {
      var li = el('li', it.amount === null ? 'no-amt' : '');
      var left = el('div');
      left.appendChild(el('b', null, it.label || '—'));
      var tags = el('span', 'qt-tags');
      tags.appendChild(el('i', it.category ? 'cat' : 'cat none', it.category || 'Pick a category'));
      if (it.month) tags.appendChild(el('i', 'mon', it.month.charAt(0).toUpperCase() + it.month.slice(1)));
      left.appendChild(tags);
      li.appendChild(left);
      li.appendChild(el('span', 'qt-amt', it.amount === null ? 'no amount' : taka(it.amount)));
      list.appendChild(li);
      if (it.amount !== null) sum += it.amount;
    });
    total.textContent = taka(sum);
    count.textContent = items.length === 1 ? '1 item' : items.length + ' items';
  }

  input.addEventListener('input', render);
  root.querySelectorAll('[data-qt]').forEach(function (b) {
    b.addEventListener('click', function () { input.value = b.getAttribute('data-qt'); render(); input.focus(); });
  });
  render();
})();
