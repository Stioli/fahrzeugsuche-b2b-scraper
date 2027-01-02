/* Stieber-App – Reiter „Werbung“: reine Berechnung (ohne Oberfläche, mit Node testbar)          v1.0
   Regeln (Oli 02.01.2027):
   - Kosten nur aus belegten Zeilen. Fehlt ein Tag oder Monat, ist der Zeitraum „teilweise“ bzw. „nicht erfasst“, nie geschätzt.
   - Zeilen ohne Kampagne = Summe des Kanals; Kampagnenzeilen sind nur die Aufschlüsselung.
   - Monatswert und Tageswerte desselben Monats zählen nie zusammen (sonst doppelt).
   - Ampel: grün läuft · gelb geplant und freigegeben · orange wartet auf Freigabe · rot beendet/pausiert. */
(function (root, fabrik) {
  if (typeof module === 'object' && module.exports) module.exports = fabrik(); else root.WB_RECHNEN = fabrik();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var TAG = 86400000;
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function zuUtc(iso) { return Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)); }
  function vonUtc(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()); }
  function plus(iso, n) { return vonUtc(zuUtc(iso) + n * TAG); }
  function monatsEnde(iso) { return vonUtc(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7), 0)); }
  function min(a, b) { return a < b ? a : b; }
  function max(a, b) { return a > b ? a : b; }
  function runden(n) { return Math.round(n * 100) / 100; }
  function lokalerTag(ts) { var d = new Date(ts); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }

  /** Die 7 Zeiträume der Kostenübersicht (Woche = Montag bis Sonntag). */
  function zeitraeume(heute) {
    var wt = (new Date(zuUtc(heute)).getUTCDay() + 6) % 7, mo = plus(heute, -wt), j = +heute.slice(0, 4);
    var m1 = heute.slice(0, 8) + '01', vmEnde = plus(m1, -1);
    return [
      { k: 'heute', t: 'Heute', von: heute, bis: heute },
      { k: 'woche', t: 'Diese Woche', von: mo, bis: heute },
      { k: 'vwoche', t: 'Letzte Woche', von: plus(mo, -7), bis: plus(mo, -1) },
      { k: 'monat', t: 'Dieser Monat', von: m1, bis: heute },
      { k: 'vmonat', t: 'Letzter Monat', von: vmEnde.slice(0, 8) + '01', bis: vmEnde },
      { k: 'jahr', t: 'Dieses Jahr', von: j + '-01-01', bis: heute },
      { k: 'vjahr', t: 'Letztes Jahr', von: (j - 1) + '-01-01', bis: (j - 1) + '-12-31' }
    ];
  }

  /** Kosten nach Kanal ordnen: { kanal: { tag: {iso: zeile}, monat: {JJJJ-MM: zeile}, kamp: { id: { tag, monat } } } } */
  function ordnen(kosten) {
    var x = {};
    (kosten || []).forEach(function (z) {
      var k = x[z.kanal] || (x[z.kanal] = { tag: {}, monat: {}, kamp: {} }), ziel = k;
      if (z.kampagne_id != null) ziel = k.kamp[z.kampagne_id] || (k.kamp[z.kampagne_id] = { tag: {}, monat: {} });
      if (z.art === 'tag') ziel.tag[z.von] = z; else ziel.monat[z.von.slice(0, 7)] = z;
    });
    return x;
  }

  /** Summe eines Kanals im Zeitraum. nurMonat = Kanal rechnet nur monatlich ab (Börsen).
      → { status: 'voll'|'teil'|'leer'|'monatlich', betrag|null, bis (letzter belegter Tag), luecken: [{von,bis}], kamp: {id: betrag}, quellen: [] }
      Der heutige Tag gilt nie als Lücke, wenn der Zeitraum früher begonnen hat: Die Plattformen liefern ihn erst am nächsten Morgen. */
  function summe(k, von, bis, heute, nurMonat) {
    var r = { status: 'leer', betrag: null, bis: null, luecken: [], kamp: {}, quellen: [], vorlaeufig: false };
    var ganzerMonat = von.slice(8) === '01' && (bis === monatsEnde(bis) || bis === heute);
    if (nurMonat && !ganzerMonat) { r.status = 'monatlich'; return r; }
    k = k || { tag: {}, monat: {}, kamp: {} };
    var cent = 0, treffer = false, a = von;
    function nimm(z) {
      cent += Math.round(z.betrag_netto * 100); treffer = true;
      if (z.vorlaeufig) r.vorlaeufig = true;
      if (r.quellen.indexOf(z.quelle) < 0) r.quellen.push(z.quelle);
      if (!r.bis || z.bis > r.bis) r.bis = min(z.bis, bis);
    }
    function kampagnen(art, schluessel) {
      Object.keys(k.kamp).forEach(function (id) {
        var z = k.kamp[id][art][schluessel];
        if (z) r.kamp[id] = runden((r.kamp[id] || 0) + Number(z.betrag_netto));
      });
    }
    function luecke(x, y) {
      var l = r.luecken[r.luecken.length - 1];
      if (l && plus(l.bis, 1) === x) l.bis = y; else r.luecken.push({ von: x, bis: y });
    }
    while (a <= bis) {
      var mEnde = monatsEnde(a), b = min(mEnde, bis), mk = a.slice(0, 7), m = k.monat[mk];
      var faellig = von === heute ? b : min(b, plus(heute, -1));      // bis hierhin muss etwas vorliegen
      var tage = [], d;
      for (d = a; d <= b; d = plus(d, 1)) if (k.tag[d]) tage.push(d);
      var letzterTag = tage.length ? tage[tage.length - 1] : '';
      var monatPasst = m && a === mk + '-01' && m.bis <= b && (b === mEnde || b === heute);
      var tageVoll = tage.length && tage.length === Math.round((zuUtc(max(faellig, letzterTag)) - zuUtc(a)) / TAG) + 1;
      if (monatPasst && !(tageVoll && letzterTag > m.bis)) {
        nimm(m); kampagnen('monat', mk);
        if (m.bis < faellig) luecke(plus(m.bis, 1), faellig);
      } else {
        tage.forEach(function (t) { nimm(k.tag[t]); kampagnen('tag', t); });
        for (d = a; d <= faellig; d = plus(d, 1)) if (!k.tag[d]) luecke(d, d);
      }
      a = plus(b, 1);
    }
    if (treffer) { r.betrag = cent / 100; r.status = r.luecken.length ? 'teil' : 'voll'; }
    return r;
  }

  /** Status einer Kampagne zu einem Zeitpunkt. */
  function ampel(k, jetzt) {
    var t = +jetzt, s = k.start_am ? +new Date(k.start_am) : null, e = k.ende_am ? +new Date(k.ende_am) : null;
    if (k.status === 'wartet') return 'orange';
    if (k.status === 'pausiert' || k.status === 'beendet' || (e != null && e <= t)) return 'rot';
    if (k.status === 'unbekannt') return 'grau';
    if (s != null && s > t) return 'gelb';
    return k.status === 'laeuft' ? 'gruen' : 'gelb';
  }
  /** Läuft die Kampagne irgendwann an diesem Kalendertag (Ortszeit)? Freigegebene geplante zählen ab ihrem Start mit. */
  function laeuftAm(k, iso) {
    if (k.status !== 'laeuft' && k.status !== 'geplant') return false;
    if (k.status === 'geplant' && !k.start_am) return false;
    if (k.start_am && lokalerTag(k.start_am) > iso) return false;
    return !(k.ende_am && lokalerTag(k.ende_am) < iso);
  }
  /** Restlaufzeit in Worten. */
  function rest(k, jetzt) {
    var a = ampel(k, jetzt);
    if (a === 'orange') return 'wartet auf Freigabe';
    if (a === 'grau') return 'Status nicht erfasst';
    if (a === 'rot') return k.status === 'pausiert' ? 'pausiert' : 'beendet';
    if (a === 'gelb') {
      if (!k.start_am) return 'geplant';
      var s = tageBis(lokalerTag(jetzt), lokalerTag(k.start_am));
      return s <= 0 ? 'startet heute' : s === 1 ? 'startet morgen' : 'startet in ' + s + ' Tagen';
    }
    if (!k.ende_am) return 'läuft ohne Enddatum';
    var n = tageBis(lokalerTag(jetzt), lokalerTag(k.ende_am));
    return n <= 0 ? 'endet heute' : n === 1 ? 'endet morgen' : 'noch ' + n + ' Tage';
  }
  function tageBis(a, b) { return Math.round((zuUtc(b) - zuUtc(a)) / TAG); }

  /** Kennzahlen der Kopfzeile. */
  function kennzahlen(kampagnen, jetzt) {
    var heute = lokalerTag(jetzt), morgen = plus(heute, 1), in7 = plus(heute, 7);
    var h = kampagnen.filter(function (k) { return ampel(k, jetzt) === 'gruen'; });
    return {
      heute: h,
      morgen: kampagnen.filter(function (k) { return laeuftAm(k, morgen); }),
      endet7: kampagnen.filter(function (k) { return laeuftAm(k, heute) && k.ende_am && ampel(k, jetzt) !== 'rot' && lokalerTag(k.ende_am) <= in7; }),
      tagesbudget: runden(h.reduce(function (s, k) { return s + (k.budget_art === 'tag' && k.budget ? Number(k.budget) : 0); }, 0))
    };
  }

  /** Sind seit „vorher“ alle genannten Kanäle neu abgerufen? Listen wie in werbung_dashboard().abrufe (letzter Abruf je Kanal). */
  function abrufNeu(vorher, nachher, kanaele) {
    function zeit(l, k) { var x = (l || []).filter(function (a) { return a.kanal === k; })[0]; return x ? +new Date(x.gestartet_am) : 0; }
    return kanaele.every(function (k) { return zeit(nachher, k) > zeit(vorher, k); });
  }

  return { abrufNeu: abrufNeu, zeitraeume: zeitraeume, ordnen: ordnen, summe: summe, ampel: ampel, laeuftAm: laeuftAm, rest: rest, kennzahlen: kennzahlen,
    plus: plus, tageBis: tageBis, lokalerTag: lokalerTag, runden: runden, monatsEnde: monatsEnde };
});
