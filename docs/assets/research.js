// Brings the figures of the research section up to date from the data the tools publish. The page carries the figures of
// the day it was written, so it reads the same when a source does not answer.
(function () {
  'use strict';
  var part = document.getElementById('research');
  if (!part || !window.fetch) return;
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var count = function (n) { return n.toLocaleString('en-US'); };
  var day = function (iso, year) { var d = iso.slice(0, 10).split('-'); return +d[2] + ' ' + MONTHS[+d[1] - 1] + (year ? ' ' + d[0] : ''); };
  var place = function (name) { return part.querySelector('[data-now="' + name + '"]'); };
  var write = function (name, text) { var n = place(name); if (n) n.textContent = text; };
  var read = function (url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); };
  // the noun after a number: 3 to 10 take the plural, 11 to 99 the singular with an alif, 100 and its like the singular
  var noun = function (n, few, many, one) { var t = n % 100; return t >= 3 && t <= 10 ? few : t >= 11 ? many : one; };

  function domains(h) {
    var last = h[h.length - 1];
    write('domains', count(last.live) + ' ' + noun(last.live, 'نطاقات', 'نطاقا', 'نطاق'));
    write('issue', 'العدد ' + h.length + '، ' + day(last.date, true));
    var svg = part.querySelector('.rs-line');
    var share = h.map(function (x) { var c = x.c.dmarc.GCC.all; return 100 * c[0] / c[1]; });
    var time = h.map(function (x) { return Date.parse(x.date); });
    var W = 560, H = 150, low = Math.min.apply(null, share) - 0.4, high = Math.max.apply(null, share) + 0.4;
    var x = function (i) { return W - 8 - (W - 16) * (time[i] - time[0]) / (time[time.length - 1] - time[0]); };
    var y = function (i) { return H - 8 - (H - 16) * (share[i] - low) / (high - low); };
    var points = share.map(function (_, i) { return x(i).toFixed(1) + ' ' + y(i).toFixed(1); });
    svg.querySelector('path').setAttribute('d', 'M' + points.join('L'));
    svg.querySelectorAll('circle').forEach(function (n) { n.remove(); });
    share.forEach(function (_, i) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', x(i).toFixed(1)); c.setAttribute('cy', y(i).toFixed(1)); c.setAttribute('r', i === 0 || i === share.length - 1 ? 5 : 3);
      svg.appendChild(c);
    });
    var end = share[share.length - 1].toFixed(1) + '%';
    var n = place('last');
    n.textContent = ' ' + day(last.date);
    n.insertBefore(document.createElement('b'), n.firstChild).textContent = end;
    svg.setAttribute('aria-label', 'نسبة النطاقات التي تمنع انتحال بريدها، من ' + share[0].toFixed(1) + '% في ' + day(h[0].date) + ' إلى ' + end + ' في ' + day(last.date, true));
  }

  function start() {
    read('https://gbaseline.3li.info/data/history.json').then(domains).catch(function () {});
    read('https://cve.3li.info/data/index.json').then(function (d) { write('cves', count(d.total) + ' ' + noun(d.total, 'ثغرات', 'ثغرة', 'ثغرة')); }).catch(function () {});
    read('https://kwtcyberwatch.3li.info/demo/feed/latest.json').then(function (d) {
      write('certs', count(d.entries) + ' ' + noun(d.entries, 'شهادات', 'شهادة', 'شهادة'));
      write('read', 'في قراءة واحدة يوم ' + day(d.generated_at, true));
    }).catch(function () {});
  }
  if (!window.IntersectionObserver) { start(); return; }
  var eye = new IntersectionObserver(function (seen) { if (seen.some(function (e) { return e.isIntersecting; })) { eye.disconnect(); start(); } }, { rootMargin: '600px' });
  eye.observe(part);
})();
