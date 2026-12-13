// Consent-gated analytics. Replace the bracketed IDs to activate.
const IDS = { ga4: "[GA4_ID]", gtm: "[GTM_ID]", pixel: "[META_PIXEL_ID]" };
const KEY = "cb_consent";
const isSet = (id) => Boolean(id) && !id.startsWith("[");

const addScript = (src, inline) => {
  const s = document.createElement("script");
  s.async = true;
  if (src) s.src = src;
  if (inline) s.text = inline;
  document.head.appendChild(s);
};

export const getConsent = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

export const loadAnalytics = () => {
  if (window.__cbAnalytics) return;
  window.__cbAnalytics = true;
  if (isSet(IDS.gtm)) {
    addScript(null, `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${IDS.gtm}');`);
  }
  if (isSet(IDS.ga4)) {
    addScript(`https://www.googletagmanager.com/gtag/js?id=${IDS.ga4}`);
    addScript(null, `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${IDS.ga4}');`);
  }
  if (isSet(IDS.pixel)) {
    addScript(null, `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${IDS.pixel}');fbq('track','PageView');`);
  }
};

export const setConsent = (value) => {
  try { localStorage.setItem(KEY, value); } catch { /* storage blocked */ }
  if (value === "granted") loadAnalytics();
};

export const trackEvent = (name, params = {}) => {
  if (getConsent() !== "granted") return;
  if (typeof window.gtag === "function") window.gtag("event", name, params);
  if (typeof window.fbq === "function") window.fbq("trackCustom", name, params);
};
