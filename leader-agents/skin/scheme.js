/* ECA Agent: always dark. The ECA look is drawn for a dark screen only, but the engine follows each
   computer's own light/dark setting ("system"), so on a computer set to light the ECA colours sat on
   a light background and were hard to read (found 12-02). Loaded first: the engine's question "does
   this computer prefer dark?" is answered yes, so "system" means dark everywhere. Someone who picks
   Light in the engine's own settings still gets light. Nothing else is changed. */
(function () {
  try {
    var real = window.matchMedia;
    if (real && !real.__eca) {
      var ask = function (q) {
        var s = String(q);
        if (/prefers-color-scheme\s*:\s*(dark|light)/i.test(s)) {
          return real.call(window, /prefers-color-scheme\s*:\s*dark/i.test(s) ? "all" : "not all");
        }
        return real.call(window, q);
      };
      ask.__eca = true;
      window.matchMedia = ask;
    }
    if (!localStorage.getItem("hermes-desktop-mode-v1") || localStorage.getItem("hermes-desktop-mode-v1") === "system") {
      localStorage.setItem("hermes-boot-color-scheme", "dark");
      localStorage.setItem("hermes-boot-background", "#0a1210");
    }
  } catch (e) {}
})();
