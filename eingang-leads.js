/* Stieber-App – Reiter „Anfragen“ (Leads), Version 2.19, Stand 01.01.2027
   2.19: Die Liste hat am PC einen eigenen Rollbereich (.ld-roll): Kopf- und Filterzeile bleiben stehen, nur die Anfragen rollen. Das Ranking der Verkäufer
   steht nicht mehr über der Liste, sondern öffnet sich über den Knopf „Ranking Verkäufer“ unter „WhatsApp-Anfrage erfassen“.
   2.18: Anlagen einer Anfrage kommen aus dem privaten Speicher der App (crm.lead_anhaenge_lesen, Bucket lead-anhaenge) statt aus SharePoint.
   2.17: Link aus „Terminerinnerung freigeben“ (#anfragen&id=…&nachricht=N11b&termin=…) öffnet die Anfrage mit dem Nachrichten-Fenster und vorgewählter N11b. Gesendet wird nur per Klick.
   Terminbestätigung N11a: neuer Pflicht-Haken „Ich habe geklärt, ob das Fahrzeug zum Termin vor Ort ist …“ (Text vom Server).
   2.16: N36 nennt die Adresse mit Postleitzahl.
   2.15: Vorlage N36 (Terminvorschlag, Fahrzeug kommt später) mit den Feldern „Terminvorschlag“ und „Fahrzeug voraussichtlich verfügbar“.
   2.14: Kundenantworten stehen in „Heute dran“ ganz oben (auch bei späterem Termin, höchstens 30 Tage alt) und tragen die Marke „Antwort da“.
   Benachrichtigungen: die App zeigt, ob sie auf DIESEM Gerät eingeschaltet sind; kommt eine Meldung, lädt die offene Liste sofort neu.
   2.13: Anredezeile im Nachrichten-Fenster frei änderbar (anrede_text); Name hinter „|“ ist die Firma, nicht der Nachname; Vorlage N34 (kein passendes Fahrzeug im Haus) in der Demo.
   2.12: Stil der Erstantworten (26.12.2026): Hinweis zur Verspätung nur noch für WhatsApp, Wohnort nicht vorbelegt, Vorlage N33 (Finanzierung und Inzahlungnahme) in der Demo.
   2.10: Baustein 1: „Kein Abschluss ohne Grund“ – beim direkten Bearbeiten ist der Grund Pflicht, sobald „7 nicht gekauft“ gewählt ist (Stern, Prüfung vor dem Senden);
   „sonstige Gründe“ nur über „Kontakt eintragen → Abschließen“. Beim Abschließen neue Pflichtfrage „War der Kunde vor Ort oder hatte er eine Probefahrt?“
   (nein / Besuch / Probefahrt mit Datum, vorbelegt aus dem Besuchsfeld; „nein“ steht als „Besuch: nein“ im Verlauf). Demo-Modus verhält sich gleich.
   2.9: Befunde aus der Paket-D-Probe: Termin-Karte zeigt Absagen, Verschieben, erschienen/nicht erschienen sofort (Antwort des Servers,
   ältere Abrufe von termine_liste überschreiben nichts mehr); nach dem Absagen kommt die Anfrage sofort mit neuem Status und nächstem Kontakt.
   2.8: Paket D „Termine“ (lead_senden termin_*): Termin mit Art und Verkäufer speichern (crm.termin, TerminAm bleibt), „Speichern und bestätigen“ öffnet N11a mit
   Kalenderdatei, Schnellfilter „Termine heute / morgen / Woche“ mit Status bestätigt/erinnert, „Erschienen“ / „Nicht erschienen“ (N8 / N9), Termin ohne Eintrag am
   Folgetag in „Heute dran“, Aufgabe „in Zeitmechanik eintragen“ zum Abhaken, Termin verschieben (N25 B) und absagen (N25 A). Nur mit lead_senden.
   2.7: Paket C9 „Nachricht an den Kunden“ (lead_senden, VERTRAG-C Abschnitt 9): Knopf „Nachricht schreiben“ statt „Nachfass-Entwurf“, nur wenn lead_senden
   auf „status“ antwortet und der Schalter nicht „aus“ ist (sonst bleibt der heutige Dialog). Dialog in fester Reihenfolge: Sperren/Hinweise, Lage und Vorlage,
   Kanal, Angaben, Text, Claude (ohne_signatur), eigene Anhänge (Bilder auf 1600 px, JPEG 0,8; höchstens 3 Dateien, zusammen 1 MB), Vorschau im iframe mit sandbox
   (srcdoc, ohne Skripte), Pflicht-Haken, „Jetzt senden“. WhatsApp-Weg mit 2. und 3. Nachricht und „Gesendet – eintragen“. Karte: Abzeichen für Sperren und
   „Mail nicht zustellbar“, „Kein Kontakt gewünscht“, gesperrte Wege nur als Text. Liste: Kasten „n Antworten zum Prüfen“, Schnellfilter „Antwort da“.
   „Kontakt erfassen“: Besuch oder Beratung, WhatsApp-Zustimmung, Wiedermelden. Widerspruch entscheiden mit sperre_id (N3). Demo: Nr. 9201–9214.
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
   Im Browser (localStorage) steht nur: der Schalter „Nur meine“ sowie Anfrage-ID und Uhrzeit des letzten Anrufs.
   Demo (?demo=1): keine Netzaufrufe, einundzwanzig erfundene Anfragen, Aktionen wirken nur im Speicher. */
