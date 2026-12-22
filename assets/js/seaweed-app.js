// Live statistics and gallery for the "Seaweed of the Bay" app page.
// Reads the app's public Supabase table (read-only). No names or coordinates are shown.
(function () {
  var C = window.APP_PAGE; if (!C) return;
  var $ = function (id) { return document.getElementById(id); };
  var H = { apikey: C.key, Authorization: 'Bearer ' + C.key };
  var rest = C.url.replace(/\/$/, '') + '/rest/v1/observations';
  var T = Object.assign({
    locale: 'en-GB', other: 'Other location', none: 'None yet', empty: 'No observations yet – be the first!',
    obs: 'observations', updated: 'Live data from the app, updated ', unavailable: 'Live data is not available right now. Please try again later.',
    galEmpty: 'Verified photos will appear here soon.', galUnavailable: 'Photos are not available right now.',
    seaweed: 'Seaweed', unidentified: 'Unidentified'
  }, C.t || {});
  var nf = new Intl.NumberFormat(T.locale);

  function get(url, from, to) {
    var h = Object.assign({ 'Range-Unit': 'items', Range: from + '-' + to }, H);
    return fetch(url, { headers: h }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  // Page through all rows (Supabase returns at most 1000 per request).
  function all(url) {
    var out = [], step = 1000;
    function next(i) { return get(url, i, i + step - 1).then(function (rows) { out = out.concat(rows); return rows.length === step ? next(i + step) : out; }); }
    return next(0);
  }
  function td(t) { var c = document.createElement('td'); c.textContent = t; c.dir = 'auto'; return c; }
  // The app's "other site" choice means the observer typed coordinates; show it as one group.
  function siteName(s) { return /^אתר אחר/.test(s || '') ? T.other : s; }
  function fillTable(tbody, pairs) {
    tbody.textContent = '';
    if (!pairs.length) { var r = document.createElement('tr'); var c = td(T.none); c.colSpan = 2; r.appendChild(c); tbody.appendChild(r); return; }
    pairs.forEach(function (p) { var r = document.createElement('tr'); r.appendChild(td(p[0])); r.appendChild(td(nf.format(p[1]))); tbody.appendChild(r); });
  }
  function count(rows, key) {
    var m = {}; rows.forEach(function (o) { var k = (o[key] || '').trim(); if (k) m[k] = (m[k] || 0) + 1; });
    return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
  }
  function monthLabel(ym) { var p = ym.split('-'); return new Date(+p[0], +p[1] - 1, 1).toLocaleDateString(T.locale, { month: 'short', year: 'numeric' }); }

  all(rest + '?select=status,site,obs_date,species,observer').then(function (rows) {
    rows = rows.filter(function (o) { return o.status !== C.rejected; });
    rows.forEach(function (o) { o.site = siteName(o.site); });
    if (!rows.length) { $('app-status').textContent = T.empty; return; }
    var verified = rows.filter(function (o) { return o.status === C.verified; });
    var species = count(verified, 'species');
    $('s-total').textContent = nf.format(rows.length);
    $('s-verified').textContent = nf.format(verified.length);
    $('s-species').textContent = nf.format(species.length);
    $('s-sites').textContent = nf.format(count(rows, 'site').length);
    $('s-people').textContent = nf.format(count(rows, 'observer').length);
    $('stat-tiles').hidden = false;
    // per month (last 12 months that have data)
    var m = {}; rows.forEach(function (o) { if (o.obs_date) { var k = o.obs_date.slice(0, 7); m[k] = (m[k] || 0) + 1; } });
    var months = Object.keys(m).sort().slice(-12);
    if (months.length) {
      var max = Math.max.apply(null, months.map(function (k) { return m[k]; }));
      var bars = $('month-bars'); bars.textContent = '';
      months.forEach(function (k) {
        var col = document.createElement('div'); col.className = 'bar-col';
        col.title = monthLabel(k) + ': ' + m[k] + ' ' + T.obs;
        var v = document.createElement('span'); v.className = 'bar-val'; v.textContent = m[k];
        var b = document.createElement('span'); b.className = 'bar'; b.style.height = Math.max(4, Math.round(m[k] / max * 160)) + 'px';
        var l = document.createElement('span'); l.className = 'bar-lab'; l.textContent = monthLabel(k);
        col.appendChild(v); col.appendChild(b); col.appendChild(l); bars.appendChild(col);
      });
      fillTable($('month-table'), months.map(function (k) { return [monthLabel(k), m[k]]; }));
      $('month-wrap').hidden = false;
    }
    fillTable($('site-table'), count(rows, 'site').slice(0, 8));
    fillTable($('species-table'), species.slice(0, 8));
    $('lists').hidden = false;
    $('app-status').textContent = T.updated + new Date().toLocaleDateString(T.locale) + '.';
  }).catch(function () {
    $('app-status').textContent = T.unavailable;
  });

  // Gallery: newest verified observations with photos
  var g = $('app-gallery');
  get(rest + '?select=code,thumb,photo_path,species,site,obs_date&status=eq.' + encodeURIComponent(C.verified) +
      '&thumb=not.is.null&order=ts.desc', 0, C.gallerySize - 1).then(function (rows) {
    if (!rows.length) { g.textContent = T.galEmpty; return; }
    rows.forEach(function (o) {
      if (!/^data:image\/(jpeg|png|webp);base64,/.test(o.thumb || '')) return;
      var fig = document.createElement('figure');
      var img = document.createElement('img'); img.src = o.thumb; img.loading = 'lazy';
      img.alt = (o.species ? o.species : T.seaweed) + (o.site ? ', ' + siteName(o.site) : '');
      if (o.photo_path) {
        var a = document.createElement('a');
        a.href = C.url.replace(/\/$/, '') + '/storage/v1/object/public/photos/' + o.photo_path.split('/').map(encodeURIComponent).join('/');
        a.appendChild(img); fig.appendChild(a);
      } else fig.appendChild(img);
      var cap = document.createElement('figcaption');
      var sp = document.createElement('i'); sp.className = 'sp'; sp.dir = 'auto'; sp.textContent = o.species || T.unidentified;
      var meta = document.createElement('small'); meta.dir = 'auto';
      meta.textContent = [siteName(o.site), o.obs_date].filter(Boolean).join(' · ');
      cap.appendChild(sp); cap.appendChild(meta);
      fig.appendChild(cap); g.appendChild(fig);
    });
  }).catch(function () { g.textContent = T.galUnavailable; });
})();
