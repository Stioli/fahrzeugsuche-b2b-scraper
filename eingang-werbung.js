/* Stieber-App – Reiter „Werbung“: Anzeigen, Laufzeiten und Kosten (nur Admin)                    v1.1
   Liest nur: RPC public.werbung_dashboard() (Supabase prüft dort die Rolle). Ändert nichts bei Meta, Google oder OpenAI.
   „Jetzt aktualisieren“: RPC public.werbung_jetzt_abrufen() holt Meta und OpenAI frisch (höchstens alle 5 Minuten), Google kommt täglich früh.
   Berechnung: werbung-rechnen.js (window.WB_RECHNEN). Demo (?demo=1): erfundene Zahlen, nichts verlässt die Seite. */
(function () {
  'use strict';
  var EG = window.EG, R = window.WB_RECHNEN;
  if (!EG || !R) return;
  var h = EG.h;
  var KANAELE = [
    { k: 'meta', t: 'Meta', lang: 'Meta (Facebook, Instagram)' }, { k: 'google', t: 'Google', lang: 'Google Ads' },
    { k: 'openai', t: 'OpenAI', lang: 'OpenAI (ChatGPT-Anzeigen)' },
    { k: 'mobile', t: 'mobile.de', lang: 'mobile.de', boerse: true }, { k: 'as24', t: 'AutoScout24', lang: 'AutoScout24', boerse: true }
  ];
  var AMPEL = { gruen: 'Läuft', gelb: 'Geplant', orange: 'Wartet auf Freigabe', rot: 'Beendet', grau: 'Status offen' };
  var BEREICH = { verkauf: 'Fahrzeugverkauf', werkstatt: 'Werkstatt', wohnmobil: 'Wohnmobil', recruiting: 'Personalsuche', marke: 'Marke', sonstiges: 'Sonstiges' };
  var ARTEN = { beitrag: 'Beitrag', schulung: 'Schulung', betrieb: 'Betrieb', abwesend: 'Abwesend', pruefung: 'Prüfung', frist: 'Frist', vorschlag: 'Vorschlag' };
  var S = { root: null, d: null, boersen: false, offen: null, geladen: null, laedt: false, abruf: false };
  var ABRUF_KANAELE = ['meta', 'openai'], ABRUF_TAKT = 4000, ABRUF_MAX = 15;   // höchstens 60 Sekunden warten

  function kanal(k) { return KANAELE.filter(function (x) { return x.k === k; })[0] || { k: k, t: k, lang: k }; }
  function eur(n) { return Number(n).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; }
  function tm(iso) { return iso.slice(8, 10) + '.' + iso.slice(5, 7) + '.'; }
  function tmj(iso) { return tm(iso) + iso.slice(0, 4); }
  function spanne(a, b) { return a === b ? tmj(a) : a.slice(0, 4) === b.slice(0, 4) ? tm(a) + ' bis ' + tmj(b) : tmj(a) + ' bis ' + tmj(b); }
  function name(k) { return k.anzeigename || k.name; }
  function farbe(k) { return h('span', { class: 'wb-farbe wb-k-' + k, 'aria-hidden': 'true' }); }
  function punkt(a) { return h('span', { class: 'wb-punkt wb-a-' + a, 'aria-hidden': 'true' }); }
  function status(a, text) { return h('span', { class: 'wb-status' }, punkt(a), text || AMPEL[a]); }

  EG.onTab('werbung', function (root) { S.root = root; return laden(!S.d); });

  async function laden(zeigen) {
    if (S.laedt) return;
    S.laedt = true;
    if (zeigen) { S.root.innerHTML = ''; S.root.appendChild(h('div', { class: 'leer', text: 'Werbedaten werden geladen …' })); }
    try {
      if (EG.demo) S.d = demo();
      else {
        var r = await EG.sb.rpc('werbung_dashboard');
        if (r.error) throw r.error;
        S.d = r.data;
      }
      S.geladen = new Date();
      zeichnen();
    } catch (e) {
      if (!S.d) { S.root.innerHTML = ''; S.root.appendChild(EG.banner('Die Werbedaten konnten nicht geladen werden. Bitte „Werbung“ noch einmal antippen.', 'fehler')); }
      EG.fehler(e);
    } finally { S.laedt = false; }
  }

  /** Knopf „Jetzt aktualisieren“: frische Zahlen holen lassen, auf das Ergebnis warten, neu zeichnen. */
  async function abrufen() {
    if (S.abruf) return;
    S.abruf = true; zeichnen();
    var text = '', art = 'ok';
    try {
      if (EG.demo) { await pause(800); S.d = demo(); text = 'Demo: Werte neu berechnet'; }
      else {
        var vorher = S.d.abrufe, start = await EG.sb.rpc('werbung_jetzt_abrufen');
        if (start.error) throw start.error;
        var neu = null, fertig = false, versuche = start.data && start.data.gestartet ? ABRUF_MAX : 0;
        for (var i = 0; i < versuche && !fertig; i++) {
          await pause(ABRUF_TAKT);
          var r = await EG.sb.rpc('werbung_dashboard');
          if (!r.error) { neu = r.data; fertig = R.abrufNeu(vorher, neu.abrufe, ABRUF_KANAELE); }
        }
        if (!neu) { var l = await EG.sb.rpc('werbung_dashboard'); if (l.error) throw l.error; neu = l.data; }
        S.d = neu;
        var fehler = (neu.abrufe || []).some(function (a) { return !a.ok && ABRUF_KANAELE.indexOf(a.kanal) >= 0; });
        if (!versuche) text = 'Die Zahlen wurden in den letzten 5 Minuten schon abgerufen.';
        else if (!fertig) { text = 'Der Abruf dauert länger. Bitte in einer Minute noch einmal antippen.'; art = 'info'; }
        else if (fehler) { text = 'Nicht jeder Abruf hat geklappt, Hinweis siehe oben.'; art = 'fehler'; }
        else text = 'Meta und OpenAI sind aktuell. Google kommt täglich zwischen 5 und 6 Uhr.';
      }
      S.geladen = new Date();
    } catch (e) { EG.fehler(e); text = ''; }
    S.abruf = false; zeichnen();
    if (text) EG.toast(text, art);
  }
  function pause(ms) { return new Promise(function (f) { setTimeout(f, ms); }); }

  function zeichnen() {
    var jetzt = new Date(), heute = R.lokalerTag(jetzt), o = R.ordnen(S.d.kosten), root = S.root;
    root.innerHTML = '';
    root.appendChild(h('div', { class: 'wb-kopf' },
      h('div', null, h('h2', { text: 'Werbung: Anzeigen und Kosten' }), h('p', { class: 'muted klein', text: standText(o) })),
      h('button', { class: 'btn btn-ghost btn-klein', type: 'button', text: S.abruf ? 'Wird abgerufen …' : 'Jetzt aktualisieren', title: 'Holt Meta und OpenAI frisch. Google kommt täglich zwischen 5 und 6 Uhr.', disabled: S.abruf, onclick: abrufen })));
    if (EG.demo) root.appendChild(EG.banner('Demo: erfundene Anzeigen und Beträge.', 'info'));
    (S.d.abrufe || []).filter(function (a) { return !a.ok; }).forEach(function (a) {
      root.appendChild(EG.banner('Der letzte Abruf von ' + kanal(a.kanal).t + ' am ' + EG.fmtZeit(a.gestartet_am) + ' hat nicht geklappt. ' + (a.hinweis || ''), 'warn'));
    });
    root.appendChild(kacheln(jetzt, heute, o));
    root.appendChild(zeitstrahl(jetzt, heute));
    root.appendChild(kostenKarte(heute, o));
    root.appendChild(anzeigenListe(jetzt, heute, o));
    root.appendChild(zahlungen());
  }

  function standText(o) {
    var teile = KANAELE.map(function (k) {
      var x = o[k.k]; if (!x) return null;
      var b = Object.keys(x.tag).map(function (t) { return t; }).concat(Object.keys(x.monat).map(function (m) { return x.monat[m].bis; })).sort().pop();
      return b ? k.t + ' bis ' + tmj(b) : null;
    }).filter(Boolean);
    return teile.length ? 'Kosten belegt: ' + teile.join(' · ') : 'Noch keine Kosten erfasst';
  }

  /* ---------- Kopfzeile: vier Kennzahlen ---------- */
  function kacheln(jetzt, heute, o) {
    var z = R.kennzahlen(S.d.kampagnen, jetzt);
    var ads = KANAELE.filter(function (k) { return !k.boerse; });
    var hs = ads.map(function (k) { return R.summe(o[k.k], heute, heute, heute); }).filter(function (r) { return r.betrag != null; });
    var gestern = R.plus(heute, -1), letzter = null;
    for (var i = 0; i < 14 && !letzter; i++) {
      var t = R.plus(gestern, -i), da = ads.filter(function (k) { return o[k.k] && o[k.k].tag[t]; });
      if (da.length) letzter = { t: t, b: da.reduce(function (s, k) { return s + Number(o[k.k].tag[t].betrag_netto); }, 0), k: da.map(function (k) { return k.t; }).join(' + ') };
    }
    function kachel(titel, wert, unter, klein) {
      return h('div', { class: 'wb-kachel' }, h('div', { class: 'wb-kachel-t', text: titel }), h('div', { class: 'wb-kachel-w' + (klein ? ' wb-klein' : ''), text: wert }), h('div', { class: 'wb-kachel-u' }, unter));
    }
    function jeKanal(l) {
      return ads.map(function (k) { var n = l.filter(function (x) { return x.kanal === k.k; }).length; return n ? k.t + ' ' + n : null; }).filter(Boolean).join(' · ') || 'keine Anzeige';
    }
    var naechste = z.endet7.slice().sort(function (a, b) { return a.ende_am < b.ende_am ? -1 : 1; })[0];
    return h('div', { class: 'wb-kacheln' },
      kachel('Läuft heute', String(z.heute.length), jeKanal(z.heute)),
      kachel('Läuft morgen', String(z.morgen.length), jeKanal(z.morgen)),
      kachel('Endet in 7 Tagen', String(z.endet7.length), naechste ? 'zuerst: ' + name(naechste) + ', ' + tm(R.lokalerTag(naechste.ende_am)) : 'nichts'),
      kachel('Kosten heute', hs.length ? eur(hs.reduce(function (s, r) { return s + r.betrag; }, 0)) : 'noch nicht erfasst',
        [h('div', { text: 'Tagesbudget: ' + eur(z.tagesbudget) }), letzter ? h('div', { text: tm(letzter.t) + ' ausgegeben: ' + eur(letzter.b) + ' (' + letzter.k + ')' }) : null], !hs.length));
  }

  /* ---------- Zeitstrahl ---------- */
  function zeitstrahl(jetzt, heute) {
    var schmal = window.innerWidth <= 700, vor = schmal ? 2 : 5, tage = schmal ? 10 : 20;
    var start = R.plus(heute, -vor), ende = R.plus(start, tage - 1);
    var t0 = +EG.parseDatum(start), t1 = +EG.parseDatum(R.plus(ende, 1)), br = t1 - t0;
    function pos(ts) { return Math.max(0, Math.min(100, (ts - t0) / br * 100)); }
    var achse = h('div', { class: 'wb-zs-achse', 'aria-hidden': 'true' });
    for (var i = 0; i < tage; i++) {
      var d = R.plus(start, i), wt = EG.parseDatum(d).getDay();
      achse.appendChild(h('span', { class: (d === heute ? 'heute ' : '') + (wt === 0 || wt === 6 ? 'we' : ''), style: 'left:' + (i / tage * 100) + '%;width:' + (100 / tage) + '%' },
        h('b', { text: d.slice(8) }), h('i', { text: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][wt] })));
    }
    function zeile(a, titel, unter, von, bis, offen, tipp) {
      var l = pos(von), r = bis == null ? 100 : pos(bis), links = von < t0, rechts = bis == null || bis > t1;
      var bahn = h('div', { class: 'wb-zs-bahn' }, h('div', { class: 'wb-zs-heute', style: 'left:' + pos(+jetzt) + '%' }));
      if (r > 0 && l < 100) bahn.appendChild(h('div', { class: 'wb-zs-balken wb-a-' + a + (links ? ' links' : '') + (rechts ? ' rechts' : '') + (offen ? ' offen' : ''), style: 'left:' + l + '%;width:' + Math.max(r - l, 1.2) + '%', title: tipp }));
      return h('div', { class: 'wb-zs-zeile', tabIndex: 0, 'aria-label': tipp }, h('div', { class: 'wb-zs-name' }, punkt(a), h('div', null, h('div', { class: 'wb-zs-t', text: titel }), h('div', { class: 'wb-zs-u', text: unter }))), bahn);
    }
    var karte = h('section', { class: 'karte' }, h('div', { class: 'karte-kopf' }, h('h3', { text: 'Was läuft wie lange?' }), legende()));
    var raster = h('div', { class: 'wb-zs' }, h('div', { class: 'wb-zs-zeile wb-zs-kopf' }, h('div', { class: 'wb-zs-name' }), achse));
    KANAELE.forEach(function (kn) {
      var l = S.d.kampagnen.filter(function (k) {
        if (k.kanal !== kn.k) return false;
        var a = R.ampel(k, jetzt);
        if (k.status === 'pausiert' || a === 'grau' || (a === 'rot' && !k.ende_am)) return false;   // ohne belegtes Ende kein Balken (steht unter „Beendet und pausiert“)
        return !(k.ende_am && +new Date(k.ende_am) < t0) && !(k.start_am && +new Date(k.start_am) >= t1);
      }).sort(function (a, b) { return (a.ende_am || '9') < (b.ende_am || '9') ? -1 : 1; });
      if (!l.length) return;
      raster.appendChild(h('div', { class: 'wb-zs-gruppe' }, farbe(kn.k), kn.lang));
      l.forEach(function (k) {
        var a = R.ampel(k, jetzt), rest = R.rest(k, jetzt), e = k.ende_am ? +new Date(k.ende_am) : null;
        var tipp = name(k) + ': ' + rest + (k.start_am ? ', Start ' + EG.fmtZeit(k.start_am) : ', Start nicht erfasst') + (e ? ', Ende ' + EG.fmtZeit(k.ende_am) : '');
        raster.appendChild(zeile(a, name(k), rest, k.start_am ? +new Date(k.start_am) : t0 - 1, e, !e, tipp));
      });
    });
    var termine = (S.d.termine || []).filter(function (t) { return (t.taeglich || (t.bis || t.von) >= start) && t.von <= ende; });
    if (termine.length) {
      raster.appendChild(h('div', { class: 'wb-zs-gruppe', text: 'Termine und Beiträge (keine Werbekosten)' }));
      termine.forEach(function (t) {
        var bis = t.taeglich && !t.bis ? null : +EG.parseDatum(R.plus(t.bis || t.von, 1)), von = +EG.parseDatum(t.von);
        var a = t.freigabe === 'wartet' ? 'orange' : bis != null && bis <= +jetzt ? 'rot' : von > +jetzt ? 'gelb' : 'gruen';
        var wann = t.taeglich ? 'täglich' + (t.uhrzeit ? ', ' + t.uhrzeit : '') : spanne(t.von, t.bis || t.von) + (t.uhrzeit ? ', ' + t.uhrzeit : '');
        var unter = (ARTEN[t.art] || t.art) + ' · ' + wann + (t.freigabe === 'wartet' ? ' · wartet auf Freigabe' : '');
        raster.appendChild(zeile(a, t.titel, unter, von, bis, t.taeglich && !t.bis, t.titel + ': ' + unter + (t.notiz ? '. ' + t.notiz : '')));
      });
    }
    karte.appendChild(raster);
    var danach = (S.d.termine || []).filter(function (t) { return !t.taeglich && t.von > ende; });
    if (danach.length) karte.appendChild(h('p', { class: 'muted klein umbruch', text: 'Danach: ' + danach.map(function (t) { return tmj(t.von) + ' ' + t.titel; }).join(' · ') }));
    return karte;
  }
  function legende() {
    return h('div', { class: 'wb-legende' }, ['gruen', 'gelb', 'orange', 'rot'].map(function (a) { return status(a); }));
  }

  /* ---------- Kostenübersicht ---------- */
  function kostenKarte(heute, o) {
    var reihe = KANAELE.filter(function (k) { return S.boersen || !k.boerse; });
    var daten = R.zeitraeume(heute).map(function (z) {
      var je = reihe.map(function (k) { return { k: k, r: R.summe(o[k.k], z.von, z.bis, heute, !!k.boerse) }; });
      var mit = je.filter(function (x) { return x.r.betrag != null; });
      return { z: z, je: je, summe: mit.length ? R.runden(mit.reduce(function (s, x) { return s + x.r.betrag; }, 0)) : null,
        luecke: je.some(function (x) { return x.r.status !== 'voll'; }) };
    });
    // Gleiches mit Gleichem vergleichen: Wochen, Monate und Jahre haben je einen eigenen Maßstab.
    var GRUPPE = { heute: 'Tage und Wochen', woche: 'Tage und Wochen', vwoche: 'Tage und Wochen', monat: 'Monate', vmonat: 'Monate', jahr: 'Jahre', vjahr: 'Jahre' }, hoch = {}, letzte = '';
    daten.forEach(function (d) { var g = GRUPPE[d.z.k]; hoch[g] = Math.max(hoch[g] || 0, d.summe || 0); });
    var karte = h('section', { class: 'karte' },
      h('div', { class: 'karte-kopf' }, h('h3', { text: 'Was kostet die Werbung?' }),
        h('div', { class: 'wb-wahl', role: 'group', 'aria-label': 'Kanäle' }, [[false, 'Nur Anzeigen'], [true, 'Mit Börsen']].map(function (w) {
          return h('button', { type: 'button', 'aria-pressed': S.boersen === w[0] ? 'true' : 'false', text: w[1], onclick: function () { S.boersen = w[0]; karte.replaceWith(kostenKarte(heute, o)); } });
        }))),
      h('div', { class: 'wb-legende' }, reihe.map(function (k) { return h('span', { class: 'wb-status' }, farbe(k.k), k.t); })),
      h('p', { class: 'muted klein', text: 'Beträge ohne MwSt. Zeile antippen für Kampagnen, Quellen und Lücken. Die Balken sind innerhalb jeder Gruppe vergleichbar.' }));
    daten.forEach(function (d) {
      var auf = S.offen === d.z.k, detailId = 'wb-d-' + d.z.k, g = GRUPPE[d.z.k];
      if (g !== letzte) { karte.appendChild(h('div', { class: 'wb-gruppe', text: g })); letzte = g; }
      var balken = d.summe > 0 ? h('span', { class: 'wb-balken' }) : null;
      if (balken) d.je.forEach(function (x) {
        if (x.r.betrag > 0) balken.appendChild(h('span', { class: 'wb-k-' + x.k.k, style: 'width:' + (x.r.betrag / hoch[g] * 100) + '%', title: x.k.t + ': ' + eur(x.r.betrag) }));
      });
      var fehlt = d.je.filter(function (x) { return x.r.status === 'leer'; }).map(function (x) { return x.k.t; });
      var teil = d.je.filter(function (x) { return x.r.status === 'teil'; }).map(function (x) { return x.k.t; });
      var mon = d.je.filter(function (x) { return x.r.status === 'monatlich'; }).map(function (x) { return x.k.t; });
      var hinweis = [fehlt.length ? fehlt.join(', ') + ' noch nicht erfasst' : null, teil.length ? teil.join(', ') + ' unvollständig' : null, mon.length ? mon.join(', ') + ' nur monatlich' : null].filter(Boolean).join(' · ');
      karte.appendChild(h('button', { class: 'wb-zeit', type: 'button', 'aria-expanded': auf ? 'true' : 'false', 'aria-controls': detailId, onclick: function () { S.offen = auf ? null : d.z.k; karte.replaceWith(kostenKarte(heute, o)); } },
        h('span', { class: 'wb-zeit-t' }, h('b', { text: d.z.t }), h('span', { class: 'muted klein', text: spanne(d.z.von, d.z.bis) })),
        h('span', { class: 'wb-zeit-b' }, balken, hinweis ? h('span', { class: 'wb-hinweis', text: hinweis }) : null),
        h('span', { class: 'wb-zeit-s' + (d.summe == null ? ' wb-leer' : ''), text: d.summe == null ? 'noch nicht erfasst' : eur(d.summe) })));
      if (auf) karte.appendChild(kostenDetail(d, detailId));
    });
    return karte;
  }
  function kostenDetail(d, id) {
    var b = h('div', { class: 'wb-detail', id: id });
    d.je.forEach(function (x) {
      var r = x.r, kopf = h('div', { class: 'wb-detail-k' }, h('span', { class: 'wb-status' }, farbe(x.k.k), h('b', { text: x.k.lang })),
        h('b', { text: r.betrag != null ? eur(r.betrag) : r.status === 'monatlich' ? 'nur monatlich' : 'noch nicht erfasst' }));
      b.appendChild(kopf);
      var ids = Object.keys(r.kamp).filter(function (i) { return r.kamp[i] > 0; }).sort(function (p, q) { return r.kamp[q] - r.kamp[p]; });
      if (ids.length) {
        var rest = R.runden(r.betrag - ids.reduce(function (s, i) { return s + r.kamp[i]; }, 0));
        b.appendChild(h('ul', { class: 'wb-kamp' }, ids.map(function (i) {
          var k = S.d.kampagnen.filter(function (q) { return String(q.id) === i; })[0];
          return h('li', null, h('span', { class: 'umbruch', text: k ? name(k) : 'Kampagne ' + i }), h('span', { text: eur(r.kamp[i]) }));
        }), rest > 0.02 ? h('li', null, h('span', { text: rest < 1 ? 'Rundung' : 'Nicht einzeln erfasst' }), h('span', { text: eur(rest) })) : null));
      }
      if (r.luecken.length && r.betrag != null) b.appendChild(h('p', { class: 'wb-hinweis', text: 'Noch nicht erfasst: ' + r.luecken.map(function (l) { return spanne(l.von, l.bis); }).join(', ') }));
      if (r.quellen.length) b.appendChild(h('p', { class: 'muted klein umbruch', text: 'Quelle: ' + r.quellen.join('; ') + (r.bis ? ' · belegt bis ' + tmj(r.bis) : '') + (r.vorlaeufig ? ' · vorläufig' : '') }));
    });
    return b;
  }

  /* ---------- Anzeigenliste ---------- */
  function anzeigenListe(jetzt, heute, o) {
    var folge = { gruen: 0, orange: 1, gelb: 2, grau: 3, rot: 4 };
    var alle = S.d.kampagnen.map(function (k) {
      var x = o[k.kanal] && o[k.kanal].kamp[k.id], ges = null, ab = null;
      if (x) {   // Gesamt = alle Monatswerte, für Monate ohne Monatswert die Tageswerte
        ges = 0;
        Object.keys(x.monat).forEach(function (m) { ges += Number(x.monat[m].betrag_netto); if (!ab || m < ab) ab = m; });
        Object.keys(x.tag).forEach(function (t) { var m = t.slice(0, 7); if (!x.monat[m] || t > x.monat[m].bis) { ges += Number(x.tag[t].betrag_netto); if (!ab || m < ab) ab = m; } });
      }
      return { k: k, a: R.ampel(k, jetzt), ges: ges, ab: ab };
    }).sort(function (p, q) { return folge[p.a] - folge[q.a] || (p.k.ende_am || '9').localeCompare(q.k.ende_am || '9') || name(p.k).localeCompare(name(q.k)); });
    function karteie(x) {
      var k = x.k;
      return h('li', { class: 'wb-anz' },
        h('div', { class: 'wb-anz-t' }, punkt(x.a), h('div', null, h('b', { class: 'umbruch', text: name(k) }),
          h('div', { class: 'muted klein' }, farbe(k.kanal), ' ' + kanal(k.kanal).t + (k.bereich ? ' · ' + BEREICH[k.bereich] : '')))),
        h('div', null, h('span', { class: 'wb-lab', text: 'Laufzeit' }), R.rest(k, jetzt), k.ende_am ? h('div', { class: 'muted klein', text: 'Ende ' + EG.fmtZeit(k.ende_am) }) : null),
        h('div', null, h('span', { class: 'wb-lab', text: 'Budget' }), k.budget != null ? eur(k.budget) + (k.budget_art === 'tag' ? ' am Tag' : ' gesamt') : 'nicht erfasst'),
        h('div', null, h('span', { class: 'wb-lab', text: 'Ausgegeben' }), x.ges != null ? eur(x.ges) : 'noch nicht erfasst', x.ab ? h('div', { class: 'muted klein', text: 'seit ' + x.ab.slice(5) + '/' + x.ab.slice(0, 4) }) : null),
        k.notiz ? h('div', { class: 'wb-anz-n klein', text: k.notiz }) : null,
        h('div', { class: 'wb-anz-n muted klein umbruch', text: 'Quelle: ' + k.quelle + ', ' + EG.fmtZeit(k.abgerufen_am) }));
    }
    var akt = alle.filter(function (x) { return x.a !== 'rot'; }), alt = alle.filter(function (x) { return x.a === 'rot'; });
    return h('section', { class: 'karte' }, h('h3', { text: 'Anzeigen' }),
      akt.length ? h('ul', { class: 'wb-liste' }, akt.map(karteie)) : h('p', { class: 'leer', text: 'Aktuell läuft keine Anzeige und es ist keine geplant.' }),
      alt.length ? h('details', { class: 'wb-auf' }, h('summary', { text: 'Beendet und pausiert (' + alt.length + ')' }), h('ul', { class: 'wb-liste' }, alt.map(karteie))) : null);
  }

  /* ---------- Abbuchungen zur Kontrolle ---------- */
  function zahlungen() {
    var l = S.d.zahlungen || [], art = { rechnung: 'Rechnungs-Mail liegt vor', liste: 'Buchhaltungs-Liste, Originalrechnung fehlt', plattform: 'Zahlung laut Plattform' };
    return h('section', { class: 'karte' }, h('details', { class: 'wb-auf wb-auf-oben' }, h('summary', { text: 'Abbuchungen und Rechnungen (' + l.length + ')' }),
      h('p', { class: 'muted klein', text: 'Nur zur Kontrolle. Diese Beträge zählen nicht zusätzlich zu den Kosten oben.' }),
      h('ul', { class: 'wb-liste' }, l.map(function (z) {
        return h('li', { class: 'wb-anz wb-zahl' }, h('div', { class: 'wb-anz-t' }, farbe(z.kanal), h('div', null, h('b', { text: kanal(z.kanal).t }), h('div', { class: 'muted klein', text: tmj(z.datum) }))),
          h('div', null, h('b', { text: z.waehrung === 'EUR' ? eur(z.betrag) : z.betrag + ' ' + z.waehrung }), z.betrag_art !== 'unbekannt' ? ' ' + z.betrag_art : ''),
          h('div', { class: 'klein' }, art[z.beleg_status] + (z.beleg_nr ? ' · ' + z.beleg_nr : ''), z.hinweis ? h('div', { class: 'muted', text: z.hinweis }) : null));
      }))));
  }

  /* ---------- Demo (erfunden) ---------- */
  function demo() {
    var heute = EG.heute(), ab = new Date().toISOString(), D = { kampagnen: [], kosten: [], zahlungen: [], termine: [], abrufe: [] };
    function ts(n, s) { var d = EG.parseDatum(R.plus(heute, n)); d.setHours(s || 9, 30); return d.toISOString(); }
    [['meta', 'Demo Kombi', 'verkauf', 'laeuft', 30, 'laufzeit', -3, 2], ['meta', 'Demo Stelle', 'recruiting', 'laeuft', 10, 'tag', -20, null], ['meta', 'Demo SUV', 'verkauf', 'geplant', 30, 'laufzeit', 2, 7],
      ['meta', 'Demo Reel der Woche', 'sonstiges', 'wartet', 20, 'laufzeit', 1, 6], ['google', 'Demo Suche Werkstatt', 'werkstatt', 'laeuft', 4, 'tag', -90, null], ['google', 'Demo Suche Marke mit einem sehr langen Kampagnennamen', 'marke', 'laeuft', 2, 'tag', -90, null],
      ['google', 'Demo Video', 'wohnmobil', 'pausiert', 5, 'tag', -60, null], ['openai', 'Demo Chat', 'verkauf', 'unbekannt', null, null, null, null], ['meta', 'Demo Aktion', 'verkauf', 'laeuft', 15, 'laufzeit', -9, -1]
    ].forEach(function (x, i) {
      D.kampagnen.push({ id: i + 1, kanal: x[0], name: x[1], bereich: x[2], status: x[3], budget: x[4], budget_art: x[5], start_am: x[6] == null ? null : ts(x[6]), ende_am: x[7] == null ? null : ts(x[7], 21), quelle: 'Demo', abgerufen_am: ab });
    });
    function k(kn, id, art, von, bis, b) { D.kosten.push({ kanal: kn, kampagne_id: id, art: art, von: von, bis: bis, betrag_netto: b, quelle: 'Demo', abgerufen_am: ab }); }
    for (var i = 1; i < 40; i++) { var t = R.plus(heute, -i); k('meta', 2, 'tag', t, t, 9); k('meta', null, 'tag', t, t, 12); if (i !== 9) { k('google', 5, 'tag', t, t, 4); k('google', null, 'tag', t, t, 6); } }
    var j = +heute.slice(0, 4) - 1;
    for (var m = 1; m <= 12; m++) { var v = j + '-' + (m < 10 ? '0' : '') + m + '-01', e = R.monatsEnde(v); if (m > 2) { k('meta', null, 'monat', v, e, 200 + m * 10); k('google', null, 'monat', v, e, 150); } k('mobile', null, 'monat', v, e, 900); k('as24', null, 'monat', v, e, 600); if (m === 9) k('openai', null, 'monat', v, e, 80); }
    D.zahlungen = [{ kanal: 'google', datum: R.plus(heute, -20), betrag: 50, waehrung: 'EUR', betrag_art: 'unbekannt', beleg_nr: '', beleg_status: 'liste', quelle: 'Demo' }, { kanal: 'openai', datum: R.plus(heute, -60), betrag: 80, waehrung: 'EUR', betrag_art: 'netto', beleg_nr: 'DEMO-1', beleg_status: 'rechnung', quelle: 'Demo' }];
    D.termine = [{ titel: 'Demo Reel', art: 'beitrag', von: R.plus(heute, -30), bis: null, uhrzeit: 'ca. 09:15 Uhr', taeglich: true, freigabe: 'freigegeben' }, { titel: 'Demo geschlossen', art: 'betrieb', von: R.plus(heute, 3), bis: R.plus(heute, 4), freigabe: 'keine' }, { titel: 'Demo Entwurf', art: 'vorschlag', von: heute, bis: null, freigabe: 'wartet' }];
    return D;
  }
})();
