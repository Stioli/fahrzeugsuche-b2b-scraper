/* Stieber-App – Reiter „Anfragen“ (Leads), Version 2.6, Stand 02.12.2026
   2.6: Paket WÜ „WhatsApp-Anfrage erfassen“: neuer Knopf neben „+ Neue Anfrage“. Der Verkäufer fügt den kopierten WhatsApp-Chat ein, „Lesen“ (leads_api
   whatsapp_lesen, schreibt nichts) liest Name, Telefon, Fahrzeug-Nr. und Kundentext, jedes Feld mit Kennzeichen erkannt / bitte prüfen / fehlt und änderbar;
   Hinweis bei doppelter Anfrage (gleiches Fahrzeug + Telefon in 30 Tagen) mit Sprung zur vorhandenen Anfrage; „Anfrage anlegen“ (whatsapp_anlegen, über = WhatsApp).
   Braucht die neue leads_api; ältere Version: verständliche Fehlermeldung (unbekannte Aktion). Fremdtext nur per value/textContent.
   Nachbesserung: „Wer ist der Kunde?“ (auch bei einem einzigen Absender), ganzer bereinigter Chat im Verlauf („Kunde:“/„Autohaus:“), Warnung bei gleicher Telefonnummer
   ohne Fahrzeug-Nr. („Trotzdem neu anlegen“), „veraltet“ nach Änderung des Chats, Schutz beim Schließen, Demo-Leser aus dem echten Leser erzeugt.
   Nach der Abschlussprüfung: Zeitstempel in allen gängigen Formen (sonst „Format nicht erkannt“ mit Häkchen „alle Felder von Hand geprüft“), Wechsel bei „Wer ist der Kunde?“
   überschreibt von dir geänderte Felder nicht mehr („von dir geändert“, Knopf „Neu aus dem Chat füllen“), bei gleicher Telefonnummer ohne Fahrzeug-Nr. ist „Text dort ergänzen“
   der Hauptknopf, Tastatur bei „Eingaben verwerfen?“ (Fokus auf „Weiter bearbeiten“), „Dieser Chat steht schon in der Anfrage“ bei wiederholtem Anlegen.
   2.5: Paket H, Stufe 1 „Kontakt-Übersicht“: an jeder geöffneten Anfrage eine Kopfzeile (letzter Kontakt mit Datum, Kanal, Ergebnis, Kürzel, „seit x Tagen“,
   „n Nachrichten ohne Antwort“) und ein aufklappbarer Zeitstrahl aller Kontakte, neueste oben, ganz unten die ursprüngliche Anfrage. Die Einträge liefert leads_liste
   (kontakte, kontakte_weggelassen, letzter_kontakt_eintrag, letzter_kontakt_datum, tage_seit_kontakt, ohne_antwort). Fehlt das (ältere Function), bleibt der Verlauf als Text. Fremdtext nur per textContent.
   Nachbesserung: Kopfzeile aus einem Datum (letzter_kontakt_datum, ohne Kanal, wenn der Eintrag älter ist), „gekürzt“ am Eintrag, Knopf „Ganzen Verlauf als Text zeigen“, „… und n ältere Einträge“.
   2.4: Paket K „Antwort mit Claude“: im Nachfass-Dialog ein Feld „Stichworte (freiwillig)“ und der Knopf „Antwort mit Claude entwerfen“
   (Edge Function lead_antwort_ki, nur sichtbar, wenn deren Status „nutzbar“ meldet). Der Entwurf landet in denselben Textfeldern wie die Vorlage,
   bleibt änderbar; darunter „Bitte prüfen“ und „Rückfragen an dich“. Gesendet wird nie automatisch (wie bisher Mail-Programm/WhatsApp + „Gesendet – eintragen“).
   2.3: Paket A „Anfragen“: Nachfassen bis Kauf oder Absage. Neues Ergebnis „Geschrieben, warte auf Antwort“ (mit Kanal Mail/WhatsApp),
   „Wie weiter“ ist Pflicht, Vorschlag für den nächsten Kontakt vom Server (Tag 3, 7, 14, 30, 60, 90), Knopf „Ruhend“, Schnellfilter „Ruhend“,
   Abschließen ohne „keine Rückmeldung“/„kauft später“, Nachfass-Dialog ohne Sperre (Kanäle nur wenn möglich, „Gesendet – eintragen“),
   Ranking mit Reaktion (Median), Terminen und Verkäufen, Handy-Reihenfolge. Ältere Backend-Versionen ohne die neuen Felder laufen weiter.
   2.2: Filter je Spalte, feststehende Kopfzeile mit Sortierung, entprellte Suche, nur die geänderte Zeile neu laden, Konfliktschutz (stand/409),
   „Mir zuteilen“, Sammelzuteilung (nur Chef), Ranking der Verkäufer.
   Umzug aus dem Ankauf-Dashboard (leads.js, Leads 1.0 vom 26.10.2026).
   Alle Anfragen als Zeilen mit Filtern für alle Felder. Start ist „Heute dran“ (Neues, Überfälliges, heute Fälliges),
   „Alle“ zeigt die neueste Anfrage oben (Oli 01.11.2026). Spalten: letzter Kontakt, besprochen, wie weiter, nächster Kontakt.
   Kontakt erfassen (Ergebnis, besprochen, wie weiter, nächster Kontakt), Rückkehr vom Anruf öffnet das Fenster von selbst,
   Neue Anfrage, Nachfass-Entwurf, Push-Benachrichtigung, „Verkaufsakte anlegen“ bei Status 5 (Termin vereinbart).
   Die Gesamtliste kommt von der Edge Function leads_liste (nur lesend), alles andere von leads_api
   (Rollenprüfung verkauf/admin in beiden) mit denselben Aktionen und Nutzdaten wie im Dashboard:
     me · faellig · lead · kontakt · neu · whatsapp_lesen · whatsapp_anlegen · entwurf · push_abo · push_test · vapid_init
   und lead_antwort_ki (Paket K: Status und Antwortentwurf von Claude; Name, Mail und Telefon des Kunden gehen nie an Claude).
   Baut auf window.EG aus eingang-core.js auf (EG.h, EG.dialog, EG.onTab …).
   Diese Datei enthält KEINE Schlüssel, Listen-IDs oder Kundendaten. Es wird nie automatisch gesendet:
   WhatsApp und Mail öffnen sich nur als Entwurf bzw. als leerer Chat (wa.me / mailto).
   Im Browser (localStorage) steht nur: der Schalter „Nur meine“, ob das Ranking aufgeklappt ist, sowie Anfrage-ID und Uhrzeit des letzten Anrufs.
   Demo (?demo=1): keine Netzaufrufe, einundzwanzig erfundene Anfragen, Aktionen wirken nur im Speicher. */
