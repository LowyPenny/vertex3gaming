
/* =====================================
   VERTEX 3 – ZENTRALE WARTUNGSSTEUERUNG
   ===================================== */

// false = Website normal erreichbar
// true  = Wartungsmodus für alle Seiten aktiv

const WARTUNG_AKTIV = false;

(function () {
    const WARTUNGSSEITE = "/wartung.html";
    const aktuellerPfad = window.location.pathname;

    // Wartungsseite darf immer geöffnet bleiben
    if (aktuellerPfad === WARTUNGSSEITE) {
        return;
    }

    // Wenn Wartungsmodus aktiv ist:
    if (WARTUNG_AKTIV) {
        window.location.replace(WARTUNGSSEITE);
    }
})();
