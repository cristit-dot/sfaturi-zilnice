// Consimțământ cookie simplu, compatibil cu Google Consent Mode v2.
// Notă: pentru trafic din UE, Google cere o platformă CMP certificată. Cea mai simplă variantă:
// activează mesajul „Confidențialitate și mesaje” din contul AdSense (gratuit) — atunci acest banner poate fi oprit.
(function () {
  var KEY = 'sz_consent';
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAds(personalized) {
    if (!window.SITE_ADSENSE || window._adsLoaded) return;
    window._adsLoaded = true;
    (window.adsbygoogle = window.adsbygoogle || []);
    if (!personalized) window.adsbygoogle.requestNonPersonalizedAds = 1;
    var s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + window.SITE_ADSENSE;
    document.head.appendChild(s);
    document.querySelectorAll('ins.adsbygoogle').forEach(function () { window.adsbygoogle.push({}); });
  }

  function apply(v) {
    var granted = v === 'granted' ? 'granted' : 'denied';
    gtag('consent', 'update', { ad_storage: granted, ad_user_data: granted, ad_personalization: granted, analytics_storage: granted });
    loadAds(v === 'granted');
  }

  var banner = document.getElementById('cookie-banner');
  var cur = get();
  if (cur) apply(cur); else if (banner) banner.hidden = false;

  function choose(v) { set(v); if (banner) banner.hidden = true; apply(v); }
  var a = document.getElementById('cookie-accept'), r = document.getElementById('cookie-reject');
  if (a) a.onclick = function () { choose('granted'); };
  if (r) r.onclick = function () { choose('denied'); };
  var st = document.getElementById('cookie-settings');
  if (st) st.onclick = function (e) { e.preventDefault(); if (banner) banner.hidden = false; };
})();