(function () {
  'use strict';
  var EG = window.EG;
  if (!EG) { console.error('eingang-leads.js: eingang-core.js fehlt.'); return; }
  var h = EG.h;

  var LS_MEINE = 'eg_anfragen_nur_meine';      // '1' = nur eigene und nicht zugeteilte Anfragen
  var LS_RANK = 'eg_anfragen_ranking';         // '1' = Ranking aufgeklappt, '0' = eingeklappt
  var LS_ANRUF = 'eg_anfragen_anruf';          // { id, t, vor? }: Anfrage, bei der zuletzt auf Telefon/WhatsApp getippt wurde
  var ANRUF_MS = 30 * 60 * 1000;               // so lange gilt der Merker
  var ANRUF_WARTE_MS = 3000;                   // bleibt die Seite so lange sichtbar (PC), öffnet sich das Fenster gleich

  /* ====================================================================
     Zustand
     ==================================================================== */
  var S = {
    root: null, me: null, initP: null, liste: null, sig: '', alle: null, alleAm: 0,
    zsAuf: {},   // Paket H: Anfragen, deren Zeitstrahl aufgeklappt ist (bleibt beim Neuzeichnen)
    zsText: {},  // Paket H: Anfragen, bei denen „Ganzen Verlauf als Text zeigen“ offen ist
    f: { schnell: 'heute', suche: '', felder: {}, offen: false, nurMeine: false, sortK: null, sortR: 'auf' }, auf: null, max: 100, box: null, zahlEl: null,
    hinweisEl: null, chipEls: [],
    kopf: null, kopfKnoepfe: [], fEls: {}, dtKnoepfe: [], resetEl: null, dbT: null,
    waehlen: false, waehl: {}, sammelEl: null, sammelLaeuft: false, rankEl: null, rankBody: null, rankOffen: null, chkAlle: null, zuteilLaeuft: {},
    offenId: null, bekannt: null, timer: null, laedt: false, letzte: 0,
    pushMsg: null, swRegistriert: false, visHook: false, anrufTimer: null, anrufLaeuft: false
  };

  // Aus einem Push-Link (#anfragen&id=123 oder alt #leads&id=123) den Lead merken und den Reiter vorwählen.
  (function hashLesen() {
    var m = /^#(?:anfragen|leads)&id=(\d+)/.exec(location.hash || '');
    if (!m) return;
    S.offenId = m[1];
    try { localStorage.setItem('eg_tab', 'anfragen'); } catch (e) { /* privater Modus */ }
  })();

  /* ====================================================================
     Stile (nur .ld-…; der Rest kommt aus eingang.css)
     ==================================================================== */
  var CSS = ''
    + '.ld-leiste{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}'
    + '.ld-leiste-oben,.ld-leiste-unten{display:contents}'
    + '.ld-zahl:empty{display:none}'
    + '.ld-suche{margin:0 0 10px}'
    + '.ld-feldfilter{background:#fff;border:1px solid var(--border);border-radius:14px;margin:0 0 12px}'
    + '.ld-feldfilter > summary{cursor:pointer;min-height:48px;display:flex;align-items:center;gap:8px;padding:0 14px;font-weight:700}'
    + '.ld-felder{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:4px 12px;padding:4px 14px 12px}'
    + '.ld-felder .feld{margin-bottom:6px}'
    + '.ld-zaehler{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 10px;font-size:15px;font-weight:600}'
    + '.ld-tabelle{background:#fff;border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--schatten);overflow:hidden}'
    /* Raster am PC: neun Spalten, genau die in SPALTEN (Anfrage | Name | Fahrzeug | Verk. | Status | Letzter Kontakt | Besprochen | Wie weiter | Nächster Kontakt) */
    + '.ld-reihe{display:grid;grid-template-columns:var(--ld-chk,) 66px minmax(0,1.3fr) minmax(0,1.2fr) 92px 142px 72px minmax(0,1.25fr) minmax(118px,.8fr) 86px;align-items:center;gap:8px;width:100%;min-height:48px;padding:6px 12px;border:0;border-top:1px solid var(--border);border-left:6px solid transparent;background:#fff;font-family:var(--font-body);font-size:14px;color:var(--ink);text-align:left;cursor:pointer}'
    + '.ld-reihe:hover,.ld-reihe:focus-visible{background:#F4F8FD}'
    + '.ld-reihe > span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ld-reihe.rot{border-left-color:var(--rot-text)}'
    + '.ld-reihe.zu{background:#FAFBFD;color:var(--sub)}'
    + '.ld-reihe.auf{background:#E8F0FB}'
    + '.ld-kopfreihe{min-height:38px;border-top:0;background:#EEF1F5;font-size:13px;font-weight:700;color:var(--sub);cursor:default}'
    + '.ld-kopfreihe:hover{background:#EEF1F5}'
    + '.ld-kopfreihe > span,.ld-kopfreihe > div{white-space:normal;line-height:1.15;min-width:0}'
    + '.ld-reihe .pill{font-size:13px;padding:2px 8px}'
    + '.ld-l1{display:block;overflow:hidden;text-overflow:ellipsis}'
    + '.ld-sub{display:block;font-size:13px;line-height:1.3;color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ld-mk{display:inline-block;margin-left:4px;padding:0 5px;border-radius:6px;background:#E8F0FB;color:var(--blau-dark);font-size:11px;font-weight:700;line-height:16px;vertical-align:middle}'
    + '.ld-sub .ld-mk:first-child{margin-left:0}'
    + '.ld-reihe > .ld-nz{font-size:11px;line-height:1.15;white-space:normal;color:var(--sub)}'
    + '.ld-c-status .pill,.ld-m-rechts .pill{max-width:100%;overflow:hidden;text-overflow:ellipsis;vertical-align:bottom}'
    + '.ld-m{display:none}'
    + '.ld-offen{padding:10px 12px;background:#F4F8FD;border-top:1px solid var(--border)}'
    + '.ld-offen .ld-karte{margin:0}'
    + '.ld-mehr{display:flex;justify-content:center;padding:10px}'
    + '.ld-bearb{padding:0}'
    + '.ld-pop-zeile{padding:10px 12px;margin-bottom:8px;background:#F4F8FD;border-radius:12px;font-size:15px}'
    + '.ld-hinweis{font-size:14px;font-weight:400;color:var(--sub)}'
    /* Zwischenbreite: gleiche neun Spalten, enger */
    + '.ld-c-bes,.ld-c-ww{white-space:normal !important;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.25}'
    + '@media (min-width:900px) and (max-width:1099px){.ld-reihe{grid-template-columns:var(--ld-chk,) 58px minmax(0,1.2fr) minmax(0,1.1fr) 82px 124px 68px minmax(0,1.1fr) minmax(100px,.8fr) 78px;gap:6px;padding:6px 10px;font-size:13px}}'
    /* Handy (unter 900 px): drei Zeilen. Name | Status + nächster Kontakt / Fahrzeug · Verkäufer · IZ · Fin / letzter Kontakt: besprochen → wie weiter */
    + '@media (max-width:899px){.ld-reihe{grid-template-columns:minmax(0,1fr) fit-content(58%);grid-template-areas:"n r" "f f" "l l";gap:0 8px;padding:8px 10px;align-items:start}'
    +   '.ld-reihe > .ld-c-x,.ld-reihe > .ld-c-an,.ld-kopfreihe,.ld-kopfbox,.ld-c-chk,.ld-sammel,.ld-auswahlknopf,.ld-c-name .ld-sub{display:none !important}'
    +   '.ld-c-name{grid-area:n;white-space:normal !important;font-size:16px;line-height:1.3}'
    +   '.ld-c-name .ld-l1{overflow:visible;white-space:normal}'
    +   '.ld-reihe > .ld-m{display:block}'
    +   '.ld-reihe > .ld-m-rechts{grid-area:r;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:4px 6px}'
    +   '.ld-reihe > .ld-m-fzg{grid-area:f;margin-top:2px;font-size:14px}'
    +   '.ld-reihe > .ld-m-letzt{grid-area:l;margin-top:2px;font-size:13px;color:var(--sub)}}'
    /* ---------- Version 2.2: Kopf mit Filtern, Sammelzuteilung, Ranking ---------- */
    + '.ld-waehlen{--ld-chk:26px}'
    + '.ld-kopfbox{position:sticky;top:var(--ld-top,52px);z-index:20;background:#fff;border:1px solid var(--border);border-bottom:0;border-radius:var(--radius) var(--radius) 0 0;box-shadow:0 3px 8px rgba(26,35,51,.06)}'
    + '.ld-tabelle.ld-mitkopf{border-top:0;border-radius:0 0 var(--radius) var(--radius)}'
    + '@media (max-width:899px){.ld-tabelle.ld-mitkopf{border-top:1px solid var(--border);border-radius:var(--radius)}}'
    + '.ld-kopfbox .ld-kopfreihe{border-radius:var(--radius) var(--radius) 0 0}'
    + '.ld-th{display:block;width:100%;background:none;border:0;padding:2px 0;margin:0;font:inherit;color:inherit;text-align:left;cursor:pointer;line-height:1.15;border-radius:6px}'
    + '.ld-th:hover{color:var(--blau-dark)}'
    + '.ld-th[data-sort]{color:var(--blau-dark)}'
    + '.ld-pf{display:inline-block;margin-left:3px;font-size:11px;color:var(--blau-dark);opacity:.5}.ld-th[data-sort] .ld-pf{opacity:1}'
    + '.ld-filterreihe{min-height:0;padding-top:6px;padding-bottom:7px;background:#fff;border-top:1px solid var(--border);cursor:default}'
    + '.ld-filterreihe:hover{background:#fff}'
    + '.ld-filterreihe > div{min-width:0;position:relative}'
    + '.ld-filterreihe input,.ld-filterreihe select{min-height:32px;height:32px;padding:2px 8px;font-size:13px;border-radius:8px}'
    + '.ld-filterreihe select{padding-right:2px}'
    + '.ld-dtknopf{width:100%;height:32px;border:1px solid #C9D5E6;border-radius:8px;background:#fff;color:var(--sub);font:inherit;font-size:12px;padding:0 4px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ld-dtknopf.an{background:var(--blau);border-color:var(--blau);color:#fff;font-weight:600}'
    + '.ld-pop{position:absolute;top:36px;left:0;z-index:25;width:210px;padding:10px 12px;background:#fff;border:1px solid #C9D5E6;border-radius:12px;box-shadow:0 8px 24px rgba(26,35,51,.18);text-align:left}'
    + '.ld-pop.rechts{left:auto;right:0}'
    + '.ld-pop label{display:block;margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--sub)}'
    + '.ld-pop input{margin-top:3px}'
    + '.ld-pop .linklike{min-height:32px;font-size:13px;padding:0}'
    + '.ld-c-chk{display:none;align-items:center;justify-content:center}'
    + '.ld-waehlen .ld-c-chk{display:flex}'
    + '.ld-c-chk input{width:18px;height:18px;min-height:0;accent-color:#007BFF;cursor:pointer;margin:0;padding:0}'
    + '.ld-reihe.gew{background:#E8F0FB}'
    + '.ld-c-verk{display:flex !important;align-items:center;gap:4px}'
    + '.ld-c-verk > .ld-vt{min-width:0;overflow:hidden;text-overflow:ellipsis}'
    + '.ld-c-verk.ld-nz > .ld-vt{white-space:normal;line-height:1.1}'
    + '.ld-mir{flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;min-height:0;border:1px solid var(--blau);border-radius:999px;background:#fff;color:var(--blau-dark);font:700 14px/1 var(--font-body);cursor:pointer;padding:0}'
    + '.ld-mir:hover{background:var(--blau);color:#fff}'
    + '.ld-mir:disabled{opacity:.5;cursor:wait}'
    + '.ld-m-rechts .ld-mir{width:28px;height:28px}'
    + '.ld-sammel{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 10px;padding:10px 14px;background:#E8F0FB;border:1px solid #9CC3F5;border-radius:14px;font-size:15px}'
    + '.ld-sammel select{width:auto;min-width:110px;min-height:40px}'
    + '.ld-sammel .btn{min-height:40px;font-size:15px;padding:0 14px}'
    + '.ld-sammel .btn-primary{font-size:16px}'
    + '.ld-rank{background:#fff;border:1px solid var(--border);border-radius:14px;margin:0 0 12px}'
    + '.ld-rank > summary{cursor:pointer;min-height:48px;display:flex;align-items:center;gap:8px;padding:0 14px;font-weight:700}'
    + '.ld-rank-hinweis{font-weight:400;font-size:13px;color:var(--sub)}'
    + '.ld-rank-wrap{overflow-x:auto;padding:0 14px 12px}'
    + '.ld-rank table{width:100%;border-collapse:collapse;font-size:14px;min-width:680px}'
    + '.ld-rank th{padding:6px 8px;text-align:right;font-size:12px;font-weight:700;letter-spacing:.03em;color:var(--sub);border-bottom:1px solid var(--border);white-space:normal;line-height:1.15;vertical-align:bottom}'
    + '.ld-rank td{padding:6px 8px;text-align:right;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}'
    + '.ld-rank th:first-child,.ld-rank td:first-child{text-align:left;width:30px;padding-right:0}'
    + '.ld-rank th:nth-child(2),.ld-rank td:nth-child(2){text-align:left}'
    + '.ld-rank tr.platz1 td{background:var(--gold-bg);font-weight:600}'
    + '.ld-rank tr.rest td{color:var(--sub)}'
    + '.ld-rank tr:last-child td{border-bottom:0}'
    + '.ld-rank td .linklike{min-height:32px;padding:0;font-weight:700;text-decoration:none;font-size:14px}'
    + '.ld-rank td .linklike[aria-pressed=true]{background:var(--blau);color:#fff;border-radius:8px;padding:0 8px}'
    + '.ld-rank td.warn{color:var(--rot-text);font-weight:700}'
    + '.ld-kl{display:block;margin:0 0 6px;font-size:15px;font-weight:600}'
    + '.ld-h{display:flex;align-items:center;gap:8px;margin:20px 0 10px;font-size:18px}'
    + 'summary.ld-h{cursor:pointer;min-height:44px}'
    + '.ld-zahl{background:#E8F0FB;color:var(--blau-dark);border-radius:999px;padding:1px 11px;font-size:14px;font-weight:700}'
    + '.ld-karte{display:flex;flex-direction:column;margin-bottom:14px;overflow-wrap:anywhere}'
    + '.raster > .ld-karte{margin-bottom:0}'
    + '.ld-hell{outline:3px solid rgba(0,123,255,.45)}'
    + '.ld-name{font-family:var(--font-heading);font-weight:700;font-size:18px}'
    + '.ld-pills{display:flex;flex-wrap:wrap;gap:6px;align-items:center}'
    + '.ld-zeile{font-size:15px;margin:5px 0}'
    + '.ld-zeile a{color:var(--blau-dark);font-weight:600}'
    + '.ld-tel a{display:inline-flex;align-items:center;min-height:44px}'
    + '.ld-tel .ld-wa{margin-left:16px}'
    + '.ld-kv{margin:8px 0;padding:8px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}'
    + '.ld-kv dd{white-space:pre-wrap}'
    + '.ld-h3{margin:10px 0 0;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--sub)}'
    + '.ld-notiz{white-space:pre-wrap;font-size:14px;color:var(--sub);background:#F4F8FD;border-radius:10px;padding:8px 10px;margin:4px 0 8px;max-height:280px;overflow:auto}'
    + '.ld-aktion{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:10px}'
    + '.ld-aktion .btn{flex:1 1 150px}'
    + '.ld-akte{border-color:var(--gruen-text);color:var(--gruen-text)}'
    + '.ld-radio{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 14px}'
    + '.ld-radio label{display:flex;align-items:center;gap:8px;border:2px solid var(--border);border-radius:12px;padding:8px 12px;min-height:48px;font-size:15px;font-weight:600;cursor:pointer;background:#fff}'
    + '.ld-radio input{width:20px;height:20px;accent-color:#007BFF;flex:none}'
    + '.ld-radio label.an{border-color:var(--blau);background:#E8F0FB;color:var(--blau-dark)}'
    + '.ld-radio label:last-child:nth-child(odd){grid-column:1 / -1}'
    + '.ld-schnell{margin-top:8px}'
    + '.ld-dritter .btn{margin-top:8px}'
    + '.ld-check{display:flex;gap:10px;align-items:center;font-size:15px;margin:0 0 14px;min-height:44px}'
    + '.ld-check input{width:22px;height:22px;accent-color:#007BFF;flex:none}'
    + '.ld-vor{background:#F4F8FD;border:1px dashed #9CC3F5;border-radius:12px;padding:10px 12px;font-size:14px;margin:8px 0}'
    + '.ld-vor b{display:inline-block;min-width:96px}'
    + '.ld-vor span{white-space:pre-wrap}'
    + '.ld-toast{cursor:pointer}'
    /* Version 2.5, Paket H: Kontakt-Übersicht (Kopfzeile + Zeitstrahl) */
    + '.ld-zs{margin:10px 0 8px;min-width:0}'
    + '.ld-zs-kopf{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:8px 12px;border:1px solid var(--border);border-radius:12px;background:#F4F8FD;color:var(--ink);font-family:var(--font-body);font-size:15px;text-align:left;cursor:pointer}'
    + '.ld-zs-kopf:hover{background:#E8F0FB}'
    + '.ld-zs-kopf:focus-visible{outline:3px solid rgba(0,123,255,.45);outline-offset:2px}'
    + '.ld-zs-txt{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px}'
    + '.ld-zs-titel{font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--sub)}'
    + '.ld-zs-letzt{display:flex;flex-wrap:wrap;gap:2px 8px;align-items:center;overflow-wrap:anywhere}'
    + '.ld-zs-pfeil{flex:none;width:22px;height:22px;color:var(--blau-dark);transition:transform .15s}'
    + '.ld-zs-pfeil svg{width:22px;height:22px;display:block}'
    + '.ld-zs-kopf[aria-expanded=true] .ld-zs-pfeil{transform:rotate(180deg)}'
    + '.ld-zs .pill{white-space:normal;max-width:100%;overflow-wrap:anywhere}'
    + '.ld-zs-koerper[hidden],.ld-zs-vollbox[hidden],.ld-zs-liste[hidden]{display:none}'
    + '.ld-zs-liste{list-style:none;margin:10px 0 0;padding:0}'
    + '.ld-zs-weg{font-size:14px;color:var(--ink);margin:0 0 10px;overflow-wrap:anywhere}'
    + '.ld-zs-voll{display:block;width:100%;min-height:48px;margin:2px 0 8px;padding:8px 12px;border:1px solid var(--border);border-radius:12px;background:#fff;color:var(--blau-dark);font-family:var(--font-body);font-size:15px;font-weight:600;text-align:left;cursor:pointer}'
    + '.ld-zs-voll:hover{background:#E8F0FB}'
    + '.ld-zs-voll:focus-visible{outline:3px solid rgba(0,123,255,.45);outline-offset:2px}'
    + '.ld-zs-voll[aria-expanded=true]{background:#E8F0FB}'
    + '.ld-zs-hinweis{font-size:14px;color:var(--ink);margin:0 0 6px;overflow-wrap:anywhere}'
    + '.ld-zs-gek{display:inline-block;font-size:13px;font-weight:700;padding:1px 8px;border-radius:999px;background:#EEF1F5;color:var(--ink)}'
    + '.ld-zs-vollbox .ld-notiz{color:var(--ink);overflow-wrap:anywhere}'
    + '.ld-zs-e{position:relative;display:grid;grid-template-columns:32px minmax(0,1fr);gap:0 10px;padding:0 0 12px}'
    + '.ld-zs-e::before{content:"";position:absolute;left:15px;top:34px;bottom:2px;width:2px;background:var(--border)}'
    + '.ld-zs-e:last-child::before{display:none}'
    + '.ld-zs-sym{width:32px;height:32px;border-radius:50%;background:#E8F0FB;color:var(--blau-dark);display:flex;align-items:center;justify-content:center}'
    + '.ld-zs-sym svg{width:18px;height:18px}'
    + '.ld-zs-e.system .ld-zs-sym,.ld-zs-e.notiz .ld-zs-sym{background:#EEF1F5;color:var(--sub)}'
    + '.ld-zs-e.ursprung .ld-zs-sym{background:var(--blau);color:#fff}'
    + '.ld-zs-kz{display:flex;flex-wrap:wrap;gap:2px 8px;align-items:center;min-height:32px;font-size:14px}'
    + '.ld-zs-datum{font-weight:700}'
    + '.ld-zs-wer{color:var(--sub)}'
    + '.ld-zs-text{font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}'
    /* Version 2.3, Handy (unter 900 px): Reihenfolge im Reiter per CSS-order. Oben „+ Neue Anfrage“, dann Suche, Schnellfilter, Zähler, Liste;
       Aktualisieren, Benachrichtigungen, Test-Pop-up, Push-Hinweis, Ranking und „Filter nach Feldern“ darunter. Das Ranking wird zu Karten (kein Seitwärtsrollen). */
    + '@media (max-width:899px){.ld-root{display:flex;flex-direction:column}.ld-root > *{min-width:0}'
    +   '.ld-leiste{display:contents}'
    +   '.ld-leiste-oben{display:flex;flex-wrap:wrap;gap:8px;order:1;margin:0 0 12px}.ld-leiste-oben .btn{flex:1 1 100%}'
    +   '.ld-suche{order:2}.ld-schnellleiste{order:3}.ld-zaehler{order:4}.ld-tabelle,.ld-sammel{order:5}'
    +   '.ld-leiste-unten{display:flex;flex-wrap:wrap;gap:8px;order:6;margin:4px 0 12px}'
    +   '.ld-pushinfo{order:7}.ld-rank{order:8}.ld-feldfilter{order:9}'
    +   '.ld-m-aus{display:none !important}'
    +   '.ld-rank-wrap{overflow-x:visible;padding:0 10px 10px}'
    +   '.ld-rank table,.ld-rank tbody,.ld-rank tr,.ld-rank td{display:block;min-width:0;width:auto}'
    +   '.ld-rank thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}'
    +   '.ld-rank tr{display:grid;grid-template-columns:1fr 1fr;gap:2px 14px;padding:8px 4px;border-bottom:1px solid var(--border)}'
    +   '.ld-rank tr:last-child{border-bottom:0}'
    +   '.ld-rank th:first-child,.ld-rank td:first-child{width:auto;padding:0}'
    +   '.ld-rank td{padding:0;border:0;text-align:right;display:flex;justify-content:space-between;gap:8px;font-size:14px}'
    +   '.ld-rank td::before{content:attr(data-l);color:var(--sub);font-size:12px;font-weight:700;text-align:left}'
    +   '.ld-rank td:nth-child(1){display:none}'
    +   '.ld-rank td:nth-child(2){grid-column:1 / -1;display:block;text-align:left;font-size:15px;margin-bottom:2px}'
    +   '.ld-rank td:nth-child(2)::before{content:none}'
    +   '.ld-rank tr.platz1 td{background:transparent}.ld-rank tr.platz1{background:var(--gold-bg);border-radius:10px}}'
    /* Version 2.6 (Paket WÜ): WhatsApp-Dialog */
    + '.ld-w-zeile{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ld-w-marke{text-transform:none;letter-spacing:0;font-size:13px;padding:1px 9px;margin-left:4px;vertical-align:middle}'
    + '.ld-w-hilfe{margin:0 0 10px}.ld-w-lesen{margin:-4px 0 12px}.ld-w-demo{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.ld-w-demo .btn{min-height:40px;padding:6px 12px;font-size:14px}'
    + '.ld-w-zu-lang{color:var(--rot-text);font-weight:700}.ld-w-form{border-top:1px solid var(--border);padding-top:12px}'
    + '.ld-w-veraltet{opacity:.55}.ld-w-treffer{list-style:none;margin:8px 0;padding:0}.ld-w-treffer li{margin:0 0 10px;padding:8px 0;border-top:1px solid var(--border)}.ld-w-treffer-knoepfe{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}'
    + '.ld-w-treffer-knoepfe .btn,.ld-w-kand{min-height:40px;padding:6px 12px;font-size:14px}.ld-w-kand{margin:2px 6px 2px 0}'
    + '.ld-w-fmt{margin:8px 0}.ld-w-fmt label{display:flex;gap:8px;align-items:flex-start;font-weight:600}.ld-w-fmt input{margin-top:3px}.ld-w-neu{margin:0 0 8px}.ld-w-neu .btn{min-height:40px;padding:6px 12px;font-size:14px}'
    + '@media (max-width:520px){.ld-w-zeile{grid-template-columns:1fr}.ld-w-lesen .btn{width:100%}}'
    + '@media (max-width:420px){.ld-radio label{padding:8px 10px;font-size:14px}.ld-aktion .btn{flex:1 1 100%}.ld-leiste .btn{flex:1 1 100%}}';
  function css() {
    if (document.getElementById('ld-css')) return;
    var s = document.createElement('style'); s.id = 'ld-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* ====================================================================
     Hilfen
     ==================================================================== */
  function berlinYmd(d) { return new Date(d).toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' }); }
  function heuteBerlin() { return berlinYmd(new Date()); }
  function ymdPlus(ymd, n) { var p = ymd.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }
  function istTermin(z) { return /^\s*5/.test(String((z && z.status) || '')); }
  function vollerName(z) { return [z.vorname, z.name].filter(Boolean).join(' '); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* privater Modus */ } }
  function lsWeg(k) { try { localStorage.removeItem(k); } catch (e) { /* privater Modus */ } }
  /** Mehrzeiligen Text auf eine Zeile bringen (für Zeilenansicht). */
  function flach(t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); }
  function kz(v) { return String(v == null ? '' : v).trim().toUpperCase(); }
  /** Zugeteilt = der Verkäufer steht unter den aktiven Verkäufern. Leer, ausgeschieden oder „sonstige“ = nicht zugeteilt. */
  function zugeteilt(z) {
    var v = kz(z.verkaeufer); if (!v) return false;
    var akt = S.me && S.me.verkaeufer_aktiv;
    if (!Array.isArray(akt)) return true;   // älteres Backend ohne Liste: jeder eingetragene Verkäufer gilt als zugeteilt
    return akt.some(function (a) { return kz(a) === v; });
  }
  /** „Nur meine“: eigene plus nicht zugeteilte Anfragen. */
  function istMeine(z) { var me = S.me && S.me.kuerzel; return !!me && (kz(z.verkaeufer) === kz(me) || !zugeteilt(z)); }
  /** 'JJJJ-MM-TT' → '30.10.' (im laufenden Jahr), sonst '30.10.25' */
  function tagMonat(ymd) {
    if (!ymd) return '';
    var p = EG.fmtDatum(ymd).split('.');
    return p[0] + '.' + p[1] + '.' + (p[2] === heuteBerlin().slice(0, 4) ? '' : p[2].slice(2));
  }
  /** 'JJJJ-MM-TT' + optional 'HH:MM' → '30.10.2026, 14:05 Uhr' */
  function datumZeit(ymd, hm) { return ymd ? EG.fmtDatum(ymd) + (hm ? ', ' + hm + ' Uhr' : '') : ''; }
  /** 'JJJJ-MM-TTTHH:MM' (Berliner Ortszeit, wie vom Server geliefert) → '05.11.2026, 14:00 Uhr'. Keine Zeitzonenrechnung. */
  function fmtLokal(s) {
    var m = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(String(s || ''));
    return m ? datumZeit(m[1], m[2]) : '';
  }
  /** Rohwert mit Zeitzone (z. B. aus der Testmodus-Vorschau) → '01.11.2026, 15:05 Uhr' in Berliner Zeit */
  function berlinZeit(w) {
    var d = new Date(w); if (isNaN(d.getTime())) return String(w);
    return datumZeit(berlinYmd(d), d.toLocaleTimeString('sv-SE', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' }).slice(0, 5));
  }
  /** Jetzt in Berlin als 'JJJJ-MM-TTTHH:MM' (zum Vergleich mit Terminen) */
  function jetztBerlin() {
    var d = new Date();
    return berlinYmd(d) + 'T' + d.toLocaleTimeString('sv-SE', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' }).slice(0, 5);
  }
  function wochentag(ymd) { return new Date(ymd + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'long', timeZone: 'UTC' }); }

  var KONFLIKT_TEXT = 'Diese Anfrage wurde inzwischen von jemand anderem geändert. Die Liste wird neu geladen – bitte Eintrag prüfen und erneut speichern.';
  /** Paket K (S7): deutsche Meldung mit Ursache und nächstem Schritt für Antworten OHNE {fehler} – Gateway, Plattform, Netz. */
  function gatewayText(status, j, keineVerbindung) {
    var m = j && (j.message || j.msg || j.error_description || j.error || j.code);
    m = typeof m === 'string' ? m : '';
    if (keineVerbindung) return 'Keine Verbindung zum Server: Internetverbindung prüfen und noch einmal versuchen.';
    if (status === 401 || /jwt|token|expired|session|unauthori/i.test(m)) return 'Anmeldung abgelaufen: Seite neu laden und erneut anmelden.';
    if (status === 403) return 'Keine Berechtigung für diese Aktion: Seite neu laden; wenn es bleibt, Oli Bescheid geben.';
    if (status === 404) return 'Die Funktion wurde auf dem Server nicht gefunden (noch nicht eingespielt?): Oli Bescheid geben.';
    if (status === 429) return 'Zu viele Anfragen in kurzer Zeit: kurz warten und noch einmal versuchen.';
    if (status === 504 || status === 408 || /timeout|timed out|time out/i.test(m)) return 'Der Server hat zu lange gebraucht (Zeitüberschreitung): noch einmal versuchen oder von Hand schreiben.';
    if (status === 546 || /worker_limit|resource|memory|cpu/i.test(m)) return 'Der Server war überlastet (Rechenzeit-Grenze): in einer Minute noch einmal versuchen.';
    if (status && status >= 500) return 'Serverfehler (' + status + '): in einer Minute noch einmal versuchen; wenn es bleibt, Oli Bescheid geben.';
    return 'Unerwartete Antwort vom Server' + (status ? ' (' + status + ')' : '') + ': Seite neu laden und noch einmal versuchen.';
  }
  /** Fehlerantwort einer Edge Function → Error mit .status und .konflikt (HTTP 409 bzw. {fehler:"konflikt", text:"…"}).
   *  Ohne {fehler} (Gateway: abgelaufene Anmeldung, Zeitüberschreitung, {"message":…}, kein JSON, keine Verbindung) kommt eine deutsche Meldung aus gatewayText. */
  async function fehlerLesen(error) {
    var msg = (error && error.message) || 'Fehler', status = null, konflikt = false;
    var ctx = error && error.context;
    if (ctx && typeof ctx.json === 'function') {
      status = ctx.status || null;
      try {
        var j = await ctx.json();
        if (j && (j.fehler === 'konflikt' || status === 409)) { konflikt = true; msg = j.text || KONFLIKT_TEXT; }
        else if (j && typeof j.fehler === 'string' && j.fehler) msg = j.fehler;
        else msg = gatewayText(status, j, false);
      } catch (e) {
        if (status === 409) { konflikt = true; msg = KONFLIKT_TEXT; }
        else msg = gatewayText(status, null, false);
      }
    } else if (error && (error.name === 'FunctionsFetchError' || error.name === 'TypeError')) {
      msg = gatewayText(null, null, true);
    } else if (error && error.name === 'FunctionsRelayError') {
      msg = gatewayText(null, { message: error.message }, false);
    }
    var err = new Error(msg); err.status = status; err.konflikt = konflikt; return err;
  }
  /** Ruft die Edge Function leads_api auf – gleiche Aktion und gleiche Nutzdaten wie im Dashboard. */
  async function api(aktion, body) {
    if (EG.demo) return demoApi(aktion, body || {});
    var r = await EG.sb.functions.invoke('leads_api', { body: Object.assign({ aktion: aktion }, body || {}) });
    if (r.error) throw await fehlerLesen(r.error);
    return r.data || {};
  }
  /** Paket K: Edge Function lead_antwort_ki. { aktion: 'status' } oder { id, stichworte?, kanal? }. Im Demo-Modus ohne Netz. */
  async function kiApi(body) {
    if (EG.demo) return demoKi(body || {});
    var r = await EG.sb.functions.invoke('lead_antwort_ki', { body: body || {} });
    if (r.error) { var e = await fehlerLesen(r.error); e.message = kiMeldung(e.status, e.message); throw e; }
    return r.data || {};
  }
  /** Paket K (B10): die knappen 401/403-Meldungen der Function („nicht angemeldet“, „keine Berechtigung“) mit nächstem Schritt. */
  function kiMeldung(status, text) {
    var t = String(text || '');
    if (status === 401 && /^nicht angemeldet$/i.test(t)) return 'Nicht (mehr) angemeldet: bitte die Seite neu laden und neu anmelden.';
    if (status === 403 && /^keine Berechtigung$/i.test(t)) return 'Claude-Antworten sind für deine Rolle nicht freigeschaltet. Wenn das falsch ist, Oli fragen.';
    return t || 'Claude konnte keinen Entwurf schreiben. Bitte noch einmal versuchen oder von Hand schreiben.';
  }
  /** Paket K (B10): Grund, warum der Knopf fehlt – nur, wenn Claude-Antworten überhaupt eingeschaltet sind (Schalter probe/an). */
  function kiGrundText(st) {
    if (!st || st.nutzbar || st.schalter === 'aus' || !st.grund) return '';
    return 'Antwort mit Claude gerade nicht möglich: ' + st.grund;
  }

  /* ====================================================================
     Ton und Hinweis bei neuer Anfrage
     ==================================================================== */
  function ton() {
    if (EG.demo) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = new AC(), o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.15;
      o.connect(g); g.connect(c.destination); o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.5); o.stop(c.currentTime + 0.5);
    } catch (e) { /* kein Ton möglich */ }
  }
  function neueAnfrageHinweis(text, id) {
    var box = document.getElementById('toasts'); if (!box) return;
    var t = h('div', { class: 'toast ld-toast', role: 'status', text: text, onclick: function () { t.remove(); oeffneLead(id); } });
    box.appendChild(t); ton();
    setTimeout(function () { if (t.parentNode) t.remove(); }, 15000);
  }
  /** Großes Fenster bei neuer Anfrage, in jedem Reiter. Ist schon ein Dialog offen, nur der kleine Hinweis (Eingaben gehen vor). */
  function popupNeu(neu) {
    function fzg(z) { return [z.hersteller, z.modell, z.fahrzeugnr].filter(Boolean).join(' ') || 'Fahrzeug unbekannt'; }
    if (document.querySelector('.dlg-ueber')) {
      neueAnfrageHinweis(neu.length > 1 ? neu.length + ' neue Anfragen' : 'Neue Anfrage: ' + fzg(neu[0]), neu[0].id);
      return;
    }
    ton();
    var zeilen = neu.slice(0, 5).map(function (z) {
      return h('div', { class: 'ld-pop-zeile' },
        h('strong', { text: vollerName(z) || '(ohne Name)' }),
        h('div', { text: fzg(z) }),
        h('div', { class: 'muted klein', text: [z.herkunft, z.ueber, z.telefon].filter(Boolean).join(' · ') }),
        /^BITTE PRÜFEN/.test(String(z.notiz || '')) ? h('div', { class: 'klein', style: 'margin-top:4px;font-weight:700', text: 'Bitte prüfen, die Mail war nicht eindeutig.' }) : null);
    });
    if (neu.length > 5) zeilen.push(h('p', { class: 'muted', text: 'und ' + (neu.length - 5) + ' weitere' }));
    EG.dialog({
      titel: neu.length > 1 ? neu.length + ' neue Anfragen' : 'Neue Anfrage', inhalt: zeilen, keinFokus: true,
      knoepfe: [{ text: 'Später', art: 'ghost', wert: null }, { text: 'Öffnen', art: 'primary', wert: 'auf' }]
    }).then(function (w) { if (w) oeffneLead(neu[0].id); });
  }
  /** Zeigt das Pop-up mit Beispieldaten. Es wird nichts gespeichert und nichts gesendet. */
  function testPopup() {
    popupNeu([{ id: null, name: 'Muster', vorname: 'Test', hersteller: 'Testfahrzeug', herkunft: 'Nur ein Test, es wurde nichts gespeichert' }]);
  }
  EG.testPopup = testPopup;
  /** Reiter „Anfragen“ zeigen und (optional) einen bestimmten Lead hervorheben. */
  function oeffneLead(id) {
    S.offenId = id || null;
    EG.zeigeTab('anfragen');
  }

  /* ====================================================================
     Daten laden
     ==================================================================== */
  var ALLE_MS = 5 * 60 * 1000;
  /** Alle Anfragen (Edge Function leads_liste, nur lesend). */
  async function holeAlle() {
    if (EG.demo) return (await demoApi('alle', {})).leads;
    var r = await EG.sb.functions.invoke('leads_liste', { body: {} });
    if (r.error) {
      var text = '';
      try { var j = await r.error.context.json(); text = j.fehler || ''; } catch (e) { /* keine JSON-Antwort */ }
      throw new Error(text || r.error.message);
    }
    return (r.data && r.data.leads) || [];
  }

  async function laden(still) {
    if (S.laedt) { if (!still) S.nochmal = true; return; }   // läuft gerade im Hintergrund: danach sichtbar nachladen
    S.laedt = true;
    try {
      var d = await api('faellig');
      var sig = JSON.stringify(d), geaendert = sig !== S.sig;
      S.liste = d; S.letzte = Date.now();
      var ids = {}, neu = [];
      d.neu_ohne_verkaeufer.forEach(function (z) { ids[z.id] = z; });
      if (S.bekannt) Object.keys(ids).forEach(function (k) { if (!S.bekannt[k]) neu.push(ids[k]); });
      S.bekannt = ids;
      if (neu.length) popupNeu(neu);
      // Gesamtliste nur, wenn der Reiter sichtbar ist: beim Öffnen und Aktualisieren, bei Änderung, sonst spätestens alle 5 Minuten
      var sichtbar = !!S.root && S.root.offsetParent !== null;
      var alleNeu = !still || (sichtbar && (!S.alle || geaendert || Date.now() - S.alleAm > ALLE_MS));
      if (alleNeu) { S.alle = await holeAlle(); S.alleAm = Date.now(); }
      // Während ein Dialog offen ist, nicht neu zeichnen (sonst gehen Eingaben verloren)
      // (S.alle da, aber noch nichts gezeichnet: z. B. weil beim Start schon ein Dialog offen war)
      if (S.root && S.root.offsetParent !== null && !document.querySelector('.dlg-ueber') && (alleNeu || (S.alle && !S.box))) {
        S.sig = sig;
        if (still && S.box && S.box.isConnected) fuelleZeilen(); else zeichnen();   // still: Filterfelder und Tastatur bleiben
      }
    } catch (e) {
      if (S.root && !still) {
        S.root.querySelectorAll('.ld-ladefehler').forEach(function (x) { x.remove(); });
        var b = EG.banner(e.message || 'Laden fehlgeschlagen', 'fehler'); b.classList.add('ld-ladefehler');
        S.root.insertBefore(b, S.root.firstChild);
      }
    } finally {
      S.laedt = false;
      if (S.nochmal) { S.nochmal = false; laden(false); }
    }
  }

  /** Solange das Fenster sichtbar ist, in jedem Reiter nach neuen Anfragen schauen (Pop-up, Oli 01.11.2026). */
  function tick() { if (S.me && !document.hidden) laden(true); }
  function sichtbarkeit() {
    if (document.hidden) { clearTimeout(S.anrufTimer); S.anrufTimer = null; return; }   // App wurde verdeckt (Anruf, WhatsApp): nicht mehr „gleich“ öffnen
    if (!S.me) return;
    anrufPruefen();
    if (Date.now() - S.letzte > 60000) laden(true);
  }

  /* ====================================================================
     Rückkehr vom Anruf: nach Tippen auf Telefon oder WhatsApp fragt die App „Wie lief es?“.
     Gemerkt wird nur Anfrage-ID und Uhrzeit (localStorage), keine Kundendaten.
     ==================================================================== */
  function anrufLesen() {
    var r = lsGet(LS_ANRUF); if (!r) return null;
    try { var m = JSON.parse(r); return m && m.id && m.t ? m : null; } catch (e) { return null; }
  }
  /** vor (optional): { ergebnis, kanal } für „Kontakt erfassen“, z. B. nach Tippen auf den WhatsApp-Link. */
  function anrufMerken(id, vor) {
    lsSet(LS_ANRUF, JSON.stringify({ id: String(id), t: Date.now(), vor: vor || null }));
    clearTimeout(S.anrufTimer);
    // Wird die Seite nicht verdeckt (PC ohne Telefon-App), öffnet sich das Fenster nach 3 Sekunden gleich.
    S.anrufTimer = setTimeout(function () { S.anrufTimer = null; if (!document.hidden) anrufPruefen(); }, ANRUF_WARTE_MS);
  }
  /** Vorbelegung für „Kontakt erfassen“ dieser Anfrage aus dem Merker (nur für diese Anfrage, nur einmal, nur innerhalb von ANRUF_MS). */
  function anrufVorbelegung(z) {
    var m = anrufLesen();
    if (!m || String(m.id) !== String(z.id) || Date.now() - m.t > ANRUF_MS || !m.vor) return undefined;
    lsWeg(LS_ANRUF);
    return m.vor;
  }
  /** Öffnet „Kontakt erfassen“ für den gemerkten Anruf, höchstens einmal. Ist schon ein Dialog offen, passiert nichts. */
  async function anrufPruefen() {
    var m = anrufLesen();
    if (!m || !S.me || S.anrufLaeuft) return;
    if (Date.now() - m.t > ANRUF_MS) { lsWeg(LS_ANRUF); return; }
    if (document.querySelector('.dlg-ueber')) return;
    S.anrufLaeuft = true;
    try {
      var z = (S.alle || []).filter(function (x) { return x.id === String(m.id); })[0];
      if (!z) { try { z = (await api('lead', { id: m.id })).lead; } catch (e) { z = null; } }
      if (!z) { lsWeg(LS_ANRUF); return; }
      if (document.querySelector('.dlg-ueber')) return;   // währenddessen ist ein anderer Dialog aufgegangen
      lsWeg(LS_ANRUF);                                    // einmalig
      dlgKontakt(z, m.vor || undefined).catch(EG.fehler);
    } finally { S.anrufLaeuft = false; }
  }
  function timerStarten() {
    if (!S.timer) S.timer = setInterval(tick, 60000);
    if (!S.visHook) { S.visHook = true; document.addEventListener('visibilitychange', sichtbarkeit); }
  }

  /* ====================================================================
     Darstellung
     ==================================================================== */
  /* ---------- Paket H: Kontakt-Übersicht ---------- */
  var ZS_KANAL = { telefon: 'Telefon', mail: 'Mail', whatsapp: 'WhatsApp', besuch: 'Besuch', termin: 'Termin', system: 'System', notiz: 'Notiz' };
  var ZS_ERG = { erreicht: ['erreicht', 'gruen'], nicht_erreicht: ['nicht erreicht', 'grau'], geschrieben: ['geschrieben, wartet auf Antwort', ''],
    angebot: ['Angebot geschickt', ''], termin: ['Termin vereinbart', 'gruen'], kein_interesse: ['kein Interesse', 'grau'] };
  var ZS_PFAD = {
    telefon: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
    mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6',
    whatsapp: 'M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 21l1.8-5.3A8.4 8.4 0 1 1 21 11.5z',
    besuch: 'M3 11l9-8 9 8 M5 9.5V21h14V9.5 M10 21v-6h4v6',
    termin: 'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
    system: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v5 M12 8h.01',
    notiz: 'M14 3H6v18h12V7z M14 3v4h4 M9 12h6 M9 16h6',
    pfeil: 'M6 9l6 6 6-6'
  };
  /** Inline-SVG (nur Linien, Farbe von der Schrift). Rein dekorativ: der Kanal steht immer auch als Text daneben. */
  function zsSymbol(name) {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
    p.setAttribute('d', ZS_PFAD[name] || ZS_PFAD.notiz); s.appendChild(p);
    return s;
  }
  function zsTage(n) { return n === 0 ? 'heute' : 'seit ' + n + (n === 1 ? ' Tag' : ' Tagen'); }
  function zsKanalText(e) {
    var kn = ZS_KANAL[e.kanal] || 'Notiz';
    if (e.ursprung) return 'Ursprüngliche Anfrage' + (e.kanal !== 'notiz' ? ' · ' + kn : '');
    if (e.art === 'anfrage') return 'Anfrage' + (e.kanal !== 'notiz' ? ' · ' + kn : '');
    return kn;
  }
  /** Ein Eintrag des Zeitstrahls. Alle Texte vom Server nur per textContent (h mit text:). */
  function zsEintrag(e) {
    var erg = ZS_ERG[e.ergebnis], kanal = ZS_KANAL[e.kanal] ? e.kanal : 'notiz';
    return h('li', { class: 'ld-zs-e ' + kanal + (e.ursprung ? ' ursprung' : '') },
      h('span', { class: 'ld-zs-sym' }, zsSymbol(kanal)),
      h('div', { style: 'min-width:0' },
        h('div', { class: 'ld-zs-kz' },
          h('span', { class: 'ld-zs-datum', text: e.datum ? EG.fmtDatum(e.datum) : 'ohne Datum' }),
          h('span', { text: zsKanalText(e) }),
          erg ? EG.pill(erg[0], erg[1]) : null,
          e.kuerzel ? h('span', { class: 'ld-zs-wer', text: 'von ' + e.kuerzel }) : null,
          e.gekuerzt ? h('span', { class: 'ld-zs-gek', text: 'gekürzt' }) : null),
        e.text ? h('div', { class: 'ld-zs-text', text: e.text }) : null));
  }
  /** Kopfzeile + aufklappbarer Zeitstrahl. Ohne kontakte vom Server (ältere Function): der Verlauf wie bisher als Text.
      Kopfzeile: Datum und „seit x Tagen“ kommen immer vom selben Tag (letzter_kontakt_datum, sonst Datum des Eintrags). Ist der Eintrag älter als dieses Datum,
      fehlt er im Zeitstrahl: dann nur Datum und Tage, ohne Kanal und Ergebnis. */
  function kontaktBlock(z) {
    var l = z.letzter_kontakt_eintrag, n = Number(z.ohne_antwort) || 0;
    var datum = z.letzter_kontakt_datum || (l && l.datum) || '';
    if (!Array.isArray(z.kontakte) || !(z.kontakte.length || datum)) {
      return z.notiz ? [h('div', { class: 'ld-h3', text: 'Kontaktverlauf' }), h('div', { class: 'ld-notiz', text: z.notiz })] : null;
    }
    var tage = typeof z.tage_seit_kontakt === 'number' ? z.tage_seit_kontakt
      : (datum ? Math.max(0, Math.round((new Date(heuteBerlin()) - new Date(datum)) / 86400000)) : null);
    var mitEintrag = !!(l && l.datum && l.datum >= datum);   // Eintrag gehört zum angezeigten Datum
    var id = 'ld-zs-' + String(z.id).replace(/[^\w-]/g, '');
    var auf = !!S.zsAuf[z.id], textAuf = !!S.zsText[z.id];
    var weg = Number(z.kontakte_weggelassen) || 0;
    var textId = id + '-text';
    var textBox = h('div', { class: 'ld-zs-vollbox', id: textId, hidden: !textAuf },
      z.notiz_kurz ? h('div', { class: 'ld-zs-hinweis', text: 'Nur die Kurzfassung. Den ganzen Verlauf zeigt die Liste nach dem Aktualisieren.' }) : null,
      z.notiz ? h('div', { class: 'ld-notiz', text: z.notiz }) : h('div', { class: 'ld-zs-hinweis', text: 'Kein Verlaufstext vorhanden.' }));
    var textKnopf = h('button', {
      type: 'button', class: 'ld-zs-voll', 'aria-expanded': textAuf ? 'true' : 'false', 'aria-controls': textId, text: 'Ganzen Verlauf als Text zeigen',
      onclick: function () {
        var an = textKnopf.getAttribute('aria-expanded') !== 'true';
        textKnopf.setAttribute('aria-expanded', an ? 'true' : 'false'); textBox.hidden = !an;
        if (an) S.zsText[z.id] = true; else delete S.zsText[z.id];
      }
    });
    var liste = h('ol', { class: 'ld-zs-liste', 'aria-label': 'Alle Kontakte, neueste oben' }, z.kontakte.map(zsEintrag));
    var koerper = h('div', { class: 'ld-zs-koerper', id: id, hidden: !auf },
      z.kontakte.length ? liste : null,
      weg > 0 ? h('div', { class: 'ld-zs-weg', text: '… und ' + weg + (weg === 1 ? ' älterer Eintrag' : ' ältere Einträge') + ' – siehe „Ganzen Verlauf als Text zeigen“.' }) : null,
      textKnopf, textBox);
    var erg = mitEintrag && ZS_ERG[l.ergebnis];
    var letzt = datum
      ? h('span', { class: 'ld-zs-letzt' },
          h('b', { text: EG.fmtDatum(datum) }),
          mitEintrag ? h('span', { text: ZS_KANAL[l.kanal] || 'Notiz' }) : null,
          erg ? EG.pill(erg[0], erg[1]) : null,
          !erg && mitEintrag && l.art === 'notiz' && l.text ? h('span', { class: 'ld-zs-wer', text: '„' + String(l.text).split('\n')[0].slice(0, 60) + (String(l.text).split('\n')[0].length > 60 ? ' …' : '') + '“' }) : null,   // Handeintrag ohne Ergebnis: der geschriebene Text statt „erreicht“
          mitEintrag && l.kuerzel ? h('span', { class: 'ld-zs-wer', text: 'von ' + l.kuerzel }) : null,
          tage !== null ? h('span', { class: 'ld-zs-wer', text: zsTage(tage) }) : null)
      : h('span', { class: 'ld-zs-letzt', text: 'Noch kein Kontakt' });
    var pfeil = h('span', { class: 'ld-zs-pfeil', 'aria-hidden': 'true' }, zsSymbol('pfeil'));
    var kopf = h('button', {
      type: 'button', class: 'ld-zs-kopf', 'aria-expanded': auf ? 'true' : 'false', 'aria-controls': id,
      onclick: function () {
        var an = kopf.getAttribute('aria-expanded') !== 'true';
        kopf.setAttribute('aria-expanded', an ? 'true' : 'false'); koerper.hidden = !an;
        if (an) S.zsAuf[z.id] = true; else delete S.zsAuf[z.id];
      }
    },
      h('span', { class: 'ld-zs-txt' },
        h('span', { class: 'ld-zs-titel', text: 'Letzter Kontakt · ' + (z.kontakte.length + weg) + (z.kontakte.length + weg === 1 ? ' Eintrag' : ' Einträge') }),
        letzt,
        n > 0 ? h('span', {}, EG.pill(n + (n === 1 ? ' Nachricht' : ' Nachrichten') + ' ohne Antwort', 'gold')) : null),
      pfeil);
    return h('div', { class: 'ld-zs' }, kopf, koerper);
  }

  function karte(z, hell) {
    var fzg = [z.hersteller, z.modell].filter(Boolean).join(' ') || 'Fahrzeug unbekannt';
    var fzgEl = z.fahrzeugnr
      ? h('a', { href: 'https://www.autohaus-stieber.de/details.php?fahrzeug=' + encodeURIComponent(z.fahrzeugnr), target: '_blank', rel: 'noopener', text: fzg + ' · ' + z.fahrzeugnr })
      : fzg;
    var heute = heuteBerlin(), nz = !zugeteilt(z);
    var tage = z.wiedervorlage ? Math.round((new Date(heute) - new Date(z.wiedervorlage)) / 86400000) : 0;
    var verk = nz ? EG.pill('nicht zugeteilt', 'rot') : EG.pill(z.verkaeufer, 'grau');
    if (nz && z.verkaeufer) verk.title = 'Eingetragen ist ' + z.verkaeufer + ', aber das ist kein aktiver Verkäufer.';
    var pills = [];
    pills.push(EG.pill((z.herkunft || '–') + ' · ' + (z.ueber || '–'), 'grau'));
    if (z.anfrage) pills.push(EG.pill('Anfrage ' + EG.fmtDatum(z.anfrage), 'grau'));
    if (z.inzahlungnahme) pills.push(EG.pill('Inzahlungnahme', ''));
    if (z.finanzierung) pills.push(EG.pill('Finanzierung', ''));
    var wa = waNummer(z.telefon);
    var tel = z.telefon ? h('div', { class: 'ld-zeile ld-tel' }, '☎ ',
      h('a', { href: 'tel:' + z.telefon.replace(/[^\d+]/g, ''), text: z.telefon, onclick: function () { anrufMerken(z.id); } }),
      wa ? h('a', { class: 'ld-wa', href: 'https://wa.me/' + wa, target: '_blank', rel: 'noopener', text: 'WhatsApp', 'aria-label': 'WhatsApp an ' + z.telefon, onclick: function () { anrufMerken(z.id, { ergebnis: 'geschrieben', kanal: 'whatsapp' }); } }) : null) : null;
    var mail = z.email ? h('div', { class: 'ld-zeile ld-tel' }, '✉ ', h('a', { href: 'mailto:' + z.email, text: z.email })) : null;
    var anlagen = z.anlagen ? h('div', { class: 'ld-zeile ld-tel' },
      /^https:\/\//i.test(String(z.sp_url || '')) ? h('a', { href: z.sp_url, target: '_blank', rel: 'noopener', text: 'Anlagen in SharePoint' }) : 'Anlagen vorhanden (in SharePoint, Link fehlt)') : null;
    // Kontaktblock: nur belegte Zeilen
    var kv = [];
    function kvZeile(name, wert) { kv.push(h('dt', { text: name }), h('dd', {}, wert)); }
    if (z.letzter_kontakt) kvZeile('Letzter Kontakt', datumZeit(z.letzter_kontakt, z.letzter_kontakt_zeit));
    if (z.besprochen) kvZeile('Besprochen', z.besprochen);
    if (z.naechster_schritt) kvZeile('Wie weiter', z.naechster_schritt);
    if (z.wiedervorlage) {
      var wvText = EG.fmtDatum(z.wiedervorlage) + (!istZu(z) && tage > 0 ? ' (' + tage + ' T überfällig)' : '');
      kvZeile('Nächster Kontakt', istZu(z) ? wvText : (tage > 0 ? EG.pill(wvText, 'rot') : (tage === 0 ? EG.pill(wvText + ' (heute)', 'gold') : wvText)));
    }
    else if (istRuhend(z)) kvZeile('Nächster Kontakt', EG.pill('ruhend', 'grau'));
    if (z.termin_am) kvZeile('Termin am', fmtLokal(z.termin_am));
    if (z.erste_reaktion) kvZeile('Erste Reaktion', fmtLokal(z.erste_reaktion));
    return h('div', { class: 'karte ld-karte' + (hell ? ' ld-hell' : ''), 'data-id': z.id },
      h('div', { class: 'karte-kopf' },
        h('div', { class: 'ld-name', text: vollerName(z) || '(ohne Name)' }),
        h('div', { class: 'ld-pills' }, verk,
          EG.pill(z.status || 'ohne Status', istTermin(z) ? 'gruen' : ''))),
      h('div', { class: 'ld-zeile' }, fzgEl, z.interne_nr ? ' · Int.-Nr. ' + z.interne_nr : '', z.typ ? ' · ' + z.typ : ''),
      z.grund ? h('div', { class: 'ld-zeile', text: 'Grund nicht gekauft: ' + z.grund }) : null,
      h('div', { class: 'ld-pills' }, pills),
      tel, mail, anlagen,
      kv.length ? h('dl', { class: 'kv ld-kv' }, kv) : null,
      kontaktBlock(z),
      h('div', { class: 'ld-aktion' },
        h('button', { type: 'button', class: 'btn btn-primary', text: 'Kontakt erfassen', onclick: function () { dlgKontakt(z, anrufVorbelegung(z)); } }),
        kannZuteilen(z) ? h('button', { type: 'button', class: 'btn btn-ghost', text: 'Mir zuteilen', title: 'Verkäufer = ' + S.me.kuerzel, onclick: function (ev) { mirZuteilen(z, ev.currentTarget); } }) : null,
        h('button', { type: 'button', class: 'btn btn-ghost', text: 'Bearbeiten', onclick: function () { dlgBearbeiten(z); } }),
        h('button', { type: 'button', class: 'btn btn-ghost', text: 'Nachfass-Entwurf', onclick: function () { dlgEntwurf(z); } }),
        istTermin(z) ? h('button', { type: 'button', class: 'btn btn-ghost ld-akte', text: 'Verkaufsakte anlegen', onclick: function () { verkaufsakteAnlegen(z); } }) : null));
  }

  /* ---------- Zeilenansicht mit Filtern (Oli 01.11.2026) ---------- */
  function istZu(z) { return /^\s*[67]/.test(String(z.status || '')); }
  /** Ruhend = offen, kein nächster Kontakt und nicht Status 1 (neue Anfragen ohne Termin sind nicht ruhend, sondern unbearbeitet). */
  function istRuhend(z) { return !istZu(z) && !z.wiedervorlage && !/^\s*1/.test(String(z.status || '')); }
  /** Der Lead-Eingang war unsicher: Vermerk steht oben in der Notiz, von Hand prüfen. */
  function bittePruefen(z) { return /^BITTE PRÜFEN/.test(String(z.notiz || '')); }
  /** Neu = Status 1 und Anfrage in den letzten 30 Tagen. */
  function istNeu(z, t) { return /^\s*1/.test(String(z.status || '')) && !!z.anfrage && z.anfrage >= ymdPlus(t, -30); }
  /** Schnellfilter oben (Reihenfolge fest): außer „Alle“ immer nur offene Anfragen.
      Heute dran = neu, oder nächster Kontakt heute bzw. höchstens 30 Tage überfällig. Alt = über 30 Tage überfällig. */
  var SCHNELL = [
    ['heute', 'Heute dran', function (z, t) { return !istZu(z) && (istNeu(z, t) || (!!z.wiedervorlage && z.wiedervorlage <= t && z.wiedervorlage >= ymdPlus(t, -30))); }],
    ['neu', 'Neu', function (z, t) { return !istZu(z) && istNeu(z, t); }],
    ['ueber', 'Überfällig', function (z, t) { return !istZu(z) && !!z.wiedervorlage && z.wiedervorlage < t && z.wiedervorlage >= ymdPlus(t, -30); }],
    ['offen', 'Offen', function (z) { return !istZu(z); }],
    ['alle', 'Alle', function () { return true; }],
    ['alt', 'Alt', function (z, t) { return !istZu(z) && !!z.wiedervorlage && z.wiedervorlage < ymdPlus(t, -30); }],
    ['ruhend', 'Ruhend', function (z) { return istRuhend(z); }]
  ];
  /** Filter je Feld: [Schlüssel, Beschriftung, Art]. text = enthält, wahl = gleich, janein = Ja/Nein (Schalter), von/bis = Datumsgrenze. */
  var FELD_FILTER = [
    ['name', 'Name', 'text'], ['fahrzeug', 'Fahrzeug (Hersteller, Modell, Nr.)', 'text'], ['fahrzeugnr', 'Fahrzeugnummer', 'text'], ['interne_nr', 'Int.-Nr.', 'text'],
    ['telefon', 'Telefon', 'text'], ['email', 'E-Mail', 'text'], ['hersteller', 'Hersteller', 'text'],
    ['modell', 'Modell', 'text'], ['typ', 'Typ', 'text'], ['besprochen', 'Besprochen', 'text'],
    ['naechster_schritt', 'Wie weiter', 'text'], ['notiz', 'Kontaktverlauf', 'text'],
    ['verkaeufer', 'Verkäufer', 'wahl'], ['status', 'Status', 'wahl'], ['herkunft', 'Herkunft', 'wahl'],
    ['ueber', 'über', 'wahl'], ['grund', 'Grund nicht gekauft', 'wahl'],
    ['inzahlungnahme', 'Inzahlungnahme', 'janein'], ['finanzierung', 'Finanzierung', 'janein'],
    ['anfrage_von', 'Anfrage von', 'von', 'anfrage'], ['anfrage_bis', 'Anfrage bis', 'bis', 'anfrage'],
    ['lk_von', 'Letzter Kontakt von', 'von', 'letzter_kontakt'], ['lk_bis', 'Letzter Kontakt bis', 'bis', 'letzter_kontakt'],
    ['wv_von', 'Nächster Kontakt von', 'von', 'wiedervorlage'], ['wv_bis', 'Nächster Kontakt bis', 'bis', 'wiedervorlage']
  ];
  var KEIN_WERT = '-';   // Auswahl „(leer)“, beim Verkäufer „nicht zugeteilt“
  function kl(v) { return String(v == null ? '' : v).toLowerCase(); }
  function nurZiffern(v) { return String(v || '').replace(/\D/g, ''); }
  function feldPasst(z, def, wert) {
    if (def[2] === 'von') return !!z[def[3]] && z[def[3]] >= wert;
    if (def[2] === 'bis') return !!z[def[3]] && z[def[3]] <= wert;
    if (def[2] === 'janein') return wert === 'ja' ? !!z[def[0]] : !z[def[0]];
    if (def[2] === 'wahl') {
      if (wert === KEIN_WERT) return def[0] === 'verkaeufer' ? !zugeteilt(z) : !z[def[0]];
      if (def[0] === 'verkaeufer') return kz(z.verkaeufer) === kz(wert);
      return z[def[0]] === wert;
    }
    if (def[0] === 'name') return kl(vollerName(z)).indexOf(kl(wert)) >= 0;
    if (def[0] === 'fahrzeug') return kl([z.hersteller, z.modell, z.fahrzeugnr].filter(Boolean).join(' ')).indexOf(kl(wert)) >= 0;
    if (def[0] === 'telefon' && nurZiffern(wert)) return nurZiffern(z.telefon).indexOf(nurZiffern(wert)) >= 0;
    return kl(z[def[0]]).indexOf(kl(wert)) >= 0;
  }
  /** Durchsuchbarer Text einer Anfrage, einmal kleingeschrieben und gemerkt (der Verlauf kann lang sein). */
  function suchtext(z) {
    if (z._h === undefined) {
      z._h = kl([vollerName(z), z.fahrzeugnr, z.interne_nr, z.telefon, nurZiffern(z.telefon), z.email, z.hersteller, z.modell, z.typ,
        z.verkaeufer, zugeteilt(z) ? '' : 'nicht zugeteilt', z.status, z.herkunft, z.ueber, z.grund, z.notiz, z.besprochen, z.naechster_schritt,
        z.inzahlungnahme ? 'Inzahlungnahme' : '', z.finanzierung ? 'Finanzierung' : '',
        z.anfrage && EG.fmtDatum(z.anfrage), z.wiedervorlage && EG.fmtDatum(z.wiedervorlage), z.letzter_kontakt && EG.fmtDatum(z.letzter_kontakt),
        z.termin_am && fmtLokal(z.termin_am), z.erste_reaktion && fmtLokal(z.erste_reaktion)].join(' '));
    }
    return z._h;
  }
  function passtSuche(z, q) { return suchtext(z).indexOf(q) >= 0; }
  /** Solange Text im Suchfeld steht und „Heute dran“ aktiv ist, wird über alle Anfragen gesucht. */
  function sucheUeberAlle() { return S.f.schnell === 'heute' && !!kl(S.f.suche).trim(); }
  function basis(z) { return !S.f.nurMeine || istMeine(z); }
  function gefiltert() {
    var t = heuteBerlin(), f = S.f, q = kl(f.suche).trim();
    var sch = SCHNELL.filter(function (s) { return s[0] === f.schnell; })[0] || SCHNELL[0];
    var ueberAlle = sucheUeberAlle();
    var aktiv = FELD_FILTER.filter(function (d) { return f.felder[d[0]]; });
    var l = (S.alle || []).filter(function (z) {
      if (!basis(z)) return false;
      if (!ueberAlle && !sch[2](z, t)) return false;
      if (q && !passtSuche(z, q)) return false;
      return aktiv.every(function (d) { return feldPasst(z, d, f.felder[d[0]]); });
    });
    if (f.sortK) return l.sort(spaltenSortierung(f.sortK, f.sortR));
    return l.sort(sch[0] === 'heute' && !ueberAlle ? heuteSortierung(t) : neusteZuerst);
  }
  /** Neueste Anfrage oben; am selben Tag entscheidet die höhere ID. */
  function neusteZuerst(a, b) {
    return String(b.anfrage || '').localeCompare(String(a.anfrage || '')) || (Number(b.id) - Number(a.id));
  }
  /** „Heute dran“: erst Neues (neueste zuerst), dann Überfälliges (ältester Termin zuerst), dann heute Fälliges. */
  function heuteSortierung(t) {
    function rang(z) { return istNeu(z, t) ? 0 : (z.wiedervorlage && z.wiedervorlage < t ? 1 : 2); }
    return function (a, b) {
      var ra = rang(a), rb = rang(b);
      if (ra !== rb) return ra - rb;
      if (ra === 1) return String(a.wiedervorlage).localeCompare(String(b.wiedervorlage)) || neusteZuerst(a, b);
      return neusteZuerst(a, b);
    };
  }
  function filterAnzahl() { return FELD_FILTER.filter(function (d) { return S.f.felder[d[0]]; }).length; }

  function kurzDatum(ymd) { return ymd ? EG.fmtDatum(ymd).replace(/\.\d{2}(\d{2})$/, '.$1') : '–'; }
  function wvMarke(z) {
    if (!z.wiedervorlage) return istRuhend(z) ? EG.pill('ruhend', 'grau') : h('span', { class: 'muted', text: '–' });
    var t = heuteBerlin(), d = kurzDatum(z.wiedervorlage);
    if (istZu(z)) return h('span', { class: 'muted', text: d });
    if (z.wiedervorlage < t) return EG.pill(d, 'rot');
    if (z.wiedervorlage === t) return EG.pill('heute', 'gold');
    return h('span', { text: d });
  }
  /** Keine aktive Zuteilung: Verkäufer leer, „sonstige“ oder nicht unter den aktiven. Nur dann gibt es „Mir zuteilen“. */
  function kannZuteilen(z) { return !!(S.me && S.me.kuerzel) && !zugeteilt(z); }
  /** Eine Zeile (ein <div role="listitem">, damit echte Knöpfe darin sitzen dürfen). Am PC neun Spalten wie SPALTEN (bei „Auswählen“ plus Kästchen), am Handy drei Zeilen (.ld-m-…, siehe CSS). */
  function reihe(z) {
    var fzg = [z.hersteller, z.modell].filter(Boolean).join(' ') || 'Fahrzeug unbekannt';
    var t = heuteBerlin(), zu = istZu(z), rot = !zu && !!z.wiedervorlage && z.wiedervorlage < t;
    var nz = !zugeteilt(z), verkText = nz ? 'nicht zugeteilt' : z.verkaeufer;
    var herk = [z.herkunft, z.ueber].filter(Boolean).join(' · ');
    var besprochen = flach(z.besprochen), schritt = flach(z.naechster_schritt);
    var kannMir = kannZuteilen(z);
    function zelle(klasse, text, titel) { return h('span', { class: 'ld-c-x ' + klasse + (text ? '' : ' muted'), text: text || '–', title: titel || text || '' }); }
    function statusPill() {
      var p = EG.pill(z.status || 'ohne', istTermin(z) ? 'gruen' : (zu ? 'grau' : ''));
      p.title = z.status || 'ohne Status'; return p;
    }
    function mirKnopf() {
      var b = h('button', {
        type: 'button', class: 'ld-mir', text: '+', title: 'Mir zuteilen', 'aria-label': 'Mir zuteilen: ' + (vollerName(z) || 'Anfrage'),
        onclick: function (ev) { ev.stopPropagation(); mirZuteilen(z, b); }   // klappt die Zeile nicht zusätzlich auf
      });
      return b;
    }
    var marken = [];
    if (z.inzahlungnahme) marken.push(h('span', { class: 'ld-mk', text: 'IZ', title: 'Inzahlungnahme' }));
    if (z.finanzierung) marken.push(h('span', { class: 'ld-mk', text: 'Fin', title: 'Finanzierung' }));
    // dritte Zeile am Handy: „30.10.: besprochen → wie weiter“; ohne letzten Kontakt entfällt sie
    var letzt = null;
    if (z.letzter_kontakt) {
      var teile = [besprochen, schritt].filter(Boolean);
      letzt = h('span', { class: 'ld-m ld-m-letzt', text: tagMonat(z.letzter_kontakt) + ': ' + (teile.length ? teile.join(' → ') : 'Kontakt') });
    }
    var gewaehlt = !!S.waehl[z.id];
    var cb = h('input', {
      type: 'checkbox', checked: gewaehlt, 'aria-label': 'Auswählen: ' + (vollerName(z) || 'Anfrage'),
      onclick: function (ev) { ev.stopPropagation(); },
      onchange: function () {
        if (cb.checked) S.waehl[z.id] = true; else delete S.waehl[z.id];
        row.classList.toggle('gew', cb.checked); sammelAktualisieren();
      }
    });
    function umschalten() { S.auf = S.auf === z.id ? null : z.id; fuelleZeilen(); }
    var row = h('div', {
      role: 'listitem', tabindex: '0', class: 'ld-reihe' + (rot ? ' rot' : '') + (zu ? ' zu' : '') + (S.auf === z.id ? ' auf' : '') + (gewaehlt ? ' gew' : ''),
      'data-id': z.id, 'aria-expanded': S.auf === z.id ? 'true' : 'false',
      onclick: umschalten,
      onkeydown: function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === ev.currentTarget) { ev.preventDefault(); umschalten(); } }
    },
      h('span', { class: 'ld-c-chk', onclick: function (ev) { ev.stopPropagation(); } }, cb),
      h('span', { class: 'ld-c-an', text: kurzDatum(z.anfrage) }),
      h('span', { class: 'ld-c-name', title: [vollerName(z), herk].filter(Boolean).join(' · ') },
        h('span', { class: 'ld-l1' },
          h('strong', { text: vollerName(z) || '(ohne Name)' }),
          bittePruefen(z) ? ' ' : null, bittePruefen(z) ? EG.pill('prüfen', 'gold') : null),
        h('span', { class: 'ld-sub', text: herk || '–' })),
      h('span', { class: 'ld-c-x ld-c-fzg', title: [fzg, z.fahrzeugnr].filter(Boolean).join(' · ') },
        h('span', { class: 'ld-l1', text: fzg }),
        h('span', { class: 'ld-sub' }, z.fahrzeugnr || (marken.length ? '' : '–'), marken)),
      h('span', { class: 'ld-c-x ld-c-verk' + (nz ? ' ld-nz' : ''), title: nz ? 'nicht zugeteilt' + (z.verkaeufer ? ' (eingetragen: ' + z.verkaeufer + ')' : '') : verkText },
        h('span', { class: 'ld-vt' + (verkText ? '' : ' muted'), text: verkText || '–' }), kannMir ? mirKnopf() : null),
      h('span', { class: 'ld-c-x ld-c-status' }, statusPill()),
      zelle('ld-c-lk', z.letzter_kontakt ? kurzDatum(z.letzter_kontakt) : '', z.letzter_kontakt ? EG.fmtDatum(z.letzter_kontakt) : ''),
      zelle('ld-c-bes', besprochen, z.besprochen ? String(z.besprochen).trim().slice(0, 600) : ''),
      zelle('ld-c-ww', schritt, z.naechster_schritt),
      h('span', { class: 'ld-c-x ld-c-wv' }, wvMarke(z)),
      // nur am Handy sichtbar
      h('span', { class: 'ld-m ld-m-rechts' }, statusPill(), z.wiedervorlage ? wvMarke(z) : null, kannMir ? mirKnopf() : null),
      h('span', { class: 'ld-m ld-m-fzg', text: [fzg, verkText, z.inzahlungnahme ? 'IZ' : '', z.finanzierung ? 'Fin' : ''].filter(Boolean).join(' · ') }),
      letzt);
    return row;
  }
  /** Spalten: t = Überschrift, k = Sortierschlüssel, typ 'datum' = nach Datum sortieren, f = Filter [Art, Schlüssel(, Schlüssel bis)].
      Die Filterschlüssel sind dieselben wie in FELD_FILTER / S.f.felder (Block „Filter nach Feldern“), beide sind synchron. */
  var SPALTEN = [
    { t: 'Anfrage', k: 'anfrage', typ: 'datum', f: ['datum', 'anfrage_von', 'anfrage_bis'] },
    { t: 'Name', k: 'name', f: ['text', 'name'] },
    { t: 'Fahrzeug', k: 'fzg', f: ['text', 'fahrzeug'] },
    { t: 'Verk.', k: 'verk', f: ['wahl', 'verkaeufer'] },
    { t: 'Status', k: 'status', f: ['wahl', 'status'] },
    { t: 'Letzter Kontakt', k: 'letzter_kontakt', typ: 'datum', f: ['datum', 'lk_von', 'lk_bis'] },
    { t: 'Besprochen', k: 'besprochen', f: ['text', 'besprochen'] },
    { t: 'Wie weiter', k: 'naechster_schritt', f: ['text', 'naechster_schritt'] },
    { t: 'Nächster Kontakt', k: 'wiedervorlage', typ: 'datum', f: ['datum', 'wv_von', 'wv_bis'] }
  ];
  var KOLL = (typeof Intl !== 'undefined' && Intl.Collator) ? new Intl.Collator('de', { numeric: true, sensitivity: 'base' }) : null;
  function sortWert(z, k) {
    switch (k) {
      case 'name': return [z.name, z.vorname].filter(Boolean).join(' ');
      case 'fzg': return [z.hersteller, z.modell].filter(Boolean).join(' ');
      case 'verk': return z.verkaeufer || '';
      case 'letzter_kontakt': return z.letzter_kontakt ? z.letzter_kontakt + 'T' + (z.letzter_kontakt_zeit || '') : '';
      default: return String(z[k] == null ? '' : z[k]);
    }
  }
  /** Sortierung nach Spalte: Leere stehen immer unten, Datum nach Datum, Rest alphabetisch (de). Gleichstand: neueste Anfrage zuerst. */
  function spaltenSortierung(k, richtung) {
    var sp = SPALTEN.filter(function (x) { return x.k === k; })[0], datum = !!(sp && sp.typ === 'datum'), v = richtung === 'ab' ? -1 : 1;
    return function (a, b) {
      var x = sortWert(a, k), y = sortWert(b, k);
      if (!x && !y) return neusteZuerst(a, b);
      if (!x) return 1;
      if (!y) return -1;
      var c = datum ? (x < y ? -1 : (x > y ? 1 : 0)) : (KOLL ? KOLL.compare(x, y) : String(x).localeCompare(String(y), 'de'));
      return c ? c * v : neusteZuerst(a, b);
    };
  }
  function leerText(gesamt) {
    if (!gesamt) return 'Noch keine Anfragen.';
    if (S.f.schnell === 'heute' && !kl(S.f.suche).trim() && !filterAnzahl()) {
      return (S.f.nurMeine ? 'Heute ist bei dir nichts dran.' : 'Heute ist nichts dran.') + ' Unter „Offen“ oder „Alle“ findest du den Rest.';
    }
    return 'Keine Anfrage passt zu diesen Filtern.';
  }
  /** Zahlen und Auswahl der Schnellfilter nachziehen (Nur meine ändert die Zahlen). */
  function chipsAktualisieren() {
    if (!S.alle) return;
    var t = heuteBerlin();
    S.chipEls.forEach(function (c) {
      var n = S.alle.filter(function (z) { return basis(z) && c.s[2](z, t); }).length;
      c.el.textContent = c.s[1] + ' (' + n + ')';
      c.el.setAttribute('aria-pressed', S.f.schnell === c.s[0] ? 'true' : 'false');
    });
    var m = document.getElementById('ld-meine'); if (m) m.setAttribute('aria-pressed', S.f.nurMeine ? 'true' : 'false');
  }
  /** Zeichnet nur die Zeilen neu: Kopf, Filterfelder und Tastatur bleiben unberührt. */
  function fuelleZeilen() {
    var box = S.box; if (!box) return;
    var l = gefiltert(), gesamt = (S.alle || []).length;
    S.angezeigt = l;
    if (S.zahlEl) S.zahlEl.textContent = l.length + ' von ' + gesamt + ' Anfragen';
    if (S.hinweisEl) S.hinweisEl.textContent = sucheUeberAlle() ? 'Gesucht wird in allen Anfragen, nicht nur in „Heute dran“.' : '';
    chipsAktualisieren();
    kopfAktualisieren();
    zaehlerAktualisieren();
    rankingZeichnen();
    sammelAktualisieren();
    box.replaceChildren();
    if (!l.length) { box.appendChild(h('div', { class: 'leer', text: leerText(gesamt) })); return; }
    l.slice(0, S.max).forEach(function (z) {
      box.appendChild(reihe(z));
      if (S.auf === z.id) box.appendChild(h('div', { class: 'ld-offen' }, karte(z, false)));
    });
    if (l.length > S.max) {
      box.appendChild(h('div', { class: 'ld-mehr' }, h('button', {
        type: 'button', class: 'btn btn-ghost', text: 'Weitere anzeigen (' + (l.length - S.max) + ' übrig)',
        onclick: function () { S.max += 100; fuelleZeilen(); }
      })));
    }
  }
  function filterGeaendert() { S.max = 100; clearTimeout(S.dbT); S.dbT = null; fuelleZeilen(); }
  /** Tippen in Suchfeld und Textfiltern: erst ca. 200 ms nach der letzten Eingabe filtern (Auswahlfelder sofort). */
  function verzoegert() { clearTimeout(S.dbT); S.dbT = setTimeout(filterGeaendert, 200); }
  /** Auswahlwerte aus den vorhandenen Anfragen, damit auch alte Werte filterbar sind. */
  function werteVon(k) {
    var w = {};
    (S.alle || []).forEach(function (z) { if (z[k]) w[z[k]] = true; });
    return Object.keys(w).sort(function (a, b) { return a.localeCompare(b, 'de', { numeric: true }); });
  }
  /** Auswahl für „wahl“-Filter. Verkäufer: die Liste aus dem Bearbeiten-Dialog (field_2), dazu aktive und vorkommende Kürzel. */
  function wahlWerte(k) {
    if (k !== 'verkaeufer') return werteVon(k);
    var seen = {}, out = [];
    function add(v) { v = String(v == null ? '' : v).trim(); if (v && !seen[kz(v)]) { seen[kz(v)] = true; out.push(v); } }
    ((S.me && S.me.auswahl && S.me.auswahl.field_2) || []).forEach(add);
    ((S.me && S.me.verkaeufer_aktiv) || []).forEach(add);
    werteVon('verkaeufer').forEach(add);
    return out;
  }
  function feldDef(k) { return FELD_FILTER.filter(function (d) { return d[0] === k; })[0]; }
  function filterAktiv() { return filterAnzahl() > 0 || !!kl(S.f.suche).trim() || S.f.schnell !== 'heute'; }
  /** Zähler am Block „Filter nach Feldern“ und der Knopf „Filter zurücksetzen“ nachziehen. */
  function zaehlerAktualisieren() {
    var z = document.getElementById('ld-f-zahl'); if (z) z.textContent = filterAnzahl() ? String(filterAnzahl()) : '';
    if (S.resetEl) S.resetEl.hidden = !filterAktiv();
  }
  /** Wert in S.f.felder übernehmen und alle anderen Eingabefelder mit demselben Schlüssel angleichen. */
  function filterWert(key, wert, quelle) {
    if (wert) S.f.felder[key] = wert; else delete S.f.felder[key];
    felderSync(quelle);
    zaehlerAktualisieren();
  }
  function felderSync(quelle) {
    Object.keys(S.fEls).forEach(function (k) {
      var w = S.f.felder[k] || '';
      S.fEls[k].forEach(function (el) { if (el !== quelle && el.value !== w) el.value = w; });
    });
    S.dtKnoepfe.forEach(function (d) { d.aktual(); });
  }
  /** Eingabefeld für einen Filterschlüssel (Block und Spaltenfilter teilen sich S.f.felder). idPrefix trennt die IDs, kompakt = Spaltenfilter. */
  function filterEingabe(d, idPrefix, kompakt) {
    var key = d[0], wert = S.f.felder[key] || '', el;
    var id = idPrefix + key;
    if (d[2] === 'wahl') {
      el = h('select', { id: id, 'aria-label': d[1] },
        h('option', { value: '', text: 'Alle' }),
        h('option', { value: KEIN_WERT, text: d[0] === 'verkaeufer' ? (kompakt ? '(leer)' : 'nicht zugeteilt') : '(leer)', title: d[0] === 'verkaeufer' ? 'nicht zugeteilt: leer, „sonstige“ oder nicht mehr aktiv' : '' }),
        wahlWerte(d[0]).map(function (v) { return h('option', { value: v, text: v }); }));
      el.value = wert;
    } else if (d[2] === 'janein') {
      el = h('select', { id: id, 'aria-label': d[1] },
        h('option', { value: '', text: 'Alle' }), h('option', { value: 'ja', text: 'Ja' }), h('option', { value: 'nein', text: 'Nein' }));
      el.value = wert;
    } else {
      el = h('input', { id: id, type: d[2] === 'text' ? 'search' : 'date', autocomplete: 'off', value: wert, 'aria-label': d[1], placeholder: kompakt && d[2] === 'text' ? 'Filter' : null });
    }
    (S.fEls[key] = S.fEls[key] || []).push(el);
    var text = d[2] === 'text';
    el.addEventListener(text ? 'input' : 'change', function () {
      filterWert(key, el.value, el);
      if (text) verzoegert(); else filterGeaendert();
    });
    return el;
  }
  function feldFilterEl(d) { return EG.feld(d[1], filterEingabe(d, 'ld-f-', false)); }

  /* ---------- Kopfzeile (Sortierung) und Filterzeile (je Spalte), einmal in zeichnen() gebaut ---------- */
  /** Datum: erst neueste, dann älteste zuerst; Text: erst A–Z, dann Z–A; dritter Klick → Standard-Reihenfolge */
  function istDatumSp(k) { var sp = SPALTEN.filter(function (x) { return x.k === k; })[0]; return !!(sp && sp.typ === 'datum'); }
  function sortWechsel(k) {
    var f = S.f, erst = istDatumSp(k) ? 'ab' : 'auf';
    if (f.sortK !== k) { f.sortK = k; f.sortR = erst; }
    else if (f.sortR === erst) f.sortR = erst === 'ab' ? 'auf' : 'ab';
    else { f.sortK = null; f.sortR = 'auf'; }
    S.max = 100; fuelleZeilen();
  }
  function kopfAktualisieren() {
    S.kopfKnoepfe.forEach(function (e) {
      var an = S.f.sortK === e.sp.k, ab = an && S.f.sortR === 'ab';
      if (an) e.b.setAttribute('data-sort', ab ? 'ab' : 'auf'); else e.b.removeAttribute('data-sort');
      var txt = an ? EG.sortText(e.sp.typ === 'datum' ? 'datum' : 'text', ab ? -1 : 1) : null;
      e.pf.textContent = an ? txt.kurz : '⇅';
      e.b.title = an ? e.sp.t + ': ' + txt.lang + ' – Klick ändert die Sortierung' : 'Sortieren nach ' + e.sp.t;
      e.b.setAttribute('aria-label', e.sp.t + (an ? ', sortiert: ' + txt.lang : ', nicht sortiert') + '. Klick ändert die Sortierung.');
    });
  }
  function dtZu() {
    document.querySelectorAll('.ld-pop').forEach(function (p) { p.hidden = true; });
    document.querySelectorAll('.ld-dtknopf').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }
  var dtHook = false;
  /** Datumsbereich (von/bis) als kleines Popover hinter einem schmalen Knopf – die Filterzeile bleibt einzeilig. */
  function datumFilter(vonK, bisK, titel, rechts) {
    var knopf = h('button', { type: 'button', class: 'ld-dtknopf', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' });
    var iv = h('input', { type: 'date', id: 'ld-s-' + vonK, value: S.f.felder[vonK] || '', 'aria-label': titel + ' von' });
    var ib = h('input', { type: 'date', id: 'ld-s-' + bisK, value: S.f.felder[bisK] || '', 'aria-label': titel + ' bis' });
    var pop = h('div', { class: 'ld-pop' + (rechts ? ' rechts' : ''), role: 'dialog', 'aria-label': titel + ': Zeitraum', hidden: true },
      h('label', { for: iv.id, text: 'von' }, iv), h('label', { for: ib.id, text: 'bis' }, ib),
      h('button', { type: 'button', class: 'linklike', text: 'Zeitraum löschen', onclick: function () {
        delete S.f.felder[vonK]; delete S.f.felder[bisK];
        felderSync(null); zaehlerAktualisieren(); filterGeaendert();
      } }));
    (S.fEls[vonK] = S.fEls[vonK] || []).push(iv);
    (S.fEls[bisK] = S.fEls[bisK] || []).push(ib);
    function aktual() {
      var v = S.f.felder[vonK], b = S.f.felder[bisK];
      var txt = (v ? 'ab ' + tagMonat(v) : '') + (v && b ? ' ' : '') + (b ? 'bis ' + tagMonat(b) : '');
      knopf.textContent = txt || 'von–bis'; knopf.classList.toggle('an', !!txt);
      knopf.title = txt ? titel + ': ' + (v ? 'von ' + EG.fmtDatum(v) : '') + (v && b ? ' ' : '') + (b ? 'bis ' + EG.fmtDatum(b) : '') : titel + ' nach Zeitraum filtern';
      knopf.setAttribute('aria-label', knopf.title);
    }
    [[vonK, iv], [bisK, ib]].forEach(function (p) {
      p[1].addEventListener('change', function () { filterWert(p[0], p[1].value, p[1]); filterGeaendert(); });
    });
    knopf.addEventListener('click', function () {
      var offen = !pop.hidden; dtZu();
      if (!offen) { pop.hidden = false; knopf.setAttribute('aria-expanded', 'true'); iv.focus(); }
    });
    S.dtKnoepfe.push({ aktual: aktual });
    aktual();
    if (!dtHook) {
      dtHook = true;
      document.addEventListener('mousedown', function (e) { if (!(e.target.closest && e.target.closest('.ld-dt'))) dtZu(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dtZu(); });
    }
    return h('div', { class: 'ld-dt' }, knopf, pop);
  }
  function kopfBauen() {
    S.kopfKnoepfe = []; S.dtKnoepfe = [];
    S.chkAlle = h('input', { type: 'checkbox', 'aria-label': 'Alle gefilterten Anfragen auswählen', onchange: function () { alleWaehlen(S.chkAlle.checked); } });
    var kopf = h('div', { class: 'ld-reihe ld-kopfreihe' }, h('span', { class: 'ld-c-chk' }, S.chkAlle));
    SPALTEN.forEach(function (sp) {
      var pf = h('span', { class: 'ld-pf', 'aria-hidden': 'true' });
      var b = h('button', { type: 'button', class: 'ld-th', onclick: function () { sortWechsel(sp.k); } }, sp.t, pf);
      S.kopfKnoepfe.push({ b: b, pf: pf, sp: sp });
      kopf.appendChild(h('div', {}, b));
    });
    var fr = h('div', { class: 'ld-reihe ld-filterreihe', role: 'group', 'aria-label': 'Filter je Spalte' }, h('span', { class: 'ld-c-chk' }));
    SPALTEN.forEach(function (sp, i) {
      var f = sp.f, zelle;
      if (f[0] === 'datum') zelle = datumFilter(f[1], f[2], sp.t, i === SPALTEN.length - 1);
      else zelle = filterEingabe(feldDef(f[1]), 'ld-s-', true);
      fr.appendChild(h('div', {}, zelle));
    });
    kopfAnpassen();
    return h('div', { class: 'ld-kopfbox' }, kopf, fr);
  }
  /** Abstand der festen Kopfzeile nach oben = Höhe der Reiterleiste (die ist selbst fest). */
  function kopfAnpassen() {
    if (!S.root) return;
    var tabs = document.querySelector('.tabs');
    S.root.style.setProperty('--ld-top', (tabs ? tabs.offsetHeight : 52) + 'px');
  }
  window.addEventListener('resize', kopfAnpassen);

  /* ---------- Zeile im Speicher ersetzen (nach Speichern kommt die geänderte Zeile als antwort.lead) ---------- */
  function zeileSpeichern(lead) {
    if (!lead || lead.id == null || !S.alle) return false;
    var lid = String(lead.id), neu = Object.assign({}, lead, { id: lid }), i = -1;
    delete neu._h;                                  // gemerkter Suchtext gilt nicht mehr
    S.alle.forEach(function (x, n) { if (x.id === lid) i = n; });
    if (i >= 0) S.alle[i] = neu; else S.alle.push(neu);
    return true;
  }
  /** Nach dem Speichern: mit antwort.lead nur die eine Zeile ersetzen, sonst (älteres Backend) die Liste voll neu laden. */
  function zeileUebernehmen(lead) {
    if (zeileSpeichern(lead)) { if (S.box && S.box.isConnected) fuelleZeilen(); return true; }
    laden(false); return false;
  }
  /** Nach einem Konflikt (409): Gesamtliste neu holen. Liefert den frischen Stand (geaendert) der Anfrage, sonst null. */
  async function listeNeuHolen(id) {
    try {
      S.alle = await holeAlle(); S.alleAm = Date.now();
      if (S.box && S.box.isConnected) fuelleZeilen();
      var x = S.alle.filter(function (z) { return z.id === String(id); })[0];
      return (x && x.geaendert) || null;
    } catch (e) { return null; }
  }

  /* ---------- Mir zuteilen ---------- */
  async function mirZuteilen(z, knopf) {
    var ich = S.me && S.me.kuerzel; if (!ich || S.zuteilLaeuft[z.id]) return;
    S.zuteilLaeuft[z.id] = true; if (knopf) knopf.disabled = true;
    try {
      var r = await speichereBearbeitung(z.id, { verkaeufer: ich }, z.geaendert);
      if (r.trocken) { EG.toast('Testmodus: nichts gespeichert'); return; }
      EG.toast('Die Anfrage gehört jetzt dir (' + ich + ').', 'ok');
      zeileUebernehmen(r.lead);
    } catch (err) {
      if (err.konflikt) { EG.toast(err.message, 'fehler'); await listeNeuHolen(z.id); }
      else EG.fehler(err);
    } finally { delete S.zuteilLaeuft[z.id]; if (knopf) knopf.disabled = false; }
  }

  /* ---------- Sammelzuteilung (nur Chef) ---------- */
  /** Chef = Rolle admin (me.rolle); ein künftiges Feld me.ist_chef gilt ebenfalls. */
  function istChef() { return !!S.me && (S.me.ist_chef === true || S.me.rolle === 'admin'); }
  function alleWaehlen(an) {
    (S.angezeigt || []).forEach(function (z) { if (an) S.waehl[z.id] = true; else delete S.waehl[z.id]; });
    fuelleZeilen();
  }
  function sammelAktualisieren() {
    if (!S.root) return;
    S.root.classList.toggle('ld-waehlen', !!S.waehlen && istChef());
    var n = Object.keys(S.waehl).length, box = S.sammelEl; if (!box) return;
    box.hidden = !S.waehlen;
    if (box.zahl) box.zahl.textContent = n + ' ausgewählt';
    if (box.ausf) box.ausf.disabled = S.sammelLaeuft || !n || !box.sel.value;
    if (S.chkAlle) {
      var l = S.angezeigt || [], g = l.filter(function (z) { return S.waehl[z.id]; }).length;
      S.chkAlle.checked = !!l.length && g === l.length; S.chkAlle.indeterminate = g > 0 && g < l.length;
    }
  }
  function sammelBauen() {
    var aktiv = (S.me && Array.isArray(S.me.verkaeufer_aktiv) && S.me.verkaeufer_aktiv.length) ? S.me.verkaeufer_aktiv : ((S.me && S.me.auswahl && S.me.auswahl.field_2) || []);
    var sel = h('select', { id: 'ld-sammel-sel', 'aria-label': 'Zuteilen an' }, h('option', { value: '', text: 'bitte wählen' }),
      aktiv.map(function (v) { return h('option', { value: v, text: v }); }));
    var zahl = h('strong', { text: '0 ausgewählt' });
    var fort = h('span', { class: 'muted', 'aria-live': 'polite' });
    var ausf = h('button', { type: 'button', class: 'btn btn-primary', text: 'Ausführen', onclick: function () { sammelAusfuehren(sel, fort); } });
    var box = h('div', { class: 'ld-sammel', hidden: !S.waehlen },
      zahl, ' · ', h('label', { for: 'ld-sammel-sel', text: 'Zuteilen an' }), sel, ausf,
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Alle gefilterten', onclick: function () { alleWaehlen(true); } }),
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Keine', onclick: function () { S.waehl = {}; fuelleZeilen(); } }),
      fort);
    box.zahl = zahl; box.sel = sel; box.ausf = ausf;
    sel.addEventListener('change', sammelAktualisieren);
    return box;
  }
  async function sammelAusfuehren(sel, fort) {
    var ziel = sel.value, ids = Object.keys(S.waehl);
    if (S.sammelLaeuft || !ziel || !ids.length) return;
    var ok = await EG.bestaetigen(ids.length + ' Anfrage(n) an ' + ziel + ' zuteilen?', { titel: 'Sammelzuteilung', ja: 'Zuteilen' });
    if (!ok) return;
    S.sammelLaeuft = true; sammelAktualisieren();
    var fehler = [], erledigt = 0, gleich = 0, trocken = 0, nachladen = false;
    for (var i = 0; i < ids.length; i++) {          // nacheinander, nicht parallel
      var id = ids[i];
      var z = (S.alle || []).filter(function (x) { return x.id === id; })[0];
      fort.textContent = (i + 1) + ' von ' + ids.length + ' …';
      if (!z) { fehler.push({ name: 'Nr. ' + id, text: 'nicht mehr in der Liste' }); delete S.waehl[id]; continue; }
      if (kz(z.verkaeufer) === kz(ziel)) { gleich++; delete S.waehl[id]; continue; }
      try {
        var r = await speichereBearbeitung(id, { verkaeufer: ziel }, z.geaendert);
        if (r.trocken) { trocken++; continue; }
        erledigt++; delete S.waehl[id];
        if (!zeileSpeichern(r.lead)) nachladen = true;
        if (S.box && S.box.isConnected) fuelleZeilen();
      } catch (err) {
        fehler.push({ name: vollerName(z) || ('Nr. ' + id), text: err.message });
        if (err.konflikt) nachladen = true;
      }
    }
    S.sammelLaeuft = false; fort.textContent = '';
    if (nachladen) await listeNeuHolen(null);
    fuelleZeilen();
    var kopfText = erledigt + ' zugeteilt an ' + ziel + (gleich ? ', ' + gleich + ' hatten ihn schon' : '') + (trocken ? ', ' + trocken + ' nur Testmodus (nichts gespeichert)' : '') + '.';
    if (!fehler.length) { EG.toast(kopfText, 'ok'); return; }
    EG.dialog({
      titel: 'Sammelzuteilung: ' + fehler.length + ' Fehler',
      inhalt: h('div', {}, h('p', { text: kopfText }), h('ul', { style: 'margin:10px 0 0 18px' }, fehler.map(function (f) { return h('li', { text: f.name + ': ' + f.text }); }))),
      knoepfe: [{ text: 'Schließen', art: 'primary', wert: true }]
    });
  }

  /* ---------- Ranking der Verkäufer ---------- */
  function fmtDauer(min) {
    if (min < 90) return Math.round(min) + ' Min.';
    if (min < 48 * 60) return (Math.round(min / 6) / 10).toFixed(1).replace('.', ',') + ' Std.';
    return (Math.round(min / 144) / 10).toFixed(1).replace('.', ',') + ' Tage';
  }
  var SF = {}; SCHNELL.forEach(function (s) { SF[s[0]] = s[2]; });   // „Offen“ und „Überfällig“ genau wie bei den Schnellfiltern
  /** Median einer Zahlenliste, null bei leerer Liste. */
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  /** Öffnungsminuten bis zur ersten Reaktion (reaktion_min vom Server); fehlt das Feld (älteres Backend) oder ist es leer: null. */
  function reaktionMin(z) {
    if (z.reaktion_min == null || z.reaktion_min === '') return null;
    var n = Number(z.reaktion_min);
    return isFinite(n) && n >= 0 ? n : null;
  }
  function neueGruppe(key, label) { return { key: key, label: label, offen: 0, heute: 0, ueber: 0, ohne7: 0, kontaktHeute: 0, rm: [], median: null, termine: 0, verkauft: 0 }; }
  /** Reihenfolge: Verkauft (mehr zuerst), Termine (mehr zuerst), Reaktion-Median (schneller zuerst, ohne Wert zuletzt), dann Name. */
  function rankVergleich(a, b) {
    var ma = a.median == null ? Infinity : a.median, mb = b.median == null ? Infinity : b.median;
    return (b.verkauft - a.verkauft) || (b.termine - a.termine) || (ma === mb ? 0 : (ma < mb ? -1 : 1)) || a.label.localeCompare(b.label, 'de');
  }
  function rankingDaten() {
    var t = heuteBerlin(), vor7 = ymdPlus(t, -7), vor30 = ymdPlus(t, -30);
    var akt = S.me && Array.isArray(S.me.verkaeufer_aktiv) ? S.me.verkaeufer_aktiv.slice() : [];
    var gr = {}, reihenfolge = [];
    function gruppe(label) {
      var k = kz(label);
      if (!gr[k]) { gr[k] = neueGruppe(k, label); reihenfolge.push(k); }
      return gr[k];
    }
    akt.forEach(gruppe);
    var rest = neueGruppe('', 'nicht zugeteilt / sonstige');
    (S.alle || []).forEach(function (z) {
      var g = zugeteilt(z) ? gruppe(z.verkaeufer) : rest;
      if (SF.offen(z, t)) {
        g.offen++;
        if (z.wiedervorlage === t) g.heute++;                         // wie die „heute“-Marke in der Liste (wvMarke)
        if (SF.ueber(z, t)) g.ueber++;
        var ref = z.letzter_kontakt || z.anfrage;                     // ohne Kontakt: seit der Anfrage
        if (ref && ref < vor7 && !istRuhend(z)) g.ohne7++;            // Ruhende zählen nicht als „ohne Kontakt“
      }
      if (z.letzter_kontakt === t) g.kontaktHeute++;
      if (z.anfrage && z.anfrage >= vor30) {                          // Anfragen der letzten 30 Tage
        var rm = reaktionMin(z); if (rm != null) g.rm.push(rm);
        if (z.termin_am) g.termine++;
        if (/^\s*6/.test(String(z.status || ''))) g.verkauft++;
      }
    });
    var liste = reihenfolge.map(function (k) { return gr[k]; });
    liste.concat([rest]).forEach(function (g) { g.median = median(g.rm); });
    liste.sort(rankVergleich);
    return { liste: liste, rest: rest };
  }
  function rankingZeichnen() {
    var body = S.rankBody; if (!body || !S.alle) return;
    var d = rankingDaten(), sel = S.f.felder.verkaeufer || '';
    function zeile(g, platz, istRest) {
      var an = istRest ? sel === KEIN_WERT : kz(sel) === g.key && !!sel;
      var gold = platz === 1 && g.verkauft > 0 && !istRest;           // Gold nur für Platz 1 mit mindestens einem Verkauf
      var knopf = h('button', {
        type: 'button', class: 'linklike', text: g.label, 'aria-pressed': an ? 'true' : 'false',
        title: an ? 'Filter Verk. wieder aufheben' : 'Anfragen von ' + g.label + ' zeigen (Filter Verk.)',
        onclick: function () { verkaeuferFilter(istRest ? KEIN_WERT : g.label); }
      });
      function td(l, text, kl2, titel) { return h('td', { 'data-l': l, class: kl2 || '', text: text, title: titel || '' }); }
      return h('tr', { class: (gold ? 'platz1' : '') + (istRest ? ' rest' : '') },
        h('td', { text: istRest ? '' : String(platz) }),
        h('td', {}, knopf, gold ? ' ' : null, gold ? EG.pill('Platz 1', 'gold') : null),
        td('Offen', String(g.offen)),
        td('Heute fällig', String(g.heute)),
        td('Überfällig', String(g.ueber), g.ueber ? 'warn' : ''),
        td('Über 7 Tage ohne Kontakt', String(g.ohne7), g.ohne7 ? 'warn' : ''),
        td('Heute kontaktiert', String(g.kontaktHeute)),
        td('Reaktion (Median)', g.median != null ? fmtDauer(g.median) : '–', '', g.median != null ? 'Median aus ' + g.rm.length + ' Anfragen der letzten 30 Tage, in Öffnungszeit' : 'keine Daten'),
        td('Termine (30 Tage)', String(g.termine)),
        td('Verkauft (30 Tage)', String(g.verkauft)));
    }
    body.replaceChildren.apply(body, d.liste.map(function (g, i) { return zeile(g, i + 1, false); }).concat([zeile(d.rest, 0, true)]));
  }
  function verkaeuferFilter(wert) {
    if (S.f.felder.verkaeufer && kz(S.f.felder.verkaeufer) === kz(wert)) delete S.f.felder.verkaeufer; else S.f.felder.verkaeufer = wert;
    felderSync(null); zaehlerAktualisieren(); filterGeaendert();
  }
  function rankingBauen() {
    S.rankBody = h('tbody');
    var th = ['', 'Verkäufer', 'Offen', 'Heute fällig', 'Überfällig', 'Über 7 Tage ohne Kontakt', 'Heute kontaktiert', 'Reaktion (Median, 30 Tage)', 'Termine (30 Tage)', 'Verkauft (30 Tage)'];
    var det = h('details', { class: 'ld-rank' },
      h('summary', {}, 'Ranking Verkäufer ', h('span', { class: 'ld-rank-hinweis', text: '– sortiert nach Verkauft, dann Termine, dann schnellster Reaktion (30 Tage); Klick auf einen Namen filtert die Liste' })),
      h('div', { class: 'ld-rank-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, th.map(function (x) { return h('th', { scope: 'col', text: x }); }))), S.rankBody)));
    if (S.rankOffen === null) {
      var gesp = lsGet(LS_RANK);
      S.rankOffen = gesp === null ? !(window.matchMedia && matchMedia('(max-width:899px)').matches) : gesp === '1';
    }
    det.open = S.rankOffen;
    det.addEventListener('toggle', function () {
      if (det.open === S.rankOffen) return;          // das erste „toggle“ kommt vom Aufbau, nicht vom Klick: nichts merken
      S.rankOffen = det.open; lsSet(LS_RANK, det.open ? '1' : '0');
    });
    return det;
  }

  function zeichnen() {
    var root = S.root; if (!root) return;
    var me = S.me, out = [];
    root.classList.add('ld-root');   // am Handy: Spalte mit CSS-order (siehe CSS „Version 2.3“)
    S.fEls = {}; S.kopf = null; S.sammelEl = null; S.rankBody = null; S.resetEl = null; clearTimeout(S.dbT); S.dbT = null;
    if (EG.demo) out.push(EG.banner('Demo: Die Anfragen sind erfunden. Aktionen wirken nur in diesem Fenster.', 'info'));
    if (me && me.testmodus) out.push(EG.banner([h('strong', { text: 'Testmodus' }), ' – nichts wird gespeichert. Kontakt und Neuanlage zeigen nur eine Vorschau.'], 'warn'));
    // Am PC eine Reihe (die beiden Gruppen sind dort display:contents), am Handy „+ Neue Anfrage“ oben, der Rest unter der Liste.
    // „Benachrichtigungen einschalten“ nur am Handy ausgeblendet, sobald ein Gerät angemeldet ist (siehe pushInfo); „Test-Pop-up“ am Handy nur für den Chef.
    var leiste = [
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Aktualisieren', onclick: function () { laden(false); } }),
      h('button', { type: 'button', class: 'btn btn-ghost', id: 'ld-b-push', text: 'Benachrichtigungen einschalten', onclick: function () { pushEinschalten().catch(EG.fehler); } }),
      h('button', { type: 'button', class: 'btn btn-ghost' + (istChef() ? '' : ' ld-m-aus'), id: 'ld-b-test', text: 'Test-Pop-up', onclick: testPopup })];
    if (istChef() && S.alle) {
      var ak = h('button', { type: 'button', class: 'btn btn-ghost ld-auswahlknopf', text: S.waehlen ? 'Auswahl beenden' : 'Auswählen', 'aria-pressed': S.waehlen ? 'true' : 'false',
        title: 'Mehrere Anfragen markieren und gemeinsam einem Verkäufer zuteilen',
        onclick: function () {
          S.waehlen = !S.waehlen; if (!S.waehlen) S.waehl = {};
          ak.textContent = S.waehlen ? 'Auswahl beenden' : 'Auswählen'; ak.setAttribute('aria-pressed', S.waehlen ? 'true' : 'false');
          fuelleZeilen();
        } });
      leiste.push(ak);
    }
    out.push(h('div', { class: 'ld-leiste' },
      h('div', { class: 'ld-leiste-oben' },
        h('button', { type: 'button', class: 'btn btn-primary', text: '+ Neue Anfrage', onclick: dlgNeu }),
        h('button', { type: 'button', class: 'btn btn-ghost', id: 'ld-b-wa', text: 'WhatsApp-Anfrage erfassen', onclick: function () { dlgWhatsapp().catch(EG.fehler); } })),
      h('div', { class: 'ld-leiste-unten' }, leiste)));
    out.push(h('div', { id: 'ld-push-info', class: 'ld-pushinfo' }));

    S.chipEls = [];
    if (!S.alle) {
      S.box = null; S.zahlEl = null; S.hinweisEl = null;
      out.push(h('p', { class: 'muted', text: 'Lade …' }));
    } else {
      out.push(rankingBauen());
      if (istChef()) { S.sammelEl = sammelBauen(); out.push(S.sammelEl); }

      var such = h('input', { type: 'search', id: 'ld-suche', placeholder: 'Suchen in allen Feldern …', 'aria-label': 'Suchen in allen Feldern', autocomplete: 'off', value: S.f.suche });
      such.addEventListener('input', function () { S.f.suche = such.value; zaehlerAktualisieren(); verzoegert(); });
      out.push(h('div', { class: 'ld-suche' }, such));

      var chips = h('div', { class: 'chips' });
      SCHNELL.forEach(function (s) {
        var b = h('button', {
          type: 'button', class: 'chip', 'aria-pressed': S.f.schnell === s[0] ? 'true' : 'false', text: s[1],
          onclick: function () { S.f.schnell = s[0]; S.max = 100; fuelleZeilen(); }
        });
        S.chipEls.push({ el: b, s: s });
        chips.appendChild(b);
      });
      // „Nur meine“ gibt es nur mit Kürzel; gemerkt wird der Schalter im Browser
      if (me && me.kuerzel) {
        chips.appendChild(h('button', {
          type: 'button', class: 'chip', id: 'ld-meine', 'aria-pressed': S.f.nurMeine ? 'true' : 'false', text: 'Nur meine',
          title: 'Zeigt deine und die nicht zugeteilten Anfragen',
          onclick: function () { S.f.nurMeine = !S.f.nurMeine; lsSet(LS_MEINE, S.f.nurMeine ? '1' : '0'); S.max = 100; fuelleZeilen(); }
        }));
      }
      out.push(h('div', { class: 'leiste ld-schnellleiste' }, chips));

      S.kopf = kopfBauen();       // Kopf- und Filterzeile nur hier (nicht in fuelleZeilen): der Eingabefokus bleibt beim Tippen erhalten
      var det = h('details', { class: 'ld-feldfilter' },
        h('summary', {}, 'Filter nach Feldern ', h('span', { class: 'ld-zahl', id: 'ld-f-zahl', text: filterAnzahl() ? String(filterAnzahl()) : '' })),
        h('div', { class: 'ld-felder' }, FELD_FILTER.map(feldFilterEl)));
      det.open = S.f.offen;
      det.addEventListener('toggle', function () { S.f.offen = det.open; });
      out.push(det);

      S.zahlEl = h('span', {});
      S.hinweisEl = h('span', { class: 'ld-hinweis' });
      S.resetEl = h('button', { type: 'button', class: 'linklike', text: 'Filter zurücksetzen', hidden: !filterAktiv(), onclick: function () {
        S.f.schnell = 'heute'; S.f.suche = ''; S.f.felder = {}; S.max = 100; zeichnen();
      } });
      out.push(h('div', { class: 'ld-zaehler' }, S.zahlEl, S.hinweisEl, S.resetEl));
      out.push(S.kopf);
      S.box = h('div', { class: 'ld-tabelle ld-mitkopf', role: 'list' });
      out.push(S.box);
    }
    root.replaceChildren.apply(root, out);
    kopfAnpassen();
    pushInfo();
    if (S.box) fuelleZeilen();
    if (S.alle && S.offenId) zeigeLead(S.offenId);
  }

  /** Eine bestimmte Anfrage aufklappen und hinscrollen (Push-Link, Hinweis). Filter weichen, wenn sie die Anfrage verstecken. */
  function zeigeLead(id) {
    S.offenId = null;
    var z = S.alle.filter(function (x) { return x.id === String(id); })[0];
    if (!z) { ladeEinzelnen(id); return; }
    if (gefiltert().indexOf(z) < 0) { S.f.schnell = 'alle'; S.f.suche = ''; S.f.felder = {}; S.f.nurMeine = false; S.offenId = id; zeichnen(); return; }
    S.auf = z.id;
    S.max = Math.max(S.max, gefiltert().indexOf(z) + 1);
    fuelleZeilen();
    var k = S.box.querySelector('.ld-reihe[data-id="' + z.id + '"]');
    if (k) k.scrollIntoView({ block: 'center' });
  }
  async function ladeEinzelnen(id) {
    try { var r = await api('lead', { id: id }); S.alle.push(r.lead); S.offenId = id; zeichnen(); }
    catch (e) { /* Lead nicht gefunden: kein Eintrag */ }
  }

  /* ====================================================================
     Verkaufsakte anlegen (Status 5)
     ==================================================================== */
  /** Text der Anfrage für die Verkaufsakte: Kontaktverlauf (Anfragetext steht zuerst), höchstens ~500 Zeichen, an einer Wortgrenze gekürzt. */
  function nachrichtKurz(z) {
    var t = String(z.notiz || '').replace(/^BITTE PRÜFEN[^\n]*\n?/, '').replace(/[ \t]+\n/g, '\n').trim();
    if (t.length <= 500) return t;
    var k = t.slice(0, 500), i = k.lastIndexOf(' ');
    return (i > 400 ? k.slice(0, i) : k) + ' …';
  }
  function verkaufsakteAnlegen(z) {
    if (typeof window.VK_AKTE_ANLEGEN !== 'function') { EG.toast('Verkaufs-Reiter noch nicht geladen'); return; }
    var p;
    try {
      p = window.VK_AKTE_ANLEGEN({
        lead_ref: z.id,                              // ID in der Lead Liste (SharePoint)
        kunde_name: vollerName(z),
        kunde_telefon: z.telefon || '',
        kunde_email: z.email || '',
        autrado_nr: z.fahrzeugnr || '',
        interne_nr: '',                              // liefert leads_api nicht; der Verkauf-Reiter ergänzt sie aus der Masterliste
        hersteller: z.hersteller || '',
        modell: z.modell || '',
        verkaeufer: z.verkaeufer || (S.me && S.me.kuerzel) || '',
        herkunft_anfrage: [z.herkunft, z.ueber].filter(Boolean).join(' · '),   // Kanal/Quelle der Anfrage (VA7)
        nachricht: nachrichtKurz(z)                  // Text der Anfrage, gekürzt (VA7)
      });
    } catch (e) { EG.fehler(e); return; }
    if (p && typeof p.then === 'function') p.then(null, EG.fehler);
  }

  /* ====================================================================
     Dialog-Hilfen
     ==================================================================== */
  /** Der „Speichern“-Knopf des zuletzt geöffneten Dialogs (EG.dialog baut das DOM sofort auf). */
  function primaerKnopf() {
    var alle = document.querySelectorAll('.dlg-ueber');
    var d = alle.length ? alle[alle.length - 1] : null;
    return d ? d.querySelector('.dlg-fuss .btn-primary') : null;
  }
  var FELDNAME = {
    Title: 'Nachname', field_1: 'Vorname', field_2: 'Verkäufer', field_3: 'Status', field_4: 'Herkunft', field_5: 'über',
    field_6: 'E-Mail', field_7: 'Telefon', field_8: 'Hersteller', field_9: 'Modell', field_10: 'Typ', field_11: 'Angebots-Nr.',
    field_15: 'Kontaktverlauf',                          // war im Dashboard fälschlich „Kontaktstatus“
    field_19: 'Grund nicht gekauft', Anfragedatum: 'Anfrage Datum', N_x00e4_chsteWiedervorlage: 'Nächster Kontakt',
    LetzterKontakt: 'Letzter Kontakt', Besprochen: 'Besprochen', NaechsterSchritt: 'Wie weiter', TerminAm: 'Termin am',
    ErsteReaktion: 'Erste Reaktion', Inzahlungnahme: 'Inzahlungnahme', Finanzierung: 'Finanzierung'
  };
  var ZEIT_FELDER = { LetzterKontakt: true, TerminAm: true, ErsteReaktion: true };   // Datum mit Uhrzeit
  function vorschauEl(r) {
    var v = r.vorschau; if (!v) return null;
    var liste = h('div', { class: 'ld-vor' });
    Object.keys(v.felder).forEach(function (k) {
      var w = v.felder[k];
      if (w === null || w === undefined || w === '') w = '(leer)';
      else if (k === 'N_x00e4_chsteWiedervorlage' || k === 'Anfragedatum') w = EG.fmtDatum(berlinYmd(w));
      else if (ZEIT_FELDER[k] && w) w = berlinZeit(w);
      else if (typeof w === 'boolean') w = w ? 'Ja' : 'Nein';
      liste.appendChild(h('div', {}, h('b', { text: FELDNAME[k] || k }), ' ', h('span', { text: String(w) })));
    });
    return h('div', {},
      EG.banner('Testmodus – nichts wurde gespeichert. So würde die Liste ' + (v.methode === 'POST' ? 'einen neuen Eintrag bekommen' : 'geändert') + ':', 'ok'),
      liste);
  }

  /* ====================================================================
     Kontakt erfassen
     ==================================================================== */
  /** Vorschlag für den nächsten Kontakt nach schriftlichem Kontakt (vom Server: nachfass_naechster, Tag 3/7/14/30/60/90 ab dem ersten Schreiben).
      Ältere Backend-Version ohne das Feld: heute + 3 Tage. Leer = Serie durch, Ruhend. nr = die wievielte Nachfass-Runde das wäre (0 = unbekannt). */
  function nachfassVorschlag(z, heute) {
    var n = z.nachfass_naechster;
    if (n === undefined || n === null) return { datum: ymdPlus(heute, 3), ruhend: false, nr: 0 };
    var nr = (Number(z.nachfass_anzahl) || 0) + 1;
    if (!n) return { datum: '', ruhend: true, nr: nr };
    return { datum: n < heute ? ymdPlus(heute, 3) : n, ruhend: false, nr: nr };   // Liste war über Nacht offen: Vorschlag nicht in der Vergangenheit
  }
  var KONTAKT_ERG = [['erreicht', 'Gesprochen'], ['nicht_erreicht', 'Nicht erreicht'], ['geschrieben', 'Geschrieben, warte auf Antwort'],
    ['angebot', 'Angebot geschickt'], ['termin', 'Termin'], ['kein_interesse', 'Abschließen']];
  var KONTAKT_KANAL = [['mail', 'Mail'], ['whatsapp', 'WhatsApp']];
  var GRUND_GESPERRT = ['keine rückmeldung', 'kauft später'];   // sind kein Abschluss mehr: Nachfassen läuft weiter

  /** Kontakt erfassen: Ergebnis, was besprochen, wie weiter (Pflicht), nächster Kontakt (Pflicht oder „Ruhend“).
      Bei „Termin“ stattdessen Datum und Uhrzeit des Termins, bei „Abschließen“ der Grund.
      vor (optional): { ergebnis, kanal } belegt das Fenster vor, z. B. nach „Gesendet – eintragen“. Nichts wird ohne Speichern abgeschickt. */
  async function dlgKontakt(z, vor) {
    vor = vor || {};
    var me = S.me, heute = heuteBerlin();
    var grund = ((me.auswahl && me.auswahl.field_19) || []).filter(function (g) { return GRUND_GESPERRT.indexOf(kl(g).trim()) < 0; });
    var folge = Number(z.nicht_erreicht_folge) || 0;   // so oft hintereinander „nicht erreicht“
    var nv = nachfassVorschlag(z, heute);
    var start = KONTAKT_ERG.filter(function (o) { return o[0] === vor.ergebnis; }).length ? vor.ergebnis : 'erreicht';
    var kanal = (vor.kanal === 'mail' || vor.kanal === 'whatsapp') ? vor.kanal : '';
    var wvManuell = false, weiterManuell = false, ruhend = false, fertig = false, ergebnisR = null, ergebnisWert = null, stand = z.geaendert || '';

    // Ergebnis
    var radios = h('div', { class: 'ld-radio' });
    var radioEls = [];
    KONTAKT_ERG.forEach(function (o) {
      var inp = h('input', { type: 'radio', name: 'ld-erg', value: o[0], checked: o[0] === start, onchange: umschalten });
      radioEls.push(inp);
      radios.appendChild(h('label', {}, inp, o[1]));
    });

    // Kanal (nur bei „Geschrieben“, freiwillig; zweiter Klick nimmt die Wahl zurück)
    var kanalKnoepfe = KONTAKT_KANAL.map(function (k) {
      return h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', text: k[1], onclick: function () { kanal = kanal === k[0] ? '' : k[0]; kanalAktualisieren(); } });
    });
    var kanalFeld = h('div', { class: 'feld', role: 'group', 'aria-labelledby': 'ld-k-kanal-l' },
      h('span', { class: 'ld-kl', id: 'ld-k-kanal-l', text: 'Kanal (freiwillig)' }), h('div', { class: 'chips' }, kanalKnoepfe));
    function kanalAktualisieren() {
      kanalKnoepfe.forEach(function (b, i) { b.setAttribute('aria-pressed', kanal === KONTAKT_KANAL[i][0] ? 'true' : 'false'); });
    }

    // Hinweis nach zwei Fehlversuchen (nur ein Hinweis, kein Knopf)
    var vorschlag = EG.banner('Das wäre der ' + (folge + 1) + '. Versuch ohne Erfolg. Vielleicht besser schreiben?', 'warn');
    vorschlag.hidden = true;

    // Termin
    var tDatum = h('input', { type: 'date', id: 'ld-k-tdatum', min: heute });
    var tZeit = h('input', { type: 'time', id: 'ld-k-tzeit' });
    var terminZeile = h('div', { class: 'zeile2' }, EG.feld('Datum des Termins *', tDatum), EG.feld('Uhrzeit *', tZeit));
    terminZeile.hidden = true;

    // Abschließen (Grund; „keine Rückmeldung“ und „kauft später“ gibt es nicht mehr)
    var grundSel = h('select', { id: 'ld-k-grund' }, h('option', { value: '', text: 'bitte wählen' }), grund.map(function (g) { return h('option', { value: g, text: g }); }));
    var grundFeld = EG.feld('Grund nicht gekauft *', grundSel); grundFeld.hidden = true;
    grundSel.addEventListener('change', function () { notizAktualisieren(); });

    // Was wurde besprochen (freiwillig, bei „sonstige Gründe“ Pflicht)
    var notiz = h('textarea', { id: 'ld-k-notiz', style: 'min-height:80px' });
    var notizFeld = EG.feld('Was wurde besprochen? (freiwillig)', notiz);
    var notizLabel = notizFeld.querySelector('label');
    function notizPflicht() { return erg() === 'kein_interesse' && kl(grundSel.value).trim() === 'sonstige gründe'; }
    function notizAktualisieren() {
      var pfl = notizPflicht();
      notizLabel.textContent = 'Was wurde besprochen?' + (pfl ? ' *' : ' (freiwillig)');
      notiz.setAttribute('aria-required', pfl ? 'true' : 'false');
    }

    // Wie weiter (Pflicht): Textfeld plus Schnellknöpfe, ein Knopf füllt das Feld. Vorbelegt, solange nichts von Hand eingegeben wurde.
    var weiter = h('input', { type: 'text', id: 'ld-k-weiter', maxLength: 255, autocomplete: 'off', placeholder: 'oder eigener Text' });
    var weiterKnoepfe = ['Anrufen', 'WhatsApp', 'Mail', 'Angebot', 'Wartet auf Kunde'].map(function (w) {
      return h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', text: w, onclick: function () { weiter.value = w; weiterManuell = true; weiterAktualisieren(); } });
    });
    var weiterFeld = h('div', { class: 'feld' }, h('label', { for: 'ld-k-weiter', text: 'Wie weiter *' }), weiter, h('div', { class: 'chips ld-schnell' }, weiterKnoepfe));
    function weiterAktualisieren() {
      weiterKnoepfe.forEach(function (b) { b.setAttribute('aria-pressed', b.textContent === weiter.value.trim() ? 'true' : 'false'); });
    }
    weiter.addEventListener('input', function () { weiterManuell = true; weiterAktualisieren(); });
    function weiterVorgabe(e) { return e === 'nicht_erreicht' ? 'Anrufen' : ((e === 'geschrieben' || e === 'angebot') ? 'Wartet auf Kunde' : ''); }

    // Nächster Kontakt: nach Schreiben der Vorschlag vom Server (oder Ruhend), nicht erreicht +1, sonst +2 Werktage, bis von Hand gewählt
    var wvInp = h('input', { type: 'date', id: 'ld-k-wv', min: heute, value: '' });
    var wvHinweis = h('div', { class: 'feld-hinweis' });
    var wvVorschlag = h('div', { class: 'feld-hinweis', style: 'font-weight:600' });
    var WV = [['Morgen', EG.plusWerktage(heute, 1)], ['2 Tage', EG.plusWerktage(heute, 2)], ['1 Woche', ymdPlus(heute, 7)]];
    var wvKnoepfe = WV.map(function (w) {
      return h('button', {
        type: 'button', class: 'chip', 'aria-pressed': 'false', text: w[0], title: wochentag(w[1]) + ', ' + EG.fmtDatum(w[1]),
        onclick: function () { wvInp.value = w[1]; ruhend = false; wvManuell = true; wvAktualisieren(); }
      });
    });
    var ruhKnopf = h('button', {
      type: 'button', class: 'chip', 'aria-pressed': 'false', text: 'Ruhend',
      title: 'Kein Nachfassen mehr von uns aus: die Anfrage bleibt offen, hat aber keinen nächsten Kontakt.',
      onclick: function () {
        ruhend = !ruhend; wvManuell = true;
        if (ruhend) wvInp.value = '';
        else { var v = wvVorgabe(erg()); wvInp.value = v.datum || ymdPlus(heute, 3); }
        wvAktualisieren();
      }
    });
    var wvFeld = h('div', { class: 'feld' }, h('label', { for: 'ld-k-wv', text: 'Nächster Kontakt *' }), wvInp, wvVorschlag, wvHinweis, h('div', { class: 'chips ld-schnell' }, wvKnoepfe, ruhKnopf));
    function wvVorgabe(e) {
      if (e === 'geschrieben' || e === 'angebot') return { datum: nv.datum, ruhend: nv.ruhend };
      return { datum: EG.plusWerktage(heute, e === 'nicht_erreicht' ? 1 : 2), ruhend: false };
    }
    function wvAktualisieren() {
      var e = erg(), weiterfuehrend = e !== 'termin' && e !== 'kein_interesse';
      wvKnoepfe.forEach(function (b, i) { b.setAttribute('aria-pressed', !ruhend && WV[i][1] === wvInp.value ? 'true' : 'false'); });
      ruhKnopf.setAttribute('aria-pressed', ruhend ? 'true' : 'false');
      wvHinweis.textContent = ruhend ? 'Ruhend: kein Nachfassen mehr von uns aus. Die Anfrage bleibt offen.'
        : (wvInp.value ? wochentag(wvInp.value) + ', ' + EG.fmtDatum(wvInp.value) : 'Bitte ein Datum wählen oder „Ruhend“.');
      weiterFeld.hidden = !weiterfuehrend || ruhend;   // bei Ruhend setzt das Backend „Ruhend“ als Wie weiter
      wvFeld.hidden = !weiterfuehrend;
    }
    function wvEingabe() { ruhend = false; wvManuell = true; wvAktualisieren(); }
    wvInp.addEventListener('input', wvEingabe);
    wvInp.addEventListener('change', wvEingabe);

    var uebern = null, uebernZeile;
    if (me.kuerzel) {
      uebern = h('input', { type: 'checkbox', id: 'ld-k-uebern', checked: !zugeteilt(z) });
      uebernZeile = h('label', { class: 'ld-check' }, uebern, 'Lead übernehmen (Verkäufer = ' + me.kuerzel + ')');
    } else {
      uebernZeile = h('p', { class: 'feld-hinweis', style: 'margin-bottom:14px', text: 'Für dein Konto ist noch kein Kürzel hinterlegt – „übernehmen“ ist deaktiviert.' });
    }
    var meld = h('div', {});

    function erg() { var c = radioEls.filter(function (r) { return r.checked; })[0]; return c ? c.value : 'erreicht'; }
    function umschalten() {
      var e = erg(), schriftlich = e === 'geschrieben' || e === 'angebot';
      radioEls.forEach(function (r) { r.parentNode.classList.toggle('an', r.checked); });
      vorschlag.hidden = !(e === 'nicht_erreicht' && folge >= 2);
      terminZeile.hidden = e !== 'termin';
      grundFeld.hidden = e !== 'kein_interesse';
      kanalFeld.hidden = e !== 'geschrieben';
      notizAktualisieren();
      if (!weiterManuell) weiter.value = weiterVorgabe(e);   // Handeingaben bleiben stehen
      weiterAktualisieren();
      if (!wvManuell) { var v = wvVorgabe(e); wvInp.value = v.datum; ruhend = v.ruhend; }
      wvVorschlag.textContent = !schriftlich ? '' : (nv.nr ? (nv.ruhend ? 'Vorschlag: Ruhend (kein weiterer Nachfass-Termin).' : 'Vorschlag: Nachfassen Nr. ' + nv.nr) : 'Vorschlag: in 3 Tagen nachfassen.');
      wvVorschlag.hidden = !wvVorschlag.textContent;
      wvAktualisieren();
    }
    kanalAktualisieren();
    umschalten();

    var inhalt = h('div', {},
      h('p', { style: 'margin:0 0 10px;font-size:15px', text: (vollerName(z) || '(ohne Name)') + ' · ' + (z.status || 'ohne Status') }),
      radios, vorschlag, terminZeile, grundFeld, kanalFeld, notizFeld, weiterFeld, wvFeld, uebernZeile, meld);

    var prim = null;
    var p = EG.dialog({
      titel: 'Kontakt erfassen', inhalt: inhalt,
      knoepfe: [
        { text: 'Schließen', art: 'ghost', wert: null },
        {
          text: 'Speichern', art: 'primary', wert: 'ok',
          aktion: async function () {
            if (fertig) return true;
            var e = erg(), terminAm = '';
            if (e === 'termin') {
              if (!tDatum.value || !tZeit.value) { (tDatum.value ? tZeit : tDatum).focus(); return 'Bitte Datum und Uhrzeit des Termins eintragen.'; }
              terminAm = tDatum.value + 'T' + tZeit.value.slice(0, 5);
              if (terminAm < jetztBerlin()) { tDatum.focus(); return 'Der Termin liegt in der Vergangenheit. Bitte Datum und Uhrzeit prüfen.'; }
            } else if (e === 'kein_interesse') {
              if (!grundSel.value) { grundSel.focus(); return 'Bitte den Grund wählen.'; }
              if (notizPflicht() && !notiz.value.trim()) { notiz.focus(); return 'Bei „sonstige Gründe“ bitte kurz schreiben, warum.'; }
            } else {
              if (!ruhend && !weiter.value.trim()) { weiter.focus(); return 'Bitte eintragen, wie es weiter geht: einen Knopf antippen oder eigenen Text schreiben.'; }
              if (!ruhend && !wvInp.value) { wvInp.focus(); return 'Bitte den nächsten Kontakt eintragen: Datum wählen, Morgen, 2 Tage oder 1 Woche antippen, oder „Ruhend“ wählen.'; }
              if (!ruhend && wvInp.value < heute) { wvInp.focus(); return 'Der nächste Kontakt liegt in der Vergangenheit. Bitte ein Datum ab heute wählen.'; }
            }
            var daten = { id: z.id, ergebnis: e, notiz: notiz.value, grund: e === 'kein_interesse' ? grundSel.value : '', uebernehmen: !!(uebern && uebern.checked) };
            if (stand) daten.stand = stand;   // Konfliktschutz
            if (e === 'termin') { daten.schritt = 'Termin'; daten.termin_am = terminAm; daten.wiedervorlage = tDatum.value; }
            else if (e === 'kein_interesse') { daten.schritt = ''; daten.wiedervorlage = ''; }
            else if (ruhend) daten.ruhend = true;   // ohne Datum und ohne „schritt“: das Backend setzt „Ruhend“
            else { daten.schritt = weiter.value.trim(); daten.wiedervorlage = wvInp.value; }
            if (e === 'geschrieben' && kanal) daten.kanal = kanal;
            meld.replaceChildren();
            var r;
            try { r = await api('kontakt', daten); }
            catch (err) {
              if (err.konflikt) {   // Eingaben bleiben stehen; Liste neu laden, Stand für das erneute Speichern übernehmen
                meld.appendChild(EG.banner(err.message, 'warn'));
                var neuStand = await listeNeuHolen(z.id); if (neuStand) stand = neuStand;
              } else meld.appendChild(EG.banner(err.message, 'fehler'));
              return false;
            }
            if (r.trocken) {
              var vo = vorschauEl(r); if (vo) meld.appendChild(vo);
              fertig = true; if (prim) prim.textContent = 'Fertig';
              return false;
            }
            ergebnisR = r; ergebnisWert = e;
            return true;
          }
        }
      ]
    });
    prim = primaerKnopf();
    await p;
    if (!ergebnisR && !S.box && S.alle && S.root && S.root.offsetParent !== null && !document.querySelector('.dlg-ueber')) zeichnen();   // Liste nachholen, falls der Dialog schon beim Start offen war
    if (ergebnisR) {
      EG.toast('Kontakt gespeichert', 'ok');
      zeileUebernehmen(ergebnisR.lead);   // nur die Zeile; ohne lead (älteres Backend): volles Neuladen
      if (ergebnisWert === 'termin') {
        var ja = await EG.bestaetigen('Termin ist eingetragen. Soll jetzt die Verkaufsakte angelegt werden?', { titel: 'Verkaufsakte anlegen?', ja: 'Verkaufsakte anlegen', nein: 'Später' });
        if (ja) verkaufsakteAnlegen(z);
        zeichnen();
      }
    }
  }

  /* ====================================================================
     Neue Anfrage
     ==================================================================== */
  async function dlgNeu() {
    var A = S.me.auswahl || {};
    function auswahlFeld(id, liste, vorgabe) {
      var l = liste || [];
      var s = h('select', { id: id }, l.map(function (v) { return h('option', { value: v, text: v }); }));
      if (l.indexOf(vorgabe) >= 0) s.value = vorgabe;
      return s;
    }
    var name = h('input', { type: 'text', id: 'ld-n-name', autocomplete: 'off' });
    var vor = h('input', { type: 'text', id: 'ld-n-vor', autocomplete: 'off' });
    var tel = h('input', { type: 'text', id: 'ld-n-tel', inputMode: 'tel', autocomplete: 'off' });
    var mail = h('input', { type: 'email', id: 'ld-n-mail', autocomplete: 'off' });
    var nr = h('input', { type: 'text', id: 'ld-n-nr', inputMode: 'numeric', autocomplete: 'off' });
    var herk = auswahlFeld('ld-n-herk', A.field_4, 'Showroom');
    var ueber = auswahlFeld('ld-n-ueber', A.field_5, 'Telefon');
    var notiz = h('textarea', { id: 'ld-n-notiz' });
    var meld = h('div', {});
    var fertig = false, angelegt = null, prim = null;

    var p = EG.dialog({
      titel: 'Neue Anfrage erfassen',
      inhalt: h('div', {},
        EG.feld('Nachname *', name), EG.feld('Vorname', vor), EG.feld('Telefon', tel), EG.feld('E-Mail', mail),
        EG.feld('Fahrzeug-Nr. (6-stellig)', nr), EG.feld('Herkunft', herk), EG.feld('Über', ueber), EG.feld('Notiz', notiz), meld),
      knoepfe: [
        { text: 'Schließen', art: 'ghost', wert: null },
        {
          text: 'Anlegen', art: 'primary', wert: 'ok',
          aktion: async function () {
            if (fertig) return true;
            if (!name.value.trim()) return 'Bitte den Nachnamen eintragen.';
            meld.replaceChildren();
            var r;
            try {
              r = await api('neu', {
                name: name.value, vorname: vor.value, telefon: tel.value, email: mail.value,
                fahrzeugnr: nr.value, herkunft: herk.value, ueber: ueber.value, notiz: notiz.value
              });
            } catch (err) { meld.appendChild(EG.banner(err.message, 'fehler')); return false; }
            var zus = [];
            if (r.dublette) zus.push(EG.banner('Dublette: gleiche Fahrzeug-Nr. und E-Mail in den letzten 30 Tagen – die Notiz wird im vorhandenen Eintrag ergänzt, es entsteht kein neuer.', 'ok'));
            if (r.weitere_zum_fahrzeug) zus.push(h('p', { class: 'ld-zeile', text: 'Hinweis: ' + r.weitere_zum_fahrzeug + ' weitere Anfrage(n) zu diesem Fahrzeug in den letzten 30 Tagen.' }));
            if (r.hinweis === 'fahrzeug_nicht_in_masterliste') zus.push(h('p', { class: 'ld-zeile', text: 'Fahrzeug-Nr. nicht in der Masterliste gefunden – Hersteller und Modell bleiben leer.' }));
            if (r.trocken) {
              meld.appendChild(h('div', {}, zus, vorschauEl(r) || ''));
              fertig = true; if (prim) prim.textContent = 'Fertig';
              return false;
            }
            angelegt = r;
            return true;
          }
        }
      ]
    });
    prim = primaerKnopf();
    await p;
    if (angelegt) {
      EG.toast(angelegt.dublette ? 'Dublette: Notiz im vorhandenen Eintrag ergänzt' : 'Anfrage angelegt', 'ok');
      laden(false);
    }
  }

  /* ====================================================================
     Paket WÜ: WhatsApp-Anfrage erfassen
     Der Verkäufer fügt den kopierten Chat ein, „Lesen“ (leads_api whatsapp_lesen, schreibt nichts) füllt Name, Telefon, Fahrzeug-Nr. und Text vor,
     jedes Feld mit Kennzeichen erkannt / bitte prüfen / fehlt. Gibt es nur einen Absender oder mehrere mögliche Kunden, muss der Verkäufer zuerst wählen,
     wer der Kunde ist („Wer ist der Kunde?“). Erst „Anfrage anlegen“ (whatsapp_anlegen) schreibt. Doppelte Anfragen: mit Fahrzeug-Nr. gleiches Fahrzeug und
     gleiche Telefonnummer in 30 Tagen (der Text wird dort ergänzt); ohne Fahrzeug-Nr. eine Warnung mit den Anfragen gleicher Telefonnummer
     (zur Anfrage springen, Text dort ergänzen oder trotzdem neu anlegen). Fremdtext (Chat, Namen) nur per value/textContent.
     ==================================================================== */
  var WA_MAX = 8000;
  var WA_MARKE = { sicher: ['erkannt', 'gruen'], unsicher: ['bitte prüfen', 'gold'], fehlt: ['fehlt', 'rot'], hand: ['von dir geändert', 'grau'], alt: ['veraltet', 'grau'] };
  async function dlgWhatsapp() {
    var A = S.me.auswahl || {}, herkListe = A.field_4 || [];
    var text = h('textarea', { id: 'ld-w-text', rows: 7, autocomplete: 'off', placeholder: 'Hier den kopierten WhatsApp-Chat einfügen …', 'aria-describedby': 'ld-w-zahl' });
    var zahl = h('div', { id: 'ld-w-zahl', class: 'feld-hinweis', 'aria-live': 'polite' });
    var lesenKnopf = h('button', { type: 'button', class: 'btn btn-primary', id: 'ld-w-lesen', text: 'Lesen' });
    var meld = h('div', { 'aria-live': 'polite' });
    var absSel = h('select', { id: 'ld-w-abs' });
    var absFeld = EG.feld('Wer ist der Kunde?', absSel, 'Wähle den Kunden aus (oder, wer von euch das Autohaus ist). Erst dann kann die Anfrage angelegt werden.'); absFeld.hidden = true;
    var vor = h('input', { type: 'text', id: 'ld-w-vor', autocomplete: 'off', 'aria-label': 'Vorname', placeholder: 'Vorname' });
    var nach = h('input', { type: 'text', id: 'ld-w-nach', autocomplete: 'off', 'aria-label': 'Nachname', placeholder: 'Nachname *' });
    var tel = h('input', { type: 'text', id: 'ld-w-tel', inputMode: 'tel', autocomplete: 'off' });
    var nr = h('input', { type: 'text', id: 'ld-w-nr', inputMode: 'numeric', autocomplete: 'off' });
    var herk = h('select', { id: 'ld-w-herk' }, herkListe.map(function (v) { return h('option', { value: v, text: v }); }));
    herk.value = herkListe.indexOf('sonstige') >= 0 ? 'sonstige' : (herkListe[0] || '');
    var kt = h('textarea', { id: 'ld-w-kt', rows: 5, autocomplete: 'off' });
    var datumEl = h('p', { class: 'ld-zeile muted' });
    var hinweisBox = h('div', {});
    var veraltetBox = h('div', { 'aria-live': 'polite' });
    var dubBox = h('div', { 'aria-live': 'polite' });
    var marken = {}, fertig = false, angelegt = null, springen = null, prim = null, zu = null, ueber = null;
    var st = { gelesen: false, erkannt: null, dub: null, treffer: [], seq: 0, veraltet: false, sendet: false, erzwungen: false, bearbeitet: false, hand: {} };
    // Format nicht erkannt: der Verkäufer muss bestätigen, dass er alle Felder von Hand geprüft hat (sonst lehnt der Server das Anlegen ab)
    var fmtCb = h('input', { type: 'checkbox', id: 'ld-w-fmt' });
    var fmtBox = h('div', { class: 'ld-w-fmt' }, h('label', { for: 'ld-w-fmt' }, fmtCb, ' Ich habe alle Felder von Hand geprüft.')); fmtBox.hidden = true;
    var neuFuellen = h('button', { type: 'button', class: 'btn btn-ghost', id: 'ld-w-neu', text: 'Neu aus dem Chat füllen' }); neuFuellen.hidden = true;

    function markeSetzen(key, art) {
      var m = marken[key], d = WA_MARKE[art] || WA_MARKE.fehlt;
      m.className = 'pill ld-w-marke ' + d[1]; m.textContent = d[0];
    }
    function feldMarke(key, label, ctrl) {
      var m = h('span', { class: 'pill ld-w-marke' }); marken[key] = m;
      return h('div', { class: 'feld' }, h('label', { for: ctrl.id || (ctrl.firstChild && ctrl.firstChild.id) }, label, ' ', m), ctrl);
    }
    function handMarke(key, felder) {
      felder.forEach(function (f) { f.addEventListener('input', function () {
        st.bearbeitet = true; st.hand[key] = true; neuFuellen.hidden = !st.gelesen;
        markeSetzen(key, felder.some(function (g) { return g.value.trim(); }) ? 'hand' : 'fehlt');
      }); });
    }
    var nameFeld = feldMarke('name', 'Name *', h('div', { class: 'ld-w-zeile' }, vor, nach));
    nameFeld.querySelector('label').setAttribute('for', 'ld-w-nach');
    var telHinweis = h('div', { class: 'feld-hinweis' }), telFeld = feldMarke('telefon', 'Telefon *', tel); telFeld.appendChild(telHinweis);
    var nrHinweis = h('div', { class: 'feld-hinweis' }), nrFeld = feldMarke('fahrzeugnr', 'Fahrzeug-Nr. (6-stellig)', nr); nrFeld.appendChild(nrHinweis);
    var ktFeld = feldMarke('text', 'Chat für den Verlauf *', kt);
    handMarke('name', [vor, nach]); handMarke('telefon', [tel]); handMarke('fahrzeugnr', [nr]); handMarke('text', [kt]);
    var form = h('div', { class: 'ld-w-form' }, absFeld, h('div', { class: 'ld-w-neu' }, neuFuellen), nameFeld, telFeld, nrFeld, EG.feld('Herkunft', herk), ktFeld, datumEl, hinweisBox, fmtBox, dubBox);
    form.hidden = true;
    herk.addEventListener('change', function () { st.bearbeitet = true; });

    function zaehlerZeigen() {
      var n = text.value.length;
      zahl.textContent = n > WA_MAX ? 'Der Text ist zu lang (' + n + ' von ' + WA_MAX + ' Zeichen). Bitte nur den Anfang des Chats einfügen.' : (n ? n + ' von ' + WA_MAX + ' Zeichen' : '');
      zahl.classList.toggle('ld-w-zu-lang', n > WA_MAX);
    }
    // Chat geändert: die gelesenen Felder sind veraltet, „Anfrage anlegen“ verlangt erneutes Lesen
    text.addEventListener('input', function () {
      zaehlerZeigen();
      if (st.gelesen && !st.veraltet) {
        st.veraltet = true;
        form.classList.add('ld-w-veraltet');
        Object.keys(marken).forEach(function (k) { markeSetzen(k, 'alt'); });
        veraltetBox.replaceChildren(EG.banner('Der Chat wurde geändert. Bitte noch einmal „Lesen“ drücken, bevor du die Anfrage anlegst.', 'warn'));
      }
    });
    function formLeeren() {
      st.gelesen = false; st.erkannt = null; st.veraltet = false; st.dub = null; st.treffer = []; st.bearbeitet = false; st.hand = {};
      fmtCb.checked = false; fmtBox.hidden = true; neuFuellen.hidden = true;
      [vor, nach, tel, nr, kt].forEach(function (f) { f.value = ''; });
      form.hidden = true; form.classList.remove('ld-w-veraltet'); absFeld.hidden = true; absSel.replaceChildren();
      dubBox.replaceChildren(); hinweisBox.replaceChildren(); veraltetBox.replaceChildren(); telHinweis.replaceChildren(); nrHinweis.replaceChildren(); datumEl.textContent = '';
      herk.value = herkListe.indexOf('sonstige') >= 0 ? 'sonstige' : (herkListe[0] || '');
      primTexte();
    }

    function primTexte() {
      if (!prim) return;
      prim.textContent = fertig ? 'Fertig' : (st.dub || st.treffer.length ? 'Text dort ergänzen' : 'Anfrage anlegen');
      prim.disabled = !st.gelesen && !fertig;
    }
    function trefferZeile(t) {
      var wer = [t.vorname, t.name].filter(Boolean).join(' ') || 'Kunde';
      var fz = [t.hersteller, t.modell].filter(Boolean).join(' ') || (t.fahrzeugnr ? 'Nr. ' + t.fahrzeugnr : 'ohne Fahrzeug');
      return wer + ' · ' + fz + ' · ' + (t.status || '') + (t.anfrage ? ' · angefragt am ' + EG.fmtDatum(t.anfrage) : '');
    }
    function dubAnzeigen(d) {
      dubBox.replaceChildren(); st.dub = null; st.treffer = [];
      if (d && d.gefunden && d.vorhanden) {
        var v = d.vorhanden; st.dub = v;
        dubBox.appendChild(EG.banner([h('strong', { text: 'Doppelte Anfrage erkannt. ' }),
          'Zu diesem Fahrzeug gibt es schon eine Anfrage dieses Kunden (' + trefferZeile(v) + '). Beim Anlegen wird der Text dort ergänzt, es entsteht keine zweite Anfrage.',
          h('div', { style: 'margin-top:8px' }, h('button', { type: 'button', class: 'btn btn-ghost', text: 'Zur vorhandenen Anfrage', onclick: function () { schliessen(v.id); } }))], 'warn'));
      } else if (d && d.telefon_treffer && d.telefon_treffer.length) {
        st.treffer = d.telefon_treffer;
        var liste = h('ul', { class: 'ld-w-treffer' });
        d.telefon_treffer.forEach(function (t) {
          liste.appendChild(h('li', {}, h('div', { text: trefferZeile(t) }),
            h('div', { class: 'ld-w-treffer-knoepfe' },
              h('button', { type: 'button', class: 'btn btn-ghost', text: 'Zur vorhandenen Anfrage', onclick: function () { schliessen(t.id); } }),
              h('button', { type: 'button', class: 'btn btn-ghost', text: 'Text dort ergänzen', onclick: function () { senden({ ergaenzen_id: t.id }, true); } }))));
        });
        dubBox.appendChild(EG.banner([h('strong', { text: 'Von diesem Kunden gibt es schon eine Anfrage. ' }),
          'Gleiche Telefonnummer in den letzten 30 Tagen, aber ohne Fahrzeug-Nr. kann nicht sicher gesagt werden, ob es dieselbe Anfrage ist. Prüfe die Anfrage(n) und wähle:', liste,
          h('p', { class: 'ld-zeile', text: 'Hauptknopf unten: den Text bei der neuesten Anfrage ergänzen (' + trefferZeile(d.telefon_treffer[0]) + '). Ist es eine neue Anfrage, wähle „Trotzdem neu anlegen“.' }),
          h('div', { style: 'margin-top:8px' }, h('button', { type: 'button', class: 'btn btn-ghost', id: 'ld-w-trotzdem', text: 'Trotzdem neu anlegen', onclick: function () { senden({ trotzdem_neu: true }, true); } }))], 'warn'));
      } else if (d && d.geprueft === false && d.grund) {
        dubBox.appendChild(h('p', { class: 'ld-zeile muted', text: 'Keine Prüfung auf doppelte Anfragen: ' + d.grund }));
      } else if (d && d.geprueft) {
        dubBox.appendChild(h('p', { class: 'ld-zeile muted', text: 'Keine doppelte Anfrage gefunden.' + (d.weitere_zum_fahrzeug ? ' ' + d.weitere_zum_fahrzeug + ' weitere Anfrage(n) zu diesem Fahrzeug in den letzten 30 Tagen.' : '') }));
      }
      primTexte();
    }
    function wahlWert() {
      var v = absSel.value || '';
      return { kunde: v.slice(0, 2) === 'k|' ? v.slice(2) : undefined, eigener: v.slice(0, 2) === 'e|' ? v.slice(2) : undefined };
    }
    function lesenAufruf(extra) {
      var t = text.value;
      if (!t.trim()) return Promise.reject(new Error('Bitte zuerst den kopierten WhatsApp-Chat einfügen.'));
      if (t.length > WA_MAX) return Promise.reject(new Error('Der Text ist zu lang (mehr als ' + WA_MAX + ' Zeichen). Bitte nur den Anfang des Chats einfügen, in dem der Kunde seine Anfrage stellt.'));
      var w = wahlWert();
      return api('whatsapp_lesen', Object.assign({ text: t, kunde_absender: w.kunde, eigener_absender: w.eigener }, extra || {}));
    }
    function kandidaten(box, liste, ziel, dubNeuNach) {
      box.replaceChildren();
      if (!liste || !liste.length) return;
      box.appendChild(document.createTextNode('Zur Auswahl: '));
      liste.forEach(function (k) {
        box.appendChild(h('button', { type: 'button', class: 'btn btn-ghost ld-w-kand', text: k, onclick: function () {
          ziel.value = k; ziel.dispatchEvent(new Event('input')); st.bearbeitet = true; if (dubNeuNach) dubNeu();
        } }));
      });
    }
    /** ueberschreiben = true: alles neu aus dem Chat füllen. false (Wechsel bei „Wer ist der Kunde?“): von dir geänderte Felder behalten ihren Wert und bekommen den Hinweis „von dir geändert“. */
    function fuellen(r, ueberschreiben) {
      var e = r.erkannt; st.erkannt = e; st.gelesen = true; st.veraltet = false;
      form.classList.remove('ld-w-veraltet'); veraltetBox.replaceChildren();
      // Solange die Auswahl offen ist, zeigt kein Feld „erkannt“ (auch wenn ein älterer Server etwas anderes meldet)
      var sich = function (x) { return e.auswahl_noetig && x === 'sicher' ? 'unsicher' : x; };
      var setze = function (key, felder, werte, art) {
        if (!ueberschreiben && st.hand[key]) { markeSetzen(key, 'hand'); return; }
        felder.forEach(function (f, i) { f.value = werte[i]; }); st.hand[key] = false; markeSetzen(key, sich(art));
      };
      setze('name', [vor, nach], [e.vorname || '', e.nachname || ''], e.sicherheit.name); setze('telefon', [tel], [e.telefon || ''], e.sicherheit.telefon);
      setze('fahrzeugnr', [nr], [e.fahrzeugnr || ''], e.sicherheit.fahrzeugnr); setze('text', [kt], [e.chat_text || ''], e.sicherheit.text);
      st.bearbeitet = Object.keys(st.hand).some(function (k) { return st.hand[k]; });
      neuFuellen.hidden = !st.bearbeitet;
      fmtBox.hidden = !e.kopf_unerkannt; if (!e.kopf_unerkannt) fmtCb.checked = false;
      kandidaten(telHinweis, e.telefon_kandidaten, tel, true);
      nrHinweis.replaceChildren();
      if (e.fahrzeugnr_kandidaten && e.fahrzeugnr_kandidaten.length) {
        nrHinweis.appendChild(document.createTextNode('Mehrere Nummern gefunden. '));
        var b2 = h('span', {}); nrHinweis.appendChild(b2); kandidaten(b2, e.fahrzeugnr_kandidaten, nr, true);
      }
      datumEl.textContent = e.datum ? 'Erste Nachricht des Kunden: ' + EG.fmtDatum(e.datum) + (e.uhrzeit ? ', ' + e.uhrzeit + ' Uhr' : '') : 'Datum der ersten Nachricht nicht erkannt. Die Anfrage bekommt das heutige Datum.';
      hinweisBox.replaceChildren();
      (e.hinweise || []).forEach(function (t) {
        hinweisBox.appendChild(e.kopf_unerkannt && t.indexOf('Format des Chats wurde nicht erkannt') >= 0 ? EG.banner(t, 'warn') : h('p', { class: 'ld-zeile', text: t }));
      });
      if (e.autohaus_antworten) hinweisBox.appendChild(h('p', { class: 'ld-zeile', text: 'Im Chat stehen schon Antworten von uns. Bitte nach dem Anlegen „Kontakt erfassen“, damit Zählung und Wiedervorlage stimmen.' }));
      if (e.chat_gekuerzt) hinweisBox.appendChild(h('p', { class: 'ld-zeile', text: 'Chat gekürzt: Anfang und neueste Nachrichten bleiben, die Mitte ist durch „[… gekürzt …]“ ersetzt (höchstens 4.000 Zeichen im Verlauf).' }));
      // Wer ist der Kunde? Bei einem einzigen Absender, nur eigenen Absendern oder mehreren möglichen Kunden muss gewählt werden
      var abs = e.absender || [], gewaehlt = absSel.value;
      if (abs.length >= 1 && (abs.length >= 2 || e.auswahl_noetig || gewaehlt)) {
        absSel.replaceChildren(h('option', { value: '', text: 'Bitte wählen …' }));
        abs.forEach(function (a) {
          absSel.appendChild(h('option', { value: 'k|' + a.name, text: a.name + ' ist der Kunde' }));
          absSel.appendChild(h('option', { value: 'e|' + a.name, text: a.name + ' bin ich / ist das Autohaus' }));
        });
        var vorgabe = '';
        if (gewaehlt && Array.prototype.some.call(absSel.options, function (o) { return o.value === gewaehlt; })) vorgabe = gewaehlt;
        else if (!e.auswahl_noetig) { var k = abs.filter(function (a) { return a.kunde; })[0]; if (k) vorgabe = 'k|' + k.name; }
        absSel.value = vorgabe;
        absFeld.hidden = false;
      } else { absFeld.hidden = true; absSel.replaceChildren(); }
      st.wahlOffen = !!e.auswahl_noetig;
      form.hidden = false;
      dubAnzeigen(r.dublette);
    }
    async function lesen(ueberschreiben) {
      ueberschreiben = ueberschreiben !== false;
      meld.replaceChildren();
      if (!text.value.trim()) { formLeeren(); meld.appendChild(EG.banner('Bitte zuerst den kopierten WhatsApp-Chat einfügen.', 'fehler')); text.focus(); return; }
      lesenKnopf.disabled = true;
      try { fuellen(await lesenAufruf(), ueberschreiben); }
      catch (err) { meld.appendChild(EG.banner(err.message, 'fehler')); }
      lesenKnopf.disabled = false;
    }
    lesenKnopf.addEventListener('click', function () { lesen(true); });
    neuFuellen.addEventListener('click', function () { lesen(true); });
    text.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); lesen(true); } });
    absSel.addEventListener('change', function () { if (absSel.value) lesen(false); else st.wahlOffen = true; });
    // Nummer oder Telefon geändert: nur die Prüfung auf doppelte Anfragen neu machen (die Felder bleiben, wie du sie eingetragen hast)
    function dubNeu() {
      if (!st.gelesen || fertig || st.veraltet) return;
      var n = ++st.seq;
      lesenAufruf({ fahrzeugnr: nr.value.trim(), telefon: tel.value.trim() }).then(function (r) { if (n === st.seq) dubAnzeigen(r.dublette); })
        .catch(function (err) { if (n === st.seq) { dubBox.replaceChildren(h('p', { class: 'ld-zeile muted', text: 'Prüfung auf doppelte Anfragen gerade nicht möglich: ' + err.message })); st.dub = null; st.treffer = []; primTexte(); } });
    }
    nr.addEventListener('change', dubNeu); tel.addEventListener('change', dubNeu);

    /** Anlegen/Ergänzen. extra: { trotzdem_neu } oder { ergaenzen_id }. Rückgabe true = gespeichert (oder Probelauf angezeigt: false, dann bleibt der Dialog offen). */
    async function senden(extra, danachSchliessen) {
      if (fertig || st.sendet) return fertig;
      var f = pruefenVorSenden(); if (f) { EG.toast(f, 'fehler'); return false; }
      meld.replaceChildren(); st.sendet = true; prim.disabled = true;
      var r, e = st.erkannt || {}, w = wahlWert();
      try {
        r = await api('whatsapp_anlegen', Object.assign({
          text: text.value, kunde_absender: w.kunde, eigener_absender: w.eigener, vorname: vor.value, nachname: nach.value, telefon: tel.value, fahrzeugnr: nr.value.trim(),
          herkunft: herk.value, chat_text: kt.value, format_bestaetigt: !!(st.erkannt && st.erkannt.kopf_unerkannt && fmtCb.checked)
        }, extra || {}));
      } catch (err) {
        st.sendet = false; prim.disabled = false;
        meld.appendChild(EG.banner(err.message, 'fehler'));
        if (err.status === 409 && !err.konflikt) lesen(false);
        else if (err.status === 409) dubNeu();
        return false;
      }
      st.sendet = false; prim.disabled = false;
      if (r.trocken) {
        meld.appendChild(h('div', {}, EG.banner(r.meldung || 'Testmodus: Es wurde nichts gespeichert.', 'warn'), vorschauEl(r) || ''));
        fertig = true; primTexte();
        return false;
      }
      angelegt = r;
      if (danachSchliessen) { st.erzwungen = true; zu.click(); }
      return true;
    }
    function pruefenVorSenden() {
      if (!st.gelesen) return 'Bitte zuerst „Lesen“ drücken.';
      if (st.veraltet) return 'Der Chat wurde geändert. Bitte zuerst erneut „Lesen“ drücken.';
      if (absFeld.hidden === false && !absSel.value) return 'Bitte zuerst oben auswählen, wer der Kunde ist.';
      if (!nach.value.trim()) return 'Bitte den Nachnamen eintragen.';
      if (!tel.value.trim()) return 'Bitte die Telefonnummer eintragen.';
      if (!kt.value.trim()) return 'Der Chat ist leer.';
      if (st.erkannt && st.erkannt.kopf_unerkannt && !fmtCb.checked) return 'Das Format des Chats wurde nicht erkannt. Bitte alle Felder prüfen und das Häkchen „Ich habe alle Felder von Hand geprüft“ setzen.';
      return '';
    }
    function schliessen(springeZu) { springen = springeZu || null; st.erzwungen = true; if (zu) zu.click(); }

    // Schließen schützen: während des Speicherns nicht, mit ungespeicherten Eingaben erst nach Rückfrage (Escape, Klick daneben, ×, „Schließen“)
    var fragtGerade = false;
    function meinDialogOben() { var alle = document.querySelectorAll('.dlg-ueber'); return !!ueber && alle.length && alle[alle.length - 1] === ueber; }
    function ungespeichert() { return !fertig && !angelegt && (text.value.trim() !== '' || st.bearbeitet); }
    async function schliessenPruefen(ev) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      if (st.sendet || fragtGerade) return;
      if (ungespeichert()) {
        fragtGerade = true;
        var vorher = document.activeElement;
        var frage = EG.bestaetigen('Deine Eingaben sind noch nicht gespeichert. Eingaben verwerfen?', { titel: 'Eingaben verwerfen?', ja: 'Verwerfen', nein: 'Weiter bearbeiten', gefahr: true });
        // Tastatur (nur hier, ohne Änderung am gemeinsamen Dialog): Fokus auf „Weiter bearbeiten“, „Verwerfen“ per Tab erreichbar, Tab bleibt im Dialog, Escape = weiter bearbeiten (macht EG.dialog selbst)
        var alle = document.querySelectorAll('.dlg-ueber'), frageUeber = alle[alle.length - 1];
        var weiter = frageUeber && frageUeber !== ueber ? frageUeber.querySelector('.dlg-fuss .btn-ghost') : null;
        if (weiter) {
          weiter.focus();
          frageUeber.addEventListener('keydown', function (ke) {
            if (ke.key !== 'Tab') return;
            var fok = Array.prototype.slice.call(frageUeber.querySelectorAll('button')).filter(function (b) { return !b.disabled; });
            if (!fok.length) return;
            var i = fok.indexOf(document.activeElement);
            if (ke.shiftKey && i <= 0) { ke.preventDefault(); fok[fok.length - 1].focus(); } else if (!ke.shiftKey && (i < 0 || i === fok.length - 1)) { ke.preventDefault(); fok[0].focus(); }
          });
        }
        var ja = await frage;
        fragtGerade = false;
        if (!ja) { if (vorher && vorher.focus && document.contains(vorher)) { try { vorher.focus(); } catch (fe) { /* egal */ } } return; }
      }
      st.erzwungen = true; if (zu) zu.click();
    }
    function tasteWacht(ev) { if (ev.key === 'Escape' && meinDialogOben() && !st.erzwungen) schliessenPruefen(ev); }
    function mausWacht(ev) { if (!st.erzwungen && ueber && ev.target === ueber && meinDialogOben()) schliessenPruefen(ev); }
    function klickWacht(ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('.dlg-x, .dlg-fuss .btn-ghost') : null;
      if (!t || st.erzwungen || !ueber || !ueber.contains(t) || !meinDialogOben()) return;
      if (t === zu || t.classList.contains('dlg-x')) schliessenPruefen(ev);
    }
    document.addEventListener('keydown', tasteWacht, true);
    document.addEventListener('mousedown', mausWacht, true);
    document.addEventListener('click', klickWacht, true);

    var kopfHilfe = h('p', { class: 'muted ld-w-hilfe', text: 'Kopiere den Chat aus WhatsApp (Nachricht lange drücken, „Kopieren“, oder den Chat exportieren), füge ihn hier ein und drücke „Lesen“. Du siehst danach, was erkannt wurde, und kannst alles ändern, bevor etwas gespeichert wird.' });
    var demoKopf = EG.demo ? h('p', { class: 'muted ld-w-hilfe', text: 'Demo-Leser: ein Nachbau des echten Chat-Lesers, der nur in diesem Fenster läuft. Mit den Beispielen unten kannst du es ausprobieren.' }) : null;
    var demoKnoepfe = EG.demo ? h('div', { class: 'ld-w-demo' }, DEMO_WA_BEISPIELE.map(function (b) {
      return h('button', { type: 'button', class: 'btn btn-ghost', text: b.titel, onclick: function () { text.value = b.text; text.dispatchEvent(new Event('input')); text.focus(); } });
    })) : null;

    var p = EG.dialog({
      titel: 'WhatsApp-Anfrage erfassen', breit: true,
      inhalt: h('div', {}, kopfHilfe, demoKopf, demoKnoepfe, EG.feld('Chat aus WhatsApp', text), zahl,
        h('div', { class: 'ld-w-lesen' }, lesenKnopf), meld, veraltetBox, form),
      knoepfe: [
        { text: 'Schließen', art: 'ghost', wert: null },
        {
          text: 'Anfrage anlegen', art: 'primary', wert: 'ok',
          aktion: async function () {
            if (fertig) return true;
            var f = pruefenVorSenden(); if (f) return f;
            return await senden(st.treffer.length && !st.dub ? { ergaenzen_id: st.treffer[0].id } : {}, false);
          }
        }
      ]
    });
    prim = primaerKnopf(); prim.disabled = true;
    ueber = prim.closest('.dlg-ueber');
    zu = prim.parentNode.querySelector('.btn-ghost');
    await p;
    document.removeEventListener('keydown', tasteWacht, true);
    document.removeEventListener('mousedown', mausWacht, true);
    document.removeEventListener('click', klickWacht, true);
    if (springen) { oeffneLead(springen); return; }
    if (angelegt) {
      EG.toast(angelegt.meldung || (angelegt.dublette ? 'Doppelte Anfrage: Text in der vorhandenen Anfrage ergänzt' : 'WhatsApp-Anfrage angelegt'), 'ok');
      S.offenId = String(angelegt.id);
      laden(false);
    }
  }

  /* ====================================================================
     Anfrage bearbeiten (Edge Function leads_bearbeiten; nur geänderte Felder werden gesendet)
     ==================================================================== */
  /** [Schlüssel, Beschriftung, Art]. Art: field_N = Auswahl vom Server, datum = Datum, zeit = Datum und Uhrzeit, janein = Ja/Nein (Werte ja/nein). */
  var BEARB_FELDER = [
    ['verkaeufer', 'Verkäufer', 'field_2'], ['status', 'Status', 'field_3'], ['wiedervorlage', 'Nächster Kontakt', 'datum'],
    ['naechster_schritt', 'Wie weiter'], ['termin_am', 'Termin am', 'zeit'],
    ['name', 'Nachname *'], ['vorname', 'Vorname'], ['telefon', 'Telefon'], ['email', 'E-Mail'],
    ['fahrzeugnr', 'Fahrzeugnummer'], ['interne_nr', 'Int.-Nr.'], ['hersteller', 'Hersteller'], ['modell', 'Modell'], ['typ', 'Typ'],
    ['inzahlungnahme', 'Inzahlungnahme', 'janein'], ['finanzierung', 'Finanzierung', 'janein'],
    ['herkunft', 'Herkunft', 'field_4'], ['ueber', 'über', 'field_5'], ['grund', 'Grund nicht gekauft', 'field_19']
  ];
  /** Aktueller Wert eines Feldes als Text, so wie das Eingabefeld ihn zeigt. */
  function bearbWert(z, d) { return d[2] === 'janein' ? (z[d[0]] ? 'ja' : 'nein') : (z[d[0]] || ''); }
  /** Speichert Änderungen; stand = geaendert der Zeile beim Öffnen (Konfliktschutz, das Backend antwortet bei Abweichung mit 409). */
  async function speichereBearbeitung(id, felder, stand) {
    if (EG.demo) return demoApi('bearbeiten', { id: id, felder: felder, stand: stand });
    var body = { id: id, felder: felder };
    if (stand) body.stand = stand;
    var r = await EG.sb.functions.invoke('leads_bearbeiten', { body: body });
    if (r.error) throw await fehlerLesen(r.error);
    return r.data || {};
  }
  async function dlgBearbeiten(z) {
    var auswahl = (S.me && S.me.auswahl) || {}, el = {}, fertig = false, gespeichert = null, prim = null, stand = z.geaendert || '';
    var meld = h('div', {});
    var felder = BEARB_FELDER.map(function (d) {
      var wert = bearbWert(z, d), id = 'ld-b-' + d[0];
      if (d[2] === 'datum') el[d[0]] = h('input', { type: 'date', id: id, value: wert });
      else if (d[2] === 'zeit') el[d[0]] = h('input', { type: 'datetime-local', id: id, value: wert });
      else if (d[2] === 'janein') {
        el[d[0]] = h('select', { id: id }, h('option', { value: 'nein', text: 'Nein' }), h('option', { value: 'ja', text: 'Ja' }));
        el[d[0]].value = wert;
      } else if (d[2]) {
        var opt = (auswahl[d[2]] || []).slice();
        if (wert && opt.indexOf(wert) < 0) opt.unshift(wert);
        el[d[0]] = h('select', { id: id }, h('option', { value: '', text: '–' }), opt.map(function (o) { return h('option', { value: o, text: o }); }));
        el[d[0]].value = wert;
      } else el[d[0]] = h('input', { type: d[0] === 'email' ? 'email' : 'text', id: id, autocomplete: 'off', value: wert, maxLength: d[0] === 'naechster_schritt' ? 255 : null });
      return EG.feld(d[1], el[d[0]]);
    });
    var p = EG.dialog({
      titel: 'Anfrage bearbeiten', breit: true, keinFokus: true,
      inhalt: h('div', {}, h('div', { class: 'ld-felder ld-bearb' }, felder), meld),
      knoepfe: [
        { text: 'Schließen', art: 'ghost', wert: null },
        {
          text: 'Speichern', art: 'primary', wert: 'ok',
          aktion: async function () {
            if (fertig) return true;
            meld.replaceChildren();
            var aend = {};
            BEARB_FELDER.forEach(function (d) {
              var neu = el[d[0]].value.trim();
              if (neu !== bearbWert(z, d)) aend[d[0]] = neu;
            });
            if (!Object.keys(aend).length) return true;
            if (aend.name === '') return 'Bitte den Nachnamen eintragen.';
            var r;
            try { r = await speichereBearbeitung(z.id, aend, stand); }
            catch (err) {
              if (err.konflikt) {   // Eingaben bleiben stehen; Liste neu laden, Stand für das erneute Speichern übernehmen
                meld.appendChild(EG.banner(err.message, 'warn'));
                var neuStand = await listeNeuHolen(z.id); if (neuStand) stand = neuStand;
              } else meld.appendChild(EG.banner(err.message, 'fehler'));
              return false;
            }
            if (r.trocken) {
              meld.appendChild(vorschauEl(r) || '');
              fertig = true; if (prim) prim.textContent = 'Fertig';
              return false;
            }
            gespeichert = r;
            return true;
          }
        }
      ]
    });
    prim = primaerKnopf();
    await p;
    if (gespeichert) { EG.toast('Änderung gespeichert', 'ok'); zeileUebernehmen(gespeichert.lead); }
  }

  /* ====================================================================
     Nachfass-Entwurf (nichts wird gesendet). Seit 2.3 ohne Sperre: der Entwurf kommt immer.
     Gezeigt werden nur Kanäle, die möglich sind (WhatsApp mit Handynummer, Mail mit Adresse). Nach dem Senden von Hand:
     „Gesendet – eintragen“ öffnet „Kontakt erfassen“ vorbelegt mit „Geschrieben“ und dem Kanal.
     ==================================================================== */
  function dlgEntwurf(z) {
    var box = h('div', {}, h('p', { class: 'muted', text: 'Entwurf wird erstellt …' }));
    EG.dialog({ titel: 'Nachfass-Entwurf', inhalt: box, breit: true, keinFokus: true, knoepfe: [{ text: 'Schließen', art: 'ghost', wert: null }] });
    entwurfLaden(box, z);
  }
  /** Schließt den Entwurf-Dialog, in dem box liegt, und öffnet „Kontakt erfassen“ mit „Geschrieben“ und dem Kanal. */
  function gesendetEintragen(box, z, kanal) {
    var ueber = box.closest ? box.closest('.dlg-ueber') : null, x = ueber && ueber.querySelector('.dlg-x');
    if (x) x.click();
    var frisch = (S.alle || []).filter(function (a) { return a.id === String(z.id); })[0] || z;   // aktueller Stand (stand/Konfliktschutz)
    dlgKontakt(frisch, { ergebnis: 'geschrieben', kanal: kanal }).catch(EG.fehler);
  }
  async function entwurfLaden(box, z) {
    var r;
    try {
      r = await api('entwurf', { id: z.id });
      // Älteres Backend kennt noch die Sperre („schon nachgefasst“): einmal mit „trotzdem“ nachfragen, damit der Entwurf kommt
      if (r.nachfass_bereits && !r.whatsapp) r = await api('entwurf', { id: z.id, trotzdem: true });
    } catch (err) { box.replaceChildren(EG.banner(err.message, 'fehler')); return; }
    var wa = null, mail = null, betr = null, waLink = null, mailLink = null;
    var nr = r.whatsapp && r.whatsapp.nummer ? r.whatsapp.nummer : '', an = r.email && r.email.an ? r.email.an : '';
    var offline = !!r.fahrzeug && r.fahrzeug.online === false;
    function links() {
      if (waLink) waLink.href = 'https://wa.me/' + nr + '?text=' + encodeURIComponent(wa.value);
      if (mailLink) mailLink.href = 'mailto:' + encodeURIComponent(an) + '?subject=' + encodeURIComponent(betr.value) + '&body=' + encodeURIComponent(mail.value);
    }
    var teile = [];
    // Hinweise vom Server; die Meldung „nicht mehr online“ steht schon im eigenen Banner darunter
    (r.hinweise || []).forEach(function (t) { if (!(offline && /nicht mehr online/i.test(String(t)))) teile.push(EG.banner(t, 'warn')); });
    if (offline) teile.push(EG.banner('Das Fahrzeug ist nicht mehr online. Bitte vor dem Schreiben prüfen, ob es verkauft ist.', 'warn'));
    teile.push(h('p', { class: 'feld-hinweis', style: 'margin-bottom:10px', text: 'Es wird nichts automatisch gesendet. Du prüfst den Text und sendest selbst. Danach „Gesendet – eintragen“ tippen.' }));
    var kiBox = h('div', { id: 'ld-ki' });   // Paket K: Feld „Stichworte“ und Knopf „Antwort mit Claude entwerfen“ (nur wenn nutzbar)
    teile.push(kiBox);
    if (nr) {
      wa = h('textarea', { id: 'ld-e-wa', style: 'min-height:160px', value: r.whatsapp.text });
      waLink = h('a', { class: 'btn btn-primary btn-block', target: '_blank', rel: 'noopener', text: 'In WhatsApp öffnen' });
      teile.push(EG.feld('WhatsApp', wa), waLink,
        h('button', { type: 'button', class: 'btn btn-ghost btn-block', style: 'margin-top:8px', text: 'Gesendet – eintragen', onclick: function () { gesendetEintragen(box, z, 'whatsapp'); } }));
    }
    if (an) {
      betr = h('input', { type: 'text', id: 'ld-e-betr', value: r.email.betreff, style: 'margin-bottom:8px' });
      mail = h('textarea', { id: 'ld-e-mail', style: 'min-height:200px', value: r.email.text });
      mailLink = h('a', { class: 'btn btn-primary btn-block', text: 'Mail-Entwurf öffnen' });
      teile.push(h('div', { style: nr ? 'margin-top:18px' : '' }, EG.feld('E-Mail an ' + an, h('div', {}, betr, mail))), mailLink,
        h('button', { type: 'button', class: 'btn btn-ghost btn-block', style: 'margin-top:8px', text: 'Gesendet – eintragen', onclick: function () { gesendetEintragen(box, z, 'mail'); } }));
    }
    if (!nr && !an) teile.push(EG.banner('Es gibt weder eine Handynummer noch eine E-Mail-Adresse. Bitte erst die Kontaktdaten über „Bearbeiten“ ergänzen oder anrufen.', 'info'));
    [wa, betr, mail].forEach(function (el) { if (el) el.addEventListener('input', links); });
    links();
    box.replaceChildren.apply(box, teile);
    kiAnbinden(kiBox, z, { wa: wa, betr: betr, mail: mail, links: links }, !!nr, !!an);
  }

  /* ====================================================================
     Paket K: Antwort mit Claude entwerfen. Der Knopf erscheint nur, wenn lead_antwort_ki (Aktion „status“) „nutzbar“ meldet
     (Schalter an bzw. probe für Oli, Schlüssel hinterlegt, Monatsgrenze nicht erreicht). Fehlt die Function oder antwortet sie nicht: kein Knopf, nichts geht kaputt.
     Das Ergebnis ersetzt nur die Textfelder; gesendet wird nichts. Hat der Verkäufer den Text schon geändert, fragt der Knopf einmal nach.
     ==================================================================== */
  var KI_STATUS_MS = 5 * 60 * 1000;
  var KI_STICH_MAX = 1000;
  function kiStatusHolen() {
    var jetzt = Date.now();
    if (S.kiStatus && jetzt - S.kiStatus.t < (S.kiStatus.v ? KI_STATUS_MS : 60 * 1000)) return Promise.resolve(S.kiStatus.v);
    return kiApi({ aktion: 'status' }).then(function (v) { S.kiStatus = { t: Date.now(), v: v }; return v; },
      function () { S.kiStatus = { t: Date.now(), v: null }; return null; });
  }
  function kiAnbinden(kiBox, z, f, hatWa, hatMail) {
    if (!hatWa && !hatMail) return;   // ohne Textfeld gäbe es nichts zu füllen
    kiStatusHolen().then(function (st) {
      if (!st || !document.body.contains(kiBox)) return;
      if (!st.nutzbar) {   // B10: Grund zeigen statt den Knopf kommentarlos wegzulassen (nicht bei Schalter „aus“)
        var g = kiGrundText(st);
        if (g) kiBox.replaceChildren(h('div', { role: 'status', 'aria-live': 'polite' }, EG.banner(g, 'info')));
        return;
      }
      var kanal = hatWa && hatMail ? 'beide' : (hatWa ? 'whatsapp' : 'mail');
      var stich = h('textarea', { id: 'ld-e-stich', maxLength: KI_STICH_MAX, style: 'min-height:64px', placeholder: 'z. B. AHK nachrüsten 890 €, Probefahrt Samstag möglich' });
      var zaehl = h('span', { class: 'feld-hinweis', text: '0 / ' + KI_STICH_MAX });
      stich.addEventListener('input', function () { zaehl.textContent = stich.value.length + ' / ' + KI_STICH_MAX; });
      var ergebnis = h('div', { 'aria-live': 'polite' });   // B10: Ergebnis und Fehler werden vorgelesen
      var laufText = h('p', { class: 'feld-hinweis', role: 'status', 'aria-live': 'polite' });
      var knopfText = 'Antwort mit Claude entwerfen';
      var knopf = h('button', { type: 'button', class: 'btn btn-ghost btn-block', style: 'margin-top:8px', text: knopfText });
      var felder = [f.wa, f.betr, f.mail].filter(Boolean);
      felder.forEach(function (el) { el.dataset.orig = el.value; });
      var laeuft = false, scharf = null;
      function geaendert() { return felder.some(function (el) { return el.value !== el.dataset.orig; }); }
      function ruecksetzen() { scharf = null; knopf.textContent = knopfText; }
      async function los() {
        if (laeuft) return;
        if (geaendert() && !scharf) {   // einmal nachfragen, bevor ein selbst geänderter Text ersetzt wird
          knopf.textContent = 'Deinen geänderten Text ersetzen? Noch einmal tippen';
          scharf = setTimeout(ruecksetzen, 6000);
          return;
        }
        if (scharf) { clearTimeout(scharf); scharf = null; }
        laeuft = true; knopf.disabled = true; stich.disabled = true; knopf.textContent = 'Claude schreibt …';
        laufText.textContent = 'Claude schreibt den Entwurf … das dauert meist 20 bis 60 Sekunden.';
        ergebnis.replaceChildren();
        try {
          var r = await kiApi({ id: String(z.id), stichworte: stich.value.trim(), kanal: kanal });
          if (!document.body.contains(kiBox)) return;   // Dialog wurde inzwischen geschlossen
          var e = r.entwurf || {};
          if (e.mail && f.mail && f.betr) { f.betr.value = e.mail.betreff || f.betr.value; f.mail.value = e.mail.text || f.mail.value; }
          if (e.whatsapp && f.wa) f.wa.value = e.whatsapp.text || f.wa.value;
          felder.forEach(function (el) { el.dataset.orig = el.value; });
          f.links();
          var teile = [EG.banner('Das ist ein Entwurf von Claude. Bitte lesen und nach Bedarf ändern. Es wurde nichts gesendet.', 'info')];
          var hin = r.hinweise || [], rueck = r.rueckfragen || [];
          function liste(t) { return h('ul', { style: 'margin:6px 0 0 18px;padding:0' }, t.map(function (x) { return h('li', { text: x }); })); }
          if (hin.length) teile.push(EG.banner([h('strong', { text: 'Bitte prüfen' }), liste(hin)], 'warn'));
          if (rueck.length) teile.push(EG.banner([h('strong', { text: 'Rückfragen an dich' }), liste(rueck)], 'info'));
          if (EG.istAdmin() && r.verbrauch) teile.push(h('p', { class: 'feld-hinweis', text: 'Modell ' + (r.modell || '?') + ' · Tokens ein ' + r.verbrauch.eingabe + ' / aus ' + r.verbrauch.ausgabe }));
          ergebnis.replaceChildren.apply(ergebnis, teile);
          S.kiStatus = null;   // Zähler beim nächsten Öffnen neu holen
        } catch (err) {
          if (!document.body.contains(kiBox)) return;
          var fb = EG.banner(err.message || 'Claude konnte keinen Entwurf schreiben. Bitte noch einmal versuchen oder von Hand schreiben.', 'fehler');
          fb.setAttribute('role', 'alert');
          ergebnis.replaceChildren(fb);
        } finally {
          laufText.textContent = '';
          laeuft = false; knopf.disabled = false; stich.disabled = false; knopfText = 'Noch einmal mit Claude entwerfen'; knopf.textContent = knopfText;
        }
      }
      knopf.addEventListener('click', los);
      kiBox.replaceChildren(
        h('div', { style: 'border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin:0 0 14px' },
          EG.feld('Stichworte (freiwillig)', stich, 'Was soll Claude wissen oder zusagen? Name, Mail und Telefon des Kunden gehen nicht an Claude. Preise und Termine, die du hier nennst, gelten als belegt.'),
          zaehl, knopf, laufText, ergebnis,
          EG.istAdmin() && st.limit != null ? h('p', { class: 'feld-hinweis', text: 'Diesen Monat ' + (st.genutzt || 0) + ' von ' + st.limit + ' Claude-Antworten genutzt.' }) : null));
    });
  }

  /* ====================================================================
     Push-Benachrichtigung
     ==================================================================== */
  function b64uZuBytes(s) {
    var p = (s + '='.repeat((4 - (s.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/');
    var raw = atob(p), out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function istIos() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function istInstalliert() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  /** pushInfo(text, istFehler) setzt eine Meldung; pushInfo() zeichnet den Standardzustand. */
  function pushInfo(text, fehler) {
    if (text !== undefined) S.pushMsg = text ? { text: text, fehler: !!fehler } : null;
    var pb = document.getElementById('ld-b-push');
    if (pb) pb.classList.toggle('ld-m-aus', !!(S.me && S.me.push_abos > 0));   // nur am Handy: schon angemeldet → kein Knopf
    var el = document.getElementById('ld-push-info'); if (!el) return;
    el.replaceChildren();
    if (S.pushMsg) { el.appendChild(EG.banner(S.pushMsg.text, S.pushMsg.fehler ? 'fehler' : 'ok')); return; }
    var me = S.me;
    if (me && me.push_abos > 0) {
      el.appendChild(EG.banner([
        'Benachrichtigungen sind auf diesem Konto eingeschaltet (' + me.push_abos + ' Gerät/e). ',
        h('button', { type: 'button', class: 'linklike', text: 'Testnachricht senden', onclick: pushTest })], 'ok'));
    } else {
      // Kein Gerät angemeldet: Erinnerungen kämen nur per Mail (auf jedem Gerät, nicht nur am iPhone)
      if (me && me.push_abos === 0) {
        el.appendChild(EG.banner('Auf diesem Konto sind noch keine Benachrichtigungen eingeschaltet. Ohne sie kommt die Erinnerung nur per Mail.', 'warn'));
      }
      if (istIos() && !istInstalliert()) {
        el.appendChild(EG.banner('iPhone: Zuerst unten auf „Teilen“ tippen → „Zum Home-Bildschirm“, dann die App von dort öffnen und die Benachrichtigungen einschalten.', 'info'));
      }
    }
  }
  async function pushTest() {
    try {
      var r = await api('push_test');
      pushInfo(r.gesendet ? 'Testnachricht ist unterwegs.' : 'Kein Gerät erreicht' + (r.hinweis ? ' (' + r.hinweis + ')' : '') + '.', !r.gesendet);
    } catch (e) { pushInfo(e.message, true); }
  }
  function swBereit() {
    return Promise.race([
      navigator.serviceWorker.ready,
      new Promise(function (_, nein) { setTimeout(function () { nein(new Error('Der Service Worker (sw.js) ist in dieser App nicht aktiv – Benachrichtigungen sind hier noch nicht eingerichtet.')); }, 8000); })
    ]);
  }
  // Auch der Reiter „Verkauf“ schaltet Benachrichtigungen ein (Rolle dispo, eingang-verkauf.js)
  window.LD_PUSH = { b64uZuBytes: b64uZuBytes, istIos: istIos, istInstalliert: istInstalliert, swBereit: swBereit };
  async function pushEinschalten() {
    if (EG.demo) { pushInfo('Im Demo-Modus gibt es keine Benachrichtigungen.', true); return; }
    try {
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
        pushInfo(istIos() ? 'Auf dem iPhone geht das nur mit der App auf dem Home-Bildschirm (Teilen → „Zum Home-Bildschirm“).' : 'Dieser Browser unterstützt keine Benachrichtigungen.', true); return;
      }
      if (istIos() && !istInstalliert()) { pushInfo('Auf dem iPhone zuerst „Teilen“ → „Zum Home-Bildschirm“, dann von dort öffnen.', true); return; }
      var pub = S.me.vapid_public;
      if (!pub && S.me.rolle === 'admin') { var vi = await api('vapid_init'); pub = vi.pub; S.me.vapid_public = pub; }
      if (!pub) { pushInfo('Die Benachrichtigung ist serverseitig noch nicht eingerichtet (Admin muss einmal starten).', true); return; }
      var perm = await Notification.requestPermission();
      if (perm !== 'granted') { pushInfo('Benachrichtigungen wurden im Browser nicht erlaubt.', true); return; }
      var reg = await swBereit();
      var sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uZuBytes(pub) });
      var j = sub.toJSON();
      await api('push_abo', { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth });
      S.me.push_abos = Math.max(1, S.me.push_abos || 0);
      EG.toast('Benachrichtigungen sind eingeschaltet.', 'ok');
      pushInfo(null);
      pushInfo();
    } catch (e) { pushInfo(e.message || String(e), true); }
  }

  /* ====================================================================
     Start des Reiters
     ==================================================================== */
  function swRegistrieren() {
    if (S.swRegistriert || EG.demo || !('serviceWorker' in navigator)) return;
    S.swRegistriert = true;
    navigator.serviceWorker.register('sw.js').catch(function () { /* sw.js fehlt: nur kein Push */ });
    navigator.serviceWorker.addEventListener('message', function (ev) {
      var d = ev.data || {};
      if (d.typ === 'lead-neu') laden(true);   // Push ist da: gleich nachsehen, das Pop-up kommt aus laden()
      if (d.typ === 'lead-oeffnen') { var m = /id=(\d+)/.exec(d.url || ''); oeffneLead(m ? m[1] : null); }
    });
  }
  function init() {
    if (S.me) return Promise.resolve(true);
    if (S.initP) return S.initP;
    S.initP = (async function () {
      try {
        S.me = await api('me');
        if (S.me.kuerzel) S.f.nurMeine = lsGet(LS_MEINE) === '1';   // „Nur meine“ merkt sich der Browser
        swRegistrieren(); return true;
      }
      catch (e) { S.initFehler = e; return false; }
      finally { S.initP = null; }
    })();
    return S.initP;
  }

  /** Nach dem Anmelden: Verkauf und Admin bekommen das Pop-up in jedem Reiter, nicht erst im Reiter „Anfragen“. */
  document.addEventListener('eg-bereit', function () {
    if (EG.rolle !== 'admin' && EG.rolle !== 'verkauf') return;
    css();
    init().then(function (ok) {
      if (!ok) return;
      laden(true); timerStarten();
      anrufPruefen();   // das iPhone kann die App beim Anruf schließen: beim Start nachsehen, ob gerade telefoniert wurde
    });
  });

  EG.onTab('anfragen', async function (root) {
    css();
    S.root = root;
    if (!S.me) {
      root.replaceChildren(h('p', { class: 'muted', text: 'Lade …' }));
      var ok = await init();
      if (!ok) {
        var e = S.initFehler;
        root.replaceChildren(EG.banner('Kein Zugriff auf die Anfragen' + (e && e.message ? ': ' + e.message : '.'), 'fehler'));
        return;
      }
    }
    zeichnen();
    await laden(false);
    timerStarten();
  });

  /* ====================================================================
     DEMO: einundzwanzig erfundene Anfragen, nur im Speicher
     ==================================================================== */
  var D = null;
  // Auswahlwerte wie in der echten Lead Liste; Kürzel sind erfunden (M3 gilt als ausgeschieden = nicht zugeteilt)
  var DEMO_AUSWAHL = {
    field_2: ['M1', 'M2', 'M3', 'sonstige'],
    field_3: ['1 neu', '2 Kontakt', '3 Kontakt', '4. Kontakt', '5 Termin vereinbart', '6 Verkauft', '7 nicht gekauft', 'Angebot versendet'],
    field_4: ['Showroom', 'Website', 'mobile.de', 'AutoScout24', 'Telefon', 'sonstige'],
    field_5: ['Telefon', 'E-Mail', 'WhatsApp', 'Formular', 'Vor Ort'],
    field_19: ['kauft später', 'zu teuer', 'wo anders gekauft', 'keine Rückmeldung', 'sonstige Gründe', 'Händler/Export', 'Fahrzeug verkauft', 'Finanzierung abgelehnt', 'Inzahlungnahme', 'Lieferzeit']   // alte Werte bleiben (Altbestand), die App blendet „keine Rückmeldung“ und „kauft später“ aus
  };
  var DEMO_AKTIV = ['M1', 'M2'];
  var DEMO_FZG = {
    '900001': { hersteller: 'Hyundai', modell: 'Tucson 1.6 T-GDI Demo', typ: 'Demo' },
    '900002': { hersteller: 'Kia', modell: 'Sportage 1.6 Demo', typ: 'Demo' },
    '900003': { hersteller: 'Nissan', modell: 'Qashqai 1.3 Demo', typ: 'Demo' },
    '900004': { hersteller: 'Opel', modell: 'Mokka Demo Edition', typ: 'Demo' },
    '900005': { hersteller: 'Hyundai', modell: 'i20 Demo Line', typ: 'Demo' }   // nicht mehr online (siehe DEMO_OFFLINE)
  };
  var DEMO_OFFLINE = { '900005': true };
  /** Alle Felder einer Anfrage mit leeren Vorgaben, so wie leads_liste sie liefert. */
  function demoStandard(t) {
    return { id: '', name: '', vorname: '', verkaeufer: '', status: DEMO_AUSWAHL.field_3[0], herkunft: 'Website', ueber: 'Formular', email: '', telefon: '', hersteller: '', modell: '', typ: '', fahrzeugnr: '', interne_nr: '', grund: '', notiz: '',
      anfrage: t, anfrage_iso: '', geaendert: '', wiedervorlage: '', inzahlungnahme: false, finanzierung: false, anlagen: false, sp_url: '',
      letzter_kontakt: '', letzter_kontakt_zeit: '', besprochen: '', naechster_schritt: '', termin_am: '', erste_reaktion: '', nicht_erreicht_folge: 0,
      nachfass_anzahl: 0, nachfass_beginn: '', nachfass_naechster: null, reaktion_min: null };
  }
  /** Einundzwanzig erfundene Anfragen, jede zeigt eine andere Anzeige: neu, überfällig, heute, Alt, Termin, dritter Versuch, Anlage, nicht zugeteilt … */
  /** Fortlaufender Zeitstempel für „geaendert“ (jede Änderung gibt einen neuen). */
  var demoTick = 0;
  function demoStempel() { demoTick++; return new Date(Date.now() + demoTick).toISOString(); }
  /** Demo: Konfliktschutz wie im Backend – weicht stand ab, kommt HTTP 409 {fehler:'konflikt', text}. */
  function demoStandPruefen(z, stand) {
    if (stand && z.geaendert && stand !== z.geaendert) { var e = new Error(KONFLIKT_TEXT); e.status = 409; e.konflikt = true; throw e; }
  }
  /** Demo: nächster Nachfass-Termin wie im Backend: kleinster Schritt aus 3/7/14/30/60/90 mit Beginn + n > heute, Sonntag → Montag; keiner übrig → '' (ruhend). Feiertage kennt die Demo nicht. */
  function demoNaechster(beginn, heute) {
    var schritte = [3, 7, 14, 30, 60, 90];
    for (var i = 0; i < schritte.length; i++) {
      var d = ymdPlus(beginn, schritte[i]);
      if (new Date(d + 'T12:00:00Z').getUTCDay() === 0) d = ymdPlus(d, 1);
      if (d > heute) return d;
    }
    return '';
  }
  function demoNachfassFeld(z, heute) { return demoNaechster(z.nachfass_anzahl > 0 && z.nachfass_beginn ? z.nachfass_beginn : heute, heute); }
  /** Demo: Handynummer (deutsch 15x/16x/17x) oder ausländisch → WhatsApp-Nummer, deutsches Festnetz → '' */
  function waMobil(tel) {
    var n = waNummer(tel);
    return n && (n.indexOf('49') !== 0 || /^49(15|16|17)/.test(n)) ? n : '';
  }
  function demoStart() {
    if (D) return;
    var t = heuteBerlin();
    var mk = function (id, o) {
      var r = Object.assign(demoStandard(t), { id: String(id) }, DEMO_FZG[o.fahrzeugnr] || {}, o);
      if (!r.anfrage_iso) r.anfrage_iso = r.anfrage + 'T06:30:00Z';   // 07:30 bzw. 08:30 Uhr Berliner Zeit
      r.geaendert = demoStempel();
      if (r.nachfass_naechster === null) r.nachfass_naechster = demoNachfassFeld(r, t);
      return r;
    };
    var T = function (n) { return ymdPlus(t, n); };
    D = { next: 9100, leads: [
      // neu, mit Inzahlungnahme und Anlage
      mk(9001, { name: 'Muster', vorname: 'Erika', herkunft: 'mobile.de', ueber: 'E-Mail', email: 'erika.muster@beispiel.example', telefon: '0711 0000001', fahrzeugnr: '900001', wiedervorlage: T(1), inzahlungnahme: true, anlagen: true, sp_url: 'https://beispiel.example/anlagen-demo', notiz: 'Demo-Anfrage über mobile.de.' }),
      // neu seit gestern, mit Finanzierung
      mk(9002, { name: 'Mustermann', vorname: 'Max', herkunft: 'AutoScout24', ueber: 'WhatsApp', telefon: '0171 0000002', fahrzeugnr: '900002', anfrage: T(-1), wiedervorlage: T(0), finanzierung: true, notiz: 'Fragt nach Probefahrt am Wochenende (Demo).' }),
      // heute fällig, mit Kontakt
      mk(9003, { name: 'Beispiel', vorname: 'Berta', verkaeufer: 'M1', status: '2 Kontakt', herkunft: 'Website', ueber: 'Formular', email: 'berta.beispiel@beispiel.example', telefon: '0711 0000003', fahrzeugnr: '900003', interne_nr: '9103', anfrage: T(-4), wiedervorlage: T(0), finanzierung: true, reaktion_min: 42,
        letzter_kontakt: T(-2), letzter_kontakt_zeit: '10:30', erste_reaktion: T(-4) + 'T09:12', besprochen: 'will sich die Finanzierung ansehen', naechster_schritt: 'Anrufen',
        notiz: EG.fmtDatum(T(-2)) + ' - M1: Kunde erreicht\n- will sich die Finanzierung ansehen\n- Weiter: Anrufen\n\n' + EG.fmtDatum(T(-4)) + ' - M1: Anfrage Website per Formular' }),
      // überfällig, zwei Mal nicht erreicht: der nächste Versuch wäre der dritte
      mk(9004, { name: 'Probe', vorname: 'Paul', verkaeufer: 'M2', status: '3 Kontakt', herkunft: 'Telefon', ueber: 'Telefon', telefon: '0711 0000004', fahrzeugnr: '900004', anfrage: T(-10), wiedervorlage: T(-3), nicht_erreicht_folge: 2, reaktion_min: 95,
        letzter_kontakt: T(-4), letzter_kontakt_zeit: '15:20', erste_reaktion: T(-10) + 'T10:05', besprochen: 'nicht erreicht: Mailbox', naechster_schritt: 'Anrufen',
        notiz: EG.fmtDatum(T(-4)) + ' - M2: nicht erreicht\n- Mailbox\n\n' + EG.fmtDatum(T(-7)) + ' - M2: nicht erreicht' }),
      // Termin vereinbart
      mk(9005, { name: 'Testfrau', vorname: 'Tina', verkaeufer: 'M1', status: '5 Termin vereinbart', herkunft: 'Showroom', ueber: 'Vor Ort', email: 'tina.testfrau@beispiel.example', telefon: '0171 0000005', fahrzeugnr: '900001', anfrage: T(-6), wiedervorlage: T(2), inzahlungnahme: true, reaktion_min: 180,
        letzter_kontakt: T(-1), letzter_kontakt_zeit: '16:45', erste_reaktion: T(-6) + 'T11:00', termin_am: T(2) + 'T14:00', besprochen: 'Probefahrt und Übergabe besprochen', naechster_schritt: 'Termin',
        notiz: EG.fmtDatum(T(-1)) + ' - M1: Termin vereinbart\n- Termin: ' + EG.fmtDatum(T(2)) + ' 14:00 Uhr\n- Weiter: Termin' }),
      // Alt: nächster Kontakt vor mehr als 30 Tagen, nie Kontakt gehabt
      mk(9006, { name: 'Altmann', vorname: 'Oskar', verkaeufer: 'M2', status: '2 Kontakt', herkunft: 'AutoScout24', ueber: 'E-Mail', email: 'oskar.altmann@beispiel.example', telefon: '0711 0000006', fahrzeugnr: '900002', anfrage: T(-70), wiedervorlage: T(-45) }),
      // überfällig, Verkäufer nicht mehr aktiv: nicht zugeteilt
      mk(9007, { name: 'Ohnezuteilung', vorname: 'Carla', verkaeufer: 'M3', status: '3 Kontakt', herkunft: 'mobile.de', ueber: 'WhatsApp', telefon: '0172 0000007', fahrzeugnr: '900003', anfrage: T(-8), wiedervorlage: T(-1),
        letzter_kontakt: T(-9), letzter_kontakt_zeit: '09:50', besprochen: 'wartet auf Rückruf des Partners', naechster_schritt: 'Wartet auf Kunde' }),
      // Angebot versendet, langer Text
      mk(9008, { name: 'Langtext', vorname: 'Dora', verkaeufer: 'M1', status: 'Angebot versendet', herkunft: 'Website', ueber: 'Formular', email: 'dora.langtext@beispiel.example', telefon: '0711 0000008', fahrzeugnr: '900004', anfrage: T(-12), wiedervorlage: T(4), finanzierung: true,
        reaktion_min: 25, nachfass_anzahl: 1, nachfass_beginn: T(-1),
        letzter_kontakt: T(-1), letzter_kontakt_zeit: '11:15', besprochen: 'Angebot per Mail geschickt, Kundin vergleicht noch mit einem zweiten Händler, möchte die Winterräder dazu und fragt nach der Lieferzeit für die Anhängerkupplung', naechster_schritt: 'Angebot' }),
      // abgeschlossen
      mk(9009, { name: 'Erledigt', vorname: 'Emil', verkaeufer: 'M2', status: '7 nicht gekauft', grund: 'zu teuer', herkunft: 'AutoScout24', ueber: 'E-Mail', telefon: '0711 0000009', fahrzeugnr: '900001', anfrage: T(-20), wiedervorlage: T(-14),
        letzter_kontakt: T(-14), letzter_kontakt_zeit: '13:00', besprochen: 'kein Interesse' }),
      // Status 1, aber vor mehr als 30 Tagen: nicht neu, nur unter Alt
      mk(9010, { name: 'Frühling', vorname: 'Fritz', herkunft: 'Telefon', ueber: 'Telefon', telefon: '0711 0000010', fahrzeugnr: '900002', anfrage: T(-40), wiedervorlage: T(-38) }),
      // überfällig, aber noch keine 30 Tage
      mk(9011, { name: 'Gestern', vorname: 'Gerda', verkaeufer: 'M2', status: '2 Kontakt', herkunft: 'Website', ueber: 'Formular', email: 'gerda.gestern@beispiel.example', telefon: '0711 0000011', fahrzeugnr: '900004', anfrage: T(-15), wiedervorlage: T(-12),
        letzter_kontakt: T(-13), letzter_kontakt_zeit: '08:40', besprochen: 'will sich melden', naechster_schritt: 'Mail' }),
      // heute fällig, älter
      mk(9012, { name: 'Heutig', vorname: 'Hans', verkaeufer: 'M1', status: '4. Kontakt', herkunft: 'Showroom', ueber: 'Vor Ort', telefon: '0711 0000012', fahrzeugnr: '900003', anfrage: T(-20), wiedervorlage: T(0),
        letzter_kontakt: T(-3), letzter_kontakt_zeit: '17:05', besprochen: 'Preis passt, Finanzierung offen', naechster_schritt: 'WhatsApp' }),
      // Nachfass-Serie Nr. 2: einmal geschrieben (Mail), heute fällig; der Vorschlag (Tag 7) kommt aus nachfass_naechster
      mk(9013, { name: 'Serienmuster', vorname: 'Sven', verkaeufer: 'M1', status: '2 Kontakt', herkunft: 'mobile.de', ueber: 'E-Mail', email: 'sven.serienmuster@beispiel.example', telefon: '0171 0000013', fahrzeugnr: '900001', anfrage: T(-3), wiedervorlage: T(0),
        letzter_kontakt: T(-3), letzter_kontakt_zeit: '12:10', erste_reaktion: T(-3) + 'T12:10', reaktion_min: 60, besprochen: 'Mail geschrieben, wartet auf Antwort', naechster_schritt: 'Wartet auf Kunde',
        nachfass_anzahl: 1, nachfass_beginn: T(-3),
        notiz: EG.fmtDatum(T(-3)) + ' - M1: geschrieben, wartet auf Antwort\n- Kanal: Mail\n- Mail geschrieben, wartet auf Antwort\n- Weiter: Wartet auf Kunde\n- Nächster Kontakt: ' + EG.fmtDatum(T(0)) }),
      // ruhend: sechs Nachfass-Schritte durch, kein nächster Kontakt, bleibt offen
      mk(9014, { name: 'Ruhemuster', vorname: 'Rita', verkaeufer: 'M2', status: '2 Kontakt', herkunft: 'AutoScout24', ueber: 'WhatsApp', telefon: '0172 0000014', email: 'rita.ruhemuster@beispiel.example', fahrzeugnr: '900002', anfrage: T(-110),
        letzter_kontakt: T(-20), letzter_kontakt_zeit: '14:30', reaktion_min: 400, besprochen: 'WhatsApp geschrieben, wartet auf Antwort', naechster_schritt: 'Ruhend',
        nachfass_anzahl: 6, nachfass_beginn: T(-100),
        notiz: EG.fmtDatum(T(-20)) + ' - M2: geschrieben, wartet auf Antwort\n- Kanal: WhatsApp\n- Ruhend: kein Nachfassen mehr von uns aus' }),
      // Fahrzeug nicht mehr online (Hinweis im Nachfass-Dialog)
      mk(9015, { name: 'Offlinemuster', vorname: 'Olaf', verkaeufer: 'M1', status: '2 Kontakt', herkunft: 'Website', ueber: 'Formular', email: 'olaf.offlinemuster@beispiel.example', telefon: '0160 0000015', fahrzeugnr: '900005', anfrage: T(-5), wiedervorlage: T(1),
        letzter_kontakt: T(-5), letzter_kontakt_zeit: '09:20', reaktion_min: 55, besprochen: 'will Probefahrt', naechster_schritt: 'Anrufen' }),
      // nur Mail, keine Telefonnummer (im Nachfass-Dialog kein WhatsApp)
      mk(9016, { name: 'Nurmail', vorname: 'Nina', verkaeufer: 'M2', status: '2 Kontakt', herkunft: 'Website', ueber: 'E-Mail', email: 'nina.nurmail@beispiel.example', fahrzeugnr: '900003', anfrage: T(-2), wiedervorlage: T(1), reaktion_min: 20,
        letzter_kontakt: T(-2), letzter_kontakt_zeit: '10:00', besprochen: 'Rückfragen per Mail', naechster_schritt: 'Mail' }),
      // Kontakt-Übersicht (Paket H): alle Kanäle, Handeintrag, erneute Meldung, zwei Nachrichten ohne Antwort
      mk(9018, { name: 'Zeitstrahl', vorname: 'Zora', verkaeufer: 'M1', status: '2 Kontakt', herkunft: 'mobile.de', ueber: 'E-Mail', email: 'zora.zeitstrahl@beispiel.example', telefon: '0171 0000018', fahrzeugnr: '900001', anfrage: T(-30), wiedervorlage: T(1), reaktion_min: 35,
        letzter_kontakt: T(-1), letzter_kontakt_zeit: '11:15', besprochen: 'Mail geschrieben, wartet auf Antwort', naechster_schritt: 'Wartet auf Kunde', nachfass_anzahl: 2, nachfass_beginn: T(-8),
        notiz: EG.fmtDatum(T(-1)) + ' - M1: geschrieben, wartet auf Antwort\n- Kanal: Mail\n- Mail geschrieben, wartet auf Antwort\n- Weiter: Wartet auf Kunde\n\n'
          + EG.fmtDatum(T(-8)) + ' - M1: Angebot geschickt\n- per WhatsApp\n\n'
          + EG.fmtDatum(T(-12)) + ' - M1: Kunde erreicht\n- will Probefahrt am Samstag, <b>Finanzierung</b> prüfen & Inzahlungnahme klären\n- Weiter: Termin\n\n'
          + EG.fmtDatum(T(-13)) + ' - M1: nicht erreicht\n- Mailbox\n\n'
          + EG.fmtDatum(T(-14)) + ' - M1: Termin vereinbart\n- Termin: ' + EG.fmtDatum(T(-12)) + ' 10:00 Uhr\n\n'
          + EG.fmtDatum(T(-15)) + ' - M1: geändert: Modell, Typ\n\n'
          + EG.fmtDatum(T(-20)) + ' - System: Kunde hat sich erneut gemeldet (mobile.de, E-Mail)\n\n'
          + EG.fmtDatum(T(-30)) + ' - Anfrage mobile.de per E-Mail\n- Kunde: "Ist der Wagen noch da? Bitte um Rückruf."' }),
      // Kontakt-Übersicht (Paket H, Nachbesserung): Spalte „letzter Kontakt“ neuer als der jüngste Eintrag im Verlauf (nur Datum und Tage in der Kopfzeile)
      mk(9019, { name: 'Widerspruch', vorname: 'Willi', verkaeufer: 'M2', status: '2 Kontakt', herkunft: 'AutoScout24', ueber: 'Telefon', telefon: '0711 0000019', fahrzeugnr: '900002', anfrage: T(-40), wiedervorlage: T(2), reaktion_min: 25,
        letzter_kontakt: T(-1), letzter_kontakt_zeit: '09:30', besprochen: 'Rückruf zugesagt', naechster_schritt: 'Rückruf',
        notiz: EG.fmtDatum(T(-20)) + ' angerufen\n\n' + EG.fmtDatum(T(-21)) + ' - M2: Kunde erreicht nicht\n\n' + EG.fmtDatum(T(-22)) + ' - M2: kein Interesse an Finanzierung\n- Kanal: Mail\n\n'
          + EG.fmtDatum(T(-40)) + ' - Anfrage AS24 per Telefon\n- Kunde: "Bitte um Rückruf"' }),
      // Kontakt-Übersicht (Paket H, Nachbesserung): 46 Einträge (Grenze 40: „… und 6 ältere Einträge“), ein sehr langer Eintrag (gekürzt)
      mk(9020, { name: 'Langverlauf', vorname: 'Lena', verkaeufer: 'M1', status: '2 Kontakt', herkunft: 'mobile.de', ueber: 'E-Mail', email: 'lena.langverlauf@beispiel.example', fahrzeugnr: '900001', anfrage: T(-60), wiedervorlage: T(1), reaktion_min: 40,
        letzter_kontakt: T(-1), letzter_kontakt_zeit: '13:00', besprochen: 'Kunde erreicht', naechster_schritt: 'Weiter', nachfass_anzahl: 0, nachfass_beginn: '',
        notiz: (function () {
          var a = [EG.fmtDatum(T(-1)) + ' - M1: Kunde erreicht\n- ' + 'Langer Gesprächsbericht mit vielen Einzelheiten zu Preis, Finanzierung und Übergabe. '.repeat(30)];
          for (var i = 2; i <= 45; i++) a.push(EG.fmtDatum(T(-i)) + ' - M1: ' + (i % 3 === 0 ? 'Kunde erreicht\n- Gespräch Nr. ' + i : i % 3 === 1 ? 'geschrieben, wartet auf Antwort\n- Kanal: Mail' : 'nicht erreicht'));
          a.push(EG.fmtDatum(T(-60)) + ' - Anfrage mobile.de per E-Mail\n- Kunde: "Ist der Wagen noch da?"');
          return a.join('\n\n');
        })() }),
      // Handeintrag mit Telefon-Wort (Stichwort-Schalter an): Telefon-Symbol, Kopfzeile „Telefon“ plus der geschriebene Text, kein Ergebnis
      mk(9021, { name: 'Handnotiz', vorname: 'Hanna', verkaeufer: 'M1', status: '2 Kontakt', herkunft: 'Kleinanzeigen', ueber: 'Telefon', telefon: '0711 0000021', fahrzeugnr: '900003', anfrage: T(-5), wiedervorlage: T(2), reaktion_min: 30,
        letzter_kontakt: T(-2), letzter_kontakt_zeit: '', besprochen: 'angerufen', naechster_schritt: 'Rückruf',
        notiz: EG.fmtDatum(T(-2)) + ' - M1: angerufen, Kunde meldet sich nach dem Urlaub' + String.fromCharCode(10, 10) + EG.fmtDatum(T(-5)) + ' - Anfrage Kleinanzeigen per Telefon' }),
      // verkauft (zählt im Ranking bei „Verkauft“)
      mk(9017, { name: 'Gekauft', vorname: 'Gisela', verkaeufer: 'M1', status: '6 Verkauft', herkunft: 'Showroom', ueber: 'Vor Ort', telefon: '0711 0000017', fahrzeugnr: '900004', anfrage: T(-9), wiedervorlage: T(-2), reaktion_min: 15,
        letzter_kontakt: T(-2), letzter_kontakt_zeit: '16:00', besprochen: 'Kaufvertrag unterschrieben', naechster_schritt: '' })
    ] };
  }
  /** Nur Demo: neue Anfrage simulieren, um das Pop-up zu zeigen. */
  /** Nur Demo: eine andere Person ändert die Anfrage – das nächste Speichern mit altem Stand ergibt 409. */
  EG.demoKonflikt = function (id) { demoStart(); var z = D.leads.filter(function (x) { return x.id === String(id); })[0]; if (z) { z.geaendert = demoStempel(); z.besprochen = 'von jemand anderem geändert (Demo)'; } return !!z; };
  EG.demoNeueAnfrage = async function () { if (EG.demo) { await demoApi('demo_neu', {}); await laden(true); } };
  function kurzNotiz(n) { return n ?String(n).split(/\r?\n/).filter(function (z) { return z.trim(); }).slice(0, 6).join('\n').slice(0, 420) : ''; }
  /** Nur Demo (Paket H): baut aus dem Verlaufstext dieselben Felder, die leads_liste liefert (kontakte, letzter_kontakt_eintrag, tage_seit_kontakt, ohne_antwort).
      Ein kleiner Nachbau für die Demo-Texte, nicht der echte Parser. Mit ?altserver=1 fehlen die Felder (so sieht die App eine ältere Function). */
  /** Demo-Nachbau von hatTelefonWort (lead_felder.ts, Schalter HAND_STICHWORT_TELEFON = true): eindeutiges Telefon-Wort, nicht verneint. */
  function demoTelWort(text) {
    var re = /(?:^|[^a-zäöüß])(angerufen|telefoniert|telefonat|anruf|rückruf|rueckruf|telefonisch|tel\.)(?![a-zäöüß])/gi, m;
    while ((m = re.exec(text)) !== null) {
      var a = m.index + m[0].length - m[1].length;
      if (!/(?:^|[^a-zäöüß])(?:nicht|kein|keine|keinen|keinem|ohne)\s+$/i.test(text.slice(Math.max(0, a - 12), a))) return true;
      re.lastIndex = a + m[1].length;
    }
    return false;
  }
  function demoUebersicht(z) {
    if (/[?&]altserver=1/.test(location.search)) return {};
    var t = heuteBerlin(), roh = [], akt = null;
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    String(z.notiz || '').split(/\r?\n/).forEach(function (zeile) {
      var s = zeile.trim(); if (!s) { akt = null; return; }
      var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})\s*/.exec(s);
      if (m) {
        var rest = s.slice(m[0].length).replace(/^[-–—]\s*/, ''), k = /^([A-ZÄÖÜ][A-ZÄÖÜ0-9]{1,2}):\s*/.exec(rest);
        akt = { datum: m[3] + '-' + p2(+m[2]) + '-' + p2(+m[1]), kuerzel: k ? k[1] : '', kopf: k ? rest.slice(k[0].length) : rest, folge: [] }; roh.push(akt);
      } else if (akt) akt.folge.push(s.replace(/^-\s*/, ''));
      else { akt = { datum: '', kuerzel: '', kopf: s, folge: [] }; roh.push(akt); }
    });
    var ERG = [['nicht_erreicht', /^nicht erreicht/i], ['erreicht', /^Kunde erreicht/i], ['termin', /^Termin vereinbart/i], ['angebot', /^Angebot geschickt/i],
      ['kein_interesse', /^kein Interesse/i], ['geschrieben', /^(?:(?:E-)?Mail |WhatsApp )?geschrieben, wartet auf Antwort/i]];
    var eintraege = roh.map(function (r) {
      var e = { datum: r.datum, kanal: 'notiz', ergebnis: '', kuerzel: r.kuerzel, text: '', art: 'notiz', kontakt: !!r.datum && r.datum <= t, ursprung: false, gekuerzt: false };
      var zeilen = r.folge.slice(), kopf = r.kopf;
      var kanalZeile = function () {   // ausdrückliche Zeile „Kanal: Mail|WhatsApp“ gewinnt und steht dann nicht im Text
        var i = zeilen.findIndex(function (x) { return /^Kanal:\s*(Mail|E-?Mail|WhatsApp)$/i.test(x); });
        if (i < 0) return;
        e.kanal = /whatsapp/i.test(zeilen[i]) ? 'whatsapp' : 'mail'; zeilen.splice(i, 1);
      };
      if (/^System:/i.test(kopf)) { e.art = 'system'; e.kanal = 'system'; e.kuerzel = ''; e.kontakt = false; kopf = kopf.replace(/^System:\s*/i, ''); }
      else if (/^geändert:/i.test(kopf)) { e.art = 'system'; e.kanal = 'system'; e.kontakt = false; }
      else if (/^Anfrage/i.test(kopf)) {
        e.art = 'anfrage'; e.kontakt = false;
        var w = /\bper\s+(Telefon|E-?Mail|Mail|WhatsApp)\b/i.exec(kopf);
        if (w) e.kanal = /telefon/i.test(w[1]) ? 'telefon' : /whatsapp/i.test(w[1]) ? 'whatsapp' : 'mail';
      } else {
        var treffer = null;
        for (var i = 0; i < ERG.length && !treffer; i++) {
          var mm = ERG[i][1].exec(kopf);
          if (mm && /^\s*(?:$|[.,;:!?–—-])/.test(kopf.slice(mm[0].length))) treffer = [ERG[i][0], mm[0].length];   // nur bei exakter Überschrift
        }
        if (treffer) {
          e.ergebnis = treffer[0]; e.art = 'kontakt';
          if (e.ergebnis === 'erreicht' || e.ergebnis === 'nicht_erreicht') e.kanal = 'telefon';
          else if (e.ergebnis === 'termin') e.kanal = 'termin';
          else { var pw = /\bper\s+(E-?Mail|Mail|WhatsApp)\b/i.exec(zeilen.join(' ')); if (pw) e.kanal = /whatsapp/i.test(pw[1]) ? 'whatsapp' : 'mail'; }
          kanalZeile();
          kopf = kopf.slice(treffer[1]).replace(/^[\s:;,.!?–—-]+/, '');
        } else { kanalZeile(); if (e.kanal === 'notiz' && demoTelWort([kopf].concat(zeilen).join('\n'))) e.kanal = 'telefon'; }
      }
      e.text = [kopf].concat(zeilen).filter(Boolean).join('\n');
      if (e.text.length > 1500) { e.text = e.text.slice(0, 1500).replace(/\s+$/, '') + ' …'; e.gekuerzt = true; }
      return e;
    });
    var u = -1; eintraege.forEach(function (e, i) { if (e.art === 'anfrage' && (u < 0 || e.datum <= eintraege[u].datum)) u = i; });   // Ursprung: kleinstes Datum, bei Gleichstand die unterste
    if (u >= 0) { eintraege[u].ursprung = true; eintraege.push(eintraege.splice(u, 1)[0]); }
    var letzter = eintraege.filter(function (e) { return e.kontakt; })[0] || null;
    var ld = z.letzter_kontakt || '', ed = letzter ? letzter.datum : '', datum = ld > ed ? ld : ed;
    var kontakte = eintraege;   // höchstens 40: die neuesten, der Ursprung bleibt dabei
    if (eintraege.length > 40) {
      var ur = eintraege[eintraege.length - 1].ursprung ? eintraege[eintraege.length - 1] : null;
      kontakte = eintraege.slice(0, ur ? 39 : 40); if (ur) kontakte.push(ur);
    }
    return { kontakte: kontakte, kontakte_weggelassen: eintraege.length - kontakte.length, letzter_kontakt_eintrag: letzter, letzter_kontakt_datum: datum,
      ohne_antwort: z.nachfass_anzahl || 0, tage_seit_kontakt: datum ? Math.max(0, Math.round((new Date(t) - new Date(datum)) / 86400000)) : null };
  }
  function demoMit(z) { return Object.assign({}, z, demoUebersicht(z)); }
  function kopieZeile(z) { var k = Object.assign({}, z); k.notiz = kurzNotiz(z.notiz); return k; }
  /** Einzelabruf wie leads_api „lead“: Kurzfassung in notiz, dazu nur die Kontakt-Felder und notiz_kurz. */
  function demoEinzel(z) { return Object.assign(kopieZeile(z), demoUebersicht(z), { notiz_kurz: true }); }
  function waNummer(tel) {
    var d = String(tel || '').replace(/^(\s*(?:\+|00)\s*\d{1,3}[\s-]*)\(\s*0\s*\)/, '$1').replace(/[^\d+]/g, '');   // „+49 (0) 171 …“: die (0) nach der Ländervorwahl entfällt
    if (d.charAt(0) === '+') d = d.slice(1); else if (d.indexOf('00') === 0) d = d.slice(2); else if (d.charAt(0) === '0') d = '49' + d.slice(1);
    return /^\d{8,15}$/.test(d) ? d : '';
  }
  function demoStufeNach(s) {
    var wahl = function (re) { return DEMO_AUSWAHL.field_3.filter(function (x) { return re.test(x); })[0]; };
    s = String(s || '').trim();
    if (!s || /^1/.test(s)) return wahl(/^2/);
    if (/^2/.test(s)) return wahl(/^3/);
    if (/^3/.test(s)) return wahl(/^4/);
    return undefined;
  }
  /** Paket K im Demo-Modus: erfundene Antwort ohne Netz. Die Stichworte „fehler“ zeigen die Fehlermeldung. */
  async function demoKi(b) {
    await new Promise(function (ok) { setTimeout(ok, b.aktion === 'status' ? 60 : 900); });
    if (b.aktion === 'status') return { nutzbar: true, grund: '', schalter: 'an', genutzt: 12, limit: 300 };
    var l = D.leads.filter(function (x) { return x.id === String(b.id); })[0];
    if (!l) { var e0 = new Error('Diese Anfrage wurde nicht gefunden.'); e0.status = 404; throw e0; }
    var st = String(b.stichworte || '').replace(/\s+/g, ' ').trim();
    if (/^fehler$/i.test(st)) throw new Error('Claude ist gerade überlastet. Bitte in einer Minute noch einmal versuchen oder von Hand schreiben.');
    var fz = [l.hersteller, l.modell].filter(Boolean).join(' ') || 'Fahrzeug', nrt = l.fahrzeugnr ? ' (Nr. ' + l.fahrzeugnr + ')' : '';
    var anrede = ('Guten Tag ' + vollerName(l)).trim();
    var satz = st ? st + (/[.!?]$/.test(st) ? '' : '.') : '';
    var mailText = anrede + ',\n\nvielen Dank für Ihre Anfrage zum ' + fz + nrt + '.' + (satz ? ' Dazu kann ich Ihnen sagen: ' + satz : '') + '\n\nAm besten besprechen wir die Einzelheiten kurz am Telefon. Ich habe am Montag oder Dienstag Zeit für Sie. Wann passt es Ihnen?\n\nFreundliche Grüße\n' + EG.nutzerName() + '\nAutohaus Stieber (Demo)';
    var waText = anrede + ',\n\nzu Ihrer Frage zum ' + fz + nrt + ':' + (satz ? ' ' + satz : ' gern am Telefon.') + ' Wann können wir kurz telefonieren?\n\nViele Grüße,\n' + EG.nutzerName() + ', Autohaus Stieber (Demo)';
    var e = {};
    if (b.kanal !== 'whatsapp') e.mail = { betreff: 'Ihre Anfrage zum ' + fz + nrt, text: mailText };
    if (b.kanal !== 'mail') e.whatsapp = { text: waText };
    var hin = ['Demo: Dieser Text ist erfunden und kommt nicht von Claude.'];
    if (/rabatt|nachlass/i.test(st)) hin.push('Der Entwurf spricht von Rabatt/Nachlass/Verhandlung. Ein Nachlass darf weder zugesagt noch angedeutet werden (nur der Chef entscheidet).');
    return { entwurf: e, hinweise: hin, rueckfragen: st ? [] : ['Soll ich dem Kunden einen konkreten Termin nennen? Sag mir in den Stichworten, welche Tage frei sind.'], modell: 'demo', verbrauch: { eingabe: 0, ausgabe: 0 }, gesendet: false };
  }
/* WUE-LESER-START (erzeugt aus _shared/lead_telefon.ts und _shared/lead_whatsapp.ts, nicht von Hand ändern) */
var WA_LESER = (function () {
// lead_telefon.ts - Rufnummern- und Namenserkennung (aus lead_parser.ts herausgeloest, Paket WUE; Verhalten unveraendert).
// Reines TypeScript ohne Netz. Von lead_parser.ts (Mails) und lead_whatsapp.ts (eingefuegter WhatsApp-Chat) genutzt.

function nameTeilen(voll        )                   {
  voll = (voll || "").replace(/\s+/g, " ").replace(/^[ .,;]+|[ .,;]+$/g, "");
  if (!voll) return ["", ""];
  const teile = voll.split(" ");
  if (teile.length === 1) return ["", teile[0]]; // nur ein Wort -> Nachname/Title
  return [teile.slice(0, -1).join(" "), teile[teile.length - 1]];
}

// Eigene bzw. Portal-Rufnummern, die nie die Kundennummer sind (Footer der Portale).
const FREMDE_NUMMERN = ["81097500"]; // mobile.de Kundenservice

// Paket A2: "+" mit jeder Laendervorwahl (nicht direkt hinter Buchstabe/Ziffer/_ und nicht in URLs: / = ? & # %), Vorwahl beginnt mit 1-9;
// "0..." wie bisher. Folgt dem Treffer direkt ".<Ziffer>" oder ":<Ziffer>" (Datum/Uhrzeit), gehoert der letzte Ziffernblock dazu und wird abgeschnitten.
const TEL_TREFFER = /((?<![\p{L}\p{N}_/=?&#%])\(?\+[1-9][\d /()-]{7,}|(?<![\p{L}\p{N}_+])0\d[\d /()-]{7,})/gu;

function klammernBereinigen(s        )         {
  const n = (c        ) => s.split(c).length - 1;
  while (s.endsWith(")") && n(")") > n("(")) s = s.slice(0, -1).trimEnd();
  while (s.startsWith("(") && n("(") > n(")")) s = s.slice(1).trimStart();
  return s;
}

function kundentelefon(txt        )         {
  for (const m of txt.matchAll(TEL_TREFFER)) {
    let t = m[1];
    const rest = txt.slice((m.index ?? 0) + t.length);
    if (/^[.:]\d/.test(rest)) {
      const kurz = t.replace(/[\s/-]+\d+$/, "");
      if (kurz.replace(/\D/g, "").length >= 9) t = kurz; // nur kuerzen, wenn noch eine Nummer uebrig bleibt
    }
    t = klammernBereinigen(t.trim());
    const ziffern = t.replace(/\D/g, "");
    if (ziffern.length < 9 || ziffern.length > 15) continue;
    if (FREMDE_NUMMERN.some((f) => ziffern.endsWith(f))) continue;
    if (/^\(?\+/.test(t)) {
      // +1 (Nordamerika) hat immer 11 Ziffern
      if (ziffern.startsWith("1") && ziffern.length !== 11) continue;
    }
    return t;
  }
  return "";
}

// lead_whatsapp.ts (Paket WUE) - liest einen eingefuegten WhatsApp-Chat (oder losen Text) und liefert Name, Telefonnummer, Fahrzeugnummer,
// Datum und Kundentext mit je einem Kennzeichen "sicher" / "unsicher" / "fehlt".
//
// Reines TypeScript ohne Netz, ohne Speicher (laeuft in Deno und Node). Nichts wird geraten: was nicht eindeutig ist, bleibt leer oder "unsicher".
// "sicher" gibt es nur, wenn der Wert zweifelsfrei dem Kunden gehoert: Name/Telefon nur, wenn der Kunde als Absender feststeht (zwei Absender, einer davon
// eigen, oder vom Verkaeufer bestaetigt); Telefon im Text nur nach einer Besitzangabe des Kunden ("meine Nummer", "mein Handy", "erreichbar unter" ...).
// Telefon- und Namenserkennung kommen aus lead_telefon.ts (dieselbe wie bei den Mail-Anfragen), keine zweite Logik.
// Alle regulaeren Ausdruecke sind linear (begrenzte Zeichenklassen, keine verschachtelten Wiederholungen); die Eingabe ist hart auf WA_MAX Zeichen begrenzt.
// Supabase-Bundler: in Regex-Literalen kein Zeilenumbruch und kein U+2028/U+2029 (nur als \u-Escape).


                                                         
                                                                                               
                     
                                                                    
                 
                                                                                        
                   
                                                                                                   
                    
  
                          
                                                                                           
                         
                         
                                                                                                                                                
                          
                  
                   
                  
                                                                                                                                                       
                               
                     
                                                                               
                                  
                                                               
                
                  
                                                                                        
                       
                         
                                                                                                                                                                    
               
                                                                                                                                                                                          
                    
                                                                                                               
                         
                                                                                                 
                              
                                                                                                                     
                     
                                                                
                    
                                                                                                      
                          
  

const WA_MAX = 8000;
/** Obergrenze fuer den Chat im Verlauf. */
const CHAT_MAX = 4000;
const CHAT_KUERZUNG = "[… gekürzt …]";
const CHAT_START = /^(?:\d{2}\.\d{2}\.\d{4}(?: \d{2}:\d{2})? )?(?:Kunde|Autohaus|Unbekannt|Absender \d{1,2}): /;
/**
 * Kuerzt einen Chat-Text (Nachrichten wie von whatsappLesen erzeugt) auf hoechstens max Zeichen, ohne still abzuschneiden:
 * Anfang (bis zur ersten Kundennachricht) und Ende (neueste Nachrichten) bleiben, die Mitte wird durch CHAT_KUERZUNG ersetzt.
 */
function chatKuerzen(text        , max         = CHAT_MAX)                                      {
  if (text.length <= max) return { text, gekuerzt: false };
  const msgs           = [];
  for (const z of text.split("\n")) { if (!msgs.length || CHAT_START.test(z)) msgs.push(z); else msgs[msgs.length - 1] += "\n" + z; }
  const budget = max - CHAT_KUERZUNG.length - 2;
  const ersteK = msgs.findIndex((m) => /^(?:\d{2}\.\d{2}\.\d{4}(?: \d{2}:\d{2})? )?(?:Kunde|Absender \d{1,2}): /.test(m));
  const nKopf = ersteK < 0 ? 1 : ersteK + 1;
  let kopf = msgs.slice(0, nKopf).join("\n");
  const kopfMax = Math.floor(budget / 3);
  if (kopf.length > kopfMax) kopf = kopf.slice(0, kopfMax - 1) + "…";
  let rest = budget - kopf.length - 1;
  const ende           = [];
  for (let i = msgs.length - 1; i >= nKopf; i--) {
    if (msgs[i].length + 1 > rest) {
      if (!ende.length && rest > 20) ende.unshift("…" + msgs[i].slice(-(rest - 2)));
      break;
    }
    ende.unshift(msgs[i]); rest -= msgs[i].length + 1;
  }
  const out = [kopf, CHAT_KUERZUNG, ...ende].join("\n");
  return { text: out.length > max ? out.slice(0, max - 1) + "…" : out, gekuerzt: true };
}
/** Nummern des Autohauses (Festnetz 0711 80 60 94 18, Verkaufs-WhatsApp +49 1575 3575835): Vergleich ueber die letzten 8 Ziffern. */
const AUTOHAUS_NUMMERN_ENDE8                    = ["80609418", "53575835"];

// ---------------------------------------------------------------------------------------------------------- Bereinigung
// U+200B-200F, U+202A-202E, U+2060, U+2066-2069, U+00AD (weicher Trennstrich), U+FEFF: unsichtbar, fallen weg
const STEUER = /[\u200B-\u200F\u202A-\u202E\u2060\u2066-\u2069\u00AD\uFEFF]/g;
const LEERRAUM = /[\u00A0\u202F\u2007\u2009\u3000\t]/g;
const ZEILENENDE = /\r\n|[\r\n\u2028\u2029\u0085\u000B\u000C]/;

// ---------------------------------------------------------------------------------------------------------- Kopfzeilen
// Zeitstempel in allen gaengigen Formen. Aufbau (Struktur) und Deutung (Datum/Uhrzeit eindeutig?) sind getrennt: sieht eine Zeile wie "<Zeit> Name: Text" aus,
// laesst sich aber nicht eindeutig deuten (z. B. 2/12/26 ohne AM/PM), gilt der Chat als "Format nicht erkannt" (kopf_unerkannt) statt still falsch gelesen zu werden.
//   iPhone:   [02.12.26, 14:03:12] Name: Text   |  [12/2/26, 2:03:12 PM] Name: Text   |  [2026-12-02 14:03] Name: Text
//   Web:      [14:03, 02.12.2026] Name: Text
//   Android:  02.12.26, 14:03 - Name: Text  |  02.12.26, 2:03 PM - Name: Text  |  02.12.2026 um 14:03 - Name: Text  |  2026-12-02 14:03 - Name: Text  |  02.12.2026 Name: Text
const DATUM_S = String.raw`(?<d>\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[./]\d{1,2}[./]\d{2,4})`;
const ZEIT_S = String.raw`(?<z>\d{1,2}[:.]\d{2}(?:[:.]\d{2})?)(?:\s{0,2}(?<ap>[AaPp])\.?\s?[Mm]\.?)?`;
const KOPF_IOS = new RegExp(String.raw`^(?<pre>\[\s{0,2}` + DATUM_S + String.raw`(?:,?\s{1,3}(?:(?:um|at)\s{1,3})?` + ZEIT_S + String.raw`)?\s{0,2}\]\s{0,3})(?<r>.*)$`, "i");
const KOPF_WEB = new RegExp(String.raw`^(?<pre>\[\s{0,2}` + ZEIT_S + String.raw`,\s{0,3}` + DATUM_S + String.raw`\s{0,2}\]\s{0,3})(?<r>.*)$`, "i");
const KOPF_AND = new RegExp(String.raw`^(?<pre>` + DATUM_S + String.raw`(?:,?\s{1,3}(?:(?:um|at)\s{1,3})?` + ZEIT_S + String.raw`)?(?:\s{0,3}[-–—]\s{0,3}|\s{1,3}))(?<r>.*)$`, "i");

                                                                              
                                        
const z2 = (n        ) => String(n).padStart(2, "0");
function kopfStruktur(zeile        )                   {
  if (zeile.length < 8) return null;
  const kopfTeil = zeile.length > 400 ? zeile.slice(0, 400) : zeile; // der Zeitstempel steht ganz vorn; der Rest der (evtl. sehr langen) Zeile wird nicht durchsucht
  for (const re of [KOPF_IOS, KOPF_WEB, KOPF_AND]) {
    const m = re.exec(kopfTeil);
    if (m && m.groups) return { pre: m.groups.pre, r: zeile.slice(m.groups.pre.length), d: m.groups.d, z: m.groups.z ?? "", ap: m.groups.ap ?? "" };
  }
  return null;
}
/** Datum und Uhrzeit eindeutig deuten, sonst null. 12/2/26: Monat/Tag nur mit AM/PM oder wenn ein Wert > 12 die Reihenfolge beweist; Punkt = Tag.Monat; ISO = Jahr-Monat-Tag. */
function kopfDeuten(g           )              {
  let jahr        , mon        , tag        ;
  if (/^\d{4}-/.test(g.d)) { [jahr, mon, tag] = g.d.split("-").map(Number); }
  else {
    const sep = g.d.includes("/") ? "/" : ".";
    const [a, b, j] = g.d.split(sep);
    if (j.length === 2) jahr = Number(j) + 2000; else if (j.length === 4) jahr = Number(j); else return null;
    const A = Number(a), B = Number(b);
    if (sep === ".") { tag = A; mon = B; }
    else if (A > 12 && B <= 12) { tag = A; mon = B; }
    else if (B > 12 && A <= 12) { mon = A; tag = B; }
    else if (A <= 12 && B <= 12 && g.ap) { mon = A; tag = B; }
    else return null;
  }
  if (tag < 1 || tag > 31 || mon < 1 || mon > 12 || jahr < 2009 || jahr > 2100) return null;
  const d = new Date(Date.UTC(jahr, mon - 1, tag));
  if (d.getUTCMonth() !== mon - 1) return null; // 31.02. u. ae.
  let hm = "";
  if (g.z) {
    const t = g.z.split(/[:.]/);
    let std = Number(t[0]); const min = Number(t[1]);
    if (min > 59) return null;
    if (g.ap) { if (std < 1 || std > 12) return null; std = (std % 12) + (/^p/i.test(g.ap) ? 12 : 0); }
    else if (std > 23) return null;
    hm = `${z2(std)}:${z2(min)}`;
  }
  return { ymd: `${jahr}-${z2(mon)}-${z2(tag)}`, hm };
}

// ---------------------------------------------------------------------------------------------------------- Systemzeilen
const SYSTEM_ZEILE = new RegExp(
  "^(?:" +
    "<(?:medien ausgeschlossen|media omitted|anhang:[^>]{0,120}|attached:[^>]{0,120}|diese nachricht wurde bearbeitet|this message was edited)>" +
    "|(?:bild|video|audio|sticker|gif|dokument|kontakt(?:karte)?|standort|sprachnachricht|datei|umfrage)\\s{1,3}weggelassen" +
    "|(?:diese nachricht wurde gel(?:ö|oe)scht|du hast diese nachricht gel(?:ö|oe)scht|this message was deleted|you deleted this message)\\.?" +
    "|nachrichten und anrufe sind ende-zu-ende-verschl(?:ü|ue)sselt\\.?(?:\\s{1,3}(?:niemand|nur)[^\\n]{0,250})?" +
    "|[^\\n]{0,150}\\.[a-z0-9]{2,5}\\s{0,2}\\(datei angeh(?:ä|ae)ngt\\)" +
    "|(?:verpasster|entgangener) (?:sprach|video)?anruf\\.?" +
  ")$", "i");
const BEARBEITET = /\s{0,3}<(?:diese nachricht wurde bearbeitet|this message was edited)>\s*$/i;
// Systemmeldung hinter dem Zeitstempel (vor dem ersten Doppelpunkt geprueft): "Du hast den Betreff geaendert zu: ...", "Max hat den Gruppennamen geaendert zu: ...",
// "Nachrichten und Anrufe sind Ende-zu-Ende-verschluesselt ...", "Max hat die Gruppe verlassen", "Du wurdest hinzugefuegt"
const SYSTEM_KOPF = /^(?:(?:du|ihr)\s{1,3}(?:hast|habt|wurdest|wurdet)(?![\p{L}])|nachrichten und anrufe(?![\p{L}])|.{0,80}?(?<![\p{L}])(?:hat|haben)\s.{0,80}?(?:ge(?:ä|ae)ndert|hinzugef(?:ü|ue)gt|entfernt|verlassen|erstellt|gel(?:ö|oe)scht|beigetreten|zur(?:ü|ue)ckgesetzt)(?![\p{L}])|.{0,60}?(?<![\p{L}])(?:wurde|wurden|wurdest)\s.{0,60}?(?:hinzugef(?:ü|ue)gt|entfernt)(?![\p{L}])|.{0,60}?sicherheitsnummer.{0,60}|(?:(?:verpasster|entgangener)\s{1,3}(?:sprach|video)?anruf|(?:sprach|video)anruf|missed\s{1,3}(?:voice|video)\s{1,3}call)(?:[,.\s]{0,3}\d{1,3}\s{0,2}(?:sek|sekunden|min|minuten|std)\.?)?\.?\s{0,3}$)/iu;
// Wichtig: Systemzeilen werden nur in ihrer exakten Kurzform entfernt (ganze Nachricht = Systemtext). Eine Kundennachricht, die mit einem Systemwort beginnt
// ("Verpasster Anruf von Ihnen heute, bitte zurueckrufen"), bleibt erhalten.

// ---------------------------------------------------------------------------------------------------------- Absender
const EIGEN_NAME = /stieber|autohaus/i;
const EIGEN_KURZ = new Set(["du", "ich", "you", "me"]);
const normName = (s        ) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " ").trim();
/**
 * Ist der Absender das Autohaus? "ja" = eindeutig (Name mit "Stieber"/"Autohaus", "Du"/"Ich", oder ein eigener Name mit mindestens zwei Woertern).
 * "schwach" = nur ein Ein-Wort-Name oder Kuerzel stimmt ueberein ("Oliver", "OS"): das entscheidet nie allein, der Verkaeufer muss waehlen.
 */
function eigenGrad(name        , eigene          )                            {
  if (EIGEN_NAME.test(name) || EIGEN_KURZ.has(name.trim().toLowerCase())) return "ja";
  const n = normName(name);
  if (!n) return "nein";
  const teileN = n.split(" ");
  let schwach = false;
  for (const e of eigene) {
    const x = normName(e);
    if (!x) continue;
    if (x === n) { if (teileN.length >= 2) return "ja"; schwach = true; continue; }
    const teileX = x.split(" ").filter((t) => t.length >= 3);
    if (x.length >= 6 && teileX.length >= 2 && teileX.every((t) => teileN.includes(t))) return "ja"; // ganzer Name kommt vor ("Kevin Meier" in "Kevin Meier Verkauf")
  }
  return schwach ? "schwach" : "nein";
}
/** Absender ist eine Telefonnummer statt eines Namens (WhatsApp zeigt unbekannte Kontakte so; manchmal mit "~" davor). */
function istNummer(s        )          {
  const t = s.replace(/^[\s~]+/, "");
  if (t.length > 40) return false;
  return /^\+?[\d\s()/-]{7,}$/.test(t) && t.replace(/\D/g, "").length >= 7;
}

                                                                                                  

/** Teilt "Name: Text" hinter dem Zeitstempel. null = keine Kopfzeile (Zeile bleibt Text der laufenden Nachricht). */
function absenderTeilen(rest        , klammer         )                                                             {
  const i = rest.indexOf(":");
  const vorn = i >= 0 ? rest.slice(0, i) : rest;
  if (SYSTEM_KOPF.test(vorn.length > 200 ? vorn.slice(0, 200) : vorn)) return { absender: "", text: rest, system: true };
  if (i > 0 && i <= 60 && !/https?|www\./i.test(vorn)) {
    const nachDoppelpunkt = i === rest.length - 1 || rest[i + 1] === " ";
    // ohne Leerzeichen nach dem Doppelpunkt nur bei einem namenaehnlichen Absender (sonst bliebe die Zeile Text der laufenden Nachricht und der Name stuende im Kundentext)
    if (nachDoppelpunkt || (/^[\p{L}\p{M} '.~+()-]{2,40}$/u.test(vorn.trim()))) {
      return { absender: vorn.trim(), text: rest.slice(i + 1).trim(), system: false };
    }
  }
  return null;
}

function nachrichtenLesen(zeilen          )                                                                     {
  const out              = [];
  let hatKopf = false, unerkannt = false;
  let akt                   = null;
  for (const z of zeilen) {
    const g = kopfStruktur(z);
    const t = g ? absenderTeilen(g.r, g.pre.startsWith("[")) : null;
    const k = g && t ? kopfDeuten(g) : null;
    if (g && t && k) {
      hatKopf = true;
      akt = { ymd: k.ymd, hm: k.hm, absender: t.absender, zeilen: [t.system ? "" : t.text], system: t.system };
      out.push(akt);
      continue;
    }
    // Die Zeile sieht wie "<Zeit> Name: Text" aus, laesst sich aber nicht eindeutig deuten (z. B. 2/12/26 ohne AM/PM): Chat gilt als "Format nicht erkannt".
    if (g && t && !k) unerkannt = true;
    if (akt) akt.zeilen.push(z); // auch eine Zeile, die wie ein Zeitstempel aussieht, bleibt Text der laufenden Nachricht (kein stiller Textverlust)
    else {
      akt = { ymd: "", hm: "", absender: "", zeilen: [z], system: false };
      out.push(akt);
    }
  }
  return { nachrichten: out, hatKopf, unerkannt };
}
/** Eine nicht gedeutete Kopfzeile ("<Zeit> Name: Text") mit dem Namen durch "Absender n" ersetzt; sonst null. */
function kopfZeileAnonym(z        , nr                          )                {
  const g = kopfStruktur(z);
  const t = g ? absenderTeilen(g.r, g.pre.startsWith("[")) : null;
  if (!g || !t || t.system) return null;
  return `${nr(t.absender)}: ${t.text}`;
}

/** Zeilen einer Nachricht ohne Medien-/Systemzeilen; leere Randzeilen weg, Mehrfach-Leerzeilen auf eine. */
function zeilenBereinigen(zeilen          )           {
  const r           = [];
  for (const roh of zeilen) {
    const z = roh.replace(BEARBEITET, "").trim();
    if (z && SYSTEM_ZEILE.test(z)) continue;
    if (!z && (r.length === 0 || r[r.length - 1] === "")) continue;
    r.push(z);
  }
  while (r.length && r[r.length - 1] === "") r.pop();
  return r;
}

// ---------------------------------------------------------------------------------------------------------- Namen
const FIRMA = /(?<![\p{L}])(?:gmbh|mbh|ag|kg|ug|ohg|gbr|e\.?\s?k\.?|co\.?|inc|ltd|autohaus|kfz|werkstatt|autoteile|autohandel|automobile|fahrzeughandel|handel|leasing|bank)(?![\p{L}])|&/iu;
const TITEL = /^(?:dr\.?|prof\.?|dipl\.?(?:-?[\p{L}]+\.?)?|ing\.?|mag\.?|herr|frau|hr\.?|fr\.?|familie|fam\.?)\s+/iu;
function namenReinigen(s        )         {
  return s.replace(/\([^)]{0,40}\)/g, " ").replace(/[^\p{L}\p{M}'’. &-]/gu, " ").replace(/\s+/g, " ").replace(/^[ .'’-]+|[ '’-]+$/g, "").trim();
}

/** Name aus Absenderzeile (kein Telefonnummer-Absender). Firmen als ganzer Nachname "unsicher"; Titel (Dr., Prof., Herr, Frau) sind kein Vorname. */
function nameAusAbsender(abs        )                                                            {
  const roh = abs.replace(/^[\s~]+/, "").trim();
  let n = namenReinigen(roh);
  if (!/\p{L}{2}/u.test(n)) return { vorname: "", nachname: "", sicher: "fehlt" };
  const verlust = n.replace(/[\s.]/g, "").length < roh.replace(/[\s.]/g, "").length; // Emoji, Ziffern, Klammern: der Anzeigename ist nicht sauber
  if (FIRMA.test(n)) return { vorname: "", nachname: n, sicher: "unsicher" };
  for (let i = 0; i < 3 && TITEL.test(n); i++) n = n.replace(TITEL, "");
  if (!/\p{L}{2}/u.test(n)) return { vorname: "", nachname: "", sicher: "fehlt" };
  const woerter = n.split(" ").filter(Boolean);
  const [vorname, nachname] = nameTeilen(n);
  return { vorname, nachname, sicher: !verlust && woerter.length >= 2 && woerter.length <= 3 ? "sicher" : "unsicher" };
}

const STOPP = new Set(("auf aus bei im am in an um zu zum zur von vom über ueber nach mit ohne und oder aber auch noch nur schon wieder jetzt heute gestern morgen gerade sehr danke dank vielen viele " +
  "für fuer hier da dort ich wir sie ihr ihre ihren euch uns mich mir dir der die das den dem ein eine einen einem suche suchen habe haben bin ist sind war möchte moechte würde wuerde " +
  "interessiert interessent interessenten kunde privat händler haendler hallo guten tag abend moin servus grüße gruesse gruß gruss freundliche herzliche beste liebe geehrte mfg lg vg " +
  "familie fam herr frau autohaus stieber kfz gmbh stuttgart bitte leider kurz frage fragen angebot preis auto fahrzeug wagen nummer nr tel telefon handy mail email").split(" "));
const NAME_WORT = "\\p{Lu}[\\p{L}'’-]{1,24}";
const NAME_KANDIDAT = new RegExp(`^(Herr|Frau|Dr\\.?|Prof\\.?)?\\s{0,3}(${NAME_WORT}(?:\\s{1,3}${NAME_WORT}){0,2})(?![\\p{L}\\p{N}'’-])`, "u");
const NAME_EINLEITUNG = /(?:mein name ist|ich hei(?:ß|ss)e|hier (?:ist|spricht)|ich bin)\s{1,3}/gi;
const GRUSS = /^(?:mit freundlichen gr(?:ü|ue)(?:ß|ss)en|freundliche gr(?:ü|ue)(?:ß|ss)e|viele gr(?:ü|ue)(?:ß|ss)e|beste gr(?:ü|ue)(?:ß|ss)e|liebe gr(?:ü|ue)(?:ß|ss)e|herzliche gr(?:ü|ue)(?:ß|ss)e|gr(?:ü|ue)(?:ß|ss)e|mfg|lg|vg|gru(?:ß|ss)|danke|vielen dank)[\s,.!:-]{0,5}(.{0,60})$/i;

/** Pruefen, ob der Kandidat wie ein Name aussieht: Stoppwoerter, "Autohaus"/"Stieber", Firmen sind kein Name; ohne Anrede mindestens zwei Woerter. */
function namensKandidat(k                        , ganzeZeile         , rest        )                                               {
  if (!k) return null;
  const woerter = k[2].split(/\s+/);
  if (woerter.some((w) => STOPP.has(w.toLowerCase().replace(/[.'’-]/g, "")))) return null;
  if (FIRMA.test(k[2]) || EIGEN_NAME.test(k[2])) return null;
  if (!k[1] && woerter.length < 2) return null;
  const nach = rest.slice(k[0].length);
  if (ganzeZeile ? !/^\s*[.,!;:-]*\s*$/.test(nach) : !/^\s*(?:$|[.,!;:\n-])/.test(nach)) return null;
  const [vorname, nachname] = nameTeilen(k[2]);
  return nachname ? { vorname, nachname } : null;
}

/** Name aus dem Text (Selbstvorstellung oder Grussformel mit Namen). Immer "unsicher". Im Zweifel leer. */
function nameAusText(zeilen          )                                               {
  const text = zeilen.join("\n");
  NAME_EINLEITUNG.lastIndex = 0;
  for (const m of text.matchAll(NAME_EINLEITUNG)) {
    const rest = text.slice((m.index ?? 0) + m[0].length, (m.index ?? 0) + m[0].length + 80);
    const n = namensKandidat(NAME_KANDIDAT.exec(rest), false, rest);
    if (n) return n;
  }
  for (let i = zeilen.length - 1; i >= 0 && i >= zeilen.length - 6; i--) {
    const g = GRUSS.exec(zeilen[i].trim());
    if (!g) continue;
    const kandidat = g[1].trim() || (zeilen[i + 1] ?? "").trim();
    const n = namensKandidat(NAME_KANDIDAT.exec(kandidat), true, kandidat);
    if (n) return n;
  }
  return null;
}

// ---------------------------------------------------------------------------------------------------------- Telefon im Text
const URL_TEIL = /(?:https?:\/\/|www\.)[^\s<>"]{1,300}/gi;
const IBAN_TEIL = /(?<![\p{L}\p{N}])[A-Za-z]{2}\d{2}(?: ?\d{4}){2,7}(?: ?\d{1,4})?(?!\d)|iban[\s:]{0,3}[\d ]{10,40}|(?<![\p{L}\p{N}])(?:\d{4} ){4,7}\d{1,4}(?!\d)/giu;
const FIN_TEIL = /(?<![\p{L}\p{N}])[A-HJ-NPR-Z0-9]{17}(?![\p{L}\p{N}])/g;
const maskieren = (s        , re        ) => s.replace(re, (m) => " ".repeat(m.length));
const ende8 = (s        ) => s.replace(/\D/g, "").slice(-8);

const FENSTER_GRENZE = /[.,;!?\n]/;
const PREIS_WORT = /(?<![\p{L}])(?:preis|betrag|budget|anzahlung|kaufpreis|kosten|euro|eur|summe|rate|finanzier|zahle|zahlen|vb)/iu;
const BESITZ_FREMD = /(?<![\p{L}])(?:ihre|ihrer|ihren|ihr|eure|euer|deine|deinen|dein|ihnen)(?![\p{L}])[^\n]*$|(?<![\p{L}])sie\s{1,3}(?:unter|auf|über|ueber|an|bei)(?![\p{L}])\s*[:-]?\s*$/iu;
const BESITZ_EIGEN = new RegExp(
  "(?<![\\p{L}])(?:" +
    "meine?r?n?\\s{1,3}(?:\\p{L}+\\s{1,3}){0,2}(?:nummer|rufnummer|handy|handynummer|mobil|mobilnummer|telefon|telefonnummer|festnetz|durchwahl)" +
    "|meine?\\s{1,3}(?:nummer\\s{1,3})?ist" +
    "|erreichbar\\s{1,3}(?:ab|auf|unter|per)(?:\\s{1,3}der\\s{1,3}nummer)?" +
    "|ich\\s{1,3}bin\\s{1,3}(?:\\p{L}+\\s{1,3}){0,2}unter" +
    "|r(?:ü|ue)ckruf\\s{1,3}(?:bitte\\s{1,3})?(?:unter|an|auf)" +
    "|(?:rufen|erreichen)\\s{1,3}sie\\s{1,3}mich\\s{1,3}(?:bitte\\s{1,3})?(?:unter|auf|an|zur(?:ü|ue)ck)(?:\\s{1,3}(?:unter|auf))?" +
    "|zur(?:ü|ue)ckrufen\\s{1,3}(?:unter|auf|an)" +
    "|melden\\s{1,3}(?:sie\\s{1,3}sich\\s{1,3})?(?:bitte\\s{1,3})?unter" +
  ")(?![\\p{L}])\\s{0,3}[:-]?\\s{0,3}$", "iu");
// "Mein Mann Handynummer ...", "Nummer meiner Frau ...": die Nummer gehoert einer anderen Person, nie "sicher" (und nicht vorbelegt)
const PERSON_FREMD = /(?<![\p{L}])(?:mein|meine|meinem|meinen|meiner|meines)\s{1,3}(?:mann|männer|frau|ehemann|ehefrau|sohn|tochter|vater|mutter|bruder|schwester|freund|freundin|kollege|kollegin|partner|partnerin|eltern|nachbar|nachbarin|chef|chefin|firma|büro|buero|geschäft|geschaeft|kind|kinder|opa|oma|onkel|tante|cousin|cousine|schwager|schwägerin|mitarbeiter|mitarbeiterin|bekannte|bekannter|bekannten)\p{L}{0,4}(?![\p{L}])/iu;
const BESITZ_LABEL = /(?<![\p{L}])(?:tel\.?|telefon|handy|mobil|mobilnummer|handynummer|rufnummer|whatsapp)\s{0,3}[:-]?\s{0,3}$/iu;

                                                                   
/** Alle Rufnummern im Text: ohne Nummern des Autohauses, ohne Zahlen nach Preis-/Betragswoertern, ohne IBAN, URLs, FIN. Art = wem sie gehoeren. */
function telefonKandidaten(text        )                                     {
  let w = maskieren(maskieren(maskieren(text, URL_TEIL), IBAN_TEIL), FIN_TEIL);
  // Mehrere Nummern in einer Zeile ("0172 3334455 / 0172 3334456"): der Schraegstrich mit Leerzeichen trennt sie (gleiche Laenge, damit die Positionen stimmen)
  w = w.replace(/(\s{1,3})[/|](\s{1,3})/g, (_m, a        , b        ) => a + ";" + b);
  const kand            = [];
  for (let n = 0; n < 8; n++) {
    const t = kundentelefon(w);
    if (!t) break;
    const idx = w.indexOf(t);
    if (idx < 0) break;
    w = w.slice(0, idx) + " ".repeat(t.length) + w.slice(idx + t.length);
    if (AUTOHAUS_NUMMERN_ENDE8.includes(ende8(t))) continue;
    let fenster = text.slice(Math.max(0, idx - 45), idx);
    const g = Math.max(fenster.lastIndexOf("\n"), ...[".", ",", ";", "!", "?"].map((c) => fenster.lastIndexOf(c)));
    if (g >= 0 && FENSTER_GRENZE.test(fenster[g])) fenster = fenster.slice(g + 1);
    if (PREIS_WORT.test(fenster.slice(-30)) || /^\s{0,2}(?:€|eur)/i.test(text.slice(idx + t.length, idx + t.length + 6))) continue; // Betrag, keine Rufnummer
    kand.push({ wert: t, art: BESITZ_FREMD.test(fenster) || PERSON_FREMD.test(fenster) ? "fremd" : BESITZ_EIGEN.test(fenster) || BESITZ_LABEL.test(fenster) ? "eigen" : "unklar" });
  }
  return { kand, maske: w };
}

// ---------------------------------------------------------------------------------------------------------- Fahrzeugnummer
const FZ_LINK = /[?&]fahrzeug=(\d{6})(?!\d)/gi;
const FZ_LABEL = /(?<![\p{L}\p{N}])(?:fahrzeug-?\s?nr|fahrzeugnummer|fahrzeug|angebotsnummer|angebot|inseratsnummer|inserat|nummer|nr)\.?\s{0,3}[:#]?\s{0,3}([1-9]\d{5})(?!\d)/giu;
const FZ_NACKT = /(?<![\p{L}\p{N}.,+/#-])([1-9]\d{5})(?!\d)/gu;
const FZ_VOR_NEIN = /(?<![\p{L}])(?:rechnung\p{L}*|kunden?\p{L}*|telefon\p{L}*|tel|handy\p{L}*|mobil\p{L}*|auftrags?\p{L}*|bestell\p{L}*|ihre|ihr|konto|iban|plz|postleitzahl)\.?\s{0,3}$|(?:^|[.!?:,\n]\s{0,3})meine?\s{0,3}$/iu; // "Meine Nummer" am Satzanfang gehoert dem Kunden, "Ich meine Nr. ..." nicht
const FZ_NACH_NEIN = /^(?:[.,]\s?\d|\s+\d|\s{0,2}(?:km|€|eur|euro|%|kg|ps|kw))/i;
/** 6-stellige Fahrzeugnummern im Text: sicher = aus dem Link oder nach einem Fahrzeug-Label; nackt = nur eine sechsstellige Zahl (bitte pruefen). */
function fahrzeugnummern(text        , maske        )                                        {
  const sicher           = [], nackt           = [];
  const ok = (src        , idx        , len        , labelStart        ) => {
    if (FZ_NACH_NEIN.test(src.slice(idx + len, idx + len + 8))) return false;
    const vor = src.slice(Math.max(0, labelStart - 30), labelStart).replace(/(?:nr|nummer)\.?\s{0,3}[:#]?\s{0,3}$/i, "");
    return !FZ_VOR_NEIN.test(vor);
  };
  FZ_LINK.lastIndex = 0;
  for (const m of text.matchAll(FZ_LINK)) if (!sicher.includes(m[1])) sicher.push(m[1]);
  FZ_LABEL.lastIndex = 0;
  for (const m of text.matchAll(FZ_LABEL)) {
    const idx = (m.index ?? 0) + m[0].length - 6;
    if (ok(text, idx, 6, m.index ?? 0) && !sicher.includes(m[1])) sicher.push(m[1]);
  }
  FZ_NACKT.lastIndex = 0;
  for (const m of maske.matchAll(FZ_NACKT)) {
    const idx = m.index ?? 0;
    if (sicher.includes(m[1]) || nackt.includes(m[1])) continue;
    if (ok(maske, idx, 6, idx)) nackt.push(m[1]);
  }
  return { sicher, nackt };
}

// ---------------------------------------------------------------------------------------------------------- Hauptfunktion
const FORMAT_UNERKANNT_HINWEIS = "Das Format des Chats wurde nicht erkannt. Bitte alle Felder von Hand prüfen.";

/**
 * Format nicht erkannt: mindestens eine Zeile sieht wie "<Datum/Zeit> Name: Text" aus, ist aber nicht eindeutig lesbar. Dann wird nichts geraten:
 * Name, Telefon und Fahrzeugnummer bleiben leer (nichts vorbelegt, nichts "sicher"), der Chat steht ohne Namen und ohne "Kunde:" im Verlauf
 * (die Sprecher heissen "Absender 1", "Absender 2", Text ohne Zuordnung "Unbekannt"), das Datum bleibt leer. Die Oberflaeche verlangt eine Bestaetigung.
 */
function unerkanntErgebnis(nachrichten             , hatKopf         , hinweise          , gekuerzt         )             {
  const nummern = new Map                ();
  const nr = (n        ) => {
    const k = normName(n) || n;
    if (!nummern.has(k)) nummern.set(k, nummern.size + 1);
    return `Absender ${nummern.get(k)}`;
  };
  const echte = nachrichten.filter((n) => !n.system).map((n) => ({ ...n, zeilen: zeilenBereinigen(n.zeilen) })).filter((n) => n.zeilen.length > 0);
  const mitDatum           = [], ohneDatum           = [];
  for (const n of echte) {
    let kopf = "";
    if (n.absender) kopf = nr(n.absender) + ": ";
    const zl = n.zeilen.map((z) => kopfZeileAnonym(z, nr) ?? z);
    if (!n.absender && !kopfZeileAnonym(n.zeilen[0], nr)) kopf = "Unbekannt: ";
    const datum = n.ymd ? `${n.ymd.split("-").reverse().join(".")}${n.hm ? " " + n.hm : ""} ` : "";
    mitDatum.push(datum + kopf + zl[0], ...zl.slice(1));
    ohneDatum.push(kopf + zl[0], ...zl.slice(1));
  }
  const chatK = chatKuerzen(mitDatum.join("\n"));
  const text = ohneDatum.join("\n").trim();
  return {
    modus: hatKopf ? "chat" : "text", absender: [], auswahl_noetig: false,
    vorname: "", nachname: "", telefon: "", telefon_kandidaten: [], fahrzeugnr: "", fahrzeugnr_kandidaten: [],
    datum: "", uhrzeit: "", letzte_datum: "", letzte_uhrzeit: "",
    text, chat_text: chatK.text, chat_gekuerzt: chatK.gekuerzt, autohaus_antworten: false,
    sicherheit: { name: "fehlt", telefon: "fehlt", fahrzeugnr: "fehlt", datum: "fehlt", text: text ? "unsicher" : "fehlt" },
    hinweise: [...hinweise, FORMAT_UNERKANNT_HINWEIS], gekuerzt, kopf_unerkannt: true,
  };
}

function whatsappLesen(roh        , opt        = {})             {
  const hinweise           = [];
  let eingabe = String(roh ?? "");
  const gekuerzt = eingabe.length > WA_MAX;
  if (gekuerzt) {
    eingabe = eingabe.slice(0, WA_MAX);
    hinweise.push(`Der Text war länger als ${WA_MAX.toLocaleString("de-DE")} Zeichen und wurde abgeschnitten.`);
  }
  const zeilen = eingabe.replace(STEUER, "").replace(LEERRAUM, " ").split(ZEILENENDE).map((z) => z.trimEnd());
  const { nachrichten, hatKopf, unerkannt } = nachrichtenLesen(zeilen);
  const modus                  = hatKopf ? "chat" : "text";
  if (unerkannt) return unerkanntErgebnis(nachrichten, hatKopf, hinweise, gekuerzt);

  const eigene = [...(opt.eigene ?? []), ...(opt.eigener ? [opt.eigener] : [])];
  const echte = nachrichten.filter((n) => !n.system).map((n) => ({ ...n, zeilen: zeilenBereinigen(n.zeilen) })).filter((n) => n.zeilen.length > 0);
  const zaehler = new Map                ();
  for (const n of echte) if (n.absender) zaehler.set(n.absender, (zaehler.get(n.absender) ?? 0) + 1);
  const bestaetigt = !!opt.kunde && zaehler.has(opt.kunde);
  const eigenHier = (a        ) => (opt.eigener === a) || (!(bestaetigt && opt.kunde === a) && eigenGrad(a, eigene) === "ja");
  // "schwach": nur ein Ein-Wort-Name oder Kuerzel stimmt mit einem eigenen Namen ueberein ("Oliver", "OS"). Das entscheidet nie allein: der Verkaeufer muss waehlen.
  const schwachHier = (a        ) => opt.eigener !== a && !(bestaetigt && opt.kunde === a) && eigenGrad(a, eigene) === "schwach";
  const fremde = [...zaehler.keys()].filter((a) => !eigenHier(a));
  const entschieden = bestaetigt || !!opt.eigener; // der Verkaeufer hat schon gewaehlt: dann entscheidet seine Wahl, nicht mehr der Namensvergleich
  const schwache = entschieden ? [] : fremde.filter(schwachHier);

  let kunde = "";
  if (bestaetigt) kunde = opt.kunde          ;
  else if (fremde.length === 1) kunde = fremde[0];
  const einzel = zaehler.size === 1;
  const auswahlNoetig = modus === "chat" && !bestaetigt && zaehler.size > 0 && (fremde.length !== 1 || einzel || schwache.length > 0);
  // Ein einziger Absender kann auch der Verkaeufer selbst sein: nichts davon ist "sicher", solange es nicht bestaetigt ist
  // Solange die Auswahl offen ist (ein Absender, Rollen unklar, mehrere moegliche Kunden), ist nichts "sicher" (auch kein Feld "erkannt").
  const unbestaetigt = auswahlNoetig;
  const kappe = (s            )             => (unbestaetigt && s === "sicher" ? "unsicher" : s);
  if (auswahlNoetig && schwache.length > 0) hinweise.push("Ein Absender heißt wie ein Mitarbeiter (nur Vorname oder Kürzel). Bitte unten auswählen, wer der Kunde ist.");
  else if (auswahlNoetig && fremde.length === 0) hinweise.push("Es wurden nur Nachrichten des Autohauses gefunden. Wähle unten den Kunden aus, falls er trotzdem so heißt.");
  else if (auswahlNoetig && fremde.length >= 2) hinweise.push("Im Chat schreiben mehrere Personen. Bitte unten den Kunden auswählen.");
  else if (auswahlNoetig && unbestaetigt) hinweise.push("Im Chat schreibt nur eine Person. Bitte unten bestätigen, ob das der Kunde ist.");
  const absender               = [...zaehler.entries()].map(([name, nachrichtenZahl]) => ({ name, nachrichten: nachrichtenZahl, eigen: eigenHier(name) && name !== kunde, kunde: name === kunde }));

  // Kundennachrichten: der Kunde (und Text ohne Absender); bei offener Auswahl mit mehreren moeglichen Kunden nichts zuordnen
  const ambig = !kunde && modus === "chat" && fremde.length >= 2;
  // Text vor der ersten Kopfzeile (Fragment ohne Absender) zaehlt im Chat nicht als Kundentext; nur ein Text ganz ohne Zeitstempel (modus "text") ist Kundentext.
  const ohneAbsenderOk = (n                      ) => n.absender === "" && modus === "text";
  const kundenNachrichten = echte.filter((n) => (kunde ? n.absender === kunde || ohneAbsenderOk(n) : ohneAbsenderOk(n) || (ambig && n.absender !== "" && !eigenHier(n.absender))));
  const kundenZeilen           = [];
  for (const n of kundenNachrichten) {
    if (kundenZeilen.length) kundenZeilen.push("");
    kundenZeilen.push(...n.zeilen);
  }
  const text = kundenZeilen.join("\n").trim();
  // Ganzer Chat fuer den Verlauf: feste Sprecherangabe statt Namen (keine Mitarbeiternamen im Verlauf)
  const sprecher = (a        ) => (a === "" ? (modus === "chat" ? "Unbekannt" : "Kunde") : kunde && a === kunde ? "Kunde" : kunde ? "Autohaus" : eigenHier(a) ? "Autohaus" : "Kunde");
  const chatNachr = echte.map((n) => ({ sp: sprecher(n.absender), t: `${n.ymd ? `${n.ymd.split("-").reverse().join(".")}${n.hm ? " " + n.hm : ""} ` : ""}${sprecher(n.absender)}: ${n.zeilen.join("\n")}` }));
  const chatK = chatKuerzen(chatNachr.map((m) => m.t).join("\n"));
  const autohausAntworten = modus === "chat" && chatNachr.some((m) => m.sp === "Autohaus");

  // Name und Telefon aus dem Absender
  let vorname = "", nachname = "", telefon = "";
  let sName             = "fehlt", sTel             = "fehlt";
  const kand           = [];
  if (kunde) {
    if (istNummer(kunde)) {
      telefon = kundentelefon(kunde.replace(/^[\s~]+/, ""));
      if (telefon) sTel = kappe("sicher");
      else hinweise.push("Die Rufnummer im Chat sieht unvollständig aus. Bitte die Nummer prüfen.");
    } else {
      const n = nameAusAbsender(kunde);
      vorname = n.vorname; nachname = n.nachname; sName = kappe(n.sicher);
    }
  }
  const kundeFest = !ambig && (!!kunde || modus === "text");
  if (!nachname && kundeFest) {
    const n = nameAusText(kundenZeilen);
    if (n) { vorname = n.vorname; nachname = n.nachname; sName = "unsicher"; }
  }
  const tk = telefonKandidaten(text);
  if (!telefon && kundeFest) {
    const eig = tk.kand.filter((k) => k.art === "eigen");
    const nichtFremd = tk.kand.filter((k) => k.art !== "fremd");
    if (tk.kand.length === 1 && nichtFremd.length === 1) {
      telefon = nichtFremd[0].wert;
      sTel = nichtFremd[0].art === "eigen" ? kappe("sicher") : "unsicher";
    } else if (tk.kand.length > 1) {
      const wahl = eig.length ? eig[0] : nichtFremd[0];
      if (wahl) { telefon = wahl.wert; sTel = "unsicher"; }
    }
    if (tk.kand.length > 1 || (tk.kand.length === 1 && !telefon)) {
      for (const k of tk.kand) if (!kand.includes(k.wert)) kand.push(k.wert);
      hinweise.push(tk.kand.length > 1 ? `Mehrere Nummern im Text: ${kand.join(", ")}. Bitte die richtige wählen.` : `Die Nummer im Text (${kand[0]}) gehört wohl nicht zum Kunden. Bitte prüfen.`);
    }
  }

  // Fahrzeugnummer: erst im Kundentext, sonst in den Nachrichten des Autohauses (dann "unsicher")
  let fahrzeugnr = "";
  let fzKand           = [];
  let sFz             = "fehlt";
  if (!ambig) {
    const im = fahrzeugnummern(text, tk.maske);
    if (im.sicher.length === 1) { fahrzeugnr = im.sicher[0]; sFz = kappe("sicher"); }
    else if (im.sicher.length > 1) { fzKand = im.sicher; sFz = "unsicher"; }
    else if (im.nackt.length === 1) { fahrzeugnr = im.nackt[0]; sFz = "unsicher"; }
    else if (im.nackt.length > 1) { fzKand = im.nackt; sFz = "unsicher"; }
    // Fahrzeugnummern aus Antworten des Autohauses werden nie uebernommen (nur Kundennachrichten)
    if (fzKand.length) hinweise.push(`Mehrere Fahrzeugnummern gefunden (${fzKand.join(", ")}). Bitte die richtige eintragen.`);
    else if (sFz === "unsicher" && fahrzeugnr && !hinweise.some((h) => h.includes("Autohauses"))) hinweise.push(unbestaetigt ? "Die Fahrzeugnummer ist nicht bestätigt. Bitte prüfen." : "Die Fahrzeugnummer ist nur eine sechsstellige Zahl ohne Bezeichnung. Bitte prüfen.");
  }

  // Datum der ersten und der letzten Kundennachricht
  const mitDatum = kundenNachrichten.filter((n) => n.ymd);
  const erste = mitDatum[0], letzte = mitDatum[mitDatum.length - 1];
  const datum = erste?.ymd ?? "";

  return {
    modus, absender, auswahl_noetig: auswahlNoetig,
    vorname, nachname, telefon, telefon_kandidaten: kand,
    fahrzeugnr, fahrzeugnr_kandidaten: fzKand,
    datum, uhrzeit: erste?.hm ?? "", letzte_datum: letzte?.ymd ?? "", letzte_uhrzeit: letzte?.hm ?? "",
    text, chat_text: chatK.text, chat_gekuerzt: chatK.gekuerzt, autohaus_antworten: autohausAntworten,
    sicherheit: { name: sName, telefon: sTel, fahrzeugnr: sFz, datum: datum ? kappe("sicher") : "fehlt", text: text ? kappe("sicher") : "fehlt" },
    hinweise, gekuerzt, kopf_unerkannt: unerkannt,
  };
}

return { lesen: whatsappLesen, WA_MAX: WA_MAX };
})();
/* WUE-LESER-ENDE */
  /* ---- Paket WÜ, nur Demo: erfundene Beispiel-Chats und Dublettenprüfung im Speicher (der Chat-Leser selbst ist WA_LESER, erzeugt aus dem echten Leser) ---- */
  var DEMO_WA_BEISPIELE = [
    { titel: 'Beispiel 1: iPhone, Fahrzeug-Link', text: '[02.12.26, 14:03:12] Berta Beispiel: Guten Tag, ist der Tucson noch verfügbar?\nhttps://www.autohaus-stieber.de/details.php?fahrzeug=900001&fahrzeugnr_filter=1\nRückruf bitte unter 0171 5550001.\n[02.12.26, 14:05:40] Autohaus Stieber: Guten Tag, ja, er steht bei uns.' },
    { titel: 'Beispiel 2: Österreich, ohne Name', text: '02.12.26, 14:10 - +43 664 5551234: Servus, ich interessiere mich für Nr. 900003.\nIst ein Export nach Österreich möglich?\n02.12.26, 14:12 - Oliver Stieber: Gerne, ich rufe Sie an.' },
    { titel: 'Beispiel 3: nur ein Absender', text: '[14:03, 02.12.2026] Karl Muster: Hallo, ich suche einen Kia Sportage, Diesel, bis 30.000 Euro.\n[14:04, 02.12.2026] Karl Muster: Rufen Sie mich bitte zurück: 0160 5552222' },
    { titel: 'Beispiel 4: doppelte Anfrage', text: '[02.12.26, 15:03:12] Max Mustermann: Hallo, ist Nr. 900002 noch da?\nRückruf bitte unter 0171 0000002\n[02.12.26, 15:05:00] Autohaus Stieber: Ja' },
    { titel: 'Beispiel 5: ohne Fahrzeug-Nr., bekannte Nummer', text: '[02.12.26, 16:03:12] Max Mustermann: Guten Tag, hat sich schon jemand zum Angebot gemeldet? Mein Handy: 0171 0000002\n[02.12.26, 16:05:00] Autohaus Stieber: Wir schauen nach.' },
    { titel: 'Beispiel 6: Format nicht erkannt', text: '[2/12/26, 14:03:12] Lisa Muster: Hallo, ich interessiere mich für Nr. 900001. Meine Nummer ist 0172 3334455\n[2/12/26, 14:05:12] Autohaus Stieber: Guten Tag, gern.' },
  ];
  function demoWaDublette(nr, tel, t) {
    var kern = function (s) { return String(s || '').replace(/\D/g, '').slice(-8); }, g = ymdPlus(t, -30);
    var info = function (x) { return { id: x.id, name: x.name, vorname: x.vorname, status: x.status, verkaeufer: x.verkaeufer, anfrage: x.anfrage, fahrzeugnr: x.fahrzeugnr, hersteller: x.hersteller, modell: x.modell }; };
    if (nr && !/^\d{4,8}$/.test(nr)) return { geprueft: false, gefunden: false, grund: 'Die Fahrzeugnummer ist ungültig (nur Ziffern). Doppelte Anfragen können nicht geprüft werden.' };
    if (String(tel || '').replace(/\D/g, '').length < 8) return { geprueft: false, gefunden: false, grund: 'Ohne vollständige Telefonnummer kann keine doppelte Anfrage erkannt werden.' };
    if (!nr) {
      var tr = D.leads.filter(function (x) { return kern(x.telefon) === kern(tel) && (!x.anfrage || x.anfrage >= g); })
        .sort(function (a, c) { return String(c.anfrage_iso).localeCompare(String(a.anfrage_iso)); }).slice(0, 5).map(info);
      return { geprueft: true, gefunden: false, telefon_treffer: tr, grund: 'Ohne Fahrzeugnummer wurde nur nach der Telefonnummer gesucht.' };
    }
    var dub = null, weitere = 0;
    D.leads.forEach(function (x) {
      if (x.fahrzeugnr !== nr || (x.anfrage && x.anfrage < g)) return;
      if (kern(x.telefon) === kern(tel)) dub = dub || x; else weitere++;
    });
    if (!dub) return { geprueft: true, gefunden: false, weitere_zum_fahrzeug: weitere };
    return { geprueft: true, gefunden: true, weitere_zum_fahrzeug: weitere, vorhanden: info(dub) };
  }
  function demoWaOpt(b, kuerzel) { return { kunde: String(b.kunde_absender || ''), eigener: String(b.eigener_absender || ''), eigene: ['M1', 'M2', 'M3', kuerzel, EG.nutzerName()] }; }

  async function demoApi(aktion, b) {
    demoStart();
    await new Promise(function (ok) { setTimeout(ok, 80); });
    var t = heuteBerlin(), kuerzel = 'M1';
    var finde = function (id) {
      var z = D.leads.filter(function (x) { return x.id === String(id); })[0];
      if (!z) { var e = new Error('Lead nicht gefunden'); e.status = 404; throw e; }
      return z;
    };
    var block = function (ueber, zeilen) { return [EG.fmtDatum(t) + ' - ' + kuerzel + ': ' + ueber].concat(zeilen.filter(Boolean).map(function (x) { return '- ' + x; })).join('\n'); };
    switch (aktion) {
      case 'me':
        return { email: EG.nutzer(), rolle: EG.rolle, kuerzel: kuerzel, name: EG.nutzerName(), testmodus: false, push_abos: 0, vapid_public: null, auswahl: DEMO_AUSWAHL, verkaeufer_aktiv: DEMO_AKTIV.slice() };
      case 'faellig': {
        var grenzeNeu = ymdPlus(t, -30);
        var offen = D.leads.filter(function (z) { return !/^\s*[67]/.test(z.status); });
        var neuOhne = offen.filter(function (z) { return /^\s*1/.test(z.status) && !z.verkaeufer && z.anfrage >= grenzeNeu; });
        var faellig = offen.filter(function (z) { return neuOhne.indexOf(z) < 0 && z.wiedervorlage && z.wiedervorlage <= t; })
          .sort(function (a, c) { return c.wiedervorlage.localeCompare(a.wiedervorlage); });
        neuOhne.sort(function (a, c) { return c.anfrage.localeCompare(a.anfrage); });
        return { heute: t, faellig: faellig.map(kopieZeile), neu_ohne_verkaeufer: neuOhne.map(kopieZeile) };
      }
      case 'lead': return { lead: demoEinzel(finde(b.id)) };
      case 'alle': return { leads: D.leads.map(demoMit) };
      case 'bearbeiten': {
        var bz = finde(b.id), namen = [];
        demoStandPruefen(bz, b.stand);
        Object.keys(b.felder).forEach(function (k) {
          var w = b.felder[k];
          if (k === 'inzahlungnahme' || k === 'finanzierung') w = w === 'ja';   // Ja/Nein kommt als 'ja'/'nein'
          bz[k] = w; namen.push(k);
        });
        bz.notiz = EG.fmtDatum(t) + ' - ' + kuerzel + ': geändert: ' + namen.join(', ') + (bz.notiz ? '\n\n' + bz.notiz : '');
        bz.geaendert = demoStempel();
        return { trocken: false, id: bz.id, gespeichert: namen, lead: demoMit(bz) };
      }
      case 'demo_neu': {
        var dn = Object.assign(demoStandard(t), { id: String(D.next++), name: 'Neukunde', vorname: 'Nora', herkunft: 'AutoScout24', ueber: 'E-Mail', telefon: '0711 0000099', hersteller: 'Kia', modell: 'Sportage 1.6 Demo', fahrzeugnr: '900002', notiz: 'Demo: gerade eingegangen.', anfrage_iso: t + 'T08:30:00Z', wiedervorlage: ymdPlus(t, 1) });
        dn.nachfass_naechster = demoNachfassFeld(dn, t);
        D.leads.push(dn);
        return { id: dn.id };
      }
      case 'kontakt': {
        // Verhalten wie im Vertrag zur Aktion „kontakt“ (Backend), hier nur im Speicher
        var z = finde(b.id), e = b.ergebnis;
        demoStandPruefen(z, b.stand);
        var text = { erreicht: 'Kunde erreicht', termin: 'Termin vereinbart', angebot: 'Angebot geschickt', geschrieben: 'geschrieben, wartet auf Antwort', nicht_erreicht: 'nicht erreicht', kein_interesse: 'kein Interesse' }[e];
        if (!text) throw new Error('unbekanntes Ergebnis');
        if (b.kanal !== undefined && b.kanal !== '' && e === 'geschrieben' && b.kanal !== 'mail' && b.kanal !== 'whatsapp') throw new Error('Kanal ungültig');
        var kanalText = e === 'geschrieben' && b.kanal === 'mail' ? 'Mail' : (e === 'geschrieben' && b.kanal === 'whatsapp' ? 'WhatsApp' : '');
        var ruhend = b.ruhend === true;
        if (ruhend && ['erreicht', 'nicht_erreicht', 'geschrieben', 'angebot'].indexOf(e) < 0) throw new Error('„Ruhend“ gibt es hier nicht.');
        if (ruhend && b.wiedervorlage) throw new Error('„Ruhend“ und ein Datum passen nicht zusammen.');
        var jetzt = jetztBerlin(), terminText = '', mitTermin = false;
        if (e === 'termin') {
          if (b.termin_am) {
            if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(b.termin_am)) throw new Error('Termin ungültig');
            if (b.termin_am < jetzt) throw new Error('Der Termin liegt in der Vergangenheit');
            terminText = 'Termin: ' + fmtLokal(b.termin_am); mitTermin = true;
          } else if (String(b.termin || '').trim()) terminText = 'Termin: ' + b.termin;   // altes Dashboard: Freitext
          else throw new Error('Termin fehlt');
        }
        if (e === 'kein_interesse') {
          if (!b.grund || DEMO_AUSWAHL.field_19.indexOf(b.grund) < 0) throw new Error('Grund fehlt oder unbekannt');
          if (b.grund === 'keine Rückmeldung' || b.grund === 'kauft später') throw new Error('„' + b.grund + '“ ist kein Abschluss mehr. Bitte „Geschrieben, warte auf Antwort“ wählen und ein Datum setzen.');
          if (b.grund === 'sonstige Gründe' && !String(b.notiz || '').trim()) throw new Error('Bei „sonstige Gründe“ bitte kurz schreiben, warum.');
        }
        var wv = b.wiedervorlage;
        if (e !== 'kein_interesse' && wv && (!/^\d{4}-\d{2}-\d{2}$/.test(wv) || wv < t)) throw new Error('Wiedervorlage ungültig');
        // Status
        if (e === 'erreicht') { var neuStatus = demoStufeNach(z.status); if (neuStatus) z.status = neuStatus; }
        else if (e === 'geschrieben') { if (!z.status || /^\s*1/.test(z.status)) z.status = DEMO_AUSWAHL.field_3[1]; }   // leer oder 1 → „2 Kontakt“, sonst unverändert
        else if (e === 'termin') z.status = DEMO_AUSWAHL.field_3[4];
        else if (e === 'angebot') { if (!/^\s*5/.test(z.status)) z.status = DEMO_AUSWAHL.field_3[7]; }   // ein Status 5 bleibt stehen
        else if (e === 'kein_interesse') { z.status = DEMO_AUSWAHL.field_3[6]; z.grund = b.grund; }
        // Spalten
        var notizText = String(b.notiz || '').trim();
        z.letzter_kontakt = t; z.letzter_kontakt_zeit = jetzt.slice(11);
        if (!z.erste_reaktion) z.erste_reaktion = jetzt;
        var besp = e === 'nicht_erreicht' && notizText ? 'nicht erreicht: ' + notizText
          : (notizText || (e === 'geschrieben' ? (kanalText ? kanalText + ' geschrieben, wartet auf Antwort' : text) : text));
        z.besprochen = besp.slice(0, 1500);
        if (ruhend) z.naechster_schritt = 'Ruhend';
        else if (e === 'geschrieben' && b.schritt !== undefined && !String(b.schritt || '').trim()) z.naechster_schritt = 'Wartet auf Kunde';
        else if (b.schritt !== undefined) z.naechster_schritt = e === 'kein_interesse' ? '' : String(b.schritt || '').slice(0, 255);   // fehlt „schritt“ (altes Dashboard): nicht anfassen
        // Nachfass-Serie: nur schriftliche Kontakte zählen, „nicht erreicht“ ändert nichts, alles andere beendet die Serie
        var vorschlagAlt = z.nachfass_naechster;
        if (e === 'geschrieben' || e === 'angebot') {
          if (z.nachfass_anzahl > 0 && z.nachfass_beginn) z.nachfass_anzahl++; else { z.nachfass_anzahl = 1; z.nachfass_beginn = t; }
        } else if (e !== 'nicht_erreicht') { z.nachfass_anzahl = 0; z.nachfass_beginn = ''; }
        if (mitTermin) { z.termin_am = b.termin_am; z.wiedervorlage = b.termin_am.slice(0, 10); }
        else if (e === 'kein_interesse') { z.termin_am = ''; }
        else if (ruhend) z.wiedervorlage = '';
        else z.wiedervorlage = wv || ((e === 'geschrieben' || e === 'angebot') ? (vorschlagAlt || '') : EG.plusWerktage(t, e === 'nicht_erreicht' ? 1 : 2));
        z.nachfass_naechster = demoNachfassFeld(z, t);
        z.nicht_erreicht_folge = e === 'nicht_erreicht' ? (z.nicht_erreicht_folge || 0) + 1 : 0;
        if (b.uebernehmen === true) z.verkaeufer = kuerzel;
        var nb = block(text, [kanalText ? 'Kanal: ' + kanalText : '', terminText, e === 'kein_interesse' ? 'Grund: ' + b.grund : ''].concat(notizText.split(/\r?\n/).map(function (x) { return x.trim(); }),
          [ruhend ? 'Ruhend: kein Nachfassen mehr von uns aus' : (b.schritt ? 'Weiter: ' + b.schritt : ''), e !== 'kein_interesse' && z.wiedervorlage ? 'Nächster Kontakt: ' + EG.fmtDatum(z.wiedervorlage) : '']));
        z.notiz = nb + (z.notiz ? '\n\n' + z.notiz : '');
        z.geaendert = demoStempel();
        return { trocken: false, id: z.id, gespeichert: ['demo'], lead: demoMit(z) };
      }
      case 'neu': {
        if (!String(b.name || '').trim()) throw new Error('Name fehlt');
        if (DEMO_AUSWAHL.field_4.indexOf(b.herkunft) < 0) throw new Error('Herkunft unbekannt');
        if (DEMO_AUSWAHL.field_5.indexOf(b.ueber) < 0) throw new Error('über unbekannt');
        var nr = String(b.fahrzeugnr || '').trim();
        if (nr && !/^\d{4,8}$/.test(nr)) throw new Error('Fahrzeugnr ungültig');
        var mail = String(b.email || '').trim();
        var nb2 = block('Anfrage ' + b.herkunft + ' per ' + b.ueber + ' (erfasst im Dashboard)', String(b.notiz || '').split(/\r?\n/).map(function (x) { return x.trim(); }));
        var dub = null, weitere = 0, g = ymdPlus(t, -30);
        if (nr) D.leads.forEach(function (x) {
          if (x.fahrzeugnr !== nr || (x.anfrage && x.anfrage < g)) return;
          if (mail && x.email.toLowerCase() === mail.toLowerCase()) { dub = dub || x; } else weitere++;
        });
        if (dub) { dub.notiz = nb2 + (dub.notiz ? '\n\n' + dub.notiz : ''); return { trocken: false, dublette: true, id: dub.id, weitere_zum_fahrzeug: weitere }; }
        var f = nr ? DEMO_FZG[nr] : null;
        var neu = Object.assign(demoStandard(t), { id: String(D.next++), name: String(b.name).trim(), vorname: String(b.vorname || '').trim(), verkaeufer: kuerzel, herkunft: b.herkunft, ueber: b.ueber,
          email: mail, telefon: String(b.telefon || '').trim(), hersteller: f ? f.hersteller : '', modell: f ? f.modell : '', typ: f ? f.typ : '', fahrzeugnr: nr, notiz: nb2, anfrage_iso: t + 'T08:30:00Z', wiedervorlage: ymdPlus(t, 1) });
        neu.nachfass_naechster = demoNachfassFeld(neu, t);
        D.leads.push(neu);
        return { trocken: false, dublette: false, id: neu.id, weitere_zum_fahrzeug: weitere, hinweis: nr && !f ? 'fahrzeug_nicht_in_masterliste' : undefined };
      }
      case 'whatsapp_lesen': {
        var wt = String(b.text || '');
        if (!wt.trim()) throw new Error('Es wurde kein Text eingefügt. Bitte den kopierten WhatsApp-Chat einfügen.');
        if (wt.length > 8000) throw new Error('Der Text ist zu lang (mehr als 8000 Zeichen). Bitte nur den Anfang des Chats einfügen, in dem der Kunde seine Anfrage stellt.');
        var we = WA_LESER.lesen(wt, demoWaOpt(b, kuerzel));
        return { erkannt: we, dublette: demoWaDublette(b.fahrzeugnr !== undefined ? String(b.fahrzeugnr).trim() : we.fahrzeugnr, b.telefon !== undefined ? String(b.telefon) : we.telefon, t), testmodus: false };
      }
      case 'whatsapp_anlegen': {
        var wg = WA_LESER.lesen(String(b.text || ''), demoWaOpt(b, kuerzel));
        var wnach = String(b.nachname || '').replace(/\s+/g, ' ').trim(), wtel = String(b.telefon || '').replace(/\s+/g, ' ').trim();
        if (!wnach) throw new Error('Der Nachname fehlt. Bitte im Formular eintragen.');
        if (!wtel) throw new Error('Die Telefonnummer fehlt. Bitte im Formular eintragen (sie wird zum Antworten per WhatsApp gebraucht).');
        if (wtel.replace(/\D/g, '').length < 7) throw new Error('Die Telefonnummer ist zu kurz oder ungültig (mindestens 7 Ziffern). Bitte im Formular prüfen.');
        var wnr = String(b.fahrzeugnr || '').trim();
        if (wnr && !/^\d{4,8}$/.test(wnr)) throw new Error('Die Fahrzeugnummer ist ungültig. Bitte nur Ziffern eintragen (sechs Stellen) oder das Feld leer lassen.');
        var wherk = String(b.herkunft || 'sonstige');
        if (DEMO_AUSWAHL.field_4.indexOf(wherk) < 0) throw new Error('Die gewählte Herkunft gibt es in der Liste nicht. Bitte im Formular eine andere Herkunft wählen.');
        if (wg.kopf_unerkannt && b.format_bestaetigt !== true) throw new Error('Das Format des Chats wurde nicht erkannt. Bitte alle Felder von Hand prüfen und im Formular bestätigen, dass du sie geprüft hast.');
        if (wg.auswahl_noetig) throw new Error('Bitte zuerst auswählen, wer im Chat der Kunde ist (oder wer von euch das Autohaus ist). Dann „Lesen“ und „Anfrage anlegen“.');
        var wk = String(b.chat_text || wg.chat_text).trim();
        if (!wk) throw new Error('Im eingefügten Text steht keine Nachricht des Kunden. Bitte den Chat prüfen.');
        var wblock = block('Anfrage ' + wherk + ' per WhatsApp (erfasst im Dashboard)', [wg.datum ? 'Erste Nachricht vom ' + EG.fmtDatum(wg.datum) + (wg.uhrzeit ? ' ' + wg.uhrzeit + ' Uhr' : '') : '', wk].join('\n').split(/\r?\n/).map(function (x) { return x.trim(); }));
        var wd = demoWaDublette(wnr, wtel, t), wf = wnr ? DEMO_FZG[wnr] : null, wzu = null;
        if (wnr && wd.gefunden) wzu = finde(wd.vorhanden.id);
        else if (!wnr && String(b.ergaenzen_id || '')) {
          if (!(wd.telefon_treffer || []).some(function (x) { return x.id === String(b.ergaenzen_id); })) throw new Error('Die gewählte Anfrage passt nicht mehr (andere Telefonnummer oder älter als 30 Tage). Bitte „Lesen“ erneut drücken.');
          wzu = finde(b.ergaenzen_id);
        } else if (!wnr && (wd.telefon_treffer || []).length && b.trotzdem_neu !== true) {
          var wer = new Error('Von diesem Kunden gibt es schon eine Anfrage (gleiche Telefonnummer, letzte 30 Tage). Bitte dort ergänzen oder „Trotzdem neu anlegen“ wählen.');
          wer.status = 409; wer.konflikt = true; throw wer;
        }
        var wnorm = function (x) { return String(x || '').split(/\r?\n| \/ /).map(function (z) { return z.replace(/^\s*-\s+/, '').replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('\n'); };
        if (wzu && wnorm(wzu.notiz).indexOf(wnorm(wk)) >= 0) return { trocken: false, dublette: true, id: wzu.id, schon_eingetragen: true, meldung: 'Dieser Chat steht schon in der Anfrage. Es wurde nichts geändert.' };
        if (wzu) {
          wzu.notiz = EG.fmtDatum(t) + ' - System: Kunde hat sich erneut gemeldet (' + wherk + ', WhatsApp)\n' + wblock + (wzu.notiz ? '\n\n' + wzu.notiz : '');
          return { trocken: false, dublette: true, id: wzu.id, aelterer_chat: false, meldung: 'Zu diesem Kunden gibt es schon eine Anfrage. Der WhatsApp-Text wurde dort ergänzt, es wurde keine zweite Anfrage angelegt.' };
        }
        var wn = Object.assign(demoStandard(t), { id: String(D.next++), name: wnach, vorname: String(b.vorname || '').replace(/\s+/g, ' ').trim(), verkaeufer: kuerzel, herkunft: wherk, ueber: 'WhatsApp',
          telefon: wtel, hersteller: wf ? wf.hersteller : '', modell: wf ? wf.modell : '', typ: wf ? wf.typ : '', fahrzeugnr: wnr, notiz: wblock, anfrage_iso: t + 'T08:30:00Z', wiedervorlage: ymdPlus(t, 1) });
        wn.nachfass_naechster = demoNachfassFeld(wn, t);
        D.leads.push(wn);
        return { trocken: false, dublette: false, id: wn.id, meldung: 'Die Anfrage wurde angelegt.' };
      }
      case 'entwurf': {
        // seit Paket A ohne Sperre: der Entwurf kommt immer; WhatsApp-Nummer nur bei Handy/Ausland; Fahrzeug online ja/nein/unbekannt
        var l = finde(b.id), hinweise = [];
        var fz = [l.hersteller, l.modell].filter(Boolean).join(' ') || 'Fahrzeug', nrt = l.fahrzeugnr ? ' (Nr. ' + l.fahrzeugnr + ')' : '';
        var online = /^\d{6}$/.test(String(l.fahrzeugnr || '')) ? !DEMO_OFFLINE[l.fahrzeugnr] : null;
        if (/^\s*[67]/.test(l.status)) hinweise.push('Anfrage ist abgeschlossen (verkauft oder nicht gekauft).');
        if (online === false) hinweise.push('Das Fahrzeug ist nicht mehr online. Bitte vor dem Schreiben prüfen, ob es verkauft ist.');
        var anrede = ('Guten Tag ' + vollerName(l)).trim();
        return {
          nachfass_bereits: false, hinweise: hinweise, gesendet: false, fahrzeug: { nr: l.fahrzeugnr || '', online: online },
          whatsapp: { text: anrede + ',\n\nkurze Rückmeldung von mir zum ' + fz + nrt + '. Ist das Thema noch aktuell?\n\nViele Grüße,\n' + EG.nutzerName() + ', Autohaus Stieber (Demo)', nummer: waMobil(l.telefon) },
          email: { an: l.email, betreff: 'Ihre Anfrage zum ' + fz + nrt, text: anrede + ',\n\nich melde mich noch einmal zu Ihrer Anfrage zum ' + fz + nrt + '. Ist das Thema für Sie noch aktuell?\n\nFreundliche Grüße\n' + EG.nutzerName() + '\nAutohaus Stieber (Demo)' }
        };
      }
      default: throw new Error('Im Demo-Modus nicht verfügbar');
    }
  }
})();