(function () {
  'use strict';
  var EG = window.EG;
  if (!EG) { console.error('eingang-leads.js: eingang-core.js fehlt.'); return; }
  var h = EG.h;

  var LS_MEINE = 'eg_anfragen_nur_meine';      // '1' = nur eigene und nicht zugeteilte Anfragen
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
    waehlen: false, waehl: {}, sammelEl: null, sammelLaeuft: false, rankBody: null, roll: null, chkAlle: null, zuteilLaeuft: {},
    offenId: null, offenNachricht: null, bekannt: null, timer: null, laedt: false, letzte: 0,
    pushMsg: null, pushHier: null, swRegistriert: false, visHook: false, anrufTimer: null, anrufLaeuft: false,
    sendenSt: null, sperreIds: {}, antwortBox: null, antworten: null, antwOffen: false   // Paket C9: Status lead_senden, Sperr-Ids (N3), „Antworten zum Prüfen“
  };

  /** Link einer Meldung lesen: { id, nachricht }. nachricht nur bei &nachricht=N11b&termin=<Id> (Terminerinnerung freigeben), sonst null. */
  function linkLesen(url) {
    var m = /#(?:anfragen|leads)&id=(\d+)/.exec(url || '');
    if (!m) return null;
    var n = /&nachricht=(N11b)(?:&|$)/.exec(url), t = /&termin=([\w-]{1,40})(?:&|$)/.exec(url);
    return { id: m[1], nachricht: n && t ? { id: m[1], vorlage: n[1], terminId: t[1] } : null };
  }
  // Aus einem Push-Link (#anfragen&id=123 oder alt #leads&id=123) den Lead merken und den Reiter vorwählen.
  (function hashLesen() {
    var m = linkLesen(location.hash);
    if (!m) return;
    S.offenId = m.id; S.offenNachricht = m.nachricht;
    try { localStorage.setItem('eg_tab', 'anfragen'); } catch (e) { /* privater Modus */ }
  })();

  /* ====================================================================
     Stile (nur .ld-…; der Rest kommt aus eingang.css)
     ==================================================================== */
  var CSS = ''
    + '.ld-leiste{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}'
    /* PC: links „+ Neue Anfrage“ und „WhatsApp-Anfrage erfassen“, darunter das Ranking; rechts daneben die übrigen Knöpfe */
    + '.ld-leiste{align-items:flex-start}'
    + '.ld-leiste-oben{display:grid;grid-template-columns:auto auto;gap:8px}.ld-leiste-oben > .ld-rankknopf{grid-column:2}'
    + '.ld-leiste-unten{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 320px}'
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
    + '.ld-reihe.antw{background:var(--gold-bg);border-left-color:var(--gold)}'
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
    /* Eigener Rollbereich (ab 900 px): höchstens so hoch wie der Platz unter der festen Reiterleiste (--tabs-h aus eingang-core.js).
       min-height: das Datumsfenster der Filterzeile hat auch bei leerer Liste Platz. */
    + '.ld-roll{background:#fff;border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--schatten);overflow-x:hidden;overflow-y:auto;min-height:330px;max-height:max(330px,calc(100vh - var(--tabs-h,52px) - 24px));scroll-padding-top:100px;scroll-margin-top:calc(var(--tabs-h,52px) + 10px)}'
    + '.ld-kopfbox{position:sticky;top:0;z-index:20;background:#fff;box-shadow:0 3px 8px rgba(26,35,51,.06)}'
    + '.ld-roll > .ld-tabelle{border:0;border-radius:0;box-shadow:none;overflow:visible}'
    + '@media (max-width:899px){.ld-roll{min-height:0;max-height:none;overflow:hidden}}'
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
    + '.dlg.ld-rank-dlg{max-width:1000px}'
    + '.ld-rank-hinweis{font-size:14px;color:var(--sub);margin:0 0 8px}'
    + '.ld-rank-wrap{overflow-x:auto;padding:0 0 12px}'
    + '.ld-rank table{width:100%;border-collapse:collapse;font-size:14px;min-width:680px}'
    + '.ld-rank th{padding:6px 8px;text-align:right;font-size:12px;font-weight:700;letter-spacing:.03em;color:var(--sub);border-bottom:1px solid var(--border);white-space:normal;line-height:1.15;vertical-align:bottom}'
    + '.ld-rank td{padding:6px 8px;text-align:right;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}'
    + '.ld-rank th:first-child,.ld-rank td:first-child{text-align:left;width:30px;padding-right:0}'
    + '.ld-rank th:nth-child(2),.ld-rank td:nth-child(2){text-align:left}'
    + '.ld-rank tr.platz1 td{background:var(--gold-bg);font-weight:600}'
    + '.ld-rank tr.rest td{color:var(--sub)}'
    + '.ld-rank tr:last-child td{border-bottom:0}'
    + '.ld-rank td .linklike{min-height:32px;padding:0;text-align:left;font-weight:700;text-decoration:none;font-size:14px}'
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
       Aktualisieren, Benachrichtigungen, Test-Pop-up, Push-Hinweis und „Filter nach Feldern“ darunter. Das Ranking (Dialog) wird zu Karten (kein Seitwärtsrollen). */
    + '@media (max-width:899px){.ld-root{display:flex;flex-direction:column}.ld-root > *{min-width:0}'
    +   '.ld-leiste{display:contents}'
    +   '.ld-leiste-oben{display:flex;flex-wrap:wrap;gap:8px;order:1;margin:0 0 12px}.ld-leiste-oben .btn{flex:1 1 100%}'
    +   '.ld-suche{order:2}.ld-schnellleiste{order:3}.ld-zaehler{order:4}.ld-roll,.ld-sammel{order:5}'
    +   '.ld-leiste-unten{display:flex;flex-wrap:wrap;gap:8px;order:6;margin:4px 0 12px}'
    +   '.ld-pushinfo{order:7}.ld-feldfilter{order:8}'
    +   '.ld-m-aus{display:none !important}'
    +   '.ld-rank-wrap{overflow-x:visible}'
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
    /* Version 2.7 (Paket C9): Nachricht an den Kunden, Sperren, Antworten zum Prüfen. Schrift nur #1A2333/#4A5F78/#0A5CD0, Rot und Gold nur für Rahmen und Flächen */
    + '.ld-n-ab{margin:0 0 14px;min-width:0}.ld-n-ab:empty{display:none}.ld-n-h{font-family:var(--font-heading);font-size:17px;font-weight:700;color:var(--ink);margin:4px 0 10px}.ld-n-h:focus,.ld-n-erg:focus{outline:3px solid var(--blau-dark);outline-offset:2px}'
    + '.ld-n-fs{border:1px solid var(--border);border-radius:12px;padding:8px 12px 2px;margin:0 0 14px;min-width:0}.ld-n-fs legend{font-weight:700;padding:0 4px;color:var(--ink)}'
    + '.ld-n-lagezeile,.ld-n-ausl{margin:0 0 8px;color:var(--ink);overflow-wrap:anywhere}.ld-n-kopf{overflow-wrap:anywhere}'
    + '.ld-n-knoepfe{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}.ld-n .btn,.ld-antw .btn{min-height:44px}.ld-n .btn-block+.btn-block{margin-top:8px}'
    + '.ld-n input[type=datetime-local]{width:100%;font-family:var(--font-body);font-size:16px;color:var(--ink);background:#fff;border:1px solid #C9D5E6;border-radius:12px;padding:10px 14px;min-height:var(--tap)}.ld-n input[type=file]{max-width:100%;min-height:44px}'
    + '.ld-n-rahmen{display:block;width:100%;max-width:100%;height:60vh;min-height:320px;border:1px solid var(--border);border-radius:12px;background:#fff;margin:8px 0}'
    + '.ld-n-anh{list-style:none;margin:8px 0;padding:0}.ld-n-anh li{padding:8px 0;border-top:1px solid var(--border);overflow-wrap:anywhere;color:var(--ink)}'
    + '.ld-n-anhkasten{border:2px solid var(--gold);background:var(--gold-bg);border-radius:12px;padding:10px 14px;margin:12px 0;color:var(--ink)}.ld-n-anhkasten h4{margin:0 0 6px;font-size:16px}.ld-n-anhkasten ul{list-style:none;margin:0;padding:0}.ld-n-anhkasten li{margin:0 0 10px;overflow-wrap:anywhere}'
    + '.ld-n-mini{display:block;max-width:100%;max-height:160px;margin-top:6px;border:1px solid var(--border);border-radius:8px}'
    + '.ld-n-bild{margin:12px 0}.ld-n-bild img{display:block;max-width:100%;height:auto;border:1px solid var(--border);border-radius:12px}.ld-n-bild figcaption{font-size:14px;color:var(--sub);margin-top:6px}'
    + '.ld-n-pflicht{list-style:none;margin:0 0 12px;padding:0}.ld-n-pflicht li{margin:0 0 4px;color:var(--ink)}.ld-n-ul{margin:6px 0 0 18px;padding:0}'
    + '.ld-n-aus{opacity:.6;pointer-events:none}.ld-n-wid{border:2px solid var(--gold);background:var(--gold-bg);border-radius:12px;padding:10px 14px;margin:10px 0;color:var(--ink)}'
    + '.banner.fehler.ld-c9-fehler{color:var(--ink)}.pill.ld-c9-marke.rot{color:var(--ink);border:1px solid var(--rot-text)}'
    + '.ld-antw{margin:0 0 12px}.ld-antw-det{border:2px solid var(--gold);background:var(--gold-bg);border-radius:12px;padding:4px 14px;color:var(--ink)}'
    + '.ld-antw-det summary{min-height:44px;display:flex;align-items:center;font-weight:700;cursor:pointer}.ld-antw-liste{list-style:none;margin:0;padding:0}.ld-antw-liste li{padding:10px 0;border-top:1px solid var(--border);overflow-wrap:anywhere}'
    + '.ld-antw-andere{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}.ld-antw-andere .feld{flex:1 1 160px;margin:0}.ld-k-c9{border-top:1px solid var(--border);padding-top:12px;margin-top:4px}'
    + '.ld-kv dt{overflow-wrap:normal;word-break:normal;hyphens:manual}.ld-radio label.ld-n-kaus{opacity:.6;cursor:not-allowed}'
    + '@media (max-width:520px){.ld-n-knoepfe .btn,.ld-antw .btn{flex:1 1 100%}}'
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

  /* ====================================================================
     Paket D „Termine“ (lead_senden: termin_speichern, termine_liste, termin_status, termin_verschieben, termin_absagen, termin_zm).
     Reine Hilfen (gleiche Regeln wie _shared/lead_termin.ts) und Zustand S.termine. Alles nur, wenn lead_senden antwortet (sendenDa()).
     ==================================================================== */
  var TD_ART = { probefahrt: 'Probefahrt', besichtigung: 'Besichtigung', beratung: 'Beratung', telefontermin: 'Telefontermin', abholung: 'Abholung', auslieferung: 'Auslieferung', zulassung: 'Zulassung', sonstiges: 'Termin' };
  var TD_ART_DIALOG = ['probefahrt', 'besichtigung', 'beratung', 'telefontermin', 'abholung', 'auslieferung'];
  var TD_VERKAEUFER = ['NP', 'AI', 'OS', 'sonstige'];
  function tdAktiv(t) { return !!t && (t.status === 'geplant' || t.status === 'bestaetigt'); }
  function tdTag(t) { return t && t.beginn ? berlinYmd(t.beginn) : ''; }
  function tdTageZwischen(a, b) { return Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000); }
  /** Termin liegt im Bereich: heute | morgen | woche (heute bis einschließlich Sonntag). */
  function tdImBereich(t, heute, bereich) {
    var tag = tdTag(t); if (!tag || !heute) return false;
    if (bereich === 'heute') return tag === heute;
    if (bereich === 'morgen') return tag === ymdPlus(heute, 1);
    var wt = new Date(heute + 'T12:00:00Z').getUTCDay(), bisSonntag = wt === 0 ? 0 : 7 - wt, d = tdTageZwischen(heute, tag);
    return d >= 0 && d <= bisSonntag;
  }
  /** Status für die Karte: [Text, Farbe]. */
  function tdStatus(t) {
    if (t.status === 'abgesagt') return ['abgesagt', 'grau'];
    if (t.status === 'erschienen') return ['erschienen', 'gruen'];
    if (t.status === 'nicht_erschienen') return ['nicht erschienen', 'rot'];
    if (t.erinnert_am) return ['erinnert', 'gruen'];
    if (t.bestaetigt_am || t.status === 'bestaetigt') return ['bestätigt', 'gruen'];
    return ['geplant', 'gold'];
  }
  /** Termin hat begonnen, noch kein Eintrag (erschienen / nicht erschienen): Knöpfe an der Karte. */
  function tdBrauchtEintrag(t) { return tdAktiv(t) && Date.parse(t.beginn) <= Date.now(); }
  /** Termin war gestern oder früher (bis 14 Tage), ohne Eintrag: Anfrage erscheint in „Heute dran“. */
  function tdOhneEintrag(t, heute) {
    if (!tdAktiv(t)) return false;
    var d = tdTageZwischen(tdTag(t), heute); return d >= 1 && d <= 14;
  }
  function tdZmOffen(t) { return !!t && (t.zm_status === 'offen' || t.zm_status === 'aendern' || t.zm_status === 'absagen') && t.status !== 'erschienen' && t.status !== 'nicht_erschienen'; }
  /** Termine einer Anfrage aus dem Zustand (leer, wenn nicht geladen). */
  function termineVon(z) { return S.termine && S.termine.nach[String(z.id)] ? S.termine.nach[String(z.id)] : []; }
  function termineOhneEintragDa(z, heute) { return termineVon(z).some(function (t) { return tdOhneEintrag(t, heute); }); }
  /** Termine laden (nur mit lead_senden). Fehler: kein Termin-Block, die Liste bleibt wie sie ist. */
  async function termineLaden() {
    if (!sendenDa()) { S.termine = null; return; }
    // 06.12.2026 (Befund Paket-D-Probe): laufen zwei Abrufe gleichzeitig, gilt nur der zuletzt gestartete. Eine ältere Antwort
    // darf einen eben abgesagten oder verschobenen Termin nicht wieder auf „geplant“ zurückstellen.
    var lauf = S.termineLauf = (S.termineLauf || 0) + 1;
    try {
      var r = await sendenApi('termine_liste', {}), nach = {};
      if (lauf !== S.termineLauf) return;
      (r.termine || []).forEach(function (t) { (nach[String(t.lead_nr)] = nach[String(t.lead_nr)] || []).push(t); });
      S.termine = { nach: nach, alle: r.termine || [], heute: r.heute || heuteBerlin() };
    } catch (e) { if (lauf !== S.termineLauf) return; S.termine = null; }
    if (S.box && S.box.isConnected) fuelleZeilen();
  }
  /** Antwort des Servers (geänderter Termin) sofort in den Zustand übernehmen, ohne auf termine_liste zu warten. */
  function terminUebernehmen(t) {
    if (!t || !t.id || !S.termine) return;
    S.termineLauf = (S.termineLauf || 0) + 1;   // ein noch laufender älterer Abruf zählt nicht mehr
    var ersetze = function (x) { return x.id === t.id ? Object.assign({}, x, t) : x; };
    S.termine.alle = (S.termine.alle || []).map(ersetze);
    Object.keys(S.termine.nach).forEach(function (k) { S.termine.nach[k] = S.termine.nach[k].map(ersetze); });
    if (S.box && S.box.isConnected) fuelleZeilen();
  }
  function tdDatumText(t) { return fmtLokal(utcZuLokal(t.beginn)); }
  /** ISO mit Zeitzone → 'JJJJ-MM-TTTHH:MM' in Berliner Zeit. */
  function utcZuLokal(iso) {
    var d = new Date(iso); if (isNaN(d.getTime())) return '';
    return berlinYmd(d) + 'T' + d.toLocaleTimeString('sv-SE', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' }).slice(0, 5);
  }
  /** Der Termin-Block an der Karte: Zeilen je Termin (Status als Pille) und die Knöpfe. null = kein Termin. */
  function terminBlock(z) {
    var ts = termineVon(z).filter(function (t) { return tdAktiv(t) || t.status === 'erschienen' || t.status === 'nicht_erschienen' || t.status === 'abgesagt'; }).slice(0, 3);
    if (!ts.length) return null;
    var out = [];
    ts.forEach(function (t) {
      var st = tdStatus(t);
      var zeile = h('div', { class: 'ld-zeile ld-termin', 'data-termin': t.id }, h('b', { text: (TD_ART[t.art] || 'Termin') + ' ' }), tdDatumText(t) + ' ', EG.pill(st[0], st[1]),
        t.verkaeufer ? ' · ' + t.verkaeufer : '', t.quelle === 'online_buchung' ? ' · online gebucht' : '');
      var kn = [];
      if (tdBrauchtEintrag(t)) {
        kn.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Erschienen', onclick: function () { terminErgebnis(z, t, 'erschienen'); } }));
        kn.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Nicht erschienen', onclick: function () { terminErgebnis(z, t, 'nicht_erschienen'); } }));
      }
      if (tdAktiv(t)) {
        kn.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Termin verschieben', onclick: function () { dlgTerminAendern(z, t, 'verschieben'); } }));
        kn.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Termin absagen', onclick: function () { dlgTerminAendern(z, t, 'absagen'); } }));
        if (!t.bestaetigt_am) kn.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Termin bestätigen', onclick: function () { dlgNachricht(z, { vorlage: 'N11a', fassung: '', terminId: t.id, terminArt: t.art }); } }));
      }
      if (tdZmOffen(t)) kn.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'In Zeitmechanik eintragen', onclick: function () { dlgZeitmechanik(z, t); } }));
      out.push(zeile, kn.length ? h('div', { class: 'ld-aktion ld-termin-knoepfe' }, kn) : null);
    });
    return h('div', { class: 'ld-termine' }, out);
  }
  /** Erschienen / nicht erschienen: ein Klick, danach der Vorschlag N8 (erschienen) bzw. N9 (nicht erschienen) im Nachrichten-Dialog. */
  async function terminErgebnis(z, t, wahl) {
    try {
      var r = await sendenApi('termin_status', { termin_id: t.id, wahl: wahl });
      EG.toast(wahl === 'erschienen' ? 'Eingetragen: erschienen' : 'Eingetragen: nicht erschienen', 'ok');
      if (r && r.termin) terminUebernehmen(r.termin);
      await termineLaden();
      if (r && r.besuch) laden(true);   // Besuchsfeld hat sich geändert: Liste nachziehen
      if (sendenAn()) dlgNachricht(z, { vorlage: r.vorschlag, fassung: '', terminId: t.id });
    } catch (err) { EG.toast(err.message, 'fehler'); }
  }
  /** Verschieben oder Absagen: mit Mail (N25 B bzw. A, der Termin ändert sich beim Senden) oder nur im System. */
  async function dlgTerminAendern(z, t, art) {
    var verschieben = art === 'verschieben';
    var neu = verschieben ? h('input', { type: 'datetime-local', id: 'ld-td-neu', min: jetztBerlin() }) : null;
    var meld = h('div', {});
    var inhalt = h('div', {},
      h('p', { style: 'margin:0 0 10px;font-size:15px', text: (vollerName(z) || '(ohne Name)') + ' · ' + (TD_ART[t.art] || 'Termin') + ' ' + tdDatumText(t) }),
      verschieben ? EG.feld('Neuer Termin (Datum und Uhrzeit) *', neu) : h('p', { class: 'feld-hinweis', text: 'Nach dem Absagen kommt keine Erinnerung mehr.' }), meld);
    var wahl = null, antwort = null;
    var knoepfe = [
        { text: 'Schließen', art: 'ghost', wert: null },
        { text: 'Nur im System ' + (verschieben ? 'verschieben' : 'absagen'), art: 'ghost', wert: 'still', aktion: async function () {
          if (verschieben && !neu.value) { neu.focus(); return 'Bitte Datum und Uhrzeit des neuen Termins eintragen.'; }
          try { antwort = await sendenApi(verschieben ? 'termin_verschieben' : 'termin_absagen', verschieben ? { termin_id: t.id, termin_am: neu.value.slice(0, 16) } : { termin_id: t.id }); wahl = 'still'; return true; }
          catch (err) { meld.replaceChildren(EG.banner(err.message, 'fehler')); return false; }
        } },
        { text: verschieben ? 'Mail senden (N25 B)' : 'Mail senden (N25 A)', art: 'primary', wert: 'mail', aktion: async function () {
          if (verschieben && !neu.value) { neu.focus(); return 'Bitte Datum und Uhrzeit des neuen Termins eintragen.'; }
          wahl = 'mail'; return true;
        } }
    ];
    if (!sendenAn()) knoepfe.pop();   // ohne Senden aus der App gibt es nur „im System“
    await EG.dialog({ titel: verschieben ? 'Termin verschieben' : 'Termin absagen', inhalt: inhalt, knoepfe: knoepfe });
    if (wahl === 'still') {
      EG.toast(verschieben ? 'Termin verschoben' : 'Termin abgesagt', 'ok');
      // 06.12.2026: Termin und Anfrage sofort aus der Antwort zeigen (Status, nächster Kontakt), danach die Liste im Hintergrund abgleichen
      if (antwort && antwort.termin) terminUebernehmen(antwort.termin);
      if (antwort && antwort.lead) zeileUebernehmen(antwort.lead); else laden(true);
      await termineLaden();
    }
    else if (wahl === 'mail' && sendenAn()) dlgNachricht(z, { vorlage: 'N25', fassung: verschieben ? 'B' : 'A', terminId: t.id, terminArt: t.art, neuTermin: verschieben ? neu.value.slice(0, 16) : '' });
  }
  /** Aufgabe „in Zeitmechanik eintragen“: Daten zum Kopieren, abgehakt per Klick. */
  async function dlgZeitmechanik(z, t) {
    var aufgabe;
    try { aufgabe = (await sendenApi('termin_zm', { termin_id: t.id })).aufgabe; }
    catch (err) { EG.toast(err.message, 'fehler'); return; }
    if (!aufgabe) { EG.toast('Hier gibt es nichts mehr zu tun.', 'ok'); await termineLaden(); return; }
    var meld = h('div', {});
    var liste = h('dl', { class: 'kv ld-kv' }, aufgabe.felder.map(function (f) { return [h('dt', { text: f.label }), h('dd', { text: f.wert })]; }).reduce(function (a, b) { return a.concat(b); }, []));
    var kop = h('button', { type: 'button', class: 'btn btn-ghost', text: 'Alles kopieren', onclick: function () {
      var fertig = function () { EG.toast('Kopiert', 'ok'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(aufgabe.kopiertext).then(fertig, function () { EG.toast('Kopieren nicht möglich', 'fehler'); });
      else EG.toast('Kopieren nicht möglich', 'fehler');
    } });
    var erledigt = false;
    await EG.dialog({
      titel: aufgabe.titel, inhalt: h('div', {}, liste, h('div', { class: 'ld-aktion' }, kop), meld),
      knoepfe: [
        { text: 'Schließen', art: 'ghost', wert: null },
        { text: 'Erledigt, abhaken', art: 'primary', wert: 'ok', aktion: async function () {
          try { await sendenApi('termin_zm', { termin_id: t.id, abhaken: true }); erledigt = true; return true; }
          catch (err) { meld.replaceChildren(EG.banner(err.message, 'fehler')); return false; }
        } }
      ]
    });
    if (erledigt) { EG.toast('Aufgabe abgehakt', 'ok'); await termineLaden(); }
  }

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
  /** Paket C9: Fehlerantwort von lead_senden {fehler, code, …} → Error mit .status, .code, .konflikt, .sperrgruende (und den übrigen Feldern).
   *  .code fehlt nur, wenn die Function nicht selbst geantwortet hat (Netz, Zeitüberschreitung, Serverfehler): dann ist der Ausgang von „senden“ unklar.
   *  Eine Gateway-Ablehnung 4xx (Anmeldung, Rechte, nicht eingespielt) bekommt code „gateway“: dort ist sicher nichts gesendet. */
  async function sendenFehlerLesen(error) {
    var msg = (error && error.message) || 'Fehler', status = null, code = '', extra = {};
    var ctx = error && error.context;
    if (ctx && typeof ctx.json === 'function') {
      status = ctx.status || null;
      try {
        var j = await ctx.json();
        if (j && typeof j.fehler === 'string' && j.fehler) {
          msg = j.fehler; code = typeof j.code === 'string' ? j.code : (status === 409 ? 'konflikt' : 'fehler');
          Object.keys(j).forEach(function (k) { if (k !== 'fehler' && k !== 'code') extra[k] = j[k]; });
        } else msg = gatewayText(status, j, false);
      } catch (e) { msg = gatewayText(status, null, false); }
      if (!code && status && status >= 400 && status < 500 && status !== 408) code = 'gateway';
    } else if (error && (error.name === 'FunctionsFetchError' || error.name === 'TypeError')) {
      msg = gatewayText(null, null, true);
    } else if (error && error.name === 'FunctionsRelayError') {
      msg = gatewayText(null, { message: error.message }, false);
    }
    var err = new Error(msg);
    Object.keys(extra).forEach(function (k) { err[k] = extra[k]; });
    err.status = status; err.code = code; err.konflikt = code === 'konflikt';
    err.sperrgruende = Array.isArray(extra.sperrgruende) ? extra.sperrgruende.map(String) : [];
    return err;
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
  function oeffneLead(id, nachricht) {
    S.offenId = id || null; S.offenNachricht = nachricht || null;
    EG.zeigeTab('anfragen');
  }

  /* ====================================================================
     Daten laden
     ==================================================================== */
  var ALLE_MS = 5 * 60 * 1000;
  /** Alle Anfragen (Edge Function leads_liste, nur lesend). */
  async function holeAlle() {
    sendenNachLaden();   // Paket C9: Status lead_senden und „Antworten zum Prüfen“ nebenher (wartet nicht)
    if (EG.demo) return (await demoApi('alle', {})).leads;
    var r = await EG.sb.functions.invoke('leads_liste', { body: { mit: ['sperre', 'zusatz'] } });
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

  /* ---------- Anlagen einer Anfrage (privater Speicher, Link gilt 10 Minuten) ---------- */
  var ANLAGEN_BUCKET = 'lead-anhaenge', anlagenMerker = {};
  function anlagenLesen(id) {
    if (EG.demo) return Promise.resolve([{ name: 'Muster-Inzahlungnahme.pdf', bytes: 412000, pfad: '' }]);
    if (!anlagenMerker[id]) {
      anlagenMerker[id] = Promise.resolve(EG.sb.schema('crm').rpc('lead_anhaenge_lesen', { p_nr: Number(id) }))
        .then(function (r) { if (r.error) throw r.error; return Array.isArray(r.data) ? r.data : []; });
      anlagenMerker[id].catch(function () { delete anlagenMerker[id]; });   // nach einem Fehler neu versuchen
    }
    return anlagenMerker[id];
  }
  async function anlageOeffnen(a) {
    if (EG.demo) { EG.toast('Demo: hier öffnet sich die Datei.'); return; }
    var w = null;
    try { w = window.open('', '_blank'); } catch (e) { w = null; }   // vor dem Warten öffnen, sonst sperrt der Browser das Fenster
    try {
      var r = await EG.sb.storage.from(ANLAGEN_BUCKET).createSignedUrl(a.pfad, 600);
      if (r.error) throw r.error;
      if (w) { try { w.opener = null; } catch (e) { /* egal */ } w.location.href = r.data.signedUrl; } else window.open(r.data.signedUrl, '_blank', 'noopener');
    } catch (err) { if (w) w.close(); EG.toast('Die Datei konnte nicht geöffnet werden. Bitte noch einmal versuchen.', 'fehler'); }
  }
  function anlagenZeile(z) {
    var box = h('div', { class: 'ld-zeile ld-tel ld-anlagen' });
    function laden() {
      box.replaceChildren('Anlagen werden geladen …');
      anlagenLesen(z.id).then(function (l) {
        if (!l.length) { box.replaceChildren('Anlagen vorhanden, Datei fehlt in der App'); return; }
        var teile = [l.length === 1 ? 'Anlage: ' : 'Anlagen: '];
        l.forEach(function (a, i) {
          if (i) teile.push(' · ');
          teile.push(h('a', { href: '#', text: a.name + (a.bytes ? ' (' + c9Groesse(a.bytes) + ')' : ''), onclick: function (e) { e.preventDefault(); anlageOeffnen(a); } }));
        });
        box.replaceChildren.apply(box, teile);
      }).catch(function () {
        box.replaceChildren('Anlagen konnten nicht geladen werden. ', h('a', { href: '#', text: 'Noch einmal', onclick: function (e) { e.preventDefault(); laden(); } }));
      });
    }
    laden();
    return box;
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
    c9Abzeichen(z, EG.fmtDatum).forEach(function (a) { var p = EG.pill(a[0], a[1]); p.classList.add('ld-c9-marke'); pills.push(p); });   // Paket C9: Sperren, „Mail nicht zustellbar“
    var wa = waNummer(z.telefon);
    var alleAus = !!(z.sperre && !z.sperre.neue_anfrage && (z.sperre.kanaele || []).indexOf('alle') >= 0);   // Paket C9: gesperrter Weg nur als Text, ohne Link
    var tel = z.telefon ? h('div', { class: 'ld-zeile ld-tel' }, '☎ ',
      c9KanalGesperrt(z, 'telefon') ? h('span', { text: z.telefon + (alleAus ? ' (kein Kontakt gewünscht)' : ' (keine Anrufe gewünscht)') })
        : h('a', { href: 'tel:' + z.telefon.replace(/[^\d+]/g, ''), text: z.telefon, onclick: function () { anrufMerken(z.id); } }),
      wa && !c9KanalGesperrt(z, 'whatsapp') ? h('a', { class: 'ld-wa', href: 'https://wa.me/' + wa, target: '_blank', rel: 'noopener', text: 'WhatsApp', 'aria-label': 'WhatsApp an ' + z.telefon, onclick: function () { anrufMerken(z.id, { ergebnis: 'geschrieben', kanal: 'whatsapp' }); } }) : null) : null;
    var mail = z.email ? h('div', { class: 'ld-zeile ld-tel' }, '✉ ', c9KanalGesperrt(z, 'mail') ? h('span', { text: z.email + (alleAus ? ' (kein Kontakt gewünscht)' : ' (keine Mails gewünscht)') })
      : h('a', { href: 'mailto:' + z.email, text: z.email })) : null;
    var anlagen = z.anlagen ? anlagenZeile(z) : null;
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
      terminBlock(z),   // Paket D
      h('div', { class: 'ld-aktion' },
        h('button', { type: 'button', class: 'btn btn-primary', text: 'Kontakt erfassen', onclick: function () { dlgKontakt(z, anrufVorbelegung(z)); } }),
        kannZuteilen(z) ? h('button', { type: 'button', class: 'btn btn-ghost', text: 'Mir zuteilen', title: 'Verkäufer = ' + S.me.kuerzel, onclick: function (ev) { mirZuteilen(z, ev.currentTarget); } }) : null,
        h('button', { type: 'button', class: 'btn btn-ghost', text: 'Bearbeiten', onclick: function () { dlgBearbeiten(z); } }),
        sendenAn() ? h('button', { type: 'button', class: 'btn btn-ghost', text: 'Nachricht schreiben', onclick: function () { dlgNachricht(z); } })   // Paket C9
          : h('button', { type: 'button', class: 'btn btn-ghost', text: 'Nachfass-Entwurf', onclick: function () { dlgEntwurf(z); } }),
        sendenDa() ? h('button', { type: 'button', class: 'btn btn-ghost', text: 'Kein Kontakt gewünscht', onclick: function () { dlgSperre(z); } }) : null,   // E-am: auch bei Schalter aus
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
    ['heute', 'Heute dran', function (z, t) { return !istZu(z) && (istNeu(z, t) || antwortFrisch(z, t) || (!!z.wiedervorlage && z.wiedervorlage <= t && z.wiedervorlage >= ymdPlus(t, -30)) || termineOhneEintragDa(z, t)); }],   // Paket D: Termin ohne Eintrag am Folgetag
    ['termin_heute', 'Termine heute', function (z, t) { return !istZu(z) && termineVon(z).some(function (x) { return tdAktiv(x) && tdImBereich(x, t, 'heute'); }); }],
    ['termin_morgen', 'Termine morgen', function (z, t) { return !istZu(z) && termineVon(z).some(function (x) { return tdAktiv(x) && tdImBereich(x, t, 'morgen'); }); }],
    ['termin_woche', 'Termine Woche', function (z, t) { return !istZu(z) && termineVon(z).some(function (x) { return tdAktiv(x) && tdImBereich(x, t, 'woche'); }); }],
    ['neu', 'Neu', function (z, t) { return !istZu(z) && istNeu(z, t); }],
    ['ueber', 'Überfällig', function (z, t) { return !istZu(z) && !!z.wiedervorlage && z.wiedervorlage < t && z.wiedervorlage >= ymdPlus(t, -30); }],
    ['antwort', 'Antwort da', function (z) { return !istZu(z) && c9AntwortDa(z); }],   // Paket C9: Kunde hat seit dem letzten eigenen Kontakt geantwortet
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
  /** Offene Kundenantwort (noch kein eigener Kontakt danach), höchstens 30 Tage alt. Ohne Datum gilt sie als frisch. */
  function antwortFrisch(z, t) {
    if (istZu(z) || !c9AntwortDa(z)) return false;
    var e = (Array.isArray(z.kontakte) ? z.kontakte : []).filter(function (x) { return x && x.art === 'system' && C9_ANTWORT_RE.test(String(x.text || '')); })[0];
    return !e || !e.datum || e.datum >= ymdPlus(t, -30);
  }
  /** „Heute dran“: erst Kundenantworten, dann Neues (neueste zuerst), dann Überfälliges (ältester Termin zuerst), dann heute Fälliges. */
  function heuteSortierung(t) {
    var antw = new Map();   // je Anfrage nur einmal prüfen, der Verlauf kann lang sein
    function antwort(z) { if (!antw.has(z)) antw.set(z, antwortFrisch(z, t)); return antw.get(z); }
    function rang(z) { return antwort(z) ? -1 : istNeu(z, t) ? 0 : (z.wiedervorlage && z.wiedervorlage < t ? 1 : 2); }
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
    var kannMir = kannZuteilen(z), antw = antwortFrisch(z, t);
    function antwortPill() { var p = EG.pill('Antwort da', 'gold'); p.title = 'Der Kunde hat geantwortet, die Antwort steht im Verlauf'; return p; }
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
      role: 'listitem', tabindex: '0', class: 'ld-reihe' + (antw ? ' antw' : '') + (rot ? ' rot' : '') + (zu ? ' zu' : '') + (S.auf === z.id ? ' auf' : '') + (gewaehlt ? ' gew' : ''),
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
        h('span', { class: 'ld-sub' }, antw ? antwortPill() : null, antw ? ' ' : null, herk || '–')),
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
      h('span', { class: 'ld-m ld-m-rechts' }, antw ? antwortPill() : null, statusPill(), z.wiedervorlage ? wvMarke(z) : null, kannMir ? mirKnopf() : null),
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
    var rollt = S.roll ? S.roll.scrollTop : 0;
    zeilenSetzen(box, l, gesamt);
    if (S.roll) S.roll.scrollTop = rollt;            // nach dem Neuaufbau an derselben Stelle bleiben
  }
  function zeilenSetzen(box, l, gesamt) {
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
  function filterGeaendert() { S.max = 100; clearTimeout(S.dbT); S.dbT = null; if (S.roll) S.roll.scrollTop = 0; fuelleZeilen(); }   // neues Ergebnis von oben zeigen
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
    filterGeaendert();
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
    return h('div', { class: 'ld-kopfbox' }, kopf, fr);
  }

  /* ---------- Zeile im Speicher ersetzen (nach Speichern kommt die geänderte Zeile als antwort.lead) ---------- */
  function zeileSpeichern(lead) {
    if (!lead || lead.id == null || !S.alle) return false;
    var lid = String(lead.id), neu = Object.assign({}, lead, { id: lid }), i = -1;
    delete neu._h;                                  // gemerkter Suchtext gilt nicht mehr
    S.alle.forEach(function (x, n) { if (x.id === lid) i = n; });
    if (i >= 0) c9ZeileBehalten(S.alle[i], neu);   // C9 R1-4: lead_senden liefert die Zeile ohne sperre/zusatz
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
        onclick: function () { verkaeuferFilter(istRest ? KEIN_WERT : g.label); c9DialogZu(body); }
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
  /** Ranking im Fenster (Knopf „Ranking Verkäufer“). Ein Klick auf einen Namen filtert die Liste und schließt das Fenster. */
  function dlgRanking() {
    S.rankBody = h('tbody');
    var th = ['', 'Verkäufer', 'Offen', 'Heute fällig', 'Überfällig', 'Über 7 Tage ohne Kontakt', 'Heute kontaktiert', 'Reaktion (Median, 30 Tage)', 'Termine (30 Tage)', 'Verkauft (30 Tage)'];
    var inhalt = h('div', { class: 'ld-rank' },
      h('p', { class: 'ld-rank-hinweis', text: 'Sortiert nach Verkauft, dann Termine, dann schnellster Reaktion (30 Tage). Klick auf einen Namen filtert die Liste.' }),
      h('div', { class: 'ld-rank-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, th.map(function (x) { return h('th', { scope: 'col', text: x }); }))), S.rankBody)));
    rankingZeichnen();
    var p = EG.dialog({ titel: 'Ranking Verkäufer', breit: true, keinFokus: true, inhalt: inhalt });
    var dlg = inhalt.closest('.dlg'); if (dlg) dlg.classList.add('ld-rank-dlg');
    return p.then(function () { S.rankBody = null; });
  }

  function zeichnen() {
    var root = S.root; if (!root) return;
    var me = S.me, out = [];
    root.classList.add('ld-root');   // am Handy: Spalte mit CSS-order (siehe CSS „Version 2.3“)
    var rollt = S.roll ? S.roll.scrollTop : 0;   // Rollstand der Liste über das Neuzeichnen retten
    S.fEls = {}; S.kopf = null; S.roll = null; S.sammelEl = null; S.resetEl = null; clearTimeout(S.dbT); S.dbT = null;
    if (EG.demo) out.push(EG.banner('Demo: Die Anfragen sind erfunden. Aktionen wirken nur in diesem Fenster.', 'info'));
    if (me && me.testmodus) out.push(EG.banner([h('strong', { text: 'Testmodus' }), ' – nichts wird gespeichert. Kontakt und Neuanlage zeigen nur eine Vorschau.'], 'warn'));
    // Am PC zwei Gruppen nebeneinander (links Anlegen und Ranking, rechts der Rest), am Handy „+ Neue Anfrage“ oben, der Rest unter der Liste.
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
        h('button', { type: 'button', class: 'btn btn-ghost', id: 'ld-b-wa', text: 'WhatsApp-Anfrage erfassen', onclick: function () { dlgWhatsapp().catch(EG.fehler); } }),
        S.alle ? h('button', { type: 'button', class: 'btn btn-ghost ld-rankknopf', id: 'ld-b-rank', text: 'Ranking Verkäufer', 'aria-haspopup': 'dialog', onclick: function () { dlgRanking().catch(EG.fehler); } }) : null),
      h('div', { class: 'ld-leiste-unten' }, leiste)));
    out.push(h('div', { id: 'ld-push-info', class: 'ld-pushinfo' }));

    S.chipEls = [];
    if (!S.alle) {
      S.box = null; S.zahlEl = null; S.hinweisEl = null;
      out.push(h('p', { class: 'muted', text: 'Lade …' }));
    } else {
      if (istChef()) { S.sammelEl = sammelBauen(); out.push(S.sammelEl); }
      S.antwortBox = h('div', { class: 'ld-antw', hidden: true }); out.push(S.antwortBox); antwortenZeichnen();   // Paket C9: „n Antworten zum Prüfen“

      var such = h('input', { type: 'search', id: 'ld-suche', placeholder: 'Suchen in allen Feldern …', 'aria-label': 'Suchen in allen Feldern', autocomplete: 'off', value: S.f.suche });
      such.addEventListener('input', function () { S.f.suche = such.value; zaehlerAktualisieren(); verzoegert(); });
      out.push(h('div', { class: 'ld-suche' }, such));

      var chips = h('div', { class: 'chips' });
      SCHNELL.forEach(function (s) {
        var b = h('button', {
          type: 'button', class: 'chip', 'aria-pressed': S.f.schnell === s[0] ? 'true' : 'false', text: s[1],
          onclick: function () { S.f.schnell = s[0]; filterGeaendert(); }
        });
        S.chipEls.push({ el: b, s: s });
        chips.appendChild(b);
      });
      // „Nur meine“ gibt es nur mit Kürzel; gemerkt wird der Schalter im Browser
      if (me && me.kuerzel) {
        chips.appendChild(h('button', {
          type: 'button', class: 'chip', id: 'ld-meine', 'aria-pressed': S.f.nurMeine ? 'true' : 'false', text: 'Nur meine',
          title: 'Zeigt deine und die nicht zugeteilten Anfragen',
          onclick: function () { S.f.nurMeine = !S.f.nurMeine; lsSet(LS_MEINE, S.f.nurMeine ? '1' : '0'); filterGeaendert(); }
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
        S.f.schnell = 'heute'; S.f.suche = ''; S.f.felder = {}; S.max = 100; S.roll = null; zeichnen();
      } });
      out.push(h('div', { class: 'ld-zaehler' }, S.zahlEl, S.hinweisEl, S.resetEl));
      S.box = h('div', { class: 'ld-tabelle', role: 'list' });
      S.roll = h('div', { class: 'ld-roll' }, S.kopf, S.box);
      out.push(S.roll);
    }
    root.replaceChildren.apply(root, out);
    pushInfo();
    if (S.box) { fuelleZeilen(); S.roll.scrollTop = rollt; }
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
    var n = S.offenNachricht; S.offenNachricht = null;
    if (n && n.id === String(z.id)) nachrichtAusLink(z, n);
  }
  /** „Terminerinnerung freigeben“: Nachrichten-Fenster mit N11b zum Termin öffnen. Gesendet wird erst per Klick auf „Jetzt senden“. */
  async function nachrichtAusLink(z, n) {
    // Der Link gilt einmal: beim Neuladen der Seite soll das Fenster nicht wieder aufgehen
    if (/&nachricht=/.test(location.hash || '')) try { history.replaceState(null, '', location.pathname + location.search + '#anfragen&id=' + z.id); } catch (e) { /* nur Komfort */ }
    var t;
    try { t = ((await sendenApi('termine_liste', { id: String(z.id) })).termine || []).filter(function (x) { return x.id === n.terminId; })[0]; }
    catch (err) { EG.toast('Der Termin ist gerade nicht lesbar: ' + err.message, 'fehler'); return; }
    if (!t || !tdAktiv(t) || Date.parse(t.beginn) <= Date.now()) { EG.toast('Dieser Termin ist abgesagt oder schon vorbei. Es ist keine Erinnerung nötig.', 'fehler'); return; }
    if (t.erinnert_am) { EG.toast('Der Kunde ist schon an diesen Termin erinnert.', 'ok'); return; }
    if (document.querySelector('.dlg-ueber')) { EG.toast('Bitte erst das offene Fenster schließen und dann den Link noch einmal öffnen.', 'fehler'); return; }
    dlgNachricht(z, { vorlage: n.vorlage, fassung: '', terminId: t.id, terminArt: t.art, nurDiese: true });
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
    // Paket D: Art und Verkäufer des Termins (crm.termin), nur mit lead_senden
    var tArtK = h('select', { id: 'ld-k-tart' }, h('option', { value: '', text: 'bitte wählen' }), TD_ART_DIALOG.map(function (a) { return h('option', { value: a, text: TD_ART[a] }); }));
    var tVerk = h('select', { id: 'ld-k-tverk' }, h('option', { value: '', text: 'wie in der Anfrage' }), TD_VERKAEUFER.map(function (a) { return h('option', { value: a, text: a }); }));
    if (S.me && S.me.kuerzel && TD_VERKAEUFER.indexOf(kz(S.me.kuerzel)) >= 0) tVerk.value = kz(S.me.kuerzel);
    var terminExtra = h('div', { class: 'zeile2' }, EG.feld('Art des Termins *', tArtK), EG.feld('Verkäufer', tVerk));
    terminExtra.hidden = true;
    var bestKnopf = null, bestWunsch = false, terminNeu = null, terminFehler = '';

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
    var c9f = sendenDa() ? kontaktZusatzFelder(heute, z.zusatz) : null;   // Paket C9: Besuch, WhatsApp-Zustimmung, Wiedermelden (mit lead_senden, auch bei Schalter aus – E-am)

    function erg() { var c = radioEls.filter(function (r) { return r.checked; })[0]; return c ? c.value : 'erreicht'; }
    function umschalten() {
      var e = erg(), schriftlich = e === 'geschrieben' || e === 'angebot';
      radioEls.forEach(function (r) { r.parentNode.classList.toggle('an', r.checked); });
      vorschlag.hidden = !(e === 'nicht_erreicht' && folge >= 2);
      terminZeile.hidden = e !== 'termin';
      terminExtra.hidden = e !== 'termin' || !sendenDa();
      if (bestKnopf) bestKnopf.hidden = e !== 'termin' || !sendenAn();
      grundFeld.hidden = e !== 'kein_interesse';
      kanalFeld.hidden = e !== 'geschrieben';
      if (c9f) { c9f.besuch.hidden = e !== 'erreicht'; c9f.abschluss.hidden = e !== 'kein_interesse'; }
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
      radios, vorschlag, terminZeile, terminExtra, grundFeld, c9f ? c9f.abschluss : null, kanalFeld, notizFeld, weiterFeld, wvFeld, uebernZeile, c9f ? c9f.el : null, meld);

    var prim = null;
    var speichernFn = async function () {
            if (fertig) return true;
            var e = erg(), terminAm = '';
            if (e === 'termin') {
              if (!tDatum.value || !tZeit.value) { (tDatum.value ? tZeit : tDatum).focus(); return 'Bitte Datum und Uhrzeit des Termins eintragen.'; }
              terminAm = tDatum.value + 'T' + tZeit.value.slice(0, 5);
              if (terminAm < jetztBerlin()) { tDatum.focus(); return 'Der Termin liegt in der Vergangenheit. Bitte Datum und Uhrzeit prüfen.'; }
            } else if (e === 'kein_interesse') {
              if (!grundSel.value) { grundSel.focus(); return 'Bitte den Grund wählen.'; }
              if (notizPflicht() && !notiz.value.trim()) { notiz.focus(); return 'Bei „sonstige Gründe“ bitte kurz schreiben, warum.'; }
              if (c9f && !c9f.aFrage.value) { c9f.aFrage.focus(); return 'Bitte angeben, ob der Kunde vor Ort war.'; }
              if (c9f && c9f.aFrage.value !== 'nein' && (!c9f.aDatum.value || c9f.aDatum.value > heute)) { c9f.aDatum.focus(); return 'Bitte das Datum des Besuchs eintragen (heute oder früher).'; }
            } else {
              if (!ruhend && !weiter.value.trim()) { weiter.focus(); return 'Bitte eintragen, wie es weiter geht: einen Knopf antippen oder eigenen Text schreiben.'; }
              if (!ruhend && !wvInp.value) { wvInp.focus(); return 'Bitte den nächsten Kontakt eintragen: Datum wählen, Morgen, 2 Tage oder 1 Woche antippen, oder „Ruhend“ wählen.'; }
              if (!ruhend && wvInp.value < heute) { wvInp.focus(); return 'Der nächste Kontakt liegt in der Vergangenheit. Bitte ein Datum ab heute wählen.'; }
            }
            if (e === 'termin' && sendenDa() && !tArtK.value) { tArtK.focus(); return 'Bitte die Art des Termins wählen.'; }
            if (c9f && e === 'erreicht' && c9f.bArt.value && (!c9f.bDatum.value || c9f.bDatum.value > heute)) { c9f.bDatum.focus(); return 'Bitte das Datum des Besuchs eintragen (heute oder früher).'; }
            if (c9f && c9f.wm.value && c9f.wm.value < heute) { c9f.wm.focus(); return 'Das Datum fürs Wiedermelden liegt in der Vergangenheit. Bitte ein Datum ab heute wählen.'; }
            var daten = { id: z.id, ergebnis: e, notiz: notiz.value, grund: e === 'kein_interesse' ? grundSel.value : '', uebernehmen: !!(uebern && uebern.checked) };
            if (stand) daten.stand = stand;   // Konfliktschutz
            if (e === 'termin') { daten.schritt = 'Termin'; daten.termin_am = terminAm; daten.wiedervorlage = tDatum.value; }
            else if (e === 'kein_interesse') { daten.schritt = ''; daten.wiedervorlage = ''; if (c9f && c9f.aFrage.value === 'nein') daten.besuch_antwort = 'nein'; }   // „Besuch: nein“ kommt in den Verlauf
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
            if (e === 'termin' && sendenDa()) {   // Paket D: der Termin kommt zusätzlich in crm.termin (TerminAm und Verlauf hat „kontakt“ schon geschrieben)
              try {
                var tr = await sendenApi('termin_speichern', { id: String(z.id), termin_am: terminAm, art: tArtK.value, verkaeufer: tVerk.value, anfrage_schon_geschrieben: true });
                terminNeu = tr.termin || null;
              } catch (err2) { terminFehler = err2.message || 'unbekannter Fehler'; }
            }
            return true;
    };
    var p = EG.dialog({
      titel: 'Kontakt erfassen', inhalt: inhalt,
      knoepfe: [
        { text: 'Schließen', art: 'ghost', wert: null },
        { text: 'Speichern', art: 'primary', wert: 'ok', aktion: function () { bestWunsch = false; return speichernFn(); } },
        { text: 'Speichern und bestätigen', art: 'ghost', wert: 'ok', aktion: async function () { bestWunsch = true; var rr = await speichernFn(); if (rr !== true) bestWunsch = false; return rr; } }
      ]
    });
    prim = primaerKnopf();
    bestKnopf = Array.prototype.filter.call(document.querySelectorAll('.dlg-ueber .dlg-fuss button'), function (b) { return b.textContent === 'Speichern und bestätigen'; })[0] || null;
    if (bestKnopf) bestKnopf.hidden = erg() !== 'termin' || !sendenAn();
    await p;
    if (!ergebnisR && !S.box && S.alle && S.root && S.root.offsetParent !== null && !document.querySelector('.dlg-ueber')) zeichnen();   // Liste nachholen, falls der Dialog schon beim Start offen war
    if (ergebnisR) {
      EG.toast('Kontakt gespeichert', 'ok');
      zeileUebernehmen(ergebnisR.lead);   // nur die Zeile; ohne lead (älteres Backend): volles Neuladen
      if (c9f) await kontaktZusatzSpeichern(z, c9f, ergebnisWert);   // Paket C9
      if (ergebnisWert === 'termin') {
        if (terminFehler) EG.toast('Der Termin steht in der Anfrage, aber nicht in der Terminliste: ' + terminFehler, 'fehler');
        if (terminNeu) await termineLaden();
        if (bestWunsch && terminNeu && sendenAn()) { dlgNachricht(z, { vorlage: 'N11a', fassung: '', terminId: terminNeu.id, terminArt: terminNeu.art }); return; }   // Paket D3: „Speichern und bestätigen“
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
    var auswahl = (S.me && S.me.auswahl) || {}, el = {}, fertig = false, gespeichert = null, prim = null, stand = z.geaendert || '', grundLabel = null;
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
      var fe = EG.feld(d[1], el[d[0]]);
      if (d[0] === 'grund') grundLabel = fe.querySelector('label');
      return fe;
    });
    // Baustein 1: Ist „7 nicht gekauft“ gewählt, ist der Grund Pflicht (Stern an der Beschriftung, Prüfung vor dem Senden; der Server prüft ebenfalls)
    function istNichtGekauft() { return /^\s*7/.test(el.status.value); }
    function grundPflichtAnzeigen() {
      if (!grundLabel) return;
      grundLabel.textContent = 'Grund nicht gekauft' + (istNichtGekauft() ? ' *' : '');
      el.grund.setAttribute('aria-required', istNichtGekauft() ? 'true' : 'false');
    }
    el.status.addEventListener('change', grundPflichtAnzeigen);
    el.grund.addEventListener('change', grundPflichtAnzeigen);
    grundPflichtAnzeigen();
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
            // nur prüfen, wenn Status oder Grund geändert werden (wie der Server): ein Altbestand mit leerem Grund bleibt für andere Felder speicherbar
            if ((aend.status !== undefined || aend.grund !== undefined) && istNichtGekauft() && !el.grund.value.trim()) { el.grund.focus(); return 'Bitte einen Grund wählen – oder über ‚Kontakt eintragen → Abschließen‘.'; }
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
  function kiAnbinden(kiBox, z, f, hatWa, hatMail, opt) {   // opt (Paket C9): { ohneSignatur, waGruss }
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
          var kb = { id: String(z.id), stichworte: stich.value.trim(), kanal: kanal };
          if (opt && opt.ohneSignatur) kb.ohne_signatur = true;   // Paket C9: Anrede, Gruß und Signatur setzt lead_senden
          var r = await kiApi(kb);
          if (!document.body.contains(kiBox)) return;   // Dialog wurde inzwischen geschlossen
          var e = r.entwurf || {};
          if (opt) kiTexteC9(e, f, opt);
          else {
            if (e.mail && f.mail && f.betr) { f.betr.value = e.mail.betreff || f.betr.value; f.mail.value = e.mail.text || f.mail.value; }
            if (e.whatsapp && f.wa) f.wa.value = e.whatsapp.text || f.wa.value;
          }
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


  /* ==== C9 rein (Anfang) ====
     Paket C9: reine Hilfen für „Nachricht an den Kunden“, Liste und Demo – ohne DOM und ohne Netz (tests/paket_c9.test.ts lädt diesen Block per new Function). */
  /** Feste Reihenfolge der Abschnitte im Dialog (VERTRAG-C Abschnitt 9): Sperren/Hinweise → Lage und Vorlage → Kanal → Angaben → Text → Claude
      → Eigene Anhänge → „Vorschau ansehen“ → Vorschau → Pflicht-Haken → „Jetzt senden“. */
  var C9_ABSCHNITTE = ['sperren', 'lage', 'kanal', 'angaben', 'text', 'ki', 'anhaenge', 'vorschau_knopf', 'vorschau', 'haken', 'senden'];
  var C9_BILD_MAX = 1600, C9_JPEG_Q = 0.8;   // 5.11: längste Kante, JPEG-Qualität (Canvas, dabei fallen EXIF-Daten weg)
  var C9_TYPEN = { 'application/pdf': 'PDF', 'image/jpeg': 'JPEG', 'image/png': 'PNG' };
  var C9_KANAL_TEXT = { alle: 'Kein Kontakt', mail: 'Keine Mails', whatsapp: 'Keine WhatsApp', telefon: 'Keine Anrufe' };
  var C9_ANTWORT_RE = /Kunde hat (?:per Mail |per WhatsApp )?geantwortet/i;
  /** Zielmaß eines Bildes: längste Seite höchstens max (Standard 1600), Seitenverhältnis bleibt, nie vergrößert. */
  function c9BildMass(w, hh, max) {
    w = Math.max(1, Math.round(Number(w) || 1)); hh = Math.max(1, Math.round(Number(hh) || 1)); max = Number(max) || C9_BILD_MAX;
    var f = Math.min(1, max / Math.max(w, hh));
    return { w: Math.max(1, Math.round(w * f)), h: Math.max(1, Math.round(hh * f)), verkleinert: f < 1 };
  }
  /** Größe lesbar: „412 KB“, „1,4 MB“, „1 MB“ (1 MB = 1024 × 1024 Byte wie im Backend). */
  function c9Groesse(bytes) {
    var b = Math.max(0, Number(bytes) || 0);
    if (b < 1024 * 1024) return Math.max(1, Math.round(b / 1024)) + ' KB';
    return (Math.round(b / 1024 / 1024 * 10) / 10).toFixed(1).replace('.', ',').replace(/,0$/, '') + ' MB';
  }
  /** Prüft eigene Anhänge vor dem Senden (5.11; der Server prüft trotzdem). liste: [{ name, typ, bytes }], g: status.anhang. '' = in Ordnung, sonst Meldung. */
  function c9AnhangPruefen(liste, g) {
    g = g || {};
    var maxA = typeof g.max_anzahl === 'number' ? g.max_anzahl : 3, maxB = typeof g.max_bytes === 'number' ? g.max_bytes : 1024 * 1024, summe = 0;
    if (liste.length && (maxA <= 0 || maxB <= 0)) return 'Eigene Anhänge sind gerade ausgeschaltet.';   // R1-9: 0 = aus (lead_mail_anhang.ts)
    if (liste.length > maxA) return 'Höchstens ' + maxA + (maxA === 1 ? ' Datei.' : ' Dateien.');
    for (var i = 0; i < liste.length; i++) {
      if (!C9_TYPEN[liste[i].typ]) return 'Nur PDF, JPEG oder PNG: „' + liste[i].name + '“ geht nicht.';
      if (!(Number(liste[i].bytes) > 0)) return 'Die Datei „' + liste[i].name + '“ ist leer.';
      summe += Number(liste[i].bytes);
    }
    if (summe > maxB) return 'Zu groß: zusammen höchstens ' + c9Groesse(maxB) + '.';
    return '';
  }
  /** Name nach dem Verkleinern: die App schickt Bilder immer als JPEG, also Endung .jpg. */
  function c9JpgName(name) {
    var n = String(name || '').replace(/^.*[\\/]/, '').replace(/\.[^.]{1,5}$/, '');
    return (n || 'Bild') + '.jpg';
  }
  /** Knopf „Nachricht schreiben“ nur, wenn lead_senden auf „status“ antwortet und der Schalter nicht „aus“ ist (sonst der alte Dialog). */
  function c9SendenVerfuegbar(st) { return !!(st && typeof st.schalter === 'string' && st.schalter !== '' && st.schalter !== 'aus'); }
  /** E-am (R1-1, F-1 = A): lead_senden antwortet auf „status“ (auch bei Schalter „aus“) – dann Sperr-Knopf, Abzeichen, Besuchsfeld und „Antworten zum Prüfen“. */
  function c9SendenDa(st) { return !!(st && typeof st.schalter === 'string' && st.schalter !== ''); }
  /** R1-4: Felder aus leads_liste (mit: sperre, zusatz), die eine Zeile aus lead_senden nicht enthält, von der alten Zeile übernehmen. */
  function c9ZeileBehalten(alt, neu) {
    ['sperre', 'zusatz'].forEach(function (k) { if (alt && !(k in neu) && alt[k] !== undefined) neu[k] = alt[k]; });
    return neu;
  }
  /** Tag 1 und Tag 2 vorbelegen (E-am): Tag 2 ist nie gleich Tag 1. Fehlt er oder liegt er nicht danach, gilt der nächste Öffnungstag nach Tag 1 (Sonntag fällt weg, Samstag zählt – wie tageVorschlag). */
  function c9TageVorschlag(tv) {
    var re = /^\d{4}-\d{2}-\d{2}$/, t1 = tv && re.test(tv[0]) ? tv[0] : '', t2 = tv && re.test(tv[1]) ? tv[1] : '';
    if (t1 && !(t2 > t1)) {
      var p = t1.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1));
      if (d.getUTCDay() === 0) d = new Date(d.getTime() + 86400000);
      t2 = d.toISOString().slice(0, 10);
    }
    return [t1, t2];
  }
  /** Gründe im Kasten „Antworten zum Prüfen“ (lead_eingang, art „pruefen“); unbekannte Codes nie roh zeigen (R1-5). */
  var C9_ANTW_GRUND = { mehrere_anfragen: 'mehrere Anfragen passen', nicht_gefunden: 'keine passende Anfrage gefunden', anderer_absender: 'Absender passt nicht zur Anfrage', eigene_mail: 'Mail aus dem eigenen Haus', probe_versand: 'Antwort auf eine Probe-Mail', zustellung_unklar: 'Zustellung unklar',
    betreff_adresse: 'nur der Betreff passt – bitte die Anfrage prüfen', betreff_adresse_mehrere: 'nur der Betreff passt, mehrere Anfragen möglich' };
  function c9AntwortGrund(code) { return Object.prototype.hasOwnProperty.call(C9_ANTW_GRUND, code) ? C9_ANTW_GRUND[code] : 'Grund unklar'; }
  /** Pflicht-Haken im WhatsApp-Weg: Fahrzeug nicht verkauft (Stand unklar, R1-2), beide/alle Nachrichten gesendet, Hinweise gelesen. */
  function c9WaHaken(r) {
    var hk = [];
    if (!r) return hk;
    if (r.nicht_verkauft_noetig) hk.push({ schluessel: 'nicht_verkauft', text: 'Ich habe geprüft: Das Fahrzeug ist nicht verkauft.' });
    if (r.datenschutz_text) hk.push({ schluessel: 'beide', text: r.eu_kurzform ? 'Alle Nachrichten gesendet' : 'Beide Nachrichten gesendet' });
    if (r.hinweise_gelesen_noetig) hk.push({ schluessel: 'hinweise_gelesen', text: 'Hinweise gelesen' });
    return hk;
  }
  /** Abzeichen der Karte aus leads_liste (mit: sperre, zusatz): [[Text, Art]]. fmt formatiert das Datum (YYYY-MM-DD). */
  function c9Abzeichen(z, fmt) {
    var a = [], s = z && z.sperre, k = s && Array.isArray(s.kanaele) ? s.kanaele : [];
    fmt = fmt || function (x) { return x; };
    if (s) {
      var vl = s.vorlaeufig ? ' (vorläufig)' : '';
      if (s.neue_anfrage) a.push(['Widerspruch vom ' + fmt(String(s.seit || '').slice(0, 10)) + ' – neue Anfrage', 'gold']);
      else if (k.indexOf('alle') >= 0) a.push([C9_KANAL_TEXT.alle + vl, 'rot']);
      else k.forEach(function (x) { if (C9_KANAL_TEXT[x]) a.push([C9_KANAL_TEXT[x] + vl, 'rot']); });
    }
    if (z && z.zusatz && z.zusatz.mail_unzustellbar) a.push(['Mail nicht zustellbar', 'rot']);
    return a;
  }
  /** Kanal gesperrt? Neue Anfrage trotz Widerspruch (F6): Antworten erlaubt, nur WhatsApp bleibt zu. */
  function c9KanalGesperrt(z, kanal) {
    var s = z && z.sperre, k = s && Array.isArray(s.kanaele) ? s.kanaele : [];
    if (!s) return false;
    if (s.neue_anfrage) return kanal === 'whatsapp';
    return k.indexOf('alle') >= 0 || k.indexOf(kanal) >= 0;
  }
  /** Schnellfilter „Antwort da“: neuester Eintrag, der entweder die Systemzeile „Kunde hat … geantwortet“ oder ein eigener Kontakt ist. */
  function c9AntwortDa(z) {
    var k = z && Array.isArray(z.kontakte) ? z.kontakte : null;
    if (k) {
      for (var i = 0; i < k.length; i++) {
        var e = k[i] || {};
        if (e.art === 'system' && C9_ANTWORT_RE.test(String(e.text || ''))) return true;
        if (e.art === 'kontakt') return false;
      }
      return false;
    }
    // ältere Function ohne kontakte: Blöcke des Verlaufstexts von oben (neueste zuerst)
    var bl = String((z && z.notiz) || '').split(/\r?\n\s*\r?\n/);
    for (var j = 0; j < bl.length; j++) {
      var kopf = bl[j].split(/\r?\n/)[0] || '';
      if (/^\d{1,2}\.\d{1,2}\.\d{4}\s*-\s*System:/i.test(kopf)) { if (C9_ANTWORT_RE.test(kopf)) return true; continue; }
      if (/^\d{1,2}\.\d{1,2}\.\d{4}\s*-\s*[A-ZÄÖÜ][A-ZÄÖÜ0-9]{1,2}:\s*(?:Kunde erreicht|nicht erreicht|Termin vereinbart|Angebot geschickt|Mitteilung gesendet|(?:(?:E-?)?Mail |WhatsApp )?geschrieben)/i.test(kopf)) return false;
    }
    return false;
  }
  /** Auslöser-Satz der neuesten Widerspruchs-Systemzeile (Verlaufszeile „- Auslöser: "…"“ aus lead_eingang) – nur zur Anzeige per textContent. */
  function c9Ausloeser(z) {
    var k = z && Array.isArray(z.kontakte) ? z.kontakte : [];
    var texte = k.filter(function (e) { return e && e.art === 'system'; }).map(function (e) { return String(e.text || ''); });
    if (!k.length && z && z.notiz) texte = String(z.notiz).split(/\r?\n\s*\r?\n/);
    for (var i = 0; i < texte.length; i++) {
      if (!/keinen Kontakt mehr|Widerspruch/i.test(texte[i])) continue;
      var m = /(?:^|\n)[ \t]*(?:-[ \t]*)?Auslöser:[ \t]*"([^\n]*)"[ \t]*(?:\r?\n|$)/.exec(texte[i]);
      if (m) return m[1];
    }
    return '';
  }
  /** Claude-Entwurf ohne Signatur fürs Textfeld: die erste Zeile ist die Anrede („Guten Tag …,“) – die setzt lead_senden selbst. */
  function c9AnredeWeg(text) {
    var z = String(text || '').replace(/\r\n/g, '\n').split('\n');
    if (z.length && z[0].length <= 80 && /^(?:guten\s+(?:tag|morgen|abend)|hallo|sehr\s+geehrte[rs]?|liebe[rs]?|dear|hello|hi)(?:\s+[^\s,]{1,30}){0,5}\s*,?\s*$/i.test(z[0].trim())) {
      z.shift();
      while (z.length && z[0].trim() === '') z.shift();
    }
    return z.join('\n');
  }
  /** Gruß am Ende eines WhatsApp-Vorlagentexts (letzter Absatz „Viele Grüße …“). Claude schreibt ohne Gruß (ohne_signatur), die App hängt ihn wieder an. */
  function c9WaGruss(text) {
    var abs = String(text || '').replace(/\r\n/g, '\n').replace(/\s+$/, '').split(/\n[ \t]*\n/);
    var l = abs.length > 1 ? abs[abs.length - 1] : '';
    return /^(?:viele|freundliche|beste|liebe)\s+gr(?:ü|ue)(?:ß|ss)e|^(?:best|kind)\s+regards/i.test(l.trim()) ? l : '';
  }
  /** Lage-Zeile: „Termin am <ISO-Zeit>“ vom Server lesbar machen (Berliner Zeit); sonst unverändert. */
  function c9LageText(t) {
    var s = String(t || ''), m = /^Termin am (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?Z)$/.exec(s);
    if (!m) return s;
    var d = new Date(m[1]);
    if (isNaN(d.getTime())) return s;
    return 'Termin am ' + d.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Berlin' })
      + ', ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' }) + ' Uhr';
  }
  /** Ergebnis von „Jetzt senden“ bzw. „Gesendet – eintragen“ als [Art, Text, Knopf]; Art ok|warn|fehler, Knopf '' | 'nachtragen' | 'stand'. */
  function c9SendeMeldung(r, fmt, kanal) {
    fmt = fmt || function (x) { return x; };
    var wa = kanal === 'whatsapp';
    if (!r) return ['warn', 'Keine Antwort vom Server. Bitte NICHT noch einmal senden, sondern „Stand prüfen“.', 'stand'];
    if (r.status === 'laeuft') return ['warn', 'Die Nachricht wird gerade gesendet. Bitte NICHT noch einmal senden, sondern gleich „Stand prüfen“.', 'stand'];   // R1-8
    if (r.status === 'unklar') return ['warn', r.text || 'Ob die Mail raus ist, ist noch unklar. Bitte NICHT noch einmal senden. Die App prüft in ‚Gesendete Elemente‘ und meldet sich.', 'stand'];
    if (!r.gesendet) return ['fehler', 'Es wurde nichts gesendet (Stand: ' + (r.status || 'unbekannt') + ').', ''];
    if (r.verlauf === 'nachtrag_noetig' || r.verlauf === 'fehler') return ['warn', (wa ? 'Die WhatsApp ist gesendet' : 'Die Mail ist raus') + ', aber der Eintrag in der Anfrage hat nicht geklappt. Bitte ‚Jetzt nachtragen‘ tippen.', 'nachtragen'];
    if (r.verlauf === 'laeuft' || r.verlauf === 'offen') return ['warn', 'Gesendet. Der Eintrag in der Anfrage läuft noch – bitte gleich „Stand prüfen“.', 'stand'];
    if (r.verlauf === 'nachtrag_pruefen') return ['warn', r.meldung || 'Gesendet. Bitte den Eintrag in der Anfrage prüfen.', ''];
    if (r.verlauf === 'probe_ohne_eintrag') return ['ok', 'Gesendet an ' + (r.an || 'die Testadresse') + ' (Probebetrieb). In die Anfrage wurde nichts eingetragen, weil es keine TEST-Anfrage ist.', ''];
    var nk = r.naechster_kontakt === 'ruhend' ? 'ruhend (kein nächster Kontakt)' : (r.naechster_kontakt ? 'nächster Kontakt ' + fmt(r.naechster_kontakt) : 'kein nächster Kontakt');
    return ['ok', (wa ? 'Eingetragen' : 'Gesendet an ' + (r.an || 'den Kunden') + '. Eingetragen') + ': ‚geschrieben, wartet auf Antwort‘ (' + (wa ? 'WhatsApp' : 'Mail') + '), ' + nk + '.' + (r.wiederholt ? ' (Das war schon gesendet – nichts doppelt.)' : ''), ''];
  }

  /* Demo (?demo=1) für lead_senden: rein, alles nur im Speicher, nichts geht raus. Fälle stehen in lead.c9 (siehe demoC9Anfragen).
     ctx: { heute, z (Zustand), schalter, admin, lead(id), waNr(tel), fmt(ymd), stempel(), zeile(lead), kuerzel, vorname }. Fehler wie sendenFehlerLesen. */
  var C9_DEMO_VORLAGEN = [
    ['N2', '', 'A', 'Mail-Anfrage ohne Telefonnummer'], ['N26', '', 'A', 'Kunde stellt mehrere Fragen'], ['N27', '', 'A', 'Anfrage mit Telefonnummer'], ['N28', '', 'A', 'Leasing'], ['N30', '', 'A', 'Frage zu Zustand, Unfall oder Historie'], ['N32', '', 'A', 'Kunde möchte oder kann nicht kommen, Kauf online'], ['N33', '', 'A', 'Finanzierung und Inzahlungnahme'], ['N34', '', 'A', 'Kein passendes Fahrzeug im Haus'],
    ['N14', '', 'A', 'Anfrage außerhalb der Öffnungszeit'], ['N15', '1', 'A', 'Wunsch Besichtigung oder Probefahrt'],
    ['N10', '', 'A', 'Fahrzeug verkauft'], ['N17', '', 'A', 'Händler- oder Exportanfrage'], ['N3', '', 'B', 'Tag 3, Infos gesendet, keine Reaktion'],
    ['N13', '', 'B', 'Tag 7'], ['N12', '', 'B', 'Tag 14, „Wann darf ich mich wieder melden?“'], ['N8', '', 'C', 'am selben Tag'], ['N22', '', 'C', 'nach 2 Tagen'],
    ['N23', '', 'C', 'nach 7 Tagen, Entscheidungshilfe'], ['N11a', '', 'D', 'Terminbestätigung'], ['N11b', '', 'D', 'Erinnerung am Vortag'], ['N25', 'A', 'D', 'Termin abgesagt'], ['N25', 'B', 'D', 'Termin verschoben'], ['N36', '', 'D', 'Terminvorschlag, Fahrzeug kommt später'],
    ['N7', '', 'E', '„wie besprochen melde ich mich heute“']
  ];
  /** N36: „2026-12-29T10:00“ => „Dienstag, 29. Dezember, um 10 Uhr“ (nur Demo, sonst schreibt der Server den Text). */
  function c9VorschlagText(w) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(w || '')); if (!m) return '[Terminvorschlag]';
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) + ', um ' + (m[5] === '00' ? Number(m[4]) : m[4] + ':' + m[5]) + ' Uhr';
  }
  function c9DemoN36(modell, z, fe) {
    var t = [z.inzahlung ? 'schauen uns Ihr Fahrzeug in Ruhe an' : '', z.finanzierung ? 'rechnen Ihnen die Finanzierung aus' : ''].filter(Boolean);
    return ['vielen Dank für Ihre schnelle Rückmeldung! Gern nehme ich mir Zeit für Sie.', 'Mein Vorschlag: ' + c9VorschlagText(fe.termin_vorschlag) + ' bei uns im Emerholzweg 5 in 70439 Stuttgart.',
      'Der ' + modell + ' ist voraussichtlich ' + (fe.verfuegbar_ab || '[Verfügbar]') + ' verfügbar. Bei unserem Termin können wir aber schon alles Wichtige besprechen' + (t.length ? ': Wir ' + t.join(' und ') : '') + '.' + (z.inzahlung ? ' Bringen Sie dafür bitte auch den Fahrzeugschein mit.' : ''),
      'Rufen Sie mich gern an: 0711 80 60 94 18. ' + (z.telefon ? 'Oder schreiben Sie mir, wann ich Sie am besten erreiche.' : 'Oder schicken Sie mir einfach Ihre Telefonnummer, dann melde ich mich bei Ihnen.'), 'Ich freue mich auf Sie!'].join('\n\n');
  }
  /** Fragen am Ende der Erstantwort (Katalog v2): Schlüssel wie lead_senden, Text am Haken, Text in der Demo. */
  var C9_FRAGEN = [['inzahlung', 'Fahrzeug in Zahlung geben?', 'Möchten Sie ein Fahrzeug in Zahlung geben?'], ['zahlungsart', 'Bar zahlen oder finanzieren?', 'Möchten Sie bar zahlen oder finanzieren?'], ['wohnort', 'Wo wohnt der Kunde?', 'In welchem Ort wohnen Sie?']];
  var C9_DOPPELT_ANREDE = 'Im Text steht oben schon eine Anrede. Die Anrede setzt die App selbst – bitte die erste Zeile löschen.';
  var C9_DOPPELT_GRUSS = 'Im Text steht am Ende schon ein Gruß oder eine Signatur. Gruß und Signatur setzt die App selbst – bitte diese Zeilen löschen.';
  function c9Demo(aktion, b, ctx) {
    var Z = ctx.z, heute = ctx.heute;
    b = b || {};
    function plus(n) { var p = heute.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)); if (d.getUTCDay() === 0) d = new Date(d.getTime() + 86400000); return d.toISOString().slice(0, 10); }
    function fehler(text, status, code, extra) { var e = new Error(text); e.status = status; e.code = code; e.sperrgruende = (extra && extra.sperrgruende) || []; e.konflikt = code === 'konflikt'; throw e; }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function pw(s) { var x = 7, t = String(s); for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; var h8 = ('0000000' + x.toString(16)).slice(-8); return new Array(9).join(h8); }
    function zeileOhne(z) { var l = ctx.zeile(z); delete l.sperre; delete l.zusatz; return l; }   // wie lead_senden (leadZeileVoll ohne sperre/zusatz, R1-4)
    function de(ymd) { var p = String(ymd || '').split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : ''; }
    function eintrag(z, kopf, zeilen) {   // neuer Block oben im Verlauf, wie notizBlock
      z.notiz = [de(heute) + ' - ' + kopf].concat(zeilen.map(function (x) { return '- ' + x; })).join('\n') + (z.notiz ? '\n\n' + z.notiz : '');
      z.geaendert = ctx.stempel();
    }
    var z = b.id !== undefined && b.id !== null ? ctx.lead(String(b.id)) : null;
    var mitLead = { lage: 1, vorschau: 1, senden: 1, whatsapp_text: 1, whatsapp_eintragen: 1, zusatz: 1, sperre_setzen: 1, termin_speichern: 1 };
    /* Paket D (Demo): Termine nur im Speicher. Beim ersten Zugriff aus den Demo-Anfragen mit Termin gebildet. */
    var TD_OK_ART = ['probefahrt', 'besichtigung', 'beratung', 'telefontermin', 'abholung', 'auslieferung', 'zulassung', 'sonstiges'];
    function tdListe() {
      if (!Z.termine) {
        Z.termine = [];
        (ctx.alle ? ctx.alle() : []).forEach(function (l) {
          if (!l.termin_am || /^\s*[67]/.test(String(l.status || ''))) return;
          var d = new Date(String(l.termin_am).length > 16 ? l.termin_am : l.termin_am + ':00Z');
          if (isNaN(d.getTime())) return;
          Z.nr = (Z.nr || 0) + 1;
          Z.termine.push({ id: 'demo-termin-' + Z.nr, lead_nr: String(l.id), art: 'besichtigung', beginn: d.toISOString().replace(/\.\d+Z$/, 'Z'), status: 'geplant', verkaeufer: ctx.kuerzel, quelle: 'app', notiz: '',
            bestaetigt_am: null, erinnert_am: null, zm_auftrag_id: '', zm_status: 'offen', zm_eingetragen_am: null, zm_abgehakt_am: null, nummer: 'T-DEMO' + Z.nr });
        });
      }
      return Z.termine;
    }
    function tdFinden(id) { var t = tdListe().filter(function (x) { return x.id === String(b.termin_id || id || ''); })[0]; if (!t) fehler('Diesen Termin gibt es nicht.', 404, 'nicht_gefunden'); return t; }
    function tdAktivDemo(t) { return t.status === 'geplant' || t.status === 'bestaetigt'; }
    /** Wie der Server seit 06.12.2026: nach einer Absage TerminAm leer, Status 5 -> 2 Kontakt, nächster Kontakt = nächster Öffnungstag (Demo: ohne Sonntag). */
    function tdAbsageLead(nr, mitWv) {
      var zl = ctx.lead(nr); if (!zl) return null;
      zl.termin_am = '';
      if (/^5/.test(String(zl.status || ''))) zl.status = '2 Kontakt';
      if (mitWv && !/^[67]/.test(String(zl.status || ''))) { var t = ymdPlus(heute, 1); if (new Date(t + 'T12:00:00Z').getUTCDay() === 0) t = ymdPlus(t, 1); zl.wiedervorlage = t; }
      return Object.assign({}, zl);
    }
    function tdNachSenden(felder, v) {
      var tid = felder && felder.termin_id; if (!tid) return;
      var t = tdListe().filter(function (x) { return x.id === String(tid); })[0]; if (!t) return;
      if (v.nr === 'N11a') { t.status = 'bestaetigt'; t.bestaetigt_am = new Date().toISOString(); }
      else if (v.nr === 'N25' && v.fassung === 'B' && felder.neuer_termin) { t.beginn = new Date(felder.neuer_termin + ':00Z').toISOString().replace(/\.\d+Z$/, 'Z'); t.status = 'bestaetigt'; t.bestaetigt_am = new Date().toISOString(); t.erinnert_am = null; t.zm_status = t.zm_status === 'eingetragen' || t.zm_status === 'aendern' ? 'aendern' : 'offen'; }
      else if (v.nr === 'N25' && v.fassung === 'A') { t.status = 'abgesagt'; t.zm_status = t.zm_status === 'eingetragen' || t.zm_status === 'aendern' ? 'absagen' : 'entfaellt'; tdAbsageLead(t.lead_nr, true); }
    }
    if (mitLead[aktion] && !z) fehler('Diese Anfrage gibt es nicht.', 404, 'nicht_gefunden');
    if (z && b.stand && z.geaendert && b.stand !== z.geaendert && (aktion === 'vorschau' || aktion === 'senden' || aktion === 'whatsapp_eintragen')) fehler('Diese Anfrage wurde inzwischen geändert. Bitte die Liste neu laden.', 409, 'konflikt');

    function lage(z) {
      var f = z.c9 || 'erst', zs = z.zusatz || {}, s = z.sperre || null;
      var erst = /^(erst|aelter5|verkauft|unzustellbar|neue_anfrage)/.test(f);
      var basis = s && !s.neue_anfrage ? 'gesperrt' : erst ? 'erstantwort' : f === 'besuch2' ? 'nach_besuch' : f === 'termin_morgen' ? 'termin' : 'nachfassen';
      var g = { erstantwort: 'A', nachfassen: 'B', nach_besuch: 'C', termin: 'D' }[basis] || '';
      var sperren = [], hinweise = [], kg = { mail: '', whatsapp: '' }, seit = s ? de(String(s.seit || heute).slice(0, 10)) : '';
      if (basis === 'gesperrt') sperren.push('Widerspruch vom ' + seit + (s.vorlaeufig ? ' (vorläufig, bitte bestätigen)' : '') + '. Es wird nichts gesendet.');
      if (s && s.neue_anfrage) {
        sperren.push('Widerspruch vom ' + seit + '. Diese Anfrage ist neu: Antworten ist erlaubt, Nachfassen nicht.');
        kg.whatsapp = 'Widerspruch vom ' + seit + ': WhatsApp bleibt gesperrt.';
        hinweise.push('Sperre: Diese Anfrage ist neu. Antworten ist erlaubt, Nachfassen nicht.');
      }
      if (f === 'aelter5') hinweise.push('Die Anfrage ist älter als 5 Tage. Dafür gibt es keine freigegebene Vorlage (E32). Bitte mit Claude oder dem Skill antworten.');
      if (f === 'n13') hinweise.push('Schon 2 Nachrichten ohne Antwort. Besser länger warten oder anrufen, wenn der Kunde um Rückruf gebeten hat.');
      if (f === 'ruhend') hinweise.push('Ruhend: Laut Regel (E107) schreiben wir von uns aus nicht mehr. Nur ein vereinbarter Kontakt (N7) ist möglich.');
      if (f === 'antwort') hinweise.push('Der Kunde hat geantwortet. Bitte zuerst die Antwort im Postfach anfragen@ lesen.');
      if (f === 'verkauft') hinweise.push('Laut Nachtlauf ist das Fahrzeug nicht mehr online. Bitte vor dem Schreiben prüfen, ob es verkauft ist.');
      var waNr = ctx.waNr(z.telefon);
      var waOk = !!waNr && (z.ueber === 'WhatsApp' || !!zs.whatsapp_zustimmung_am) && !kg.whatsapp;
      if (!kg.whatsapp && !waOk) kg.whatsapp = waNr ? 'WhatsApp nur, wenn der Kunde dort geschrieben oder zugestimmt hat.' : 'Keine Handynummer in der Anfrage.';
      if (!z.email) kg.mail = 'Die Anfrage hat keine Mailadresse.';
      var kan = []; if (!kg.mail) kan.push('mail'); if (waOk) kan.push('whatsapp');
      var auswahl = C9_DEMO_VORLAGEN.map(function (v) {
        var grund = '';
        if (basis === 'gesperrt') grund = 'Widerspruch: Es wird nichts gesendet.';
        else if (v[0] === 'N7') grund = f === 'ruhend' || zs.wiedermelden_am === heute ? '' : 'N7 nur bei einem vereinbarten Kontakt (heute).';
        else if (v[0] === 'N36') grund = f === 'antwort' ? '' : 'N36 nur, wenn der Kunde schon geantwortet hat.';
        else if (v[2] !== g) grund = { A: 'Nur für die erste Antwort auf eine Anfrage.', B: 'Nur zum Nachfassen nach einer schriftlichen Antwort.', C: 'Nur nach einem Besuch oder einer Beratung.', D: 'Nur bei einem eingetragenen Termin.' }[v[2]];
        else if (f === 'aelter5') grund = 'Anfrage ist älter als 5 Tage: keine freigegebene Vorlage (E32). Bitte mit Claude oder dem Skill antworten.';
        else if (f === 'ruhend' && v[2] === 'B') grund = 'Ruhend: Laut Regel (E107) schreiben wir von uns aus nicht mehr.';
        else if (v[0] === 'N10' && f !== 'verkauft') grund = 'N10 nur, wenn das Fahrzeug nicht mehr im Bestand ist.';
        else if (v[0] === 'N34' && z.fahrzeugnr) grund = 'N34 nur, wenn in der Anfrage keine Fahrzeugnummer steht.';
        else if (v[0] === 'N17' && zs.kundentyp !== 'haendler') grund = 'N17 – nur bei Händler oder Export.';
        else if (v[0] === 'N8') grund = 'N8 passt nur am Tag des Besuchs. Vorschlag: N22.';
        else if (v[0] === 'N11b' && f !== 'termin_morgen') grund = 'Erinnerung nur am Vortag des Termins.';
        return { nr: v[0], fassung: v[1], titel: v[3], gruppe: v[2], kanaele: kan.slice(), erlaubt: !grund, grund: grund };
      });
      var vs = { verkauft: 'N10', n13: 'N13', besuch2: 'N22', termin_morgen: 'N11b', ruhend: 'N7', antwort: 'N3' }[f] || (erst ? (zs.kundentyp === 'haendler' ? 'N17' : 'N2') : 'N3');
      var vsA = auswahl.filter(function (a) { return a.nr === vs && a.erlaubt; })[0] || null;
      var n = Number(z.nachfass_anzahl) || 0, termin = z.termin_am ? new Date(z.termin_am) : null;
      var lt = { erstantwort: 'Erstantwort', gesperrt: 'Widerspruch: keine Nachricht', nach_besuch: 'nach Besuch am ' + de(zs.besuch_am) + ', 0 Nachrichten seitdem',
        termin: termin && !isNaN(termin.getTime()) ? 'Termin am ' + termin.toISOString().replace(/\.\d+Z$/, 'Z') : 'Termin', nachfassen: 'Nachfassen, ' + n + ' Nachricht' + (n === 1 ? '' : 'en') + ' ohne Antwort' }[basis];
      return {
        lage: basis, basis_lage: basis, lage_text: lt, vorschlag: vsA ? { nr: vsA.nr, fassung: vsA.fassung, kanal: 'mail', titel: vsA.titel } : null, auswahl: auswahl, kanal_gruende: kg,
        zusatz: { anrede: zs.anrede || '', anrede_vorschlag: zs.anrede_vorschlag || '', kundentyp: zs.kundentyp || '', sprache: 'de', whatsapp_zustimmung_am: zs.whatsapp_zustimmung_am || '',
          wiedermelden_am: zs.wiedermelden_am || '', besuch_am: zs.besuch_am || '', besuch_art: zs.besuch_art || '', mail_unzustellbar: !!zs.mail_unzustellbar },
        sperren: sperren, fahrzeug: { stand: f === 'verkauft' ? 'nicht_im_bestand' : 'im_bestand', nachtlauf: f !== 'verkauft', seite: f === 'verkauft' ? 'nicht_im_bestand' : 'im_bestand', bild: f !== 'erst_ohne_bild' && f !== 'verkauft' },
        serie: { anzahl: n }, hinweise: hinweise, stichworte: [], erstantwort: erst, verspaetung: f === 'erst_2tage' ? 'ja' : f === 'aelter5' ? 'zu_alt' : 'nein',
        neue_anfrage_gesperrt: !!(s && s.neue_anfrage), tage_vorschlag: c9TageVorschlag([plus(1)]), letzte_vorlage: null, whatsapp_nummer: !!waNr, stand: z.geaendert, probe: ctx.schalter === 'probe', versand: []
      };
    }
    function anrede(z) {
      var frei = String((b.felder || {}).anrede_text || '').replace(/\s+/g, ' ').trim().replace(/,$/, '');
      if (frei) return frei;
      var a = (z.zusatz || {}).anrede;
      return a === 'herr' ? 'Guten Tag Herr ' + z.name : a === 'frau' ? 'Guten Tag Frau ' + z.name : a === 'neutral' ? 'Guten Tag' : '';
    }
    function braucht(v, l) {
      return { tage: v.nr === 'N14', termin: v.gruppe === 'D' && v.nr !== 'N36', sachantwort: /^N(2|26|27|30)$/.test(v.nr), optionen: v.nr === 'N23', vorOrt: v.nr === 'N15' && !!l };
    }
    /** Wie lead_senden: Fragen, die der Kunde noch nicht beantwortet hat, soweit die Vorlage sie stellt. */
    function fragen(v, z, fe) {
      var m = v.gruppe === 'A' && !/^N(10|17|34)$/.test(v.nr) ? C9_FRAGEN.map(function (q) { return q[0]; }).filter(function (q) { return !(v.nr === 'N28' && q === 'zahlungsart') && !(v.nr === 'N33' && q !== 'wohnort'); }) : [];
      return { moeglich: m, gewaehlt: Array.isArray(fe.fragen) ? fe.fragen : m.filter(function (q) { return q !== 'wohnort' && !(q === 'zahlungsart' && z.finanzierung) && !(q === 'inzahlung' && z.inzahlung); }) };
    }
    function text(v, z, fe, l) {
      var modell = [z.hersteller, z.modell].filter(Boolean).join(' ') || 'Fahrzeug', br = braucht(v, l), t = [];
      if (v.nr === 'N36') return c9DemoN36(modell, z, fe);
      if (b.kanal === 'whatsapp' && l.erstantwort && l.verspaetung === 'ja') t.push('Ihre Anfrage zum ' + modell + ' (Nr. ' + (z.fahrzeugnr || '–') + ') ist bei mir liegen geblieben, das hole ich hiermit nach.');
      t.push('vielen Dank für Ihr Interesse am ' + modell + '. (Demo-Text der Vorlage ' + v.nr + (v.fassung ? ' ' + v.fassung : '') + ' – ' + v.titel + '.)');
      if (br.sachantwort) t.push(fe.sachantwort || '');
      if (br.tage) t.push('Gerne rufe ich Sie am ' + ctx.fmt(fe.tag1 || l.tage_vorschlag[0]) + ' an.');
      if (v.gruppe === 'A' && v.nr !== 'N10' && v.nr !== 'N34') t.push('Dazu laden wir Sie herzlich zu uns nach Stuttgart ein. Passt es Ihnen besser unter der Woche oder lieber am Wochenende?', z.telefon ? 'Wann erreiche ich Sie am besten?' : 'Schicken Sie mir einfach Ihre Telefonnummer.');
      var fr = fragen(v, z, fe), fz = C9_FRAGEN.filter(function (q) { return fr.moeglich.indexOf(q[0]) >= 0 && fr.gewaehlt.indexOf(q[0]) >= 0; });
      if (fz.length && b.kanal !== 'whatsapp') t.push('Damit wir alles für Sie vorbereiten können:\n' + fz.map(function (q) { return '• ' + q[2]; }).join('\n'));
      if (v.gruppe === 'C' && fe.punkt) t.push(fe.punkt);
      return t.filter(Boolean).join('\n\n');
    }
    function vorlage(l) {
      var w = b.vorlage || {}, v = l.auswahl.filter(function (a) { return a.nr === String(w.nr || '') && (a.fassung || '') === String(w.fassung || ''); })[0];
      if (!v) fehler('Vorlage unbekannt.', 400, 'eingabe');
      return v;
    }
    function doppelt(t) {
      var zl = String(t).split('\n').map(function (x) { return x.trim(); }).filter(Boolean), aus = [], ende = zl.slice(-8);
      function kurz(x) { return x.length > 60 ? x.slice(0, 59).replace(/\s+$/, '') + '…' : x; }
      if (zl.length && zl[0].length <= 80 && /^(?:guten\s+(?:tag|morgen|abend)|hallo|sehr\s+geehrte[rs]?|liebe[rs]?)(?:\s+\S{1,20}){0,5}\s*[,!]?$/i.test(zl[0])) aus.push(C9_DOPPELT_ANREDE + ' Gefunden: „' + kurz(zl[0]) + '“.');
      var gruss = ende.filter(function (x) { return x.length <= 60 && !/\?$/.test(x) && !/gr(?:ü|ue)(?:ß|ss)(?:e|en)?\s+an\s/i.test(x) && /^(?:mit\s)?(?:freundliche[nm]?|beste[nm]?|herzliche[nm]?|viele[nm]?)?\s?gr(?:ü|ue)(?:ß|ss)/i.test(x); })[0];
      var merk = /(?:autohaus\s+stieber\s+gmbh|gesch(?:ä|ae)ftsf(?:ü|ue)hrer|amtsgericht|hrb\s?\d|ust-?id|tel(?:efon)?\.?\s{0,3}:?\s{0,3}(?:\+49|0)\s?711)/gi;
      var tr = ende.map(function (x) { return { z: x, n: (x.match(merk) || []).length }; }).filter(function (q) { return q.n > 0; });
      var summe = tr.reduce(function (s0, q) { return s0 + q.n; }, 0);
      var sig = tr.filter(function (q) { return q.z.length <= 50 && !/[.!?]$/.test(q.z); })[0] || (summe >= 2 ? tr[0] : null);
      var zeile = gruss !== undefined ? gruss : (sig ? sig.z : undefined);
      if (zeile !== undefined) aus.push(C9_DOPPELT_GRUSS + ' Gefunden: „' + kurz(zeile) + '“.');
      return aus;
    }
    function bildUrl(farbe, wort) {
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="' + farbe + '"/><text x="320" y="190" font-family="Arial" font-size="30" text-anchor="middle" fill="#1A2333">' + wort + '</text></svg>');
    }
    function mail(z) {
      var l = lage(z), v = vorlage(l), zs = z.zusatz || {}, fe = b.felder || {}, best = b.bestaetigt || {}, f = z.c9 || '';
      if (zs.mail_unzustellbar) fehler('An diese Adresse kam zuletzt eine Unzustellbar-Meldung. Bitte Adresse prüfen.', 409, 'unzustellbar');
      var anh = Array.isArray(b.eigene_anhaenge) ? b.eigene_anhaenge : [], summe = 0;
      if (anh.length > 3) fehler('Höchstens 3 Dateien.', 422, 'gesperrt', { sperrgruende: ['Höchstens 3 Dateien.'] });
      var groessen = anh.map(function (a) { var s = String(a.daten_b64 || ''); return Math.floor(s.length * 3 / 4) - (/==$/.test(s) ? 2 : /=$/.test(s) ? 1 : 0); });
      groessen.forEach(function (x) { summe += x; });
      if (summe > 1048576) fehler('Die Dateien sind zusammen zu groß (höchstens 1 MB). Bitte einen Anhang entfernen oder verkleinern.', 413, 'zu_gross');
      var vt = text(v, z, fe, l), koerper = typeof b.text === 'string' ? b.text.replace(/\r\n/g, '\n').trim() : vt;
      var herkunft = b.quelle === 'ki' ? 'ki' : (koerper !== vt ? 'geaendert' : 'vorlage');
      var erst = l.erstantwort && v.gruppe === 'A', sperr = [], regel = [], weich = [];
      if (!v.erlaubt) sperr.push(v.grund);
      if (!z.email) sperr.push('Die Anfrage hat keine eindeutige Mailadresse.');
      if (!anrede(z)) sperr.push('Bitte die Anrede wählen.');
      if (erst && !zs.kundentyp) sperr.push('Bitte wählen, ob der Kunde Privatperson, Firma oder Händler ist.');
      if (braucht(v, l).sachantwort && !fe.sachantwort && fe.keine_sachfrage !== true) sperr.push('Bitte die Sachantwort schreiben oder „Der Kunde hat keine Sachfrage gestellt“ ankreuzen.');
      if (v.nr === 'N36' && !fe.termin_vorschlag) sperr.push('Bitte den Terminvorschlag mit Datum und Uhrzeit eingeben.');
      if (v.nr === 'N36' && !fe.verfuegbar_ab) sperr.push('Bitte eingeben, wann das Fahrzeug voraussichtlich verfügbar ist.');
      if (v.nr === 'N36') weich.push('N36 nennt, wann das Fahrzeug voraussichtlich verfügbar ist. Bitte prüfen, ob das noch stimmt.');
      if (v.nr === 'N23' && !(fe.optionen || []).length) sperr.push('N23 braucht mindestens eine Option.');
      if (herkunft !== 'vorlage') {
        if (koerper === '') sperr.push('Der Text an den Kunden ist leer.');
        doppelt(koerper).forEach(function (x) { sperr.push(x); });
        if (/rabatt|nachlass|reserv/i.test(koerper)) regel.push('Der Text spricht von Rabatt, Nachlass oder Reservieren. Ein Nachlass darf weder zugesagt noch angedeutet werden (nur der Chef entscheidet).');
      }
      var pf = [];
      if (erst) {
        pf.push({ teil: 'Signatur', status: 'ok', grund: 'mit deinem Vornamen' }, { teil: 'Datenschutz-Satz', status: 'ok', grund: '' },
          { teil: 'EU-Mitteilung', status: zs.kundentyp === 'privat' ? 'ok' : 'entfaellt', grund: zs.kundentyp === 'privat' ? 'Privatperson: Bild im Anhang' : 'nur bei Privatperson' },
          { teil: 'Fahrzeugbild mit Link', status: l.fahrzeug.bild ? 'ok' : 'entfaellt', grund: l.fahrzeug.bild ? '' : 'Auf der Fahrzeugseite ist kein Bild: die Mail geht ohne Bild, mit Link.' });
        if (f === 'verkauft' && v.nr !== 'N10') { pf.push({ teil: 'Fahrzeugstand geprüft', status: 'fehlt', grund: 'Das Fahrzeug ist nicht mehr im Bestand. Vorschlag: N10.' }); sperr.push('Das Fahrzeug ist nicht mehr im Bestand. Vorschlag: N10.'); }
        else pf.push({ teil: 'Fahrzeugstand geprüft', status: 'ok', grund: f === 'verkauft' ? 'nicht mehr im Bestand (Fahrzeugseite)' : 'Nachtlauf und Fahrzeugseite' });
      } else pf.push({ teil: 'Fahrzeugstand geprüft', status: 'entfaellt', grund: 'Folgemail (ohne Link und Bild)' });
      pf.push(anh.length ? { teil: 'Eigene Anhänge', status: best.anhaenge_geprueft ? 'ok' : 'fehlt', grund: 'Pflicht-Haken: Anhänge geöffnet und geprüft' } : { teil: 'Eigene Anhänge', status: 'entfaellt', grund: 'keine eigenen Anhänge' });
      var bst = [];
      if (erst) bst.push({ schluessel: 'gelesen', text: 'Ich habe die Kundenanfrage gelesen. Jede Frage des Kunden ist im Text beantwortet oder ans Telefon verwiesen.' });
      if (anh.length) bst.push({ schluessel: 'anhaenge_geprueft', text: 'Ich habe die Anhänge geöffnet und geprüft: richtiger Kunde, richtiges Fahrzeug, Zahlen passen zur Mail.' });
      if (regel.length || weich.length) bst.push({ schluessel: 'hinweise_gelesen', text: 'Hinweise gelesen' });
      if (v.nr === 'N11a') bst.push({ schluessel: 'vor_ort_geklaert', text: 'Ich habe geklärt, ob das Fahrzeug zum Termin vor Ort ist. Falls nicht, weiß der Kunde Bescheid.' });
      var an = ctx.schalter === 'probe' ? 'test@beispiel.example' : z.email, ar = anrede(z) || 'Guten Tag', bild = erst && l.fahrzeug.bild ? bildUrl('#E3E9F2', 'Demo-Fahrzeugbild') : null;
      var html = '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1A2333;margin:16px}img{max-width:100%;height:auto}</style></head><body>'
        + '<p>' + esc(ar) + ',</p>' + koerper.split(/\n{2,}/).map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('')
        + '<p>Viele Grüße<br>' + esc(ctx.vorname) + '<br>Autohaus Stieber (Demo)</p>'
        + (bild ? '<p><img alt="Fahrzeugbild aus der Fahrzeugseite" src="' + bild + '"></p>' : '')
        + (erst ? '<p style="font-size:13px;color:#4A5F78">Hinweis zum Datenschutz (Demo-Text, der echte Satz kommt vom Server).</p>' : '') + '</body></html>';
      var anhaenge = (bild ? [{ name: 'Fahrzeugbild.jpg', bytes: 180000, art: 'fahrzeugbild', typ: 'image/jpeg' }] : [])
        .concat(erst && zs.kundentyp === 'privat' ? [{ name: 'EU-Mitteilung.png', bytes: 90000, art: 'eu', typ: 'image/png' }] : [])
        .concat(anh.map(function (a, i) { return { name: String(a.name || 'Anhang'), bytes: groessen[i], art: 'eigen', typ: /\.pdf$/i.test(a.name) ? 'application/pdf' : 'image/jpeg', angebot: a.angebot === true }; }));
      var hash = pw(JSON.stringify([v.nr, v.fassung, koerper, fe, anh.map(function (a, i) { return [a.name, groessen[i], a.angebot === true]; }), zs.anrede, zs.kundentyp, herkunft]));
      var naechster = v.gruppe === 'B' || v.gruppe === 'A' ? plus(v.gruppe === 'A' ? 3 : 7) : v.gruppe === 'C' ? plus(5) : v.gruppe === 'D' ? (z.termin_am || '').slice(0, 10) : plus(3);
      return {
        von: 'anfragen@beispiel.example (Demo)', an: an, betreff: (ctx.schalter === 'probe' ? '[PROBE] ' : '') + 'Ihre Anfrage zum ' + ([z.hersteller, z.modell].filter(Boolean).join(' ') || 'Fahrzeug') + ' (Demo)',
        html: html, text: koerper, anhaenge: anhaenge, bilder: { fahrzeugbild: bild, eumitteilung: null },
        groesse_bytes: 30000 + anhaenge.reduce(function (s, a) { return s + a.bytes * 4 / 3; }, 0), groesse_max: 3.5 * 1024 * 1024,
        pflichtteile: pf, gesperrt: sperr.length > 0, sperrgruende: sperr, hinweise: l.hinweise.concat(weich), regel_hinweise: regel, bestaetigungen: bst,
        vorschau_hash: hash, probe: ctx.schalter === 'probe', vorlage: { nr: v.nr, fassung: v.fassung, gruppe: v.gruppe, titel: v.titel }, herkunft: herkunft,
        text_kunde: koerper, anrede: ar + ',', gruss: 'Viele Grüße', braucht: braucht(v, l), fragen: fragen(v, z, fe), tage: [fe.tag1 || l.tage_vorschlag[0], fe.tag2 || l.tage_vorschlag[1]],
        kontrollfassung: null, naechster_kontakt: naechster, signatur_vorname_fehlt: false, stand: z.geaendert
      };
    }
    function wa(z) {
      var l = lage(z), v = vorlage(l), zs = z.zusatz || {}, fe = b.felder || {}, erst = l.erstantwort && v.gruppe === 'A';
      var voll = (anrede(z) || 'Hallo') + ',\n\n' + text(v, z, fe, l) + '\n\nViele Grüße\n' + ctx.vorname;
      var t = typeof b.text === 'string' && b.text.trim() ? b.text.replace(/\r\n/g, '\n') : voll, herkunft = t !== voll ? 'geaendert' : 'vorlage';
      var erlaubt = v.erlaubt && v.kanaele.indexOf('whatsapp') >= 0, grund = !v.erlaubt ? v.grund : (erlaubt ? '' : l.kanal_gruende.whatsapp);
      var regel = herkunft !== 'vorlage' && /rabatt|nachlass|reserv/i.test(t) ? ['Der Text spricht von Rabatt, Nachlass oder Reservieren. Bitte prüfen (nur der Chef entscheidet).'] : [];
      var ds = erst ? 'Hinweis zum Datenschutz (Demo-Text): Ihre Angaben nutzen wir nur für Ihre Anfrage.' : null, eu = erst && zs.kundentyp === 'privat' ? 'EU-Mitteilung in Kurzform (Demo-Text).' : null;
      return { text: t, nummer: ctx.waNr(z.telefon), datenschutz_text: ds, eu_kurzform: eu, erlaubt: erlaubt, grund: grund, vorschau_hash: pw(JSON.stringify([v.nr, t, fe])),
        regel_hinweise: regel, hinweise: [], hinweise_gelesen_noetig: regel.length > 0, herkunft: herkunft, nachrichten: 1 + (ds ? 1 : 0) + (eu ? 1 : 0), stand: z.geaendert,
        probe: ctx.schalter === 'probe', _v: v, _naechster: v.gruppe === 'B' ? plus(7) : plus(3) };
    }
    function eingetragen(z, kanalText, v, naechster) {
      eintrag(z, ctx.kuerzel + ': geschrieben, wartet auf Antwort', ['Kanal: ' + kanalText, 'Vorlage ' + v.nr + (v.fassung ? ' ' + v.fassung : '') + ' (Demo)', 'Nächster Kontakt: ' + de(naechster)]);
      if (/^\s*1/.test(String(z.status || ''))) z.status = '2 Kontakt';
      z.letzter_kontakt = heute; z.letzter_kontakt_zeit = '12:00'; z.naechster_schritt = 'Wartet auf Kunde'; z.wiedervorlage = naechster;
      if (v.gruppe === 'A' || v.gruppe === 'B') { z.nachfass_anzahl = (Number(z.nachfass_anzahl) || 0) + 1; if (!z.nachfass_beginn) z.nachfass_beginn = heute; }
    }

    switch (aktion) {
      case 'status': {
        var nutzbar = ctx.schalter === 'an' || (ctx.schalter === 'probe' && ctx.admin);
        return { schalter: ctx.schalter, nutzbar: nutzbar, grund: nutzbar ? '' : (ctx.schalter === 'aus' ? 'Der Schalter ist aus.' : 'Probebetrieb: Senden darf nur Oli.'),
          probe_testadresse: ctx.admin ? 'test@beispiel.example' : undefined, signatur_vorname_fehlt: false, schreiben: true,
          limits: { nutzer_heute: 0, nutzer_max: 30, gesamt_heute: 0, gesamt_max: 100, anfrage_max: 3 }, anhang: { max_anzahl: 3, max_bytes: 1048576 } };
      }
      case 'lage': return lage(z);
      case 'vorschau': { var vv = mail(z); Z.hash[z.id] = vv.vorschau_hash; return vv; }
      case 'senden': {
        if (Z.gesendet[b.schluessel]) return Object.assign({}, Z.gesendet[b.schluessel], { wiederholt: true });
        var x = mail(z);
        if (x.vorschau_hash !== b.vorschau_hash) fehler('Seit der Vorschau hat sich etwas geändert. Bitte die Vorschau neu ansehen.', 409, 'vorschau_veraltet');
        if (x.gesperrt) fehler('Senden gesperrt: ' + x.sperrgruende.join('; '), 422, 'gesperrt', { sperrgruende: x.sperrgruende });
        var fehlt = x.bestaetigungen.filter(function (q) { return !(b.bestaetigt || {})[q.schluessel]; });
        if (fehlt.length) { var ft = fehlt.map(function (q) { return q.schluessel === 'anhaenge_geprueft' ? 'Bitte die Anhänge prüfen und den Haken setzen.' : 'Bitte bestätigen: ' + q.text; }); fehler('Senden gesperrt: ' + ft.join('; '), 422, 'gesperrt', { sperrgruende: ft }); }
        Z.nr = (Z.nr || 0) + 1;
        var vid = 'demo-versand-' + Z.nr;
        if (/demo-unklar/i.test(x.text_kunde)) {   // Demo-Fall „unklar“: Stand prüfen meldet danach „bestätigt“
          Z.gesendet[b.schluessel] = { gesendet: true, versand_id: vid, status: 'bestaetigt', verlauf: 'nachtrag_noetig', an: x.an };
          return { gesendet: false, versand_id: vid, status: 'unklar', verlauf: 'offen', text: 'Ob die Mail raus ist, ist noch unklar. Bitte NICHT noch einmal senden. Die App prüft in ‚Gesendete Elemente‘ und meldet sich.' };
        }
        var probeOhne = ctx.schalter === 'probe' && !/^TEST-/i.test(String(z.name || ''));
        if (ctx.schalter !== 'probe') tdNachSenden(b.felder, x.vorlage);   // Paket D
        if (!probeOhne) eingetragen(z, 'Mail', x.vorlage, x.naechster_kontakt);
        var r = { gesendet: true, versand_id: vid, status: 'bestaetigt', verlauf: probeOhne ? 'probe_ohne_eintrag' : 'eingetragen', naechster_kontakt: probeOhne ? '' : x.naechster_kontakt, an: x.an };
        Z.gesendet[b.schluessel] = r;
        return Object.assign({}, r, probeOhne ? {} : { lead: zeileOhne(z) });
      }
      case 'versand_status': {
        var g = null; Object.keys(Z.gesendet).forEach(function (k) { if (Z.gesendet[k].versand_id === b.versand_id || k === b.schluessel) g = Z.gesendet[k]; });
        if (!g) fehler('Diesen Versand gibt es nicht.', 404, 'nicht_gefunden');
        return { versand_id: g.versand_id, status: g.status, verlauf: g.verlauf, gesendet_am: null, bestaetigt_am: null };
      }
      case 'nachtragen': {
        var gn = null; Object.keys(Z.gesendet).forEach(function (k) { if (Z.gesendet[k].versand_id === b.versand_id || k === b.schluessel) gn = Z.gesendet[k]; });
        if (gn) gn.verlauf = 'eingetragen';
        return { verlauf: 'eingetragen' };
      }
      case 'whatsapp_text': { var w = wa(z); Z.wa[z.id] = w.vorschau_hash; var aus = Object.assign({}, w); delete aus._v; delete aus._naechster; return aus; }
      case 'whatsapp_eintragen': {
        if (Z.gesendet[b.schluessel]) return Object.assign({}, Z.gesendet[b.schluessel], { wiederholt: true });
        var y = wa(z);
        if (y.vorschau_hash !== b.vorschau_hash) fehler('Seit dem Öffnen hat sich etwas geändert. Bitte den Text neu laden.', 409, 'vorschau_veraltet');
        if (!y.erlaubt) fehler('Eintragen gesperrt: ' + y.grund, 422, 'gesperrt', { sperrgruende: [y.grund] });
        if (y.datenschutz_text && b.beide_gesendet !== true) fehler('Bitte bestätigen: ' + (y.eu_kurzform ? 'Alle Nachrichten gesendet' : 'Beide Nachrichten gesendet') + '.', 422, 'gesperrt', { sperrgruende: ['Bestätigung fehlt'] });
        if (y.hinweise_gelesen_noetig && !(b.bestaetigt || {}).hinweise_gelesen) fehler('Bitte bestätigen: Hinweise gelesen.', 422, 'gesperrt', { sperrgruende: ['Hinweise gelesen'] });
        eingetragen(z, 'WhatsApp', y._v, y._naechster);
        Z.nr = (Z.nr || 0) + 1;
        var rw = { gesendet: true, versand_id: 'demo-versand-' + Z.nr, status: 'gesendet', verlauf: 'eingetragen', naechster_kontakt: y._naechster };
        Z.gesendet[b.schluessel] = rw;
        return rw;
      }
      case 'zusatz': {
        var zs = z.zusatz = z.zusatz || {}, notizen = [];
        ['anrede', 'kundentyp', 'sprache'].forEach(function (k) { if (b[k] !== undefined) zs[k] = String(b[k] || ''); });
        if (b.whatsapp_zustimmung !== undefined) { if (b.whatsapp_zustimmung === null) zs.whatsapp_zustimmung_am = ''; else { zs.whatsapp_zustimmung_am = heute; notizen.push('WhatsApp-Zustimmung (' + ({ telefon: 'am Telefon', gespraech: 'im Gespräch', schriftlich: 'schriftlich' }[b.whatsapp_zustimmung.art] || '?') + ')'); } }
        if (b.besuch !== undefined) {
          if (b.besuch === null) { zs.besuch_am = ''; zs.besuch_art = ''; }
          else {
            if (!b.besuch.am || b.besuch.am > heute) fehler('Datum des Besuchs ungültig (nicht in der Zukunft).', 400, 'eingabe');
            zs.besuch_am = b.besuch.am; zs.besuch_art = b.besuch.art;
            notizen.push('Besuch: ' + de(b.besuch.am) + ' (' + ({ besuch: 'Besuch', probefahrt: 'Probefahrt', telefon: 'Telefonische Beratung' }[b.besuch.art] || '?') + ')');
          }
        }
        if (b.wiedermelden_am !== undefined) { if (b.wiedermelden_am && b.wiedermelden_am < heute) fehler('Datum für das Wiedermelden ungültig.', 400, 'eingabe'); zs.wiedermelden_am = b.wiedermelden_am || ''; }
        if (b.mail_unzustellbar_ok === true) zs.mail_unzustellbar = false;
        if (notizen.length) eintrag(z, 'System: Notiz von ' + ctx.kuerzel, notizen);
        return { zusatz: Object.assign({}, zs), verlauf: notizen.length ? 'eingetragen' : 'entfaellt' };
      }
      case 'termin_speichern': {
        var tam = String(b.termin_am || '');
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(tam)) fehler('Der Termin ist ungültig. Bitte Datum und Uhrzeit prüfen.', 400, 'eingabe');
        if (tam < ctx.heute + 'T00:00') fehler('Der Termin liegt in der Vergangenheit. Bitte Datum und Uhrzeit prüfen.', 400, 'eingabe');
        if (TD_OK_ART.indexOf(String(b.art)) < 0) fehler('Bitte die Art des Termins wählen.', 400, 'eingabe');
        var ersetzt = 0;
        tdListe().forEach(function (t) { if (t.lead_nr === String(z.id) && tdAktivDemo(t)) { t.status = 'abgesagt'; ersetzt++; } });
        Z.nr = (Z.nr || 0) + 1;
        var nt = { id: 'demo-termin-' + Z.nr, lead_nr: String(z.id), art: b.art, beginn: tam + ':00Z', status: 'geplant', verkaeufer: String(b.verkaeufer || ctx.kuerzel), quelle: 'app', notiz: '',
          bestaetigt_am: null, erinnert_am: null, zm_auftrag_id: '', zm_status: 'offen', zm_eingetragen_am: null, zm_abgehakt_am: null, nummer: 'T-DEMO' + Z.nr };
        Z.termine.push(nt);
        if (b.anfrage_schon_geschrieben !== true) { z.termin_am = tam; z.status = '5 Termin vereinbart'; eintrag(z, ctx.kuerzel + ': Termin vereinbart', ['Termin: ' + de(tam.slice(0, 10)) + ', ' + tam.slice(11) + ' Uhr']); }
        return { termin: nt, ersetzt: ersetzt, hinweise: [], verlauf: b.anfrage_schon_geschrieben === true ? 'schon_eingetragen' : 'eingetragen' };
      }
      case 'termine_liste': {
        var tl = tdListe().filter(function (t) { return b.id === undefined || b.id === null || t.lead_nr === String(b.id); });
        return { termine: tl.map(function (t) { return Object.assign({}, t); }), heute: heute };
      }
      case 'termin_status': {
        var ts = tdFinden();
        if (b.wahl !== 'erschienen' && b.wahl !== 'nicht_erschienen') fehler('Bitte „erschienen“ oder „nicht erschienen“ wählen.', 409, 'termin_status');
        if (!tdAktivDemo(ts)) fehler('Der Termin ist schon abgeschlossen oder abgesagt.', 409, 'termin_status');
        if (Date.parse(ts.beginn) > Date.now()) fehler('Der Termin hat noch nicht begonnen.', 409, 'termin_status');
        ts.status = b.wahl;
        var tz = ctx.lead(ts.lead_nr);
        if (b.wahl === 'erschienen' && tz) { tz.zusatz = tz.zusatz || {}; tz.zusatz.besuch_am = heute; tz.zusatz.besuch_art = ts.art === 'probefahrt' ? 'probefahrt' : ts.art === 'telefontermin' ? 'telefon' : 'besuch'; }
        return { termin: Object.assign({}, ts), vorschlag: b.wahl === 'erschienen' ? 'N8' : 'N9', besuch: b.wahl === 'erschienen' ? { verlauf: 'eingetragen' } : null };
      }
      case 'termin_verschieben': {
        var tv = tdFinden();
        if (!tdAktivDemo(tv)) fehler('Nur ein geplanter oder bestätigter Termin lässt sich verschieben.', 409, 'termin_status');
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(String(b.termin_am || '')) || String(b.termin_am) < ctx.heute + 'T00:00') fehler('Der neue Termin ist ungültig oder liegt in der Vergangenheit.', 400, 'eingabe');
        tv.beginn = b.termin_am + ':00Z'; tv.status = 'geplant'; tv.bestaetigt_am = null; tv.erinnert_am = null; tv.zm_status = tv.zm_status === 'eingetragen' || tv.zm_status === 'aendern' ? 'aendern' : 'offen';
        return { termin: Object.assign({}, tv), hinweise: [], verlauf: 'eingetragen', vorschlag: 'N25B' };
      }
      case 'termin_absagen': {
        var ta = tdFinden();
        if (!tdAktivDemo(ta)) fehler('Nur ein geplanter oder bestätigter Termin lässt sich absagen.', 409, 'termin_status');
        ta.status = 'abgesagt'; ta.zm_status = ta.zm_status === 'eingetragen' || ta.zm_status === 'aendern' ? 'absagen' : 'entfaellt';
        var la = tdAbsageLead(ta.lead_nr, true);
        return Object.assign({ termin: Object.assign({}, ta), verlauf: 'eingetragen', vorschlag: 'N25A' }, la ? { lead: la } : {});
      }
      case 'termin_zm': {
        var tzm = tdFinden();
        if (b.abhaken === true) {
          if (['offen', 'aendern'].indexOf(tzm.zm_status) >= 0) tzm.zm_status = 'eingetragen';
          else if (tzm.zm_status === 'absagen') tzm.zm_status = 'entfaellt';
          else fehler('Hier gibt es nichts abzuhaken.', 409, 'termin_status');
          tzm.zm_abgehakt_am = new Date().toISOString();
          return { termin: Object.assign({}, tzm), aufgabe: null };
        }
        if (['offen', 'aendern', 'absagen'].indexOf(tzm.zm_status) < 0) return { termin: Object.assign({}, tzm), aufgabe: null };
        var tk = ctx.lead(tzm.lead_nr) || {};
        var tt = { offen: 'In Zeitmechanik eintragen', aendern: 'In Zeitmechanik verschieben', absagen: 'In Zeitmechanik absagen' }[tzm.zm_status];
        var tf = [{ label: 'Termin-Nr.', wert: tzm.nummer }, { label: 'Datum', wert: de(tzm.beginn.slice(0, 10)) }, { label: 'Uhrzeit', wert: tzm.beginn.slice(11, 16) + ' Uhr' }, { label: 'Kunde', wert: String(tk.name || '') }, { label: 'Telefon', wert: String(tk.telefon || '') }].filter(function (f) { return f.wert; });
        return { termin: Object.assign({}, tzm), aufgabe: { aktion: tzm.zm_status === 'offen' ? 'eintragen' : tzm.zm_status, titel: tt, felder: tf, kopiertext: tt + '\n' + tf.map(function (f) { return f.label + ': ' + f.wert; }).join('\n') } };
      }
      case 'sperre_setzen': {
        var KT = { alle: 'kein Kontakt mehr (alle Kanäle)', mail: 'keine Mails', whatsapp: 'keine WhatsApp', telefon: 'keine Anrufe' };
        if (!KT[b.kanal]) fehler('Kanal ungültig (alle, mail, whatsapp, telefon).', 400, 'eingabe');
        if (['kunde_muendlich', 'kunde_mündlich', 'kunde_schriftlich', 'sonstiges'].indexOf(b.grund) < 0) fehler('Grund ungültig (kunde_mündlich, kunde_schriftlich, sonstiges).', 400, 'eingabe');
        Z.sperreNr = (Z.sperreNr || 70) + 1;
        var alt = z.sperre && !z.sperre.neue_anfrage ? z.sperre.kanaele : [];
        z.sperre = { kanaele: b.kanal === 'alle' ? ['alle'] : alt.concat([b.kanal]).filter(function (k, i, a) { return a.indexOf(k) === i; }), seit: heute, vorlaeufig: false, neue_anfrage: false, id: Z.sperreNr };
        eintrag(z, 'System: Widerspruch – ' + KT[b.kanal], []);
        return { sperre: { id: Z.sperreNr, kanal: b.kanal, status: 'aktiv', seit: new Date().toISOString() }, abschluss: 'eingetragen' };
      }
      case 'widerspruch_entscheiden': {
        if (b.wahl !== 'widerspruch' && b.wahl !== 'kein_widerspruch') fehler('Bitte wählen: Widerspruch oder kein Widerspruch.', 400, 'eingabe');
        Z.entschieden = Z.entschieden || {};
        var sid = b.sperre_id ? Number(b.sperre_id) : null;
        if (sid && Z.entschieden[sid]) {   // Wiederholung mit sperre_id (N3): nichts doppelt
          if (Z.entschieden[sid].wahl === b.wahl) return { sperre: { id: sid, kanal: 'alle', status: Z.entschieden[sid].status }, wahl: b.wahl, schon: true, verlauf: 'schon' };
          fehler(Z.entschieden[sid].status === 'aktiv' ? 'Die Sperre ist schon endgültig. Aufheben kann sie nur Oli.' : 'Über diese Sperre wurde schon entschieden.', 409, Z.entschieden[sid].status === 'aktiv' ? 'endgueltig' : 'konflikt');
        }
        var zl = b.lead ? ctx.lead(String(b.lead)) : null, s = zl && zl.sperre && zl.sperre.vorlaeufig ? zl.sperre : null;
        if (!s) fehler('Zu dieser Anfrage bzw. Person gibt es keine offene vorläufige Sperre (mehr).', 404, 'nicht_gefunden');
        var id = s.id || 77, st = b.wahl === 'widerspruch' ? 'aktiv' : 'aufgehoben';
        if (b.wahl === 'widerspruch') s.vorlaeufig = false; else zl.sperre = null;
        eintrag(zl, 'System: ' + (b.wahl === 'widerspruch' ? 'Widerspruch bestätigt von ' : 'Kein Widerspruch (entschieden von ') + ctx.kuerzel + (b.wahl === 'widerspruch' ? '' : ')'), []);
        Z.entschieden[id] = { wahl: b.wahl, status: st };
        return { sperre: { id: id, kanal: 'alle', status: st }, wahl: b.wahl, verlauf: 'eingetragen' };
      }
      case 'sperre_bestaetigen': return { sperre: { id: Number(b.sperre_id), kanal: 'alle', status: 'aktiv' } };
      case 'sperre_aufheben': if (!ctx.admin) fehler('Eine Sperre aufheben darf nur Oli.', 403, 'rolle'); return { sperre: { id: Number(b.sperre_id), kanal: 'alle', status: 'aufgehoben' } };
      case 'sperren_liste': if (!ctx.admin) fehler('Die Sperrliste sieht nur Oli.', 403, 'rolle'); return { sperren: [] };
      case 'antworten_pruefen': return { anzahl: Z.antworten.length, antworten: Z.antworten.map(function (a) { return Object.assign({}, a); }) };
      case 'antwort_verwerfen':
      case 'antwort_zuordnen': {
        var aid = Number(b.antwort_id), a0 = Z.antworten.filter(function (a) { return a.antwort_id === aid; })[0];
        if (!a0) fehler('Diese Antwort gibt es nicht (mehr).', 404, 'nicht_gefunden');
        if (aktion === 'antwort_zuordnen') {
          var ziel = ctx.lead(String(b.id || a0.kandidat || ''));
          if (!ziel) fehler('Diese Anfrage gibt es nicht.', 404, 'nicht_gefunden');
          eintrag(ziel, 'System: Kunde hat per Mail geantwortet (Antwort liegt im Postfach anfragen@)', ['Antwort des Kunden: "(Demo) Vielen Dank, ich melde mich nächste Woche."']);
        }
        Z.antworten = Z.antworten.filter(function (a) { return a.antwort_id !== aid; });
        return aktion === 'antwort_zuordnen' ? { zugeordnet: true, id: String(b.id || a0.kandidat) } : { verworfen: true };
      }
      default: fehler('Unbekannte Aktion.', 400, 'eingabe');
    }
  }
  /* ==== C9 rein (Ende) ==== */

  /* ====================================================================
     Paket C9: „Nachricht an den Kunden“ über lead_senden (VERTRAG-C Abschnitte 2, 5, 9). Nur wenn „status“ antwortet und der Schalter nicht
     „aus“ ist; sonst bleibt der heutige Dialog „Nachfass-Entwurf“ (mailto/wa.me). Fremdtext nur per textContent; die Mail-Vorschau kommt fertig
     vom Server (dort maskiert) und steht in einem iframe mit sandbox ohne Skripte. Eigene Anhänge nur im Speicher (5.11), nichts wird abgelegt.
     ==================================================================== */
  var SENDEN_STATUS_MS = 5 * 60 * 1000;
  /** Edge Function lead_senden. Im Demo-Modus ohne Netz (demoSenden). */
  async function sendenApi(aktion, body) {
    if (EG.demo) return demoSenden(aktion, body || {});
    var r = await EG.sb.functions.invoke('lead_senden', { body: Object.assign({ aktion: aktion }, body || {}) });
    if (r.error) throw await sendenFehlerLesen(r.error);
    return r.data || {};
  }
  /** Status (Schalter, nutzbar, Grenzen) – 5 Minuten gemerkt, ohne Antwort 1 Minute. null = Function fehlt oder antwortet nicht. */
  function sendenStatusHolen(frisch) {
    var jetzt = Date.now();
    if (!frisch && S.sendenSt && jetzt - S.sendenSt.t < (S.sendenSt.v ? SENDEN_STATUS_MS : 60 * 1000)) return Promise.resolve(S.sendenSt.v);
    return sendenApi('status', {}).then(function (v) { S.sendenSt = { t: Date.now(), v: v }; return v; },
      function () { S.sendenSt = { t: Date.now(), v: null }; return null; });
  }
  function sendenAn() { return !!(S.sendenSt && c9SendenVerfuegbar(S.sendenSt.v)); }
  /** E-am: lead_senden antwortet (auch Schalter „aus“) – Sperr-Knopf, Besuchsfeld, „Antworten zum Prüfen“. Nur „Nachricht schreiben“ hängt an sendenAn(). */
  function sendenDa() { return !!(S.sendenSt && c9SendenDa(S.sendenSt.v)); }
  /** Nach dem Laden der Liste: Status holen (Knopf „Nachricht schreiben“ ↔ „Nachfass-Entwurf“) und „Antworten zum Prüfen“ nachladen, ohne zu warten. */
  function sendenNachLaden() {
    var vorher = sendenAn() + '|' + sendenDa();
    sendenStatusHolen().then(function () {
      if (sendenAn() + '|' + sendenDa() !== vorher && S.box) fuelleZeilen();
      antwortenLaden();
      termineLaden();   // Paket D
    });
  }
  /** Fehlerkasten (role="alert"); Schrift dunkel statt rot (CI: Rot nie als Schriftfarbe), roter Rahmen bleibt. */
  function c9Fehler(text) { var b = EG.banner(text, 'fehler'); b.classList.add('ld-c9-fehler'); b.setAttribute('role', 'alert'); return b; }
  /** Sperr-, Grund- und Ergebniskasten (role="status"). */
  function c9Kasten(text, art) { var b = EG.banner(text, art || 'info'); if (art === 'fehler') b.classList.add('ld-c9-fehler'); b.setAttribute('role', 'status'); return b; }
  /** Paket K im neuen Dialog (ohne_signatur): Mail ohne Anrede ins Textfeld (Anrede, Gruß und Signatur setzt lead_senden); WhatsApp mit dem Gruß der Vorlage. */
  function kiTexteC9(e, f, opt) {
    if (e.mail && f.mail && e.mail.text) f.mail.value = c9AnredeWeg(e.mail.text) || f.mail.value;
    if (e.whatsapp && f.wa && e.whatsapp.text) {
      var t = String(e.whatsapp.text).replace(/\s+$/, ''), g = opt && opt.waGruss ? opt.waGruss() : '';
      f.wa.value = g && t.indexOf(g) < 0 ? t + '\n\n' + g : t;
    }
  }
  function c9Liste(t) { return t && t.length ? h('ul', { class: 'ld-n-ul' }, t.map(function (x) { return h('li', { text: x }); })) : null; }
  function c9Sperrtext(err) { return err && err.sperrgruende && err.sperrgruende.length ? err.sperrgruende : []; }
  function c9DialogZu(el) { var u = el && el.closest ? el.closest('.dlg-ueber') : null, x = u && u.querySelector('.dlg-x'); if (x) x.click(); }
  /** Datei (Blob) → Base64 ohne „data:…;base64,“. */
  function blobB64(blob) {
    return new Promise(function (ok, nein) {
      var fr = new FileReader();
      fr.onload = function () { var s = String(fr.result || ''); ok(s.slice(s.indexOf(',') + 1)); };
      fr.onerror = function () { nein(new Error('Die Datei konnte nicht gelesen werden.')); };
      fr.readAsDataURL(blob);
    });
  }
  /** 5.11: Bild im Browser verkleinern (längste Kante 1600 px, JPEG 0,8 über canvas – ohne EXIF/Ortsdaten). Wirft bei unlesbaren Bildern (z. B. HEIC). */
  async function bildVerkleinern(file) {
    var bmp = null, url = null;
    try {
      try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
      catch (e) {
        url = URL.createObjectURL(file);
        bmp = await new Promise(function (ok, nein) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { nein(new Error('unlesbar')); }; i.src = url; });
      }
      var w = bmp.width || bmp.naturalWidth, hh = bmp.height || bmp.naturalHeight;
      if (!w || !hh) throw new Error('unlesbar');
      var m = c9BildMass(w, hh, C9_BILD_MAX), c = document.createElement('canvas');
      c.width = m.w; c.height = m.h;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, m.w, m.h); ctx.drawImage(bmp, 0, 0, m.w, m.h);
      var blob = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', C9_JPEG_Q); });
      if (!blob) throw new Error('unlesbar');
      return blob;
    } finally {
      if (bmp && bmp.close) bmp.close();
      if (url) URL.revokeObjectURL(url);
    }
  }

  /** Karte „Nachricht schreiben“. */
  function dlgNachricht(z, vor) {
    var box = h('div', { class: 'ld-n' }, h('p', { class: 'muted', role: 'status', 'aria-live': 'polite', text: 'Fahrzeugstand wird geprüft …' }));
    var D = { box: box, anhaenge: [], vor: vor || {} };   // Paket D: vor = { vorlage, fassung, terminId, terminArt, neuTermin }
    EG.dialog({ titel: 'Nachricht an den Kunden', inhalt: box, breit: true, keinFokus: true, knoepfe: [{ text: 'Schließen', art: 'ghost', wert: null }] })
      .then(function () { D.zu = true; D.anhaenge.forEach(function (a) { if (a.url) URL.revokeObjectURL(a.url); }); D.anhaenge = []; if (D.vor.terminId) termineLaden(); });
    nachrichtLaden(D, z).catch(function (err) { if (!D.zu) box.replaceChildren(c9Fehler(err.message || String(err))); });
  }
  async function nachrichtLaden(D, z) {
    var st = await sendenStatusHolen(true);
    if (!c9SendenVerfuegbar(st)) { entwurfLaden(D.box, z); return; }   // Function fehlt, antwortet nicht oder Schalter aus: der heutige Dialog
    var lage;
    try { lage = await sendenApi('lage', { id: String(z.id) }); }
    catch (err) {
      if (D.zu) return;
      D.box.replaceChildren(c9Fehler(err.message),
        h('button', { type: 'button', class: 'btn btn-ghost btn-block', text: 'Stattdessen Nachfass-Entwurf (wie bisher)', onclick: function () { entwurfLaden(D.box, z); } }));
      return;
    }
    if (D.zu) return;
    nachrichtAufbauen(D, z, st, lage);
  }

  function nachrichtAufbauen(D, z, st, lage) {
    var zs = lage.zusatz || {};
    D.st = st; D.lage = lage; D.stand = lage.stand || z.geaendert || ''; D.schluessel = EG.uuid(); D.vorschau = null; D.wa = null;
    D.vorlageText = ''; D.quelle = 'vorlage'; D.braucht = {}; D.fragen = null; D.fragenEigen = false; D.anredeEigen = false; D.zusatz = { anrede: zs.anrede || '', kundentyp: zs.kundentyp || '' }; D.haken = {};
    var sec = {};
    C9_ABSCHNITTE.forEach(function (k) { sec[k] = h('section', { class: 'ld-n-ab ld-n-' + k, 'data-abschnitt': k }); });
    var probe = !!(lage.probe || st.schalter === 'probe');

    // 1. Sperren und Hinweise
    var sp = [];
    if (probe) sp.push(c9Kasten('Probebetrieb: Die Mail geht nicht an den Kunden, sondern an die Testadresse' + (st.probe_testadresse ? ' ' + st.probe_testadresse : '') + '. Nur Oli kann senden.', 'warn'));
    if (!st.nutzbar && st.grund) sp.push(c9Kasten('Senden gerade nicht möglich: ' + st.grund, 'info'));
    if (st.signatur_vorname_fehlt) sp.push(c9Kasten('In deinem Konto fehlt der Vorname für die Signatur. Oli muss ihn hinterlegen.', 'warn'));
    (lage.sperren || []).forEach(function (t) { sp.push(c9Kasten(t, 'fehler')); });
    var ausl = c9Ausloeser(z);
    if (ausl && ((lage.sperren || []).length || z.sperre)) sp.push(h('p', { class: 'ld-n-ausl' }, h('b', { text: 'Auslöser: ' }), h('span', { text: '„' + ausl + '“' })));
    if ((z.sperre && z.sperre.vorlaeufig) || /vorläufig, bitte bestätigen/.test((lage.sperren || []).join(' '))) sp.push(widerspruchBlock(z));
    if (zs.mail_unzustellbar) sp.push(unzustellbarBlock(z));
    (lage.hinweise || []).forEach(function (t) { sp.push(c9Kasten(t, 'warn')); });
    sec.sperren.replaceChildren.apply(sec.sperren, sp);

    // 2. Lage und Vorlage
    var auswahl = (lage.auswahl || []).filter(function (a) { return a && a.nr; });
    function schl(a) { return a.nr + '|' + (a.fassung || ''); }
    var vs = lage.vorschlag && auswahl.filter(function (a) { return a.nr === lage.vorschlag.nr && (a.fassung || '') === (lage.vorschlag.fassung || '') && a.erlaubt; })[0];
    var ersteFrei = auswahl.filter(function (a) { return a.erlaubt; })[0];
    // Ohne Vorschlag steht die Auswahl auf einem leeren Eintrag: nie stillschweigend die erste erlaubte Vorlage (z. B. N4 mit "keine Reaktion" nach einer Kundenantwort)
    var optionen = auswahl.map(function (a) {
      return h('option', { value: schl(a), disabled: !a.erlaubt, text: a.nr + (a.fassung ? ' ' + a.fassung : '') + ' – ' + (a.titel || '') + (a.erlaubt ? '' : ' (nicht möglich: ' + (a.grund || 'passt nicht zur Lage') + ')') });
    });
    if (!vs) optionen.unshift(h('option', { value: '', text: 'bitte Vorlage wählen' }));
    var sel = h('select', { id: 'ld-n-vorlage' }, optionen);
    sel.value = vs ? schl(vs) : '';
    if (D.vor && D.vor.vorlage) {   // Paket D: Vorlage vorbelegen (N11a, N25, N8, N9), nur wenn erlaubt
      var vw = auswahl.filter(function (a) { return a.nr === D.vor.vorlage && (a.fassung || '') === (D.vor.fassung || '') && a.erlaubt; })[0];
      if (vw) sel.value = schl(vw);
      else if (D.vor.nurDiese) {   // aus „Terminerinnerung freigeben“: nie stillschweigend eine andere Vorlage vorwählen
        var vg = auswahl.filter(function (a) { return a.nr === D.vor.vorlage; })[0];
        if (vs) sel.insertBefore(h('option', { value: '', text: 'bitte Vorlage wählen' }), sel.firstChild);
        sel.value = '';
        sec.sperren.appendChild(c9Kasten('Die Terminerinnerung (' + D.vor.vorlage + ') ist gerade nicht möglich: ' + ((vg && vg.grund) || 'passt nicht zur Lage') + ' Bitte den Kunden anrufen.', 'warn'));
      }
    }
    function gewaehlt() { return auswahl.filter(function (a) { return schl(a) === sel.value && a.erlaubt; })[0] || null; }
    var lageTeile = [h('p', { class: 'ld-n-lagezeile' }, h('b', { text: 'Lage: ' }), h('span', { text: c9LageText(lage.lage_text) }))];
    if (vs) lageTeile.push(h('p', { class: 'ld-n-lagezeile' }, h('b', { text: 'Vorschlag: ' }), h('span', { text: vs.nr + (vs.fassung ? ' ' + vs.fassung : '') + ' · ' + (vs.titel || '') })));
    if (lage.erstantwort && lage.verspaetung === 'ja') {
      var alt = z.anfrage ? Math.max(1, Math.round((new Date(heuteBerlin()) - new Date(z.anfrage)) / 86400000)) : 0;
      lageTeile.push(h('p', { class: 'feld-hinweis', text: 'Anfrage ist ' + (alt ? alt + (alt === 1 ? ' Tag' : ' Tage') : 'über 24 Stunden') + ' alt. In der Mail steht nur der Dank, per WhatsApp ist der Satz zur Verspätung eingesetzt (E32).' }));
    }
    if (!ersteFrei && (lage.lage === 'gesperrt' || (lage.sperren || []).length)) {   // R1-3: Widerspruch – nur der Sperrtext, kein Weg drumherum
      lageTeile.push(c9Kasten('Für diese Anfrage geht gerade keine Nachricht raus. Die Gründe stehen oben.', 'info'));
    } else if (!ersteFrei) {
      lageTeile.push(c9Kasten('Für diese Lage gibt es keine freigegebene Vorlage. ' + (c9KanalGesperrt(z, 'telefon') ? 'Für' : 'Bitte anrufen oder für') + ' eine ausführliche Antwort den Nachfass-Entwurf mit Claude nutzen.', 'info'),
        h('button', { type: 'button', class: 'btn btn-ghost btn-block', text: 'Nachfass-Entwurf (wie bisher) öffnen', onclick: function () { entwurfLaden(D.box, z); } }));
    } else lageTeile.push(EG.feld('Vorlage', sel, 'Nicht mögliche Vorlagen sind ausgegraut, der Grund steht dahinter.'));
    sec.lage.replaceChildren.apply(sec.lage, lageTeile);

    // 3. Kanal
    var kanal = 'mail';
    var kRadios = { mail: h('input', { type: 'radio', name: 'ld-n-kanal', id: 'ld-n-k-mail', value: 'mail' }), whatsapp: h('input', { type: 'radio', name: 'ld-n-kanal', id: 'ld-n-k-wa', value: 'whatsapp' }) };
    var kGrund = h('p', { class: 'feld-hinweis', 'aria-live': 'polite' });
    function kanalFrei(k) { var a = gewaehlt(); return !!a && (a.kanaele || []).indexOf(k) >= 0 && (k === 'mail' ? !!z.email : !!lage.whatsapp_nummer); }
    function kanalGrund(k) {
      var g = (lage.kanal_gruende || {})[k];
      if (g) return g;
      if (k === 'mail') return z.email ? 'Für diese Vorlage ist Mail nicht frei.' : 'Die Anfrage hat keine Mailadresse.';
      return lage.whatsapp_nummer ? 'WhatsApp nur, wenn der Kunde dort geschrieben oder zugestimmt hat.' : 'Keine Handynummer in der Anfrage.';
    }
    function kanalAktualisieren() {
      var g = [];
      ['mail', 'whatsapp'].forEach(function (k) { kRadios[k].disabled = !kanalFrei(k); if (!kanalFrei(k) && gewaehlt()) g.push((k === 'mail' ? 'Mail' : 'WhatsApp') + ': ' + kanalGrund(k)); });
      if (!kanalFrei(kanal)) kanal = kanalFrei('mail') ? 'mail' : (kanalFrei('whatsapp') ? 'whatsapp' : 'mail');
      kRadios.mail.checked = kanal === 'mail'; kRadios.whatsapp.checked = kanal === 'whatsapp';
      ['mail', 'whatsapp'].forEach(function (k) { var l = kRadios[k].parentNode; if (l && l.classList) { l.classList.toggle('an', kRadios[k].checked); l.classList.toggle('ld-n-kaus', kRadios[k].disabled); } });   // R1-11
      kGrund.textContent = g.join(' · ');
    }
    ['mail', 'whatsapp'].forEach(function (k) { kRadios[k].addEventListener('change', function () { if (kRadios[k].checked) { kanal = k; alleNeu(); } }); });
    sec.kanal.replaceChildren(h('fieldset', { class: 'ld-n-fs' }, h('legend', { text: 'Kanal' }),
      h('div', { class: 'ld-radio' }, h('label', { for: 'ld-n-k-mail' }, kRadios.mail, 'Mail'), h('label', { for: 'ld-n-k-wa' }, kRadios.whatsapp, 'WhatsApp')), kGrund));

    // 4. Angaben für diese Nachricht
    var anr = h('select', { id: 'ld-n-anrede' }, h('option', { value: '', text: 'bitte wählen' }), h('option', { value: 'herr', text: 'Herr' }), h('option', { value: 'frau', text: 'Frau' }), h('option', { value: 'neutral', text: '„Guten Tag,“ (ohne Namen)' }));
    anr.value = zs.anrede || zs.anrede_vorschlag || '';
    var anrText = h('input', { type: 'text', id: 'ld-n-anredetext', maxLength: 80, autocomplete: 'off' });   // 26.12.2026: die Anredezeile ist frei änderbar
    var typ = h('select', { id: 'ld-n-typ' }, h('option', { value: 'privat', text: 'Privatperson (Verbraucher)' }), h('option', { value: 'firma', text: 'Firma (Gewerbe)' }), h('option', { value: 'haendler', text: 'Händler oder Export' }));
    typ.value = zs.kundentyp || ((gewaehlt() || {}).nr === 'N17' ? 'haendler' : 'privat');
    var tv = c9TageVorschlag(lage.tage_vorschlag);   // E-am: Tag 2 = nächster Öffnungstag nach Tag 1, nie dasselbe Datum
    var tag1 = h('input', { type: 'date', id: 'ld-n-tag1', value: tv[0] || '' });
    var sach = h('textarea', { id: 'ld-n-sach', style: 'min-height:70px' }), keineSach = h('input', { type: 'checkbox', id: 'ld-n-keinesach' });
    var vorOrt = h('input', { type: 'checkbox', id: 'ld-n-vorort' }), punkt = h('input', { type: 'text', id: 'ld-n-punkt', maxLength: 300, autocomplete: 'off' });
    var opt = [['zweite_probefahrt', 'zweite Probefahrt'], ['finanzierung', 'Finanzierungsbeispiel'], ['bewertung', 'Bewertung Ihres Fahrzeugs']].map(function (o) { return [o[0], h('input', { type: 'checkbox', id: 'ld-n-o-' + o[0] }), o[1]]; });
    var tArt = h('select', { id: 'ld-n-tart' }, h('option', { value: '', text: 'bitte wählen' }), ['probefahrt', 'besichtigung', 'beratung', 'telefontermin', 'abholung', 'auslieferung'].map(function (a) { return h('option', { value: a, text: a.charAt(0).toUpperCase() + a.slice(1) }); }));
    if (D.vor && D.vor.terminArt && ['probefahrt', 'besichtigung', 'beratung', 'telefontermin', 'abholung', 'auslieferung'].indexOf(D.vor.terminArt) >= 0) tArt.value = D.vor.terminArt;
    var online = h('input', { type: 'checkbox', id: 'ld-n-online' }), neuT = h('input', { type: 'datetime-local', id: 'ld-n-neutermin' });
    if (D.vor && D.vor.neuTermin) neuT.value = D.vor.neuTermin;
    var tVor = h('input', { type: 'datetime-local', id: 'ld-n-tvorschlag' }), verf = h('input', { type: 'text', id: 'ld-n-verfuegbar', maxLength: 60, autocomplete: 'off', placeholder: 'z. B. Mitte bis Ende Januar' });
    var nrFalsch = h('input', { type: 'checkbox', id: 'ld-n-nrfalsch' }), fin = h('input', { type: 'checkbox', id: 'ld-n-fin' }), netto = h('input', { type: 'checkbox', id: 'ld-n-netto' });
    var frag = C9_FRAGEN.map(function (q) { return [q[0], h('input', { type: 'checkbox', id: 'ld-n-f-' + q[0] }), q[1]]; });
    function chk(inp, text) { return h('label', { class: 'ld-check', for: inp.id }, inp, text); }
    var fragZeilen = frag.map(function (q) { return chk(q[1], q[2]); }), finZeile = chk(fin, 'Kunde fragt nach Fahrgestellnummer oder Papieren'), nettoZeile = chk(netto, 'Kunde fragt nach Netto oder Umsatzsteuer'), keineSachZeile = chk(keineSach, 'Der Kunde hat keine Sachfrage gestellt');
    var anrTextFeld = EG.feld('So steht die Anrede in der Mail', anrText, 'Du kannst sie frei ändern. Leer lassen heißt: automatisch.');   // bei WhatsApp steht die Anrede im Text selbst
    var A = {
      anrede: h('div', {}, EG.feld('Anrede *', anr, 'Weißt du es nicht, nimm „Guten Tag,“.'), anrTextFeld), typ: EG.feld('Kunde ist *', typ),
      tage: EG.feld('Tag für den Anruf', tag1),
      sach: h('div', {}, EG.feld('Sachantwort auf die Kundenfragen', sach), keineSachZeile),
      fragen: h('fieldset', { class: 'ld-n-fs' }, h('legend', { text: 'Diese Fragen stellen' }), fragZeilen, h('p', { class: 'feld-hinweis', text: 'Angehakt ist, was der Kunde noch nicht geschrieben hat.' })),
      vorOrt: chk(vorOrt, 'Ich habe geprüft: Das Fahrzeug steht bei uns vor Ort'),
      punkt: EG.feld('Offener Punkt aus dem Gespräch (geht so an den Kunden)', punkt, 'Leer lassen, wenn es keinen gibt. Interne Notizen gehören nicht hierher.'),
      opt: h('fieldset', { class: 'ld-n-fs' }, h('legend', { text: 'Optionen (mindestens eine)' }), opt.map(function (o) { return chk(o[1], o[2]); })),
      tArt: EG.feld('Art des Termins', tArt), online: chk(online, 'Der Termin wurde online über Zeitmechanik gebucht'),
      neuT: EG.feld('Neuer Termin (Datum und Uhrzeit)', neuT),
      n36: h('div', {}, EG.feld('Terminvorschlag (Datum und Uhrzeit) *', tVor, 'Montag bis Freitag, 9 bis 18 Uhr.'), EG.feld('Fahrzeug voraussichtlich verfügbar *', verf, 'So steht es in der Mail: „voraussichtlich … verfügbar“.')), nrFalsch: chk(nrFalsch, 'Die Telefonnummer ist falsch oder nicht erreichbar'),
      n17: h('div', {}, finZeile, nettoZeile)
    };
    sec.angaben.replaceChildren(h('h3', { class: 'ld-n-h', text: 'Angaben für diese Nachricht' }), A.anrede, A.typ, A.tage, A.sach, A.fragen, A.vorOrt, A.punkt, A.opt, A.tArt, A.online, A.neuT, A.n36, A.nrFalsch, A.n17);
    function angabenZeigen() {
      var a = gewaehlt() || {}, nr = a.nr || '', br = D.braucht || {};
      anrTextFeld.hidden = kanal !== 'mail';
      A.typ.hidden = !(lage.erstantwort && a.gruppe === 'A');
      A.tage.hidden = !br.tage; A.sach.hidden = !br.sachantwort && nr !== 'N26' && nr !== 'N30'; A.vorOrt.hidden = !br.vorOrt; A.opt.hidden = !br.optionen && nr !== 'N23';   // WhatsApp meldet „braucht“ nicht zurück
     
      A.punkt.hidden = a.gruppe !== 'C'; A.tArt.hidden = a.gruppe !== 'D' || nr === 'N36'; A.n36.hidden = nr !== 'N36'; A.online.hidden = nr !== 'N11a';
      A.neuT.hidden = !(nr === 'N25' && a.fassung === 'B'); A.nrFalsch.hidden = nr !== 'N1'; A.n17.hidden = nr !== 'N17' && nr !== 'N30'; nettoZeile.hidden = nr !== 'N17';
      keineSachZeile.hidden = nr === 'N26' || nr === 'N30';   // diese Vorlagen gehen nie ohne Antwort raus
      var fr = D.fragen || {}, moegl = fr.moeglich || [], gew = fr.gewaehlt || [];
      A.fragen.hidden = kanal !== 'mail' || !moegl.length;
      frag.forEach(function (q, i) { fragZeilen[i].hidden = moegl.indexOf(q[0]) < 0; if (!D.fragenEigen) q[1].checked = gew.indexOf(q[0]) >= 0; });
    }
    function felder() {
      var f = { tag1: tag1.value, sachantwort: sach.value, keine_sachfrage: keineSach.checked, punkt: punkt.value,
        optionen: opt.filter(function (o) { return o[1].checked; }).map(function (o) { return o[0]; }), vor_ort_geprueft: vorOrt.checked,
        termin_art: tArt.value, online_gebucht: online.checked, neuer_termin: neuT.value ? neuT.value.slice(0, 16) : '',
        termin_vorschlag: tVor.value ? tVor.value.slice(0, 16) : '', verfuegbar_ab: verf.value,
        nummer_falsch: nrFalsch.checked, fin_gefragt: fin.checked, netto_gefragt: netto.checked };
      if (D.anredeEigen && anrText.value.trim()) f.anrede_text = anrText.value.trim();   // sonst setzt der Server Anrede und Nachname
      if (D.fragenEigen) f.fragen = frag.filter(function (q) { return q[1].checked; }).map(function (q) { return q[0]; });   // sonst entscheidet der Server aus der Anfrage
      if (D.vor && D.vor.terminId) f.termin_id = D.vor.terminId;   // Paket D: der Server verknüpft die Nachricht mit dem Termin (bestätigt, verschoben, abgesagt)
      return f;
    }
    /** Anrede und Kundentyp liegen in crm.lead_zusatz: geänderte Werte vor Vorschau/Text speichern. */
    async function zusatzSichern() {
      var b = { id: String(z.id) }, neu = false;
      if (anr.value && anr.value !== D.zusatz.anrede) { b.anrede = anr.value; neu = true; }
      if (!A.typ.hidden && typ.value !== D.zusatz.kundentyp) { b.kundentyp = typ.value; neu = true; }
      if (!neu) return;
      var r = await sendenApi('zusatz', b);
      var zz = (r && r.zusatz) || {};
      D.zusatz.anrede = zz.anrede !== undefined ? zz.anrede : (b.anrede || D.zusatz.anrede);
      D.zusatz.kundentyp = zz.kundentyp !== undefined ? zz.kundentyp : (b.kundentyp || D.zusatz.kundentyp);
    }

    // 5. Text an den Kunden
    var text = h('textarea', { id: 'ld-n-text', style: 'min-height:200px' });
    var textLauf = h('p', { class: 'feld-hinweis', role: 'status', 'aria-live': 'polite' });
    var textHinweis = h('p', { class: 'feld-hinweis' });
    var textFehler = h('div', {});
    var textFeld = EG.feld('Text an den Kunden', text);
    sec.text.replaceChildren(textFeld, textHinweis, textLauf, textFehler);
    text.addEventListener('input', function () { vorschauVerwerfen(); if (kanal === 'whatsapp') waSpaeter(); });

    // 6. Claude (Paket K, unverändert: füllt nur das Textfeld)
    function kiNeu() {
      var kiBox = h('div', { id: 'ld-ki' });
      sec.ki.replaceChildren(kiBox);
      text.dataset.orig = text.value;
      kiAnbinden(kiBox, z, { wa: kanal === 'whatsapp' ? text : null, mail: kanal === 'mail' ? text : null, betr: null, links: function () { D.quelle = 'ki'; vorschauVerwerfen(); if (kanal === 'whatsapp') waSpaeter(); } },
        kanal === 'whatsapp', kanal === 'mail', { ohneSignatur: true, waGruss: function () { return c9WaGruss(D.vorlageText); } });
    }

    // 7. Eigene Anhänge (nur Mail)
    var datei = h('input', { type: 'file', id: 'ld-n-datei', accept: 'application/pdf,image/jpeg,image/png', multiple: true });
    var anhListe = h('ul', { class: 'ld-n-anh' }), anhMeld = h('div', { 'aria-live': 'polite' });
    datei.addEventListener('change', function () { var f = Array.prototype.slice.call(datei.files || []); datei.value = ''; anhangDazu(f); });
    var demoAnh = EG.demo ? h('div', { class: 'ld-n-knoepfe' },
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Demo: PDF und Bild anhängen', onclick: function () { demoAnhaenge(false).then(anhangDazu); } }),
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Demo: zu großen Anhang anhängen', onclick: function () { demoAnhaenge(true).then(anhangDazu); } })) : null;
    var anhAus = !!(st.anhang && (st.anhang.max_anzahl === 0 || st.anhang.max_bytes === 0));   // R1-9: 0 = ausgeschaltet
    if (anhAus) sec.anhaenge.replaceChildren(h('h3', { class: 'ld-n-h', text: 'Eigene Anhänge' }), c9Kasten('Eigene Anhänge sind gerade ausgeschaltet.', 'info'));
    else sec.anhaenge.replaceChildren(h('h3', { class: 'ld-n-h', text: 'Eigene Anhänge (freiwillig)' }),
      EG.feld('Datei anhängen (PDF, JPEG oder PNG; höchstens ' + ((st.anhang || {}).max_anzahl || 3) + ' Dateien, zusammen ' + c9Groesse((st.anhang || {}).max_bytes || 1048576) + ')', datei,
        'Dateien werden nicht gespeichert. Nach dem Schließen bitte neu anhängen. Bilder verkleinert die App vorher (ohne Ortsdaten).'),
      demoAnh || '', anhListe, anhMeld);
    async function anhangDazu(dateien) {
      anhMeld.replaceChildren();
      var neu = [];
      for (var i = 0; i < dateien.length; i++) {
        var f = dateien[i], typT = String(f.type || '').toLowerCase();
        if (typT === 'application/pdf') { neu.push({ name: String(f.name || 'Anhang.pdf'), typ: typT, bytes: f.size, blob: f, angebot: false }); continue; }
        if (/^image\//.test(typT)) {
          try { var bl = await bildVerkleinern(f); neu.push({ name: c9JpgName(f.name), typ: 'image/jpeg', bytes: bl.size, blob: bl, angebot: false }); }
          catch (e) { anhMeld.replaceChildren(c9Fehler('„' + (f.name || 'Bild') + '“: Dieses Bild kann die App nicht lesen. Bitte als JPEG oder PNG speichern.')); return; }
          continue;
        }
        anhMeld.replaceChildren(c9Fehler('„' + (f.name || 'Datei') + '“: Nur PDF, JPEG oder PNG.')); return;
      }
      var fehler = c9AnhangPruefen(D.anhaenge.concat(neu), st.anhang);
      if (fehler) { anhMeld.replaceChildren(c9Fehler(fehler)); return; }
      D.anhaenge = D.anhaenge.concat(neu);
      anhZeichnen(); vorschauVerwerfen();
      if (neu.length) anhMeld.replaceChildren(c9Kasten(neu.length === 1 ? '1 Datei angehängt.' : neu.length + ' Dateien angehängt.', 'ok'));
    }
    function anhZeichnen() {
      anhListe.replaceChildren.apply(anhListe, D.anhaenge.map(function (a, i) {
        var ang = h('input', { type: 'checkbox', id: 'ld-n-ang-' + i, checked: !!a.angebot, onchange: function () { a.angebot = ang.checked; vorschauVerwerfen(); } });
        return h('li', {},
          h('b', { text: a.name }), h('span', { text: ' · ' + (C9_TYPEN[a.typ] || '?') + ' · ' + c9Groesse(a.bytes) }),
          h('div', { class: 'ld-n-knoepfe' }, h('label', { class: 'ld-check', for: ang.id }, ang, 'Das ist ein Angebot'),
            h('button', { type: 'button', class: 'btn btn-ghost', text: 'Entfernen', 'aria-label': 'Entfernen: ' + a.name, onclick: function () {
              if (a.url) URL.revokeObjectURL(a.url);
              D.anhaenge.splice(D.anhaenge.indexOf(a), 1); anhZeichnen(); vorschauVerwerfen();
              anhMeld.replaceChildren(c9Kasten('„' + a.name + '“ entfernt.', 'info')); datei.focus();
            } })));
      }));
    }

    // 8.–11. Vorschau-Knopf, Vorschau, Pflicht-Haken, Senden
    var vKnopf = h('button', { type: 'button', class: 'btn btn-primary btn-block', text: 'Vorschau ansehen', onclick: function () { vorschauAnsehen(); } });
    var vLauf = h('p', { class: 'feld-hinweis', role: 'status', 'aria-live': 'polite' });
    var vFehler = h('div', {});
    var sKnopf = h('button', { type: 'button', class: 'btn btn-primary btn-block', disabled: true, text: probe ? 'Jetzt an die Testadresse senden' : 'Jetzt senden' });
    var sGrund = h('p', { class: 'feld-hinweis', 'aria-live': 'polite' });
    var ergebnis = h('div', { class: 'ld-n-erg', tabindex: '-1', 'aria-live': 'polite' });
    sKnopf.addEventListener('click', function () { if (kanal === 'whatsapp') waEintragen(); else jetztSenden(); });

    function vorschauVerwerfen() {
      if (!D.vorschau) return;
      D.vorschau = null;
      sec.vorschau.replaceChildren(c9Kasten('Etwas wurde geändert: bitte die Vorschau neu ansehen.', 'info'));
      sec.haken.replaceChildren(); D.haken = {}; sendenPruefen();
    }
    function hakenWerte() { var b = {}; Object.keys(D.haken).forEach(function (k) { b[k] = !!D.haken[k].checked; }); return b; }
    /** R1-13: Gesendet – Vorlage, Kanal, Text und Anhänge sind fest, nur noch „Fertig“. */
    function gesendetSperren() {
      D.gesendet = true;
      sel.disabled = true; kRadios.mail.disabled = true; kRadios.whatsapp.disabled = true; text.readOnly = true; anrText.readOnly = true; datei.disabled = true; vKnopf.disabled = true;
      sec.ki.hidden = true;
      sendenPruefen();
    }
    function sendenPruefen() {
      var grund = '';
      if (kanal === 'whatsapp') {
        if (!D.wa) grund = 'Der WhatsApp-Text wird geladen …';
        else if (!D.wa.erlaubt) grund = 'Eintragen gesperrt: ' + (D.wa.grund || 'nicht erlaubt');
        else if (Object.keys(D.haken).some(function (k) { return !D.haken[k].checked; })) grund = 'Erst die Nachrichten senden und die Haken setzen.';
      } else if (!D.vorschau) grund = 'Erst „Vorschau ansehen“.';
      else if (D.vorschau.gesperrt) grund = 'Senden gesperrt – siehe Gründe in der Vorschau.';
      else if (Object.keys(D.haken).some(function (k) { return !D.haken[k].checked; })) grund = 'Erst alle Pflicht-Haken setzen.';
      if (!st.nutzbar) grund = grund || ('Senden gerade nicht möglich: ' + (st.grund || 'gesperrt'));
      if (D.unklar) grund = 'Erst „Stand prüfen“ – bitte nicht noch einmal senden.';
      if (D.gesendet) grund = '';
      sKnopf.disabled = !!grund || !!D.gesendet || !!D.laeuft || !!D.unklar;
      sGrund.textContent = grund;
    }
    function hakenBauen(liste) {
      D.haken = {};
      var els = (liste || []).map(function (q) {
        var inp = h('input', { type: 'checkbox', id: 'ld-n-h-' + q.schluessel, onchange: sendenPruefen });
        D.haken[q.schluessel] = inp;
        return h('label', { class: 'ld-check ld-n-haken', for: inp.id }, inp, q.text);
      });
      sec.haken.replaceChildren.apply(sec.haken, els.length ? [h('h3', { class: 'ld-n-h', text: 'Pflicht-Haken' })].concat(els) : []);
    }

    /** Text der Vorlage laden (Mail: Vorschau ohne Text; WhatsApp: whatsapp_text). Selbst geänderter Text bleibt stehen. */
    async function textLaden() {
      var a = gewaehlt();
      textFehler.replaceChildren();
      if (!a) { text.value = ''; D.vorlageText = ''; return; }
      var eigen = text.value !== D.vorlageText && text.value.trim() !== '';
      textLauf.textContent = kanal === 'mail' ? 'Fahrzeugstand wird geprüft und der Text geladen …' : 'WhatsApp-Text wird geladen …';
      try {
        if (kanal === 'whatsapp') { await waLaden(!eigen); return; }
        await zusatzSichern();
        var v = await sendenApi('vorschau', { id: String(z.id), stand: D.stand, vorlage: { nr: a.nr, fassung: a.fassung || '' }, kanal: 'mail', felder: felder(), quelle: 'vorlage' });
        if (D.zu) return;
        D.braucht = v.braucht || {}; D.fragen = v.fragen || null; D.stand = v.stand || D.stand;
        D.vorlageText = v.text_kunde || '';
        if (!D.anredeEigen) anrText.value = v.anrede || '';
        if (!eigen) { text.value = D.vorlageText; D.quelle = 'vorlage'; }
        else textHinweis.textContent = 'Dein geänderter Text bleibt stehen. Bitte prüfen, ob Tage und Angaben noch passen.';
        angabenZeigen();
      } catch (err) {
        textFehler.replaceChildren(c9Fehler(err.message + (c9Sperrtext(err).length ? ' ' + c9Sperrtext(err).join(' · ') : '')));
      } finally { textLauf.textContent = ''; }
    }
    var textT = null;
    function textSpaeter() { clearTimeout(textT); textT = setTimeout(function () { if (!D.zu) textLaden(); }, 500); }

    /** Mail: Vorschau vom Server (fertige Mail). */
    async function mailBody() {
      var a = gewaehlt();
      var b = { id: String(z.id), stand: D.stand, vorlage: { nr: a.nr, fassung: a.fassung || '' }, kanal: 'mail', felder: felder(), quelle: D.quelle };
      if (text.value !== D.vorlageText || D.quelle === 'ki') b.text = text.value;
      if (D.anhaenge.length) {
        b.eigene_anhaenge = [];
        for (var i = 0; i < D.anhaenge.length; i++) b.eigene_anhaenge.push({ name: D.anhaenge[i].name, daten_b64: await blobB64(D.anhaenge[i].blob), angebot: !!D.anhaenge[i].angebot });
      }
      b.bestaetigt = hakenWerte();
      return b;
    }
    async function vorschauAnsehen() {
      if (!gewaehlt() || D.gesendet) return;
      if (!anr.value && !(D.anredeEigen && anrText.value.trim())) { anr.focus(); vFehler.replaceChildren(c9Fehler('Bitte die Anrede wählen.')); return; }
      vKnopf.disabled = true; vLauf.textContent = 'Die Vorschau wird gebaut …'; vFehler.replaceChildren(); ergebnis.replaceChildren();
      try {
        await zusatzSichern();
        var v = await sendenApi('vorschau', await mailBody());
        if (D.zu) return;
        D.vorschau = v; D.stand = v.stand || D.stand; D.braucht = v.braucht || D.braucht;
        angabenZeigen(); vorschauZeigen(v);
      } catch (err) {
        D.vorschau = null; sec.vorschau.replaceChildren(); sec.haken.replaceChildren(); D.haken = {};
        vFehler.replaceChildren(c9Fehler(err.message + (c9Sperrtext(err).length ? ' ' + c9Sperrtext(err).join(' · ') : '')));
        if (err.konflikt) listeNeuHolen(z.id).then(function (s) { if (s) D.stand = s; });
      } finally { vKnopf.disabled = false; vLauf.textContent = ''; sendenPruefen(); }
    }
    function vorschauZeigen(v) {
      var titel = h('h3', { class: 'ld-n-h', tabindex: '-1', text: 'Vorschau' });
      var teile = [titel, h('dl', { class: 'kv ld-n-kopf' }, h('dt', { text: 'Von' }), h('dd', { text: v.von || '' }), h('dt', { text: 'An' }), h('dd', { text: v.an || '' }), h('dt', { text: 'Betreff' }), h('dd', { text: v.betreff || '' }))];
      var rahmen = document.createElement('iframe');
      rahmen.setAttribute('sandbox', '');   // ohne Skripte, ohne Formulare, eigener Ursprung
      rahmen.setAttribute('title', 'Vorschau der Mail, so wie der Kunde sie sieht');
      rahmen.className = 'ld-n-rahmen';
      rahmen.srcdoc = String(v.html || '');
      teile.push(rahmen);
      teile.push(h('p', { class: 'feld-hinweis', text: 'Die Vorschau hat eine feste Höhe und scrollt innen.' + (v.bilder && v.bilder.fahrzeugbild ? ' Das Fahrzeugbild steht weiter unten.' : '') }));   // R1-12
      var fremd = (v.anhaenge || []).filter(function (a) { return a.art !== 'eigen'; });
      if (fremd.length) teile.push(h('p', { class: 'feld-hinweis', text: 'Anhänge: ' + fremd.map(function (a) { return a.name + ' (' + c9Groesse(a.bytes) + ')'; }).join(' · ') }));
      var eigen = (v.anhaenge || []).filter(function (a) { return a.art === 'eigen'; });
      if (D.anhaenge.length) {
        teile.push(h('div', { class: 'ld-n-anhkasten', role: 'group', 'aria-labelledby': 'ld-n-anh-t' }, h('h4', { id: 'ld-n-anh-t', text: 'Diese Dateien bekommt der Kunde:' }),
          h('ul', {}, D.anhaenge.map(function (a, i) {
            var name = (eigen[i] && eigen[i].name) || a.name;
            if (!a.url) a.url = URL.createObjectURL(a.blob);
            return h('li', {}, h('b', { text: name }), h('span', { text: ' · ' + (C9_TYPEN[a.typ] || '?') + ' · ' + c9Groesse(a.bytes) + (a.angebot ? ' · Angebot' : '') }),
              a.typ === 'application/pdf'
                ? h('div', {}, h('button', { type: 'button', class: 'btn btn-ghost', text: 'PDF öffnen', 'aria-label': 'PDF öffnen: ' + name, onclick: function () { window.open(a.url, '_blank', 'noopener'); } }))
                : h('div', {}, h('img', { class: 'ld-n-mini', src: a.url, alt: name })));
          }))));
      }
      teile.push(h('p', { class: 'feld-hinweis', text: 'Größe: ' + c9Groesse(v.groesse_bytes) + ' von höchstens ' + c9Groesse(v.groesse_max) }));
      var SYM = { ok: '✓', fehlt: '✗', entfaellt: 'entfällt' };
      if ((v.pflichtteile || []).length) teile.push(h('h4', { text: 'Pflichtteile' }), h('ul', { class: 'ld-n-pflicht' }, v.pflichtteile.map(function (p) {
        return h('li', { class: 'ld-n-p-' + (p.status || '') }, h('b', { text: (SYM[p.status] || p.status || '') + ' ' }), h('span', { text: (p.teil || '') + (p.grund ? ' – ' + p.grund : '') }));
      })));
      if (v.bilder && v.bilder.fahrzeugbild) {
        teile.push(h('figure', { class: 'ld-n-bild' }, h('img', { src: v.bilder.fahrzeugbild, alt: 'Fahrzeugbild aus der Fahrzeugseite' }),
          h('figcaption', { text: 'Bitte das Bild ansehen: Aufdruck, Rendering oder andere Farbe? Dann trotzdem senden ist erlaubt (Bildhinweis steht darunter), aber bitte dem Kunden am Telefon sagen.' })));
      }
      (v.regel_hinweise || []).concat(v.hinweise || []).forEach(function (t) { teile.push(c9Kasten(t, 'warn')); });
      if (v.gesperrt) teile.push(c9Kasten([h('strong', { text: 'Senden gesperrt:' }), c9Liste(v.sperrgruende || [])], 'fehler'));
      if (v.naechster_kontakt !== undefined) teile.push(h('p', { class: 'feld-hinweis', text: 'Nach dem Senden: ' + (v.naechster_kontakt === 'ruhend' ? 'ruhend (kein nächster Kontakt).' : v.naechster_kontakt ? 'nächster Kontakt ' + EG.fmtDatum(v.naechster_kontakt) + '.' : 'kein nächster Kontakt.') }));
      sec.vorschau.replaceChildren.apply(sec.vorschau, teile);
      hakenBauen(v.bestaetigungen);
      sendenPruefen();
      try { titel.focus(); } catch (e) { /* egal */ }
    }
    function ergebnisZeigen(teile) {
      ergebnis.replaceChildren.apply(ergebnis, teile.filter(Boolean));   // ohne null (sonst steht „null“ im Fenster)
      try { ergebnis.focus(); } catch (e) { /* egal */ }
    }
    function meldungZeigen(r, kanalArt) {
      var m = c9SendeMeldung(r, EG.fmtDatum, kanalArt), teile = [c9Kasten(m[1], m[0])];
      if (m[2] === 'nachtragen') teile.push(h('button', { type: 'button', class: 'btn btn-primary', text: 'Jetzt nachtragen', onclick: async function (ev) {
        var b = ev.currentTarget; b.disabled = true;
        try { var n = await sendenApi('nachtragen', { versand_id: r.versand_id, schluessel: D.schluessel }); meldungZeigen(Object.assign({}, r, { verlauf: n.verlauf || 'eingetragen', naechster_kontakt: n.naechster_kontakt || r.naechster_kontakt, meldung: n.meldung }), kanalArt); if (n.lead) zeileUebernehmen(n.lead); else laden(true); }
        catch (err) { b.disabled = false; ergebnisZeigen([c9Kasten(m[1], m[0]), b, c9Fehler(err.message)]); }
      } }));
      if (m[2] === 'stand') teile.push(h('button', { type: 'button', class: 'btn btn-primary', text: 'Stand prüfen', onclick: async function (ev) {
        var b = ev.currentTarget; b.disabled = true;
        try {
          var s = await sendenApi('versand_status', { versand_id: r.versand_id, schluessel: D.schluessel });
          var raus = s.status === 'gesendet' || s.status === 'bestaetigt';
          meldungZeigen(raus ? Object.assign({}, r, { gesendet: true, status: s.status, verlauf: s.verlauf }) : Object.assign({}, r, { status: s.status === 'fehler' ? 'fehler' : 'unklar', gesendet: false }), kanalArt);
          if (raus) { D.unklar = false; gesendetSperren(); laden(true); }
          else if (s.status === 'fehler') { D.unklar = false; D.schluessel = EG.uuid(); sendenPruefen(); }   // sicher nicht gesendet: neuer Versuch mit neuem Schlüssel
        } catch (err) {
          if (err.code === 'nicht_gefunden') { D.unklar = false; D.schluessel = EG.uuid(); sendenPruefen(); ergebnisZeigen([c9Kasten('Beim Server ist kein Versand angekommen: Es wurde nichts gesendet. Du kannst erneut senden.', 'info')]); return; }
          b.disabled = false; ergebnisZeigen([c9Kasten(m[1], m[0]), b, c9Fehler(err.message)]);
        }
      } }));
      if (r && r.gesendet) teile.push(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Fertig', onclick: function (ev) { c9DialogZu(ev.currentTarget); } }));
      ergebnisZeigen(teile);
    }
    async function jetztSenden() {
      if (!D.vorschau || D.laeuft) return;
      D.laeuft = true; sKnopf.disabled = true; sKnopf.textContent = 'Wird gesendet …'; ergebnis.replaceChildren();
      var r = null;
      try {
        var b = await mailBody();
        b.schluessel = D.schluessel; b.vorschau_hash = D.vorschau.vorschau_hash;
        r = await sendenApi('senden', b);
      } catch (err) {
        D.laeuft = false; sKnopf.textContent = probe ? 'Jetzt an die Testadresse senden' : 'Jetzt senden';
        if (!err.code || err.code === 'server') {   // keine bzw. Serverfehler-Antwort der Function (Zeitüberschreitung, Netz, Absturz): Ausgang unklar – Schlüssel bleibt, gleicher Schlüssel sendet nie doppelt
          D.unklar = true; sendenPruefen();
          meldungZeigen({ status: 'unklar', gesendet: false, text: 'Keine Antwort vom Server (' + err.message + '). Ob die Mail raus ist, ist unklar. Bitte NICHT noch einmal senden, sondern „Stand prüfen“.' }, 'mail');
          return;
        }
        D.schluessel = EG.uuid();   // abgelehnt: es wurde nichts gesendet; der nächste Versuch bekommt einen neuen Schlüssel
        if (err.code === 'vorschau_veraltet' || err.konflikt) vorschauVerwerfen();   // R1-10: nach Konflikt erst neu ansehen
        if (err.konflikt) listeNeuHolen(z.id).then(function (s) { if (s) D.stand = s; });
        ergebnisZeigen([c9Fehler(err.message), c9Liste(c9Sperrtext(err).filter(function (t) { return err.message.indexOf(t) < 0; }))]);
        sendenPruefen();
        return;
      }
      D.laeuft = false; sKnopf.textContent = probe ? 'Jetzt an die Testadresse senden' : 'Jetzt senden';
      if (r && r.gesendet) { gesendetSperren(); sKnopf.textContent = 'Gesendet'; if (r.termin) terminUebernehmen(r.termin); if (r.lead) zeileUebernehmen(r.lead); else laden(true); }
      else if (r && (r.status === 'unklar' || r.status === 'laeuft')) D.unklar = true;   // R1-8: auch „läuft“; gleicher Schlüssel bleibt; Senden erst wieder nach „Stand prüfen“
      meldungZeigen(r, 'mail');
      sendenPruefen();
    }

    /** WhatsApp-Weg: Text vom Server (Vorlage oder eigener Text), drei Links, Haken, „Gesendet – eintragen“. */
    var waT = null;
    function waSpaeter() { clearTimeout(waT); D.wa = null; waZeigen(); waT = setTimeout(function () { if (!D.zu) waLaden(false); }, 700); }
    async function waLaden(textUebernehmen) {
      var a = gewaehlt(); if (!a) return;
      var b = { id: String(z.id), stand: D.stand, vorlage: { nr: a.nr, fassung: a.fassung || '' }, felder: felder() };
      if (!textUebernehmen && text.value.trim() !== '' && text.value !== D.vorlageText) b.text = text.value;
      if (D.nvOk) b.bestaetigt = { nicht_verkauft: true };   // R1-2
      textLauf.textContent = 'WhatsApp-Text wird geprüft …';
      try {
        await zusatzSichern();
        var r = await sendenApi('whatsapp_text', b);
        if (D.zu || kanal !== 'whatsapp') return;
        D.wa = r; D.stand = r.stand || D.stand;
        if (textUebernehmen) { text.value = r.text || ''; D.vorlageText = r.text || ''; D.quelle = 'vorlage'; }
        else if (r.herkunft === 'vorlage') D.vorlageText = r.text || D.vorlageText;
        waZeigen();
      } catch (err) { D.wa = null; waZeigen(); textFehler.replaceChildren(c9Fehler(err.message)); }
      finally { textLauf.textContent = ''; }
    }
    function waLink(nummer, t, beschriftung, primaer) {
      var a = h('a', { class: 'btn ' + (primaer ? 'btn-primary' : 'btn-ghost') + ' btn-block', target: '_blank', rel: 'noopener', text: beschriftung });
      if (nummer && t) a.href = 'https://wa.me/' + encodeURIComponent(nummer) + '?text=' + encodeURIComponent(t);
      else { a.setAttribute('aria-disabled', 'true'); a.setAttribute('role', 'link'); a.tabIndex = -1; a.classList.add('ld-n-aus'); }
      return a;
    }
    function waZeigen() {
      if (kanal !== 'whatsapp') return;
      var r = D.wa, teile = [];
      if (!r) teile.push(h('p', { class: 'feld-hinweis', text: 'Der Text wird geprüft … die Links erscheinen gleich.' }));
      else {
        if (!r.erlaubt) teile.push(c9Kasten('WhatsApp gesperrt: ' + (r.grund || 'nicht erlaubt'), 'fehler'));
        (r.regel_hinweise || []).concat(r.hinweise || []).forEach(function (t) { teile.push(c9Kasten(t, 'warn')); });
        var ok = r.erlaubt ? r.nummer : '';
        teile.push(waLink(ok, text.value, 'In WhatsApp öffnen', true));
        if (r.datenschutz_text) teile.push(waLink(ok, r.datenschutz_text, '2. Nachricht: Datenschutz-Hinweis'));
        if (r.eu_kurzform) teile.push(waLink(ok, r.eu_kurzform, '3. Nachricht: EU-Mitteilung'));
        teile.push(h('p', { class: 'feld-hinweis', text: 'WhatsApp öffnet sich mit dem fertigen Text. Du sendest selbst und tippst danach „Gesendet – eintragen“.' }));
      }
      sec.vorschau_knopf.replaceChildren.apply(sec.vorschau_knopf, teile);
      var hk = c9WaHaken(r);
      var alt = hakenWerte(); hakenBauen(hk); Object.keys(alt).forEach(function (k) { if (D.haken[k]) D.haken[k].checked = alt[k]; });
      if (D.haken.nicht_verkauft) {   // R1-2: der Server prüft das Feld; Haken ändert den Text nicht, darum nur neu prüfen lassen
        D.haken.nicht_verkauft.checked = !!D.nvOk;
        D.haken.nicht_verkauft.addEventListener('change', function () { D.nvOk = D.haken.nicht_verkauft.checked; waLaden(false); });
      }
      sendenPruefen();
    }
    async function waEintragen() {
      if (!D.wa || D.laeuft) return;
      var a = gewaehlt(), hw = hakenWerte();
      D.laeuft = true; sKnopf.disabled = true; sKnopf.textContent = 'Wird eingetragen …';
      var b = { id: String(z.id), stand: D.stand, vorlage: { nr: a.nr, fassung: a.fassung || '' }, felder: felder(), schluessel: D.schluessel, vorschau_hash: D.wa.vorschau_hash,
        beide_gesendet: !!hw.beide, bestaetigt: { hinweise_gelesen: !!hw.hinweise_gelesen, nicht_verkauft: !!hw.nicht_verkauft } };
      if (text.value !== D.vorlageText) b.text = text.value;
      try {
        var r = await sendenApi('whatsapp_eintragen', b);
        D.laeuft = false; D.gesendet = !!r.gesendet; sKnopf.textContent = 'Eingetragen';
        if (D.gesendet) gesendetSperren();
        if (r.lead) zeileUebernehmen(r.lead); else laden(true);
        meldungZeigen(r, 'whatsapp');
      } catch (err) {
        D.laeuft = false; sKnopf.textContent = 'Gesendet – eintragen';
        if (err.code) D.schluessel = EG.uuid();
        if (err.code === 'vorschau_veraltet') waLaden(false);
        ergebnisZeigen([c9Fehler(err.message)]);
      }
      sendenPruefen();
    }

    /** Kanal oder Vorlage gewechselt: Abschnitte passend umbauen und den Text neu laden. */
    function alleNeu() {
      kanalAktualisieren();
      D.vorschau = null; D.wa = null; D.gesendet = false; D.haken = {}; D.nvOk = false; D.schluessel = EG.uuid();
      sec.vorschau.replaceChildren(); sec.haken.replaceChildren(); ergebnis.replaceChildren(); textHinweis.textContent = ''; textFehler.replaceChildren();
      var mail = kanal === 'mail';
      textHinweis.textContent = mail
        ? 'Wird automatisch angehängt: Anrede oben, Gruß und Signatur mit deinem Vornamen, bei Erstantworten Datenschutz-Satz, EU-Mitteilung (Privatperson) und Fahrzeugbild mit Link. Bitte das nicht selbst schreiben.'
        : 'Das ist die ganze WhatsApp-Nachricht. Datenschutz-Hinweis und EU-Mitteilung kommen als eigene Nachrichten.';
      sec.anhaenge.hidden = !mail;
      if (mail) sec.vorschau_knopf.replaceChildren(vKnopf, vLauf, vFehler); else sec.vorschau_knopf.replaceChildren();
      sKnopf.textContent = mail ? (probe ? 'Jetzt an die Testadresse senden' : 'Jetzt senden') : 'Gesendet – eintragen';
      sec.senden.replaceChildren(sKnopf, sGrund, ergebnis);
      if (!mail) text.value = text.value === D.vorlageText ? '' : text.value;
      if (mail && text.value === '') D.vorlageText = '';
      angabenZeigen();
      sec.ki.replaceChildren();   // Claude-Bereich erst nach dem Laden des Textes (sonst gilt der Vorlagentext als „selbst geändert“)
      sendenPruefen();
      textLaden().then(kiNeu);
      if (!mail) waZeigen();
    }
    sel.addEventListener('change', function () {
      D.braucht = {}; D.fragen = null; D.fragenEigen = false; if (text.value === D.vorlageText) { text.value = ''; D.vorlageText = ''; }
      if (!D.zusatz.kundentyp) typ.value = (gewaehlt() || {}).nr === 'N17' ? 'haendler' : (typ.value === 'haendler' ? 'privat' : typ.value);   // R1-13
      alleNeu();
    });
    anr.addEventListener('change', function () { D.anredeEigen = false; anrText.value = ''; vorschauVerwerfen(); textSpaeter(); });   // neue Auswahl: Anrede wieder automatisch
    anrText.addEventListener('input', function () { D.anredeEigen = anrText.value.trim() !== ''; vorschauVerwerfen(); });
    anrText.addEventListener('change', function () { if (!D.anredeEigen) textSpaeter(); });   // geleert: automatische Anrede wieder anzeigen
    typ.addEventListener('change', function () { vorschauVerwerfen(); textSpaeter(); });
    frag.forEach(function (q) { q[1].addEventListener('change', function () { D.fragenEigen = true; vorschauVerwerfen(); if (text.value === D.vorlageText) textSpaeter(); else textHinweis.textContent = 'Dein geänderter Text bleibt stehen. Die Fragen bitte dort selbst ändern.'; }); });
    [tag1, sach, keineSach, vorOrt, punkt, tArt, online, neuT, tVor, verf, nrFalsch, fin, netto].concat(opt.map(function (o) { return o[1]; })).forEach(function (el) {
      el.addEventListener('change', function () { vorschauVerwerfen(); if (text.value === D.vorlageText) textSpaeter(); else if (kanal === 'whatsapp') waSpaeter(); });
    });

    D.box.replaceChildren.apply(D.box, C9_ABSCHNITTE.map(function (k) { return sec[k]; }));
    if (!ersteFrei) {
      ['kanal', 'angaben', 'text', 'ki', 'anhaenge', 'vorschau_knopf', 'vorschau', 'haken', 'senden'].forEach(function (k) { sec[k].hidden = true; });
      return;
    }
    kanal = kanalFrei('mail') ? 'mail' : (kanalFrei('whatsapp') ? 'whatsapp' : 'mail');
    alleNeu();
  }

  /** Widerspruch entscheiden (vorläufige Sperre). N3: beim Wiederholen dieselbe Sperre (sperre_id aus der ersten Antwort) – sonst 404. */
  async function widerspruchEntscheiden(z, wahl) {
    var b = { lead: String(z.id), wahl: wahl };
    if (S.sperreIds[z.id]) b.sperre_id = S.sperreIds[z.id];
    var r = await sendenApi('widerspruch_entscheiden', b);
    if (r && r.sperre && r.sperre.id) S.sperreIds[z.id] = r.sperre.id;
    return r;
  }
  function widerspruchBlock(z) {
    var meld = h('div', { 'aria-live': 'polite' });
    function knopf(beschr, wahl) {
      return h('button', { type: 'button', class: 'btn btn-ghost', text: beschr, onclick: async function (ev) {
        var b = ev.currentTarget; b.disabled = true; meld.replaceChildren();
        try {
          var r = await widerspruchEntscheiden(z, wahl);
          meld.replaceChildren(c9Kasten(wahl === 'widerspruch' ? 'Eingetragen: Widerspruch. Es wird nichts mehr gesendet.' : 'Eingetragen: kein Widerspruch. Die vorläufige Sperre ist aufgehoben. Bitte das Fenster schließen und neu öffnen.', 'ok'));
          if (r && r.hinweis) meld.appendChild(c9Kasten(r.hinweis, 'warn'));
          laden(true);
        } catch (err) { meld.replaceChildren(c9Fehler(err.message)); }
        finally { b.disabled = false; }
      } });
    }
    return h('div', { class: 'ld-n-wid', role: 'group', 'aria-label': 'Widerspruch entscheiden' },
      h('p', { text: 'Die App hat in einer Antwort des Kunden einen möglichen Widerspruch erkannt. Bitte entscheiden (zuständiger Verkäufer oder Oli):' }),
      h('div', { class: 'ld-n-knoepfe' }, knopf('Ja, Widerspruch (kein Kontakt mehr)', 'widerspruch'), knopf('Kein Widerspruch', 'kein_widerspruch')), meld);
  }
  function unzustellbarBlock(z) {
    var meld = h('div', { 'aria-live': 'polite' });
    return h('div', {}, c9Kasten('An die Mailadresse dieser Anfrage kam zuletzt eine Unzustellbar-Meldung. Bitte die Adresse prüfen (über „Bearbeiten“).', 'warn'),
      h('button', { type: 'button', class: 'btn btn-ghost', text: 'Adresse ist richtig – wieder an sie senden', onclick: async function (ev) {
        var b = ev.currentTarget; b.disabled = true;
        try {
          await sendenApi('zusatz', { id: String(z.id), mail_unzustellbar_ok: true });
          if (z.zusatz) z.zusatz.mail_unzustellbar = false;
          meld.replaceChildren(c9Kasten('Gespeichert. Bitte das Fenster schließen und neu öffnen.', 'ok')); laden(true);
        } catch (err) { meld.replaceChildren(c9Fehler(err.message)); b.disabled = false; }
      } }), meld);
  }

  /** Menüpunkt „Kein Kontakt gewünscht“ (Abschnitt 7): Sperre für einen oder alle Wege. Aufheben darf nur Oli. */
  function dlgSperre(z) {
    var kanal = '', grund = '';
    var meld = h('div', { 'aria-live': 'polite' });
    function gruppe(name, legende, liste, setzen) {
      return h('fieldset', { class: 'ld-n-fs' }, h('legend', { text: legende }), liste.map(function (o) {
        var inp = h('input', { type: 'radio', name: name, id: name + '-' + o[0], value: o[0], onchange: function () { setzen(o[0]); } });
        return h('label', { class: 'ld-check', for: inp.id }, inp, o[1]);
      }));
    }
    var inhalt = h('div', {},
      h('p', { style: 'margin:0 0 10px', text: (vollerName(z) || '(ohne Name)') + ': Ab sofort schickt die App auf dem gewählten Weg nichts mehr. Aufheben kann die Sperre nur Oli.' }),
      gruppe('ld-s-kanal', 'Was möchte der Kunde nicht mehr? *', [['alle', 'Gar keinen Kontakt mehr (alle Wege)'], ['mail', 'Keine Mails'], ['whatsapp', 'Keine WhatsApp'], ['telefon', 'Keine Anrufe']], function (v) { kanal = v; }),
      gruppe('ld-s-grund', 'Wie hat der Kunde es gesagt? *', [['kunde_muendlich', 'Mündlich (Telefon oder vor Ort)'], ['kunde_schriftlich', 'Schriftlich (Mail, WhatsApp, Brief)'], ['sonstiges', 'Sonstiges']], function (v) { grund = v; }),
      meld);
    EG.dialog({ titel: 'Kein Kontakt gewünscht', inhalt: inhalt, knoepfe: [
      { text: 'Schließen', art: 'ghost', wert: null },
      { text: 'Sperre eintragen', art: 'primary', wert: 'ok', aktion: async function () {
        if (!kanal) return 'Bitte wählen, was der Kunde nicht mehr möchte.';
        if (!grund) return 'Bitte wählen, wie der Kunde es gesagt hat.';
        meld.replaceChildren();
        try {
          var r = await sendenApi('sperre_setzen', { id: String(z.id), kanal: kanal, grund: grund });
          EG.toast(r && r.abschluss === 'fehler' ? 'Sperre eingetragen, aber die Verlaufszeile fehlt. Bitte Oli Bescheid geben.' : 'Sperre eingetragen', r && r.abschluss === 'fehler' ? 'fehler' : 'ok');
          laden(false);
          return true;
        } catch (err) { meld.replaceChildren(c9Fehler(err.message)); return false; }
      } }] });
  }

  /** Kasten „n Antworten zum Prüfen“ oberhalb der Liste (Kundenantworten, die lead_eingang nicht sicher zuordnen konnte, 6.5). */
  function antwortenLaden() {
    if (!sendenDa()) { S.antworten = null; antwortenZeichnen(); return; }   // E-am (F-1 = A): auch bei Schalter aus
    sendenApi('antworten_pruefen', {}).then(function (r) { S.antworten = r && Array.isArray(r.antworten) ? r.antworten : []; antwortenZeichnen(); },
      function () { S.antworten = null; antwortenZeichnen(); });
  }
  function antwortenZeichnen() {
    var box = S.antwortBox; if (!box) return;
    var a = S.antworten || [];
    if (!a.length) { box.replaceChildren(); box.hidden = true; return; }
    box.hidden = false;
    var meld = h('div', { 'aria-live': 'polite' });
    async function tun(aktion, body, knopf) {
      knopf.disabled = true; meld.replaceChildren();
      try { await sendenApi(aktion, body); EG.toast(aktion === 'antwort_zuordnen' ? 'Antwort zugeordnet' : 'Antwort verworfen', 'ok'); antwortenLaden(); if (aktion === 'antwort_zuordnen') laden(true); }
      catch (err) { knopf.disabled = false; meld.replaceChildren(c9Fehler(err.message)); }
    }
    var det = h('details', { class: 'ld-antw-det', open: !!S.antwOffen, ontoggle: function () { S.antwOffen = det.open; } },
      h('summary', { text: a.length + (a.length === 1 ? ' Antwort zum Prüfen' : ' Antworten zum Prüfen') }),
      h('p', { class: 'feld-hinweis', text: 'Diese Mails konnte die App keiner Anfrage sicher zuordnen. Die Mail selbst liegt im Postfach anfragen@.' }),
      h('ul', { class: 'ld-antw-liste' }, a.map(function (x, i) {
        var kand = x.kandidat ? (S.alle || []).filter(function (l) { return l.id === String(x.kandidat); })[0] : null;
        var nrInp = h('input', { type: 'text', id: 'ld-antw-nr-' + i, inputMode: 'numeric', autocomplete: 'off', maxLength: 12 });
        var knoepfe = h('div', { class: 'ld-n-knoepfe' });
        if (x.kandidat) knoepfe.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Zu Nr. ' + x.kandidat + ' zuordnen', onclick: function (ev) { tun('antwort_zuordnen', { antwort_id: x.antwort_id, id: String(x.kandidat) }, ev.currentTarget); } }));
        knoepfe.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', text: 'Verwerfen', onclick: function (ev) { tun('antwort_verwerfen', { antwort_id: x.antwort_id }, ev.currentTarget); } }));
        return h('li', {},
          h('div', { text: 'Eingang ' + (x.empfangen ? fmtLokal(x.empfangen) : '?') + ' · ' + c9AntwortGrund(x.grund) + (x.kandidat ? ' · vermutlich Nr. ' + x.kandidat + (kand ? ' (' + (vollerName(kand) || 'ohne Name') + ')' : '') : '') }),
          knoepfe,
          h('div', { class: 'ld-antw-andere' }, EG.feld('Andere Anfrage-Nr.', nrInp),
            h('button', { type: 'button', class: 'btn btn-ghost', text: 'Dieser Nr. zuordnen', onclick: function (ev) {
              var nr = nrInp.value.trim();
              if (!/^\d{1,12}$/.test(nr)) { meld.replaceChildren(c9Fehler('Bitte eine Anfrage-Nummer (nur Ziffern) eintragen.')); nrInp.focus(); return; }
              tun('antwort_zuordnen', { antwort_id: x.antwort_id, id: nr }, ev.currentTarget);
            } })));
      })), meld);
    box.replaceChildren(det);
  }

  /** „Kontakt erfassen“ (C9): Besuch oder Beratung, WhatsApp-Zustimmung, Wiedermelden. Gespeichert in crm.lead_zusatz über lead_senden „zusatz“. */
  function kontaktZusatzFelder(heute, zusatzAlt) {
    // Besuchsfrage beim Abschließen (Pflicht): „War der Kunde vor Ort oder hatte er eine Probefahrt?“ nein / Besuch / Probefahrt (+ Datum, Standard heute).
    // Vorbelegt, wenn schon ein Besuch oder eine Probefahrt eingetragen ist. „nein“ steht nur im Verlauf („Besuch: nein“), nichts in besuch_am.
    var za = zusatzAlt || {};
    var vorArt = (za.besuch_am && (za.besuch_art === 'besuch' || za.besuch_art === 'probefahrt')) ? za.besuch_art : '';
    var aDatum = h('input', { type: 'date', id: 'ld-k-abs-besuch-am', max: heute, value: vorArt ? za.besuch_am : heute });
    var aFrage = h('select', { id: 'ld-k-abs-besuch', 'aria-required': 'true' }, h('option', { value: '', text: 'bitte wählen' }), h('option', { value: 'nein', text: 'nein' }),
      h('option', { value: 'besuch', text: 'Besuch' }), h('option', { value: 'probefahrt', text: 'Probefahrt' }));
    aFrage.value = vorArt;
    var aDatumFeld = EG.feld('Datum', aDatum);
    function aAktualisieren() { aDatumFeld.hidden = aFrage.value !== 'besuch' && aFrage.value !== 'probefahrt'; }
    aFrage.addEventListener('change', aAktualisieren);
    aAktualisieren();
    var abschluss = h('div', { class: 'zeile2' }, EG.feld('War der Kunde vor Ort oder hatte er eine Probefahrt? *', aFrage), aDatumFeld);
    var bDatum = h('input', { type: 'date', id: 'ld-k-besuch', max: heute, value: heute });
    var bArt = h('select', { id: 'ld-k-besuch-art' }, h('option', { value: '', text: 'kein Besuch, keine Beratung' }), h('option', { value: 'besuch', text: 'Besuch' }),
      h('option', { value: 'probefahrt', text: 'Probefahrt' }), h('option', { value: 'telefon', text: 'Telefonische Beratung' }));
    var besuch = h('div', { class: 'zeile2' }, EG.feld('Besuch oder Beratung am', bDatum), EG.feld('Art des Besuchs', bArt));
    var waJa = h('input', { type: 'checkbox', id: 'ld-k-wa-ja' });
    var waArt = h('select', { id: 'ld-k-wa-art' }, h('option', { value: 'telefon', text: 'am Telefon' }), h('option', { value: 'gespraech', text: 'im Gespräch vor Ort' }), h('option', { value: 'schriftlich', text: 'schriftlich' }));
    var wm = h('input', { type: 'date', id: 'ld-k-wiedermelden', min: heute });
    var el = h('div', { class: 'ld-k-c9' }, besuch,
      h('label', { class: 'ld-check', for: 'ld-k-wa-ja' }, waJa, 'Kunde hat WhatsApp zugestimmt'), EG.feld('Wie hat der Kunde zugestimmt?', waArt),
      EG.feld('Kunde möchte, dass ich mich wieder melde am', wm, 'Freiwillig.'));
    return { el: el, besuch: besuch, bDatum: bDatum, bArt: bArt, waJa: waJa, waArt: waArt, wm: wm, abschluss: abschluss, aFrage: aFrage, aDatum: aDatum };
  }
  async function kontaktZusatzSpeichern(z, f, erg) {
    var b = { id: String(z.id) }, etwas = false;
    if (erg === 'erreicht' && f.bArt.value && f.bDatum.value) { b.besuch = { am: f.bDatum.value, art: f.bArt.value }; etwas = true; }
    if (erg === 'kein_interesse' && (f.aFrage.value === 'besuch' || f.aFrage.value === 'probefahrt') && f.aDatum.value) {
      var za = z.zusatz || {};
      // schon so eingetragen: nicht noch einmal speichern (sonst eine doppelte Verlaufszeile)
      if (!(za.besuch_am === f.aDatum.value && za.besuch_art === f.aFrage.value)) { b.besuch = { am: f.aDatum.value, art: f.aFrage.value }; etwas = true; }
    }
    if (f.waJa.checked) { b.whatsapp_zustimmung = { art: f.waArt.value }; etwas = true; }
    if (f.wm.value) { b.wiedermelden_am = f.wm.value; etwas = true; }
    if (!etwas) return;
    try { await sendenApi('zusatz', b); EG.toast('Zusatzangaben gespeichert', 'ok'); laden(true); }
    catch (err) { EG.toast('Kontakt gespeichert, aber die Zusatzangaben nicht: ' + err.message, 'fehler'); }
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
  function istHandy() { return istIos() || /Android/i.test(navigator.userAgent); }
  /** Ist DIESES Gerät angemeldet? S.pushHier = true/false, null = nicht feststellbar (dann gilt nur die Zahl je Konto). */
  async function pushHierPruefen() {
    if (EG.demo) return;
    try {
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) { S.pushHier = null; return; }
      var sub = await (await swBereit()).pushManager.getSubscription();
      S.pushHier = !!sub && Notification.permission === 'granted';
    } catch (e) { S.pushHier = null; }
    pushInfo();
  }
  /** pushInfo(text, istFehler) setzt eine Meldung; pushInfo() zeichnet den Standardzustand. */
  function pushInfo(text, fehler) {
    if (text !== undefined) S.pushMsg = text ? { text: text, fehler: !!fehler } : null;
    var pb = document.getElementById('ld-b-push');
    if (pb) pb.classList.toggle('ld-m-aus', !!(S.me && S.me.push_abos > 0) && S.pushHier !== false);   // nur am Handy: schon angemeldet → kein Knopf
    var el = document.getElementById('ld-push-info'); if (!el) return;
    el.replaceChildren();
    if (S.pushMsg) { el.appendChild(EG.banner(S.pushMsg.text, S.pushMsg.fehler ? 'fehler' : 'ok')); return; }
    var me = S.me;
    if (me && me.push_abos > 0 && S.pushHier === false) {
      el.appendChild(EG.banner([
        'Auf diesem Gerät sind noch keine Benachrichtigungen eingeschaltet (auf diesem Konto: ' + me.push_abos + ' anderes Gerät/andere Geräte). ',
        h('button', { type: 'button', class: 'linklike', text: 'Hier einschalten', onclick: function () { pushEinschalten().catch(EG.fehler); } })], 'warn'));
    } else if (me && me.push_abos > 0) {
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
      pushInfo(r.gesendet ? 'Testnachricht ist unterwegs.' + (istHandy() ? '' : ' Kommt nichts an: Windows-Einstellungen → System → Benachrichtigungen öffnen und dort den Browser (Chrome oder Edge) einschalten.') : 'Kein Gerät erreicht' + (r.hinweis ? ' (' + r.hinweis + ')' : '') + '.', !r.gesendet);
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
      if (perm !== 'granted') { pushInfo('Benachrichtigungen wurden im Browser nicht erlaubt. Zum Ändern links neben der Internetadresse auf das Symbol klicken, „Benachrichtigungen“ auf „Zulassen“ stellen und die Seite neu laden.', true); return; }
      var reg = await swBereit();
      var sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uZuBytes(pub) });
      var j = sub.toJSON();
      await api('push_abo', { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth });
      S.me.push_abos = (S.me.push_abos || 0) + (S.pushHier === true ? 0 : 1);
      S.pushHier = true;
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
      if (d.typ === 'lead-neu') { S.alleAm = 0; laden(true); }   // Push ist da: gleich nachsehen, das Pop-up kommt aus laden()
      if (d.typ === 'lead-oeffnen') { var m = linkLesen(d.url); oeffneLead(m ? m.id : null, m ? m.nachricht : null); }
    });
  }
  function init() {
    if (S.me) return Promise.resolve(true);
    if (S.initP) return S.initP;
    S.initP = (async function () {
      try {
        S.me = await api('me');
        if (S.me.kuerzel) S.f.nurMeine = lsGet(LS_MEINE) === '1';   // „Nur meine“ merkt sich der Browser
        swRegistrieren(); pushHierPruefen(); return true;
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
    ].concat(demoC9Anfragen(mk, T)) };   // Paket C9: Nr. 9201–9214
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
    if (b.ohne_signatur) { mailText = mailText.replace(/\n\nFreundliche Grüße\n[\s\S]*$/, ''); waText = waText.replace(/\n\nViele Grüße,\n[\s\S]*$/, ''); }   // Paket C9
    var e = {};
    if (b.kanal !== 'whatsapp') e.mail = { betreff: 'Ihre Anfrage zum ' + fz + nrt, text: mailText };
    if (b.kanal !== 'mail') e.whatsapp = { text: waText };
    var hin = ['Demo: Dieser Text ist erfunden und kommt nicht von Claude.'];
    if (/rabatt|nachlass/i.test(st)) hin.push('Der Entwurf spricht von Rabatt/Nachlass/Verhandlung. Ein Nachlass darf weder zugesagt noch angedeutet werden (nur der Chef entscheidet).');
    return { entwurf: e, hinweise: hin, rueckfragen: st ? [] : ['Soll ich dem Kunden einen konkreten Termin nennen? Sag mir in den Stichworten, welche Tage frei sind.'], modell: 'demo', verbrauch: { eingabe: 0, ausgabe: 0 }, gesendet: false };
  }
  /* Paket C9 im Demo-Modus: vierzehn erfundene Fälle für „Nachricht an den Kunden“ (Nr. 9201–9214). Der Fall steht in lead.c9, rein ausgewertet von c9Demo.
     URL-Schalter: ?c9aus=1 (Schalter aus → heutiger Dialog „Nachfass-Entwurf“), ?c9probe=1 (Probebetrieb, nur Oli; TEST-Anfragen werden eingetragen). */
  function demoC9Anfragen(mk, T) {
    var M = function (id, fall, o) {
      return mk(id, Object.assign({ c9: fall, verkaeufer: 'M1', status: '1 neu', herkunft: 'mobile.de', ueber: 'E-Mail', fahrzeugnr: '900001', anfrage: T(0), wiedervorlage: T(0),
        zusatz: { anrede: 'herr', kundentyp: 'privat' } }, o));
    };
    var V = function (n, kopf, zeilen) { return EG.fmtDatum(T(n)) + ' - ' + kopf + (zeilen || []).map(function (x) { return '\n- ' + x; }).join(''); };
    return [
      M(9201, 'erst_bild', { name: 'Sommer', vorname: 'Simon', email: 'simon.sommer@beispiel.example', telefon: '0171 0009201', notiz: V(0, 'Anfrage mobile.de per E-Mail', ['Kunde: "Ist der Wagen noch da? Wann kann ich ihn ansehen?"']) }),
      M(9202, 'erst_ohne_bild', { name: 'TEST-Winter', vorname: 'Wanda', email: 'wanda.winter@beispiel.example', telefon: '0711 0009202', fahrzeugnr: '900002', zusatz: { anrede: 'frau', kundentyp: '' },
        notiz: V(0, 'Anfrage AutoScout24 per E-Mail', ['Kunde: "Bitte um Rückmeldung."']) }),
      M(9203, 'erst_2tage', { name: 'Herbst', vorname: 'Hugo', email: 'hugo.herbst@beispiel.example', anfrage: T(-2), wiedervorlage: T(-1), fahrzeugnr: '900003', zusatz: { anrede: '', anrede_vorschlag: 'herr', kundentyp: '' },
        notiz: V(-2, 'Anfrage Website per Formular', ['Kunde: "Gibt es eine Finanzierung?"']) }),
      M(9204, 'aelter5', { name: 'Frühling', vorname: 'Frida', email: 'frida.fruehling@beispiel.example', anfrage: T(-6), wiedervorlage: T(-5), notiz: V(-6, 'Anfrage mobile.de per E-Mail') }),
      M(9205, 'verkauft', { name: 'Regen', vorname: 'Rolf', email: 'rolf.regen@beispiel.example', fahrzeugnr: '900005', notiz: V(0, 'Anfrage mobile.de per E-Mail', ['Kunde: "Noch verfügbar?"']) }),
      M(9206, 'unzustellbar', { name: 'Nebel', vorname: 'Nina', email: 'nina.nebel@beispiel.example', anfrage: T(-1), zusatz: { anrede: 'frau', kundentyp: 'privat', mail_unzustellbar: true },
        notiz: V(0, 'System: Mail an den Kunden nicht zustellbar (Unzustellbar-Meldung im Postfach anfragen@)') + '\n\n' + V(-1, 'Anfrage mobile.de per E-Mail') }),
      M(9207, 'neue_anfrage', { name: 'Sturm', vorname: 'Sven', email: 'sven.sturm@beispiel.example', telefon: '0172 0009207', sperre: { kanaele: ['alle'], seit: T(-40), vorlaeufig: false, neue_anfrage: true },
        notiz: V(0, 'Anfrage mobile.de per E-Mail', ['Kunde: "Jetzt interessiert mich doch ein anderes Fahrzeug."']) }),
      M(9208, 'n13', { name: 'Wolke', vorname: 'Wilma', status: '3 Kontakt', email: 'wilma.wolke@beispiel.example', anfrage: T(-8), nachfass_anzahl: 2, nachfass_beginn: T(-7), letzter_kontakt: T(-4),
        notiz: V(-4, 'M1: geschrieben, wartet auf Antwort', ['Kanal: Mail']) + '\n\n' + V(-7, 'M1: geschrieben, wartet auf Antwort', ['Kanal: Mail']) + '\n\n' + V(-8, 'Anfrage mobile.de per E-Mail') }),
      M(9209, 'ruhend', { name: 'Frost', vorname: 'Fabian', status: '4. Kontakt', email: 'fabian.frost@beispiel.example', anfrage: T(-60), nachfass_anzahl: 6, nachfass_beginn: T(-59), wiedervorlage: '',
        zusatz: { anrede: 'herr', kundentyp: 'privat', wiedermelden_am: T(0) }, notiz: V(-10, 'M1: geschrieben, wartet auf Antwort', ['Kanal: Mail']) + '\n\n' + V(-60, 'Anfrage mobile.de per E-Mail') }),
      M(9210, 'besuch2', { name: 'Sonne', vorname: 'Sabine', status: '3 Kontakt', email: 'sabine.sonne@beispiel.example', telefon: '0711 0009210', anfrage: T(-5), letzter_kontakt: T(-2),
        zusatz: { anrede: 'frau', kundentyp: 'privat', besuch_am: T(-2), besuch_art: 'probefahrt' }, notiz: V(-2, 'M1: Kunde erreicht', ['Probefahrt gemacht, überlegt noch']) + '\n\n' + V(-5, 'Anfrage Website per Formular') }),
      M(9211, 'termin_morgen', { name: 'Blitz', vorname: 'Bernd', status: '5 Termin vereinbart', email: 'bernd.blitz@beispiel.example', anfrage: T(-3), termin_am: T(1) + 'T09:00:00Z', wiedervorlage: T(1),
        notiz: V(-1, 'M1: Termin vereinbart', ['Probefahrt morgen um 10 Uhr']) + '\n\n' + V(-3, 'Anfrage mobile.de per E-Mail') }),
      M(9212, 'antwort', { name: 'Hagel', vorname: 'Helga', status: '2 Kontakt', email: 'helga.hagel@beispiel.example', anfrage: T(-5), nachfass_anzahl: 1, nachfass_beginn: T(-4),
        notiz: V(-1, 'System: Kunde hat per Mail geantwortet (Antwort liegt im Postfach anfragen@)', ['Antwort des Kunden: "Danke, passt mir Donnerstag?"']) + '\n\n'
          + V(-4, 'M1: geschrieben, wartet auf Antwort', ['Kanal: Mail']) + '\n\n' + V(-5, 'Anfrage mobile.de per E-Mail') }),
      M(9213, 'widerspruch', { name: 'Donner', vorname: 'Dora', status: '2 Kontakt', email: 'dora.donner@beispiel.example', telefon: '0711 0009213', anfrage: T(-6), nachfass_anzahl: 1,
        sperre: { kanaele: ['alle'], seit: T(-1), vorlaeufig: true, neue_anfrage: false, id: 77 },
        notiz: V(-1, 'System: Kunde möchte vermutlich keinen Kontakt mehr – bitte prüfen', ['Auslöser: "Bitte schreiben Sie mir nicht mehr, ich habe schon <b>gekauft</b>."']) + '\n\n'
          + V(-3, 'M1: geschrieben, wartet auf Antwort', ['Kanal: Mail']) + '\n\n' + V(-6, 'Anfrage mobile.de per E-Mail') }),
      M(9214, 'erst_whatsapp', { name: 'Tau', vorname: 'Tobias', herkunft: 'AutoScout24', ueber: 'WhatsApp', email: '', telefon: '0176 0009214', fahrzeugnr: '900003',
        notiz: V(0, 'Anfrage AutoScout24 per WhatsApp', ['Kunde: "Hallo, ist der Qashqai noch da?"']) })
    ];
  }
  var DC9 = null;
  /** Demo-Server für lead_senden: nur im Speicher, nichts geht raus (c9Demo im reinen Block). */
  async function demoSenden(aktion, b) {
    demoStart();
    await new Promise(function (ok) { setTimeout(ok, aktion === 'status' ? 40 : aktion === 'senden' ? 600 : 150); });
    if (!DC9) DC9 = { gesendet: {}, hash: {}, wa: {}, entschieden: {}, nr: 0, sperreNr: 70,
      antworten: [{ antwort_id: 501, empfangen: ymdPlus(heuteBerlin(), -1) + 'T08:15:00Z', grund: 'mehrere_anfragen', kandidat: '9212' },
        { antwort_id: 502, empfangen: heuteBerlin() + 'T07:40:00Z', grund: 'nicht_gefunden', kandidat: null }] };
    var q = location.search;
    return c9Demo(aktion, b, {
      heute: heuteBerlin(), z: DC9, schalter: /[?&]c9aus=1/.test(q) ? 'aus' : /[?&]c9probe=1/.test(q) ? 'probe' : 'an', admin: EG.istAdmin(),
      lead: function (id) { return D.leads.filter(function (x) { return x.id === String(id); })[0] || null; },
      alle: function () { return D.leads; }, waNr: waMobil, fmt: EG.fmtDatum, stempel: demoStempel, zeile: demoMit, kuerzel: 'M1', vorname: String(EG.nutzerName() || 'Demo').split(/\s+/)[0]
    });
  }
  /** Demo: kleine erfundene Dateien als Anhang (PDF und PNG, oder eine zu große Datei). */
  async function demoAnhaenge(zuGross) {
    if (zuGross) return [new File([new Uint8Array(1200 * 1024)], 'Demo-Angebot-gross.pdf', { type: 'application/pdf' })];
    var pdf = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 144]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF';
    var c = document.createElement('canvas'); c.width = 2400; c.height = 1600;
    var x = c.getContext('2d'); x.fillStyle = '#E3E9F2'; x.fillRect(0, 0, 2400, 1600); x.fillStyle = '#1A2333'; x.font = '120px Arial'; x.fillText('Demo-Bild', 800, 840);
    var png = await new Promise(function (ok) { c.toBlob(ok, 'image/png'); });
    return [new File([pdf], 'Demo-Angebot.pdf', { type: 'application/pdf' }), new File([png], 'Demo-Foto.png', { type: 'image/png' })];
  }
