/* Startangebot: der einzige Ort fuer Prozent und letzten Tag (gilt fuer alle Seiten).
   Letzter Tag = Schweizer Kalendertag: bis 23:59:59 Uhr Schweizer Zeit gilt das Angebot, ab 0 Uhr des Folgetags nicht mehr.
   Sommer- und Winterzeit werden automatisch beruecksichtigt (kein fester Zeitzonen-Versatz). Danach verschwinden alle
   [data-promo]-Elemente und die regulaeren Preise aus [data-reg] kommen zurueck. */
(function () {
  var P = { pct: 20, end: "2027-01-31" };
  /* heutiger Kalendertag in der Schweiz als JJJJ-MM-TT; solche Daten lassen sich als Text vergleichen */
  function zurichDay(d) {
    var o = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(d).forEach(function (x) { o[x.type] = x.value; });
    return o.year + "-" + o.month + "-" + o.day;
  }
  try {
    P.on = zurichDay(new Date()) <= P.end;
  } catch (e) {
    P.on = Date.now() <= new Date(P.end + "T23:59:59").getTime(); /* alter Browser: Ortszeit des Geraets */
  }
  var label = "";
  try {
    label = new Intl.DateTimeFormat({ fr: "fr-CH", it: "it-CH", en: "en-GB" }[(document.documentElement.lang || "de").slice(0, 2)] || "de-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" })
      .format(new Date(P.end + "T12:00:00+01:00"));
  } catch (e) {}
  /* Datum beisammen halten: "31. Januar 2027" soll nie mitten im Datum umbrechen */
  label = label.replace(/ /g, "\u00A0");
  P.label = label;
  window.PROMO = P;
  function apply() {
    var i, el;
    if (label) {
      el = document.querySelectorAll("[data-promo-end]");
      for (i = 0; i < el.length; i++) el[i].textContent = label;
    }
    if (!P.on) {
      el = document.querySelectorAll("[data-promo]");
      for (i = 0; i < el.length; i++) el[i].remove();
      el = document.querySelectorAll("[data-reg]");
      for (i = 0; i < el.length; i++) el[i].textContent = el[i].getAttribute("data-reg");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
