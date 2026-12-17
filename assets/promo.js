/* Startangebot: der einzige Ort fuer Prozent und letzten Tag (gilt fuer alle Seiten).
   Endet automatisch am Folgetag um 0 Uhr (Schweizer Zeit; Stichtag im Sommer: +02:00, im Winter: +01:00). Danach verschwinden alle [data-promo]-Elemente
   und die regulaeren Preise aus [data-reg] kommen zurueck. */
(function () {
  var P = { pct: 20, end: "2027-03-31" };
  P.on = Date.now() <= new Date(P.end + "T23:59:59+02:00").getTime();
  var label = "";
  try {
    label = new Intl.DateTimeFormat("de-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" })
      .format(new Date(P.end + "T12:00:00+01:00"));
  } catch (e) {}
  /* Datum beisammen halten: "31. März 2027" soll nie mitten im Datum umbrechen */
  label = label.replace(/(\d)\. /, "$1. ").replace(/ (\d{4})$/, " $1");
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
