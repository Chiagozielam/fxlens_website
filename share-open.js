// Shared links carry ?r=<the sharer's id>. Tell the backend once per browser
// that this visitor opened that member's link (it pays the member a credit,
// under daily and monthly caps), and pass the id to Google Play so an install
// can be credited to them too.
(function () {
  try {
    var r = (new URLSearchParams(location.search).get("r") || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 36);
    if (r.length < 10) return;
    document.querySelectorAll('a[href*="play.google.com"]').forEach(function (a) {
      if (a.href.indexOf("referrer=") < 0) a.href += (a.href.indexOf("?") < 0 ? "?" : "&") + "referrer=" + encodeURIComponent("utm_source=share&utm_content=" + r);
    });
    var key = "fx_open_" + r;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, "1"); localStorage.setItem("fx_ref", r); } catch (e) {}
    fetch("/api/shareopen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ r: r }), keepalive: true }).catch(function () {});
  } catch (e) {}
})();
