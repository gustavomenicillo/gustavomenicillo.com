/* Medición de gustavomenicillo.com: Google Analytics 4 y Microsoft Clarity con consentimiento.
   Fuera de la UE, el Reino Unido y Suiza se miden por defecto; ahí quedan apagadas hasta aceptar.
   El visitante puede aceptar o rechazar en el aviso y cambiar su decisión con el enlace «Cookies» del pie. */
(function () {
  var GA_ID = "G-6DFKN7PKT8";
  var CLARITY_ID = "zv2qkbxf0l"; // se completa al crear el proyecto de Clarity
  var KEY = "gm-consent"; // "si" | "no"
  var host = location.hostname;
  if (host !== "gustavomenicillo.com" && host !== "www.gustavomenicillo.com") return; // solo producción

  var EEA = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
  var lang = (document.documentElement.lang || "es").slice(0, 2);
  var T = {
    es: ["Usamos cookies de análisis (Google Analytics y Microsoft Clarity) para entender cómo se usa el sitio y mejorarlo. No las usamos para publicidad.", "Aceptar", "Rechazar", "Política de privacidad", "/privacidad/"],
    en: ["We use analytics cookies (Google Analytics and Microsoft Clarity) to understand how the site is used and improve it. We do not use them for advertising.", "Accept", "Reject", "Privacy policy", "/en/privacidad/"],
    it: ["Usiamo cookie analitici (Google Analytics e Microsoft Clarity) per capire come viene usato il sito e migliorarlo. Non li usiamo per la pubblicità.", "Accetta", "Rifiuta", "Informativa sulla privacy", "/it/privacidad/"],
    fr: ["Nous utilisons des cookies d’analyse (Google Analytics et Microsoft Clarity) pour comprendre comment le site est utilisé et l’améliorer. Nous ne les utilisons pas à des fins publicitaires.", "Accepter", "Refuser", "Politique de confidentialité", "/fr/privacidad/"],
    pt: ["Usamos cookies de análise (Google Analytics e Microsoft Clarity) para entender como o site é usado e melhorá-lo. Não os usamos para publicidade.", "Aceitar", "Recusar", "Política de privacidade", "/pt/privacidad/"],
    de: ["Wir verwenden Analyse-Cookies (Google Analytics und Microsoft Clarity), um zu verstehen, wie die Website genutzt wird, und sie zu verbessern. Für Werbung nutzen wir sie nicht.", "Akzeptieren", "Ablehnen", "Datenschutzerklärung", "/de/privacidad/"]
  };
  var t = T[lang] || T.es;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  // Google Analytics 4 con modo de consentimiento
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500 });
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", region: EEA });
  if (saved) gtag("consent", "update", { analytics_storage: saved === "si" ? "granted" : "denied" });
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });
  var g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID; document.head.appendChild(g);

  // Microsoft Clarity (mapas de calor y grabaciones): solo se carga después de «Aceptar»
  function clarityConsent(ok) { if (window.clarity) window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: ok ? "granted" : "denied" }); }
  function loadClarity() {
    if (!CLARITY_ID || window.clarity) return;
    (function (c, l, a, r, i, y, s) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      y = l.createElement(r); y.async = 1; y.src = "https://www.clarity.ms/tag/" + i;
      s = l.getElementsByTagName(r)[0]; s.parentNode.insertBefore(y, s);
    })(window, document, "clarity", "script", CLARITY_ID);
    clarityConsent(true);
  }
  if (saved === "si") loadClarity();

  function decide(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    gtag("consent", "update", { analytics_storage: v === "si" ? "granted" : "denied" });
    if (v === "si") loadClarity(); else clarityConsent(false);
    var b = document.getElementById("gm-cookies"); if (b) b.remove();
  }
  function banner() {
    if (document.getElementById("gm-cookies")) return;
    var st = document.createElement("style");
    st.textContent = "#gm-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#07142a;color:#fff;border-radius:12px;padding:16px 18px;font:14px/1.45 inherit;box-shadow:0 8px 30px rgba(0,0,0,.25)}#gm-cookies p{margin:0 0 12px}#gm-cookies a{color:#fff}#gm-cookies .b{display:flex;gap:10px;flex-wrap:wrap}#gm-cookies button{font:inherit;border-radius:8px;padding:8px 16px;cursor:pointer;border:1px solid #fff}#gm-cookies .si{background:#fff;color:#07142a}#gm-cookies .no{background:transparent;color:#fff}";
    document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "gm-cookies"; d.setAttribute("role", "dialog"); d.setAttribute("aria-live", "polite");
    var p = document.createElement("p"); p.textContent = t[0] + " ";
    var a = document.createElement("a"); a.href = t[4]; a.textContent = t[3]; p.appendChild(a);
    var w = document.createElement("div"); w.className = "b";
    var si = document.createElement("button"); si.type = "button"; si.className = "si"; si.textContent = t[1]; si.addEventListener("click", function () { decide("si"); });
    var no = document.createElement("button"); no.type = "button"; no.className = "no"; no.textContent = t[2]; no.addEventListener("click", function () { decide("no"); });
    w.appendChild(si); w.appendChild(no); d.appendChild(p); d.appendChild(w); document.body.appendChild(d);
  }
  if (!saved) banner();
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-cookies]");
    if (el) { e.preventDefault(); banner(); }
  });
})();