/* WUE-LESER-START (erzeugt aus _shared/lead_telefon.ts und _shared/lead_whatsapp.ts, nicht von Hand ändern) */
var WA_LESER = (function () {
// lead_telefon.ts - Rufnummern- und Namenserkennung (aus lead_parser.ts herausgeloest, Paket WUE; Verhalten unveraendert).
// Reines TypeScript ohne Netz. Von lead_parser.ts (Mails) und lead_whatsapp.ts (eingefuegter WhatsApp-Chat) genutzt.

function nameTeilen(voll        )                   {
  voll = (voll || "").replace(/\s+/g, " ").replace(/^[ .,;]+|[ .,;]+$/g, "");
  if (!voll) return ["", ""];
  // "Thomas Muster | Segelschule Musterstadt": hinter dem Strich steht die Firma, nicht der Nachname (26.12.2026)
  const vorStrich = voll.split(/[|•]/)[0].replace(/[ .,;]+$/, "");
  if (/\p{L}{2}/u.test(vorStrich)) voll = vorStrich;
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
        // wie leads_bearbeiten (Baustein 1): kein Abschluss ohne Grund; „sonstige Gründe“ nur über „Kontakt eintragen → Abschließen“
        if (b.felder.grund !== undefined && b.felder.grund === 'sonstige Gründe' && b.felder.grund !== bz.grund) throw new Error('‚sonstige Gründe‘ bitte über ‚Kontakt eintragen → Abschließen‘ mit kurzer Begründung.');
        if (b.felder.status !== undefined || b.felder.grund !== undefined) {
          var bStatus = b.felder.status !== undefined ? b.felder.status : bz.status, bGrund = b.felder.grund !== undefined ? b.felder.grund : bz.grund;
          if (/^\s*7/.test(String(bStatus || '')) && !String(bGrund || '').trim()) throw new Error('Bitte einen Grund wählen – oder über ‚Kontakt eintragen → Abschließen‘.');
        }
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
        var nb = block(text, [kanalText ? 'Kanal: ' + kanalText : '', terminText, e === 'kein_interesse' ? 'Grund: ' + b.grund : '', e === 'kein_interesse' && b.besuch_antwort === 'nein' ? 'Besuch: nein' : ''].concat(notizText.split(/\r?\n/).map(function (x) { return x.trim(); }),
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
