(() => {
"use strict";

// ═════════════ Kayıt (telefonun hafızası) ═════════════
const LS = {
  get(k, d) { try { const v = localStorage.getItem("rota." + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { localStorage.setItem("rota." + k, JSON.stringify(v)); }
};
const S = {
  visited: LS.get("visited", {}),     // id -> tarih
  notes: LS.get("notes", {}),         // id -> metin
  hidden: LS.get("hidden", {}),       // id -> [index...]
  fixes: LS.get("fixes", {}),         // id -> {lat,lng}
  custom: LS.get("custom", []),       // kendi eklediğin yerler
  route: LS.get("route", []),         // id listesi
  alerts: LS.get("alerts", false),
  alerted: LS.get("alerted", {}),     // id -> gün
  wake: LS.get("wake", false),
  shared: LS.get("shared", []),       // arkadaşlardan gelen rotalar
  myName: LS.get("myName", ""),
  mode: LS.get("mode", "walk"),       // walk | transit
  startAt: LS.get("startAt", ""),     // "" = şimdi, yoksa "HH:MM"
  routeName: LS.get("routeName", ""),
  reached: LS.get("reached", {}),     // rotada vardığın duraklar
  rOrigin: LS.get("rOrigin", null)    // rotanın başlangıç noktası
};
const save = (k) => LS.set(k, S[k]);

const CATS = window.CATEGORIES;
let PLACES = [];
function buildPlaces() {
  PLACES = [...window.PLACES, ...S.custom.map(c => ({ ...c, cat: c.cat || "custom", custom: true }))]
    .map(p => S.fixes[p.id] ? { ...p, lat: S.fixes[p.id].lat, lng: S.fixes[p.id].lng, approx: false, fixed: true } : p);
}
buildPlaces();
const byId = (id) => PLACES.find(p => p.id === id);

// ═════════════ Yardımcılar ═════════════
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => new Date().toISOString().slice(0, 10);
const pad = (n) => String(n).padStart(2, "0");
const hm = (d) => pad(d.getHours()) + ":" + pad(d.getMinutes());
const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
function distM(a, b) {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
const walkMin = (a, b) => Math.round(distM(a, b) * 1.3 / 75); // ~4.5 km/s, sokak kıvrımı payı
const fmtDist = (m) => m < 1000 ? Math.round(m / 10) * 10 + " m" : (m / 1000).toFixed(1) + " km";
const fmtDur = (min) => min < 60 ? min + " dk" : Math.floor(min / 60) + " sa " + (min % 60 ? (min % 60) + " dk" : "");
let toastT;
function toast(html, ms = 3500) {
  const t = $("#toast"); t.innerHTML = html; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms);
}

// ═════════════ Namaz vakitleri (Diyanet hesabı) ═════════════
let PRAYER = LS.get("prayer", null);
const PNAMES = { Fajr: "İmsak", Sunrise: "Güneş", Dhuhr: "Öğle", Asr: "İkindi", Maghrib: "Akşam", Isha: "Yatsı" };
async function loadPrayer() {
  if (PRAYER && PRAYER.date === today()) return;
  try {
    const d = new Date();
    const url = `https://api.aladhan.com/v1/timings/${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}?latitude=41.0122&longitude=28.976&method=13&timezonestring=Europe/Istanbul`;
    const j = await (await fetch(url)).json();
    const t = j.data.timings, out = {};
    for (const k of Object.keys(PNAMES)) out[k] = t[k].slice(0, 5);
    PRAYER = { date: today(), t: out }; LS.set("prayer", PRAYER);
    refreshCurrent();
  } catch { /* çevrimdışı */ }
}

// ═════════════ Açık mı? ═════════════
// {cls, text, banner?}
function status(p, at = new Date()) {
  const day = at.toISOString().slice(0, 10);
  if (p.closedFrom) {
    if (day >= p.closedFrom) return { cls: "bad", text: "Kapalı", banner: { cls: "bad", text: "⛔ " + p.closedNote } };
    const days = Math.round((new Date(p.closedFrom) - new Date(day)) / 86400000);
    if (days <= 14) {
      const when = days <= 1 ? "YARIN" : days + " gün sonra";
      const st = baseStatus(p, at);
      return { ...st, banner: { cls: "bad", text: `⚠️ ${when} kapanıyor (${p.closedNote.replace(/ .*itibarıyla kapalı/, "")}). Görmek istiyorsan ${days <= 1 ? "bugün" : "en kısa sürede"} git!` } };
    }
  }
  return baseStatus(p, at);
}
function baseStatus(p, at) {
  const h = p.hours;
  const now = at.getHours() * 60 + at.getMinutes();
  if (!h || h === "always") return { cls: "ok", text: "Her zaman açık" };
  if (h === "mosque") return mosqueStatus(at, now);
  if (h.closed && h.closed.includes(at.getDay())) return { cls: "bad", text: "Bugün kapalı" };
  const o = toMin(h.o), c = toMin(h.c);
  const q = p.unsure ? " (tahmini)" : "";
  if (now < o) return { cls: "warn", text: `Açılış ${h.o}${q}` };
  if (now >= c) return { cls: "bad", text: `Kapandı · ${h.o}–${h.c}${q}` };
  if (c - now <= 45) return { cls: "warn", text: `Kapanmak üzere (${h.c})${q}` };
  return { cls: "ok", text: `Açık · kapanış ${h.c}${q}` };
}
function mosqueStatus(at, now) {
  if (!PRAYER) return { cls: "info", text: "Cami · namaz vakitlerinde ziyaret kısıtlı" };
  const t = PRAYER.t, isFri = at.getDay() === 5;
  if (now < toMin(t.Sunrise)) return { cls: "warn", text: `Ziyaret ${t.Sunrise} sonrası` };
  if (now > toMin(t.Isha) + 40) return { cls: "bad", text: "Gece · kapalı olabilir" };
  for (const k of ["Dhuhr", "Asr", "Maghrib", "Isha"]) {
    const m = toMin(t[k]);
    const before = (isFri && k === "Dhuhr") ? 60 : 15, after = (isFri && k === "Dhuhr") ? 60 : 30;
    if (now >= m - before && now <= m + after)
      return { cls: "warn", text: `${isFri && k === "Dhuhr" ? "Cuma" : PNAMES[k]} namazı (${t[k]}) · ziyaret kısıtlı` };
  }
  for (const k of ["Dhuhr", "Asr", "Maghrib", "Isha"]) {
    const m = toMin(t[k]);
    if (m > now && m - now <= 60) return { cls: "ok", text: `Açık · ${PNAMES[k]} ${t[k]} (${m - now} dk sonra)` };
  }
  return { cls: "ok", text: "Ziyarete uygun" };
}

// ═════════════ Harita ═════════════
const map = L.map("map", { zoomControl: false, attributionControl: true }).setView([41.0152, 28.9650], 14);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const markers = {};
let meMarker = null, meCircle = null, pickMarker = null;
let filter = { cat: null, q: "" };

function markerIcon(p) {
  const c = CATS[p.cat] || CATS.custom;
  const idx = S.route.indexOf(p.id);
  const reached = idx >= 0 && S.reached[p.id];
  const cls = ["mk", reached ? "reached" : (S.visited[p.id] && idx < 0 ? "done" : ""), p.featured ? "feat" : ""].join(" ");
  return L.divIcon({
    className: "", iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -30],
    html: `<div class="${cls}" style="background:${c.color}"><span>${c.icon}</span>${idx >= 0 ? `<b class="badge">${reached ? "✓" : idx + 1}</b>` : ""}</div>`
  });
}
function matches(p) {
  if (filter.cat === "_ig" && !p.src && !p.insta) return false;
  if (filter.cat && !filter.cat.startsWith("_") && p.cat !== filter.cat) return false;
  if (filter.q) {
    const q = filter.q.toLocaleLowerCase("tr");
    const hay = (p.name + " " + (p.area || "") + " " + (CATS[p.cat]?.label || "") + " " + (p.history || "")).toLocaleLowerCase("tr");
    if (!hay.includes(q)) return false;
  }
  return true;
}
function drawMarkers() {
  for (const id in markers) { markers[id].remove(); delete markers[id]; }
  for (const p of PLACES) {
    if (!matches(p) && !S.route.includes(p.id)) continue;
    const m = L.marker([p.lat, p.lng], { icon: markerIcon(p), zIndexOffset: S.route.includes(p.id) ? 1000 : (p.featured ? 500 : 0) })
      .addTo(map).on("click", () => openDetail(p.id));
    m.bindTooltip(esc(p.name), { permanent: true, direction: "bottom", offset: [0, 2], className: "lbl" + (p.featured || p.src || p.insta ? " lbl-feat" : "") });
    markers[p.id] = m;
  }
}
// Yakınlaştırınca isimler görünsün: önemli yerler 15'te, hepsi 16'da
function labelZoom() {
  const z = map.getZoom(), c = map.getContainer().classList;
  c.toggle("lbl-some", z >= 15); c.toggle("lbl-all", z >= 16);
}
map.on("zoomend", labelZoom);

// ═════════════ Konum ═════════════
let me = LS.get("lastPos", null), watchId = null, firstFix = true;
function startWatch() {
  if (!navigator.geolocation) { toast("Bu tarayıcı konumu desteklemiyor."); return; }
  if (watchId !== null) return;
  watchId = navigator.geolocation.watchPosition(pos => {
    me = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy };
    LS.set("lastPos", { lat: me.lat, lng: me.lng });
    if (!meMarker) {
      meMarker = L.marker([me.lat, me.lng], { icon: L.divIcon({ className: "", html: '<div class="me-dot"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }), zIndexOffset: 2000 }).addTo(map);
      meCircle = L.circle([me.lat, me.lng], { radius: me.acc, color: "#2563eb", weight: 1, fillOpacity: .08 }).addTo(map);
    } else { meMarker.setLatLng([me.lat, me.lng]); meCircle.setLatLng([me.lat, me.lng]).setRadius(me.acc); }
    if (firstFix) { firstFix = false; if (current.tab === "list" && !current.detail) render(); }
    checkProximity(); trackRoute();
  }, err => {
    watchId = null;
    toast(err.code === 1 ? "Konum izni verilmedi. Tarayıcı ayarlarından izin ver." : "Konum alınamadı.");
  }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 });
}
$("#btnLocate").onclick = () => {
  startWatch();
  if (me) map.setView([me.lat, me.lng], 16); else toast("Konum aranıyor…");
};

// ═════════════ Yakınlık uyarısı ═════════════
let wakeLock = null;
async function setWake(on) {
  try {
    if (on && "wakeLock" in navigator) { wakeLock = await navigator.wakeLock.request("screen"); }
    else if (wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.wake) setWake(true); });
function checkProximity() {
  if (!S.alerts || !me) return;
  const d = today();
  for (const p of PLACES) {
    if (S.visited[p.id] || p.cat === "mola") continue;
    if (S.alerted[p.id] === d) continue;
    const m = distM(me, p);
    if (m <= 200) {
      S.alerted[p.id] = d; save("alerted");
      const c = CATS[p.cat];
      toast(`${c.icon} <b>${esc(p.name)}</b> ${Math.round(m)} m yakınında! <button id="tGo">Gör</button>`, 9000);
      setTimeout(() => { const b = $("#tGo"); if (b) b.onclick = () => openDetail(p.id); }, 50);
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      if ("Notification" in window && Notification.permission === "granted" && navigator.serviceWorker) {
        navigator.serviceWorker.ready.then(r => r.showNotification("Yakınında: " + p.name, { body: `${Math.round(m)} m · ${c.label}`, icon: "icons/icon-192.png", tag: p.id }));
      }
      break;
    }
  }
}

// ═════════════ Alt sayfa ve sekmeler ═════════════
const sheet = $("#sheet"), body = $("#sheetBody");
let current = { tab: "list", detail: null };
function setSheet(state) {
  sheet.className = state;
  document.body.classList.toggle("sheet-full", state === "full");
  document.body.classList.toggle("sheet-min", state === "min");
}
$("#handle").onclick = () => setSheet(sheet.classList.contains("peek") ? "full" : sheet.classList.contains("full") ? "min" : "peek");
// basit sürükleme
(() => {
  let y0 = null;
  $("#handle").addEventListener("touchstart", e => { y0 = e.touches[0].clientY; }, { passive: true });
  $("#handle").addEventListener("touchend", e => {
    if (y0 === null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null;
    if (Math.abs(dy) < 30) return;
    const order = ["min", "peek", "full"]; let i = order.indexOf(sheet.className);
    setSheet(order[Math.max(0, Math.min(2, i + (dy < 0 ? 1 : -1)))]);
  });
})();
document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => {
  current = { tab: b.dataset.tab, detail: null };
  document.querySelectorAll("#tabs button").forEach(x => x.classList.toggle("active", x === b));
  if (sheet.classList.contains("min")) setSheet("peek");
  render();
});
function render() {
  body.scrollTop = 0;
  if (current.detail) return renderDetail(current.detail);
  ({ list: renderList, route: renderRoute, plan: renderPlan, add: renderAdd })[current.tab]();
}
function refreshCurrent() { const st = body.scrollTop; render(); body.scrollTop = st; }
function updateBadges() { $("#routeCount").textContent = S.route.length || ""; }

// ═════════════ Filtre çipleri ═════════════
function renderChips() {
  const items = [[null, "Hepsi"], ["_ig", "📸 Instagram'lık"],
    ...Object.entries(CATS).filter(([k]) => PLACES.some(p => p.cat === k)).map(([k, c]) => [k, c.icon + " " + c.label])];
  $("#chips").innerHTML = items.map(([k, l]) => `<button class="chip ${filter.cat === k ? "on" : ""}" data-k="${k ?? ""}">${l}</button>`).join("");
  $("#chips").querySelectorAll(".chip").forEach(b => b.onclick = () => {
    filter.cat = b.dataset.k || null; renderChips(); drawMarkers();
    current = { tab: "list", detail: null }; selectTab("list"); render();
  });
}
function selectTab(t) { document.querySelectorAll("#tabs button").forEach(x => x.classList.toggle("active", x.dataset.tab === t)); }
$("#search").addEventListener("input", e => {
  filter.q = e.target.value.trim(); drawMarkers();
  current = { tab: "list", detail: null }; selectTab("list"); render();
  if (sheet.classList.contains("min")) setSheet("peek");
});

// ═════════════ Liste ═════════════
function rowHTML(p) {
  const c = CATS[p.cat] || CATS.custom, st = status(p);
  const inR = S.route.includes(p.id);
  const d = me ? `<span>${fmtDist(distM(me, p))}</span>·` : "";
  return `<div class="item ${S.visited[p.id] ? "done" : ""}" data-id="${p.id}">
    <div class="ic" style="background:${c.color}22">${c.icon}</div>
    <div class="tx"><div class="nm">${S.visited[p.id] ? "✅ " : ""}${p.featured ? "⭐ " : ""}${esc(p.name)}</div>
      <div class="sub">${d}<span>${esc(p.area || c.label)}</span><span class="pill ${st.cls}">${esc(st.text)}</span>${p.src || p.insta ? '<span class="pill info">📸</span>' : ""}</div></div>
    <button class="add ${inR ? "in" : ""}" data-add="${p.id}" title="Rotaya ekle">${inR ? "✓" : "+"}</button>
  </div>`;
}
function bindRows(root) {
  root.querySelectorAll(".item").forEach(el => el.onclick = (e) => {
    if (e.target.closest("[data-add]")) return;
    openDetail(el.dataset.id);
  });
  root.querySelectorAll("[data-add]").forEach(b => b.onclick = () => { toggleRoute(b.dataset.add); refreshCurrent(); });
}
function renderList() {
  let list = PLACES.filter(matches);
  if (me) list.sort((a, b) => distM(me, a) - distM(me, b));
  else list.sort((a, b) => (b.src ? 1 : 0) - (a.src ? 1 : 0) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const urgent = PLACES.filter(p => status(p).banner && !S.visited[p.id] && !(p.closedFrom && today() >= p.closedFrom));
  body.innerHTML = `
    ${urgent.map(p => `<div class="banner ${status(p).banner.cls}" data-open="${p.id}">${status(p).banner.text} · <b>${esc(p.name)}</b></div>`).join("")}
    <div class="row" style="justify-content:space-between"><h2>${filter.q || filter.cat ? "Sonuçlar" : (me ? "Yakınındakiler" : "Keşfet")}</h2><span class="muted">${list.length} yer</span></div>
    ${!me ? `<div class="banner info">📍 Mesafeleri görmek için <a href="#" id="askLoc">konumunu aç</a>.</div>` : ""}
    <div id="rows">${list.map(rowHTML).join("") || '<p class="muted">Sonuç yok.</p>'}</div>`;
  bindRows(body);
  body.querySelectorAll("[data-open]").forEach(b => b.onclick = () => openDetail(b.dataset.open));
  const a = $("#askLoc"); if (a) a.onclick = (e) => { e.preventDefault(); startWatch(); };
}

// ═════════════ Detay ═════════════
function openDetail(id) {
  const p = byId(id); if (!p) return;
  current.detail = id;
  if (!sheet.classList.contains("full")) setSheet("full");
  render();
  const off = window.innerHeight * 0.25;
  map.setView([p.lat, p.lng], Math.max(map.getZoom(), 16));
  map.panBy([0, off], { animate: false });
}
const wikiCache = {};
const BAD_IMG = /\.svg|Flag|Logo|Icon|Locator|Commons-logo|map|harita|plan|section|kesit|\.pdf|\.tif/i;
const fileKey = (u) => decodeURIComponent(u.split("?")[0].split("/").pop()).replace(/^\d+px-/, "");
function addImg(out, src) {
  if (!src) return;
  const full = src.startsWith("//") ? "https:" + src : src;
  if (BAD_IMG.test(fileKey(full))) return;
  if (out.imgs.some(x => fileKey(x) === fileKey(full))) return;
  if (out.imgs.length < 10) out.imgs.push(full);
}
async function mediaList(host, t, out) {
  const m = await fetch(`https://${host}/api/rest_v1/page/media-list/${t}`).then(r => r.ok ? r.json() : null).catch(() => null);
  if (m && m.items) for (const it of m.items) {
    if (it.type !== "image" || !it.srcset || !it.srcset.length) continue;
    addImg(out, it.srcset[it.srcset.length > 1 ? 1 : 0].src);
  }
}
async function loadWiki(p) {
  const key = p.wiki || "q:" + p.name;
  if (wikiCache[key]) return wikiCache[key];
  const out = { imgs: [], extract: "", url: null };
  try {
    if (p.wiki) {
      const t = encodeURIComponent(p.wiki.replace(/ /g, "_"));
      out.url = `https://tr.wikipedia.org/wiki/${t}`;
      const [s, ex] = await Promise.all([
        fetch(`https://tr.wikipedia.org/api/rest_v1/page/summary/${t}`).then(r => r.ok ? r.json() : null).catch(() => null),
        fetch(`https://tr.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=extracts&explaintext=1&exsectionformat=plain&exchars=2400&titles=${t}`).then(r => r.json()).catch(() => null),
        mediaList("tr.wikipedia.org", t, out)
      ]);
      if (s) { out.extract = s.extract || ""; if (s.thumbnail) addImg(out, s.thumbnail.source); }
      const long = ex && Object.values(ex.query?.pages || {})[0]?.extract;
      if (long && long.length > out.extract.length) out.extract = long.replace(/\n{2,}/g, "\n\n").trim();
      if (out.imgs.length < 4) {
        // İngilizce sayfada genelde daha çok fotoğraf var
        const ll = await fetch(`https://tr.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=langlinks&lllang=en&titles=${t}`).then(r => r.json()).catch(() => null);
        const en = ll && Object.values(ll.query.pages)[0]?.langlinks?.[0]?.["*"];
        if (en) await mediaList("en.wikipedia.org", encodeURIComponent(en.replace(/ /g, "_")), out);
      }
    }
    if (out.imgs.length < 3) {
      // Wikimedia Commons'ta adıyla ara
      const q = encodeURIComponent(p.name.replace(/\(.*?\)/g, "") + " Istanbul");
      const c = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${q}&prop=imageinfo&iiprop=url&iiurlwidth=640`).then(r => r.json()).catch(() => null);
      if (c && c.query) Object.values(c.query.pages).sort((a, b) => a.index - b.index).forEach(pg => addImg(out, pg.imageinfo?.[0]?.thumburl));
    }
  } catch { }
  wikiCache[key] = out;
  return out;
}
function gmapsDir(dest, mode = "walking", origin = me) {
  const o = origin ? `&origin=${origin.lat},${origin.lng}` : "";
  return `https://www.google.com/maps/dir/?api=1${o}&destination=${dest.lat},${dest.lng}&travelmode=${mode}`;
}
function visitNotes(p) {
  const n = [];
  if (p.hours === "mosque" || p.cat === "cami" || (p.cat === "turbe")) {
    n.push("Kıyafet: omuzlar ve dizler kapalı; kadınlar için başörtüsü (girişte genelde verilir).");
    n.push("Ayakkabılar çıkarılır, poşet girişte bulunur.");
    n.push("Ziyaret ücretsiz. Namaz vakitlerinde ve cuma öğle namazında ziyaretçi alanı kısıtlanır.");
  }
  if (p.cat === "muze" || p.cat === "saray" || (p.cat === "sarnic") || (p.cat === "kale" && p.hours !== "always"))
    n.push("Bilet gerekebilir. Müzekart (Kültür ve Turizm Bakanlığı müzeleri) birçok yerde geçerli; özel müze ve sarnıçlarda geçmeyebilir.");
  if (p.unsure) n.push("Saat bilgisi tahmini. Gitmeden Google Maps'ten kontrol et.");
  return n;
}
function sourcesHTML(p) {
  const list = [];
  if (p.wiki) list.push({ t: "Vikipedi: " + p.wiki, u: "https://tr.wikipedia.org/wiki/" + encodeURIComponent(p.wiki.replace(/ /g, "_")) });
  (p.sources || []).forEach(s => list.push(s));
  if (!list.length) return "";
  return `<h3>📚 Kaynaklar</h3><ul class="tips src">${list.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join("")}</ul>
    <p class="muted">"Rivayet" ve "anlatılır" diye geçen bilgiler halk arasında anlatılan hikâyelerdir, kesinliği yoktur.</p>`;
}
function renderDetail(id) {
  const p = byId(id); const c = CATS[p.cat] || CATS.custom; const st = status(p);
  const inR = S.route.includes(p.id), done = S.visited[p.id];
  const hiddenDone = S.hidden[p.id] || [];
  body.innerHTML = `
    <button class="back" id="back">← Geri</button>
    <div class="gallery" id="gal"><div class="ph">Fotoğraflar yükleniyor…</div></div>
    ${st.banner ? `<div class="banner ${st.banner.cls}">${st.banner.text}</div>` : ""}
    <h2 style="margin-bottom:4px">${p.featured ? "⭐ " : ""}${esc(p.name)}</h2>
    <div class="row muted" style="flex-wrap:wrap;gap:6px">${c.icon} ${c.label} · ${esc(p.area || "")} ${me ? "· " + fmtDist(distM(me, p)) + " · yürüyerek ~" + fmtDur(walkMin(me, p)) : ""}</div>
    <div style="margin-top:6px"><span class="pill ${st.cls}">${esc(st.text)}</span> <span class="pill info">⏱ ~${fmtDur(p.duration || 20)} gezi</span></div>
    ${p.approx ? `<div class="banner warn">📍 Konum yaklaşık. Oradayken aşağıdaki "Konumu düzelt" butonuna bas.</div>` : ""}
    <div class="btns">
      <button class="btn ${inR ? "ghost" : ""}" id="dRoute">${inR ? "✓ Rotada" : "+ Rotaya ekle"}</button>
      <a class="btn ghost" href="${gmapsDir(p, "walking")}" target="_blank" rel="noopener">🚶 Yürüyerek</a>
      <a class="btn ghost" href="${gmapsDir(p, "transit")}" target="_blank" rel="noopener">🚇 Toplu taşıma</a>
    </div>
    <button class="btn ${done ? "ghost" : ""}" id="dVisit" style="width:100%">${done ? "✅ Gittim (" + new Date(done).toLocaleDateString("tr-TR") + ") · geri al" : "Buraya gittim ✓"}</button>
    ${p.src ? `<div class="quote"><b>📌 ${esc(p.src.who)}:</b> ${esc(p.src.text)}</div>` : ""}
    <h3>📜 Tarihçe</h3>
    ${(p.history || "Henüz bilgi yok.").split(/\n\n+/).map(par => `<p class="hist">${esc(par)}</p>`).join("")}
    <div id="wikiMore"></div>
    ${p.hidden && p.hidden.length ? `<h3>🔍 Gizli detaylar <span class="muted">(${hiddenDone.length}/${p.hidden.length} buldun)</span></h3>
      ${p.hidden.map((h, i) => `<label class="check ${hiddenDone.includes(i) ? "on" : ""}"><input type="checkbox" data-h="${i}" ${hiddenDone.includes(i) ? "checked" : ""}><span>${esc(h)}</span></label>`).join("")}` : ""}
    ${p.tips && p.tips.length ? `<h3>💡 İpuçları</h3><ul class="tips">${p.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    ${visitNotes(p).length ? `<h3>👗 Ziyaret notları</h3><ul class="tips">${visitNotes(p).map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    ${sourcesHTML(p)}
    <h3>📝 Notum</h3>
    <textarea id="dNote" placeholder="Burada ne gördün, ne hissettin, kime önerirsin…">${esc(S.notes[p.id] || "")}</textarea>
    <div class="btns">
      <button class="btn ghost small" id="dFix">📍 Konumu düzelt (şu an buradayım)</button>
      ${p.fixed ? `<button class="btn ghost small" id="dUnfix">Orijinal konuma dön</button>` : ""}
      ${p.custom ? `<button class="btn danger small" id="dDel">Bu yeri sil</button>` : ""}
      <a class="btn ghost small" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(p.name + " İstanbul")}">🖼️ Daha fazla fotoğraf</a>
    </div>`;
  $("#back").onclick = () => { current.detail = null; setSheet("peek"); render(); };
  $("#dRoute").onclick = () => { toggleRoute(p.id); refreshCurrent(); };
  $("#dVisit").onclick = () => {
    if (S.visited[p.id]) delete S.visited[p.id];
    else { S.visited[p.id] = new Date().toISOString(); toast(`🎉 ${esc(p.name)} tamam! ${Object.keys(S.visited).length}. yerin.`); }
    save("visited"); drawMarkers(); refreshCurrent();
  };
  body.querySelectorAll("[data-h]").forEach(cb => cb.onchange = () => {
    const i = +cb.dataset.h; let arr = S.hidden[p.id] || [];
    arr = cb.checked ? [...new Set([...arr, i])] : arr.filter(x => x !== i);
    S.hidden[p.id] = arr; save("hidden"); refreshCurrent();
  });
  $("#dNote").oninput = (e) => { S.notes[p.id] = e.target.value; save("notes"); };
  $("#dFix").onclick = () => {
    if (!me) { startWatch(); toast("Önce konumun alınmalı, birkaç saniye sonra tekrar bas."); return; }
    if (!confirm(`"${p.name}" konumu şu anki yerinle değiştirilsin mi?`)) return;
    if (p.custom) { const c2 = S.custom.find(x => x.id === p.id); c2.lat = me.lat; c2.lng = me.lng; save("custom"); }
    else { S.fixes[p.id] = { lat: me.lat, lng: me.lng }; save("fixes"); }
    buildPlaces(); drawMarkers(); refreshCurrent(); toast("Konum kaydedildi.");
  };
  const uf = $("#dUnfix"); if (uf) uf.onclick = () => { delete S.fixes[p.id]; save("fixes"); buildPlaces(); drawMarkers(); refreshCurrent(); };
  const dl = $("#dDel"); if (dl) dl.onclick = () => {
    if (!confirm("Bu yer silinsin mi?")) return;
    S.custom = S.custom.filter(x => x.id !== p.id); save("custom");
    S.route = S.route.filter(x => x !== p.id); save("route");
    buildPlaces(); drawMarkers(); renderChips(); updateBadges(); current.detail = null; render();
  };
  loadWiki(p).then(w => {
    if (current.detail !== p.id) return;
    const g = $("#gal");
    if (w && w.imgs.length) g.innerHTML = w.imgs.map(s => `<img loading="lazy" src="${esc(s)}" alt="">`).join("");
    else g.innerHTML = `<div class="ph">Fotoğraf bulunamadı · <a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(p.name + " İstanbul")}">Google'da bak</a></div>`;
    if (w && w.extract) $("#wikiMore").innerHTML = `<details class="wiki"><summary>📖 Vikipedi'de daha fazlası</summary>${w.extract.split(/\n+/).filter(x => x.trim()).map(par => `<p class="hist">${esc(par)}</p>`).join("")}<a href="${w.url}" target="_blank" rel="noopener">Vikipedi'de devamını oku →</a></details>`;
  });
}

// ═════════════ Rota ═════════════
// S.reached: bu rotada vardığın duraklar · S.rOrigin: rotanın başladığı nokta (yürüdükçe değişmesin diye sabit)
function routeChanged(name) {
  if (name !== undefined) { S.routeName = name; save("routeName"); }
  save("route"); updateBadges(); drawMarkers(); drawRouteLine();
}
function resetProgress() {
  S.reached = {}; save("reached");
  trail = { d: today(), pts: [] }; LS.set("trail", trail); if (trailLine) trailLine.setLatLngs([]);
}
function toggleRoute(id) {
  if (S.route.includes(id)) S.route = S.route.filter(x => x !== id);
  else {
    if (!S.route.length) { resetProgress(); S.routeName = ""; save("routeName"); }
    S.route.push(id); toast(`Rotaya eklendi (${S.route.length} durak)`, 1800);
  }
  routeChanged();
}
function setRoute(ids, name) { S.route = ids; resetProgress(); routeChanged(name); fitRoute(); }
function optimize(ids, start) {
  // en yakın komşu + 2-opt
  const pts = ids.map(byId).filter(Boolean);
  if (pts.length < 2) return ids;
  let cur = start || pts[0], rest = [...pts], order = [];
  if (!start) { order.push(rest.shift()); cur = order[0]; }
  while (rest.length) {
    let bi = 0, bd = Infinity;
    rest.forEach((p, i) => { const d = distM(cur, p); if (d < bd) { bd = d; bi = i; } });
    cur = rest.splice(bi, 1)[0]; order.push(cur);
  }
  const path = start ? [start, ...order] : order;
  const len = (a) => a.reduce((s, p, i) => i ? s + distM(a[i - 1], p) : 0, 0);
  let improved = true, best = path;
  while (improved) {
    improved = false;
    for (let i = 1; i < best.length - 1; i++) for (let k = i + 1; k < best.length; k++) {
      const n = [...best.slice(0, i), ...best.slice(i, k + 1).reverse(), ...best.slice(k + 1)];
      if (len(n) + 1 < len(best)) { best = n; improved = true; }
    }
  }
  return (start ? best.slice(1) : best).map(p => p.id);
}
// Vardıklarını başta tut, kalanları bulunduğun yerden en kısa sıraya diz
function optimizeRemaining() {
  const done = S.route.filter(id => S.reached[id]), rest = S.route.filter(id => !S.reached[id]);
  const from = me || (done.length ? byId(done[done.length - 1]) : null);
  S.route = [...done, ...optimize(rest, from)];
}

// --- Rota çizgisi: gidilen bacaklar mor, kalanlar yeşil; yürüdüğün iz ince mor çizgi ---
const C_TODO = "#0f766e", C_DONE = "#7c3aed";
let routeLayer = L.layerGroup().addTo(map), routeReq = 0, ROUTE_SEGS = null;
let LEGS = null, LEGS_FOR = "";
let trail = LS.get("trail", { d: "", pts: [] }); if (trail.d !== today()) trail = { d: today(), pts: [] };
let trailLine = L.polyline(trail.pts, { color: C_DONE, weight: 3, opacity: .55, dashArray: "2 7", lineCap: "round" }).addTo(map);

function routePath() {
  const pts = S.route.map(byId).filter(Boolean);
  const o = S.rOrigin;
  return { pts, origin: o, all: o ? [o, ...pts] : pts, key: (o ? [o, ...pts] : pts).map(p => p.lat + "," + p.lng).join("|") };
}
function legDone(k, R) { // k. bacak: all[k] → all[k+1]
  const dest = R.all[k + 1];
  return dest && dest.id && S.reached[dest.id];
}
function paintRoute() {
  routeLayer.clearLayers();
  const R = routePath();
  if (R.all.length < 2) return;
  const segs = (ROUTE_SEGS && ROUTE_SEGS.key === R.key) ? ROUTE_SEGS.segs : null;
  // sıradaki (ilk varılmamış) bacak kalın çizilir
  let next = -1;
  for (let k = 0; k < R.all.length - 1; k++) if (!legDone(k, R)) { next = k; break; }
  for (let k = 0; k < R.all.length - 1; k++) {
    const line = segs ? segs[k] : [[R.all[k].lat, R.all[k].lng], [R.all[k + 1].lat, R.all[k + 1].lng]];
    const done = legDone(k, R);
    L.polyline(line, {
      color: done ? C_DONE : C_TODO, weight: k === next ? 7 : 5, opacity: done ? .6 : .85,
      dashArray: segs ? null : "6 8"
    }).addTo(routeLayer);
  }
}
// OSRM'in tek parça çizgisini durak noktalarından bacaklara böl
function splitGeometry(coords, wps) {
  const idx = [0]; let from = 0;
  for (let w = 1; w < wps.length; w++) {
    const [x, y] = wps[w].location; let bi = from, bd = Infinity;
    for (let i = from; i < coords.length; i++) {
      const d = (coords[i][0] - x) ** 2 + (coords[i][1] - y) ** 2;
      if (d < bd) { bd = d; bi = i; }
    }
    idx.push(bi); from = bi;
  }
  idx[idx.length - 1] = coords.length - 1;
  const segs = [];
  for (let k = 0; k < idx.length - 1; k++) segs.push(coords.slice(idx[k], idx[k + 1] + 1).map(([x, y]) => [y, x]));
  return segs;
}
async function drawRouteLine() {
  // Başlangıç noktası: henüz hiçbir durağa varmadıysan şu anki konumun
  if (!S.route.length) { S.rOrigin = null; }
  else if (me && !S.route.some(id => S.reached[id])) S.rOrigin = { lat: +me.lat.toFixed(5), lng: +me.lng.toFixed(5) };
  else if (!me && !S.route.some(id => S.reached[id])) S.rOrigin = null;
  save("rOrigin");
  paintRoute();
  const R = routePath();
  if (R.all.length < 2) return;
  const my = ++routeReq;
  try {
    const coords = R.all.map(p => `${(+p.lng).toFixed(5)},${(+p.lat).toFixed(5)}`).join(";");
    const r = await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/driving/${coords}?overview=full&geometries=geojson`);
    const j = await r.json();
    if (my !== routeReq || !j.routes || !j.routes[0]) return;
    ROUTE_SEGS = { key: R.key, segs: splitGeometry(j.routes[0].geometry.coordinates, j.waypoints) };
    LEGS = j.routes[0].legs.map(l => ({ m: l.distance, min: Math.round(l.duration / 60) }));
    LEGS_FOR = R.key;
    paintRoute();
    if (current.tab === "route" && !current.detail) refreshCurrent();
  } catch { }
}
// GPS her güncellendiğinde: yürüdüğün izi çiz, durağa 60 m yaklaşınca "vardın" say
function trackRoute() {
  if (!me || !S.route.length || (me.acc && me.acc > 120)) return;
  const last = trail.pts[trail.pts.length - 1];
  if (!last || distM(me, { lat: last[0], lng: last[1] }) > 12) {
    if (trail.d !== today()) trail = { d: today(), pts: [] };
    trail.pts.push([+me.lat.toFixed(5), +me.lng.toFixed(5)]);
    if (trail.pts.length > 3000) trail.pts.shift();
    LS.set("trail", trail); trailLine.setLatLngs(trail.pts);
  }
  for (const id of S.route) {
    if (S.reached[id]) continue;
    const p = byId(id); if (!p) continue;
    if (distM(me, p) <= 60) {
      S.reached[id] = Date.now(); save("reached");
      if (!S.visited[id]) { S.visited[id] = today(); save("visited"); }
      const rest = S.route.filter(x => !S.reached[x]).length;
      toast(`🎉 <b>${esc(p.name)}</b>'a vardın! ${rest ? `Sırada ${rest} durak var.` : "Rotayı bitirdin 👏"}`, 6000);
      if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
      drawMarkers(); paintRoute();
      if (current.tab === "route" && !current.detail) refreshCurrent();
      break;
    }
  }
}
function toggleReached(id) {
  if (S.reached[id]) delete S.reached[id];
  else { S.reached[id] = Date.now(); if (!S.visited[id]) { S.visited[id] = today(); save("visited"); } }
  save("reached"); drawMarkers(); paintRoute(); refreshCurrent();
}

// --- Süreler: yürüyüş ya da toplu taşıma ---
function legInfo(a, b, i, allKey) {
  const base = (LEGS && LEGS_FOR === allKey && LEGS[i]) ? LEGS[i] : { m: distM(a, b) * 1.3, min: walkMin(a, b) };
  if (S.mode === "transit" && base.min > 15) {
    // Ücretsiz toplu taşıma verisi yok: bekleme + aktarma payıyla kaba tahmin, kesin tarifi Google verir
    return { ...base, walkMin: base.min, min: Math.round(10 + base.m / 1000 * 3), transit: true };
  }
  return base;
}
function startDate() {
  const d = new Date();
  if (S.startAt) { const [h, m] = S.startAt.split(":").map(Number); d.setHours(h, m, 0, 0); }
  return d;
}
function gmapsMulti(stops, origin) {
  // Google Maps tek linkte en fazla 9 ara durak kabul ediyor
  const links = []; let o = origin, i = 0;
  while (i < stops.length) {
    const chunk = stops.slice(i, i + 10);
    const dest = chunk[chunk.length - 1], wps = chunk.slice(0, -1);
    let u = `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${dest.lat},${dest.lng}`;
    if (o) u += `&origin=${o.lat},${o.lng}`;
    if (wps.length) u += `&waypoints=${wps.map(p => p.lat + "," + p.lng).join("|")}`;
    links.push(u); o = dest; i += 10;
  }
  return links;
}
const gTransit = (a, b) => `https://www.google.com/maps/dir/?api=1&travelmode=transit${a ? `&origin=${a.lat},${a.lng}` : ""}&destination=${b.lat},${b.lng}`;

function readyHTML() {
  const open = !S.route.length;
  return `<details class="ready" ${open ? "open" : ""}><summary>🗂️ Hazır rotalar <span class="muted">(${window.ROUTES.length})</span></summary>
    <p class="muted" style="margin:4px 0 8px">Yüklerken gezdiğin yerler atlanır. Yüklenen rota yukarıdaki "Rotam"ın yerine geçer.</p>
    ${window.ROUTES.map(r => {
      const left = r.stops.filter(id => byId(id) && !S.visited[id]).length;
      return `<div class="card"><div class="nm">${esc(r.name)}</div><div class="muted">${esc(r.desc)} · ${r.stops.length} durak${left < r.stops.length ? ` · <b>${left}</b> gezilmedi` : ""}</div>
      <div class="btns"><button class="btn small" data-load="${r.id}">Bu rotayı yükle</button></div></div>`;
    }).join("")}</details>`;
}

function renderRoute() {
  const R = routePath(), pts = R.pts;
  let t = startDate().getTime(), walk = 0, ride = 0, visit = 0, dist = 0;
  let html = "";
  if (R.origin && pts.length) html += `<div class="stop"><div class="num" style="background:#2563eb">●</div><div><b>Başlangıç</b> <span class="muted">· ${hm(new Date(t))}</span></div></div>`;
  let nextIdx = pts.findIndex(p => !S.reached[p.id]);
  pts.forEach((p, i) => {
    const prev = R.origin ? R.all[i] : pts[i - 1];
    if (prev) {
      const L1 = legInfo(prev, p, R.origin ? i : i - 1, R.key);
      if (L1.transit) ride += L1.min; else walk += L1.min;
      dist += L1.m; t += L1.min * 60000;
      const done = S.reached[p.id];
      html += `<div class="leg ${done ? "done" : ""}">${L1.transit
        ? `🚇 ~${fmtDur(L1.min)} <span class="muted">(yürüyerek ${fmtDur(L1.walkMin)})</span> <a href="${gTransit(prev, p)}" target="_blank" rel="noopener">Tarif →</a>`
        : `🚶 ${fmtDist(L1.m)} · ~${fmtDur(L1.min)}${S.mode === "walk" && L1.min > 25 ? ` <a href="${gTransit(prev, p)}" target="_blank" rel="noopener">🚇 toplu taşıma</a>` : ""}`}</div>`;
    }
    const arrive = new Date(t);
    visit += p.duration || 20; t += (p.duration || 20) * 60000;
    const st = status(p, arrive), done = S.reached[p.id];
    html += `<div class="stop ${done ? "reached" : ""} ${i === nextIdx ? "next" : ""}"><div class="num">${done ? "✓" : i + 1}</div>
      <div style="flex:1;min-width:0" data-open="${p.id}"><div class="nm" style="font-weight:600">${esc(p.name)}</div>
      <div class="muted">${done ? "Vardın ✅" : `<b>${hm(arrive)}</b> varış · <span class="pill ${st.cls}">${esc(st.text)}</span>`} · ~${p.duration || 20} dk</div></div>
      <button class="mini" data-done="${p.id}" title="Vardım">${done ? "↺" : "✓"}</button><button class="mini" data-up="${i}">▲</button><button class="mini" data-down="${i}">▼</button><button class="mini" data-rm="${p.id}">✕</button></div>`;
  });
  const end = new Date(t);
  const origin = R.origin;
  const visitedIn = S.route.filter(id => S.visited[id] && !S.reached[id]).length;
  const nextP = nextIdx >= 0 ? pts[nextIdx] : null;
  const links = pts.length && S.mode === "walk" ? gmapsMulti(pts.filter(p => !S.reached[p.id]), me || origin) : [];
  const inc = current.incoming ? sharedHTML() : "";
  body.innerHTML = `
    ${inc}
    <h2>🧭 Rotam${S.routeName ? ` <span class="muted" style="font-size:14px;font-weight:500">· ${esc(S.routeName)}</span>` : ""}</h2>
    <div class="seg" id="rMode">
      <button data-mode="walk" class="${S.mode === "walk" ? "on" : ""}">🚶 Yürüyerek</button>
      <button data-mode="transit" class="${S.mode === "transit" ? "on" : ""}">🚇 Toplu taşıma</button>
    </div>
    <div class="row timeRow"><span>🕘 Başlangıç saati</span>
      <input type="time" id="rStart" value="${S.startAt || hm(new Date())}">
      <button class="btn ghost small" id="rNow" ${S.startAt ? "" : "disabled"}>Şimdi</button></div>
    ${pts.length ? `
      <div class="summary"><div><b>${pts.length}</b><span>durak</span></div><div><b>${fmtDist(dist)}</b><span>${ride ? "yol" : "yürüyüş"}</span></div><div><b>${hm(end)}</b><span>bitiş (${fmtDur(walk + ride + visit)})</span></div></div>
      <div class="btns">
        <button class="btn" id="rOpt">✨ ${me ? "Konumuma göre" : "En kısa"} sırala</button>
        ${links.map((u, i) => `<a class="btn ghost" href="${u}" target="_blank" rel="noopener">🗺️ Google Maps${links.length > 1 ? " " + (i + 1) + ". bölüm" : "'te aç"}</a>`).join("")}
        ${S.mode === "transit" && nextP ? `<a class="btn ghost" href="${gTransit(me || origin, nextP)}" target="_blank" rel="noopener">🚇 Sıradaki durağa tarif</a>` : ""}
      </div>
      ${visitedIn ? `<button class="btn ghost" id="rDropV" style="width:100%;margin-bottom:8px">✅ Gezdiğim ${visitedIn} yeri çıkar ve yeniden öner</button>` : ""}
      <button class="btn" id="rShare" style="width:100%;background:#16a34a">📤 Rotamı paylaş</button>
      ${!me ? `<div class="banner info">📍 Konumunu açarsan rota bulunduğun yerden başlar, yürüdükçe vardığın duraklar işaretlenir. <a href="#" id="askLoc2">Aç</a></div>` : ""}
      ${html}
      <div class="legend"><span><i style="background:${C_TODO}"></i>gidilecek</span><span><i style="background:${C_DONE}"></i>gidilen</span><span><i class="dots"></i>yürüdüğün iz</span></div>
      <div class="btns"><button class="btn ghost small" id="rFit">Haritada göster</button><button class="btn danger small" id="rClr">Rotayı temizle</button></div>
      <p class="muted">Bir durağın 60 m yakınına gelince otomatik "vardın" sayılır (✓ ile elle de işaretleyebilirsin). Süreler tahmini${S.mode === "transit" ? "; toplu taşıma süresi kaba tahmindir, kesin tarif için Google Maps'e bak" : ""}.</p>`
    : `<p class="muted">Henüz durak yok. Keşfet listesindeki <b>+</b> ile, Plan sekmesinden ya da aşağıdaki hazır rotalardan biriyle başla.</p>`}
    ${inc ? "" : sharedHTML()}
    ${readyHTML()}
    ${settingsHTML()}`;
  bindShared(); bindSettings();
  body.querySelectorAll("#rMode [data-mode]").forEach(b => b.onclick = () => { S.mode = b.dataset.mode; save("mode"); refreshCurrent(); });
  $("#rStart").onchange = (e) => { S.startAt = e.target.value || ""; save("startAt"); refreshCurrent(); };
  $("#rNow").onclick = () => { S.startAt = ""; save("startAt"); refreshCurrent(); };
  const sh = $("#rShare"); if (sh) sh.onclick = shareRoute;
  body.querySelectorAll("[data-open]").forEach(b => b.onclick = () => openDetail(b.dataset.open));
  body.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { toggleRoute(b.dataset.rm); refreshCurrent(); });
  body.querySelectorAll("[data-done]").forEach(b => b.onclick = () => toggleReached(b.dataset.done));
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= S.route.length) return; [S.route[i], S.route[j]] = [S.route[j], S.route[i]]; routeChanged(); refreshCurrent(); };
  body.querySelectorAll("[data-up]").forEach(b => b.onclick = () => move(+b.dataset.up, -1));
  body.querySelectorAll("[data-down]").forEach(b => b.onclick = () => move(+b.dataset.down, 1));
  body.querySelectorAll("[data-load]").forEach(b => b.onclick = () => {
    const r = window.ROUTES.find(x => x.id === b.dataset.load);
    const all = r.stops.filter(byId), left = all.filter(id => !S.visited[id]);
    if (!left.length) { toast("Bu rotadaki her yeri gezmişsin 👏"); return; }
    setRoute(left, r.name); render(); body.scrollTop = 0;
    toast(`"${esc(r.name)}" yüklendi${left.length < all.length ? ` (${all.length - left.length} gezdiğin yer atlandı)` : ""}. ✨ ile konumuna göre sıralayabilirsin.`);
  });
  const o = $("#rOpt"); if (o) o.onclick = () => { optimizeRemaining(); routeChanged(); refreshCurrent(); toast("Kalan duraklar en kısa yola göre sıralandı."); };
  const dv = $("#rDropV"); if (dv) dv.onclick = () => {
    S.route = S.route.filter(id => !S.visited[id] || S.reached[id]); optimizeRemaining(); routeChanged(); refreshCurrent();
    toast("Gezdiğin yerler çıkarıldı, rota yeniden sıralandı.");
  };
  const f = $("#rFit"); if (f) f.onclick = () => { fitRoute(); setSheet("min"); };
  const c = $("#rClr"); if (c) c.onclick = () => { if (confirm("Rota temizlensin mi?")) { S.route = []; resetProgress(); routeChanged(""); render(); } };
  const a = $("#askLoc2"); if (a) a.onclick = (e) => { e.preventDefault(); startWatch(); };
}
function fitRoute() {
  const pts = S.route.map(byId).filter(Boolean).map(p => [p.lat, p.lng]);
  if (me) pts.push([me.lat, me.lng]);
  if (pts.length) map.fitBounds(pts, { padding: [40, 40] });
}

// ═════════════ Günlük plan ═════════════
let planOpts = Object.assign({ hours: 4, mola: true, cats: [], start: "", skipVisited: true, exclude: [] }, LS.get("planOpts2", {}));
let planResult = null;
function makePlan() {
  const start = me || { lat: 41.0086, lng: 28.9802 };
  const budget = planOpts.hours * 60;
  let t = new Date();
  if (planOpts.start) { const [h, m] = planOpts.start.split(":").map(Number); t.setHours(h, m, 0, 0); }
  let used = 0, pos = start, out = [], sinceMola = 0;
  const ex = new Set(planOpts.exclude);
  let cand = PLACES.filter(p => p.cat !== "mola" && !ex.has(p.id) && !(planOpts.skipVisited && S.visited[p.id]) && (!planOpts.cats.length || planOpts.cats.includes(p.cat)));
  const molas = PLACES.filter(p => p.cat === "mola" && !ex.has(p.id));
  while (true) {
    let best = null, bs = Infinity;
    for (const p of cand) {
      const w = walkMin(pos, p);
      if (w > 40) continue;
      const arrive = new Date(t.getTime() + w * 60000);
      const st = status(p, arrive);
      if (st.cls === "bad") continue;
      if (used + w + (p.duration || 20) > budget) continue;
      const score = w - (p.featured ? 12 : 0) - (st.banner ? 30 : 0) + (st.cls === "warn" ? 15 : 0);
      if (score < bs) { bs = score; best = p; }
    }
    if (!best) break;
    const w = walkMin(pos, best), dur = best.duration || 20;
    out.push({ id: best.id, arrive: new Date(t.getTime() + w * 60000), walk: w });
    used += w + dur; sinceMola += w + dur; t = new Date(t.getTime() + (w + dur) * 60000);
    pos = best; cand = cand.filter(p => p !== best);
    if (planOpts.mola && sinceMola >= 100) {
      const m = molas.filter(x => !out.some(o => o.id === x.id) && status(x, t).cls !== "bad")
        .map(x => [x, walkMin(pos, x)]).filter(([, w2]) => w2 <= 15).sort((a, b) => a[1] - b[1])[0];
      if (m && used + m[1] + m[0].duration <= budget) {
        out.push({ id: m[0].id, arrive: new Date(t.getTime() + m[1] * 60000), walk: m[1] });
        used += m[1] + m[0].duration; t = new Date(t.getTime() + (m[1] + m[0].duration) * 60000); pos = m[0]; sinceMola = 0;
      }
    }
  }
  planResult = { items: out, used, from: me ? "konumundan" : "Sultanahmet'ten (konum kapalı)" };
}
function renderPlan() {
  const cats = Object.entries(CATS).filter(([k]) => k !== "mola" && PLACES.some(p => p.cat === k));
  body.innerHTML = `
    <h2>⏱️ Ne kadar vaktin var?</h2>
    <div class="row"><input type="range" id="pH" min="1" max="10" step="0.5" value="${planOpts.hours}" style="flex:1;accent-color:var(--accent)"><b id="pHv" style="width:70px;text-align:right">${planOpts.hours} saat</b></div>
    <h3>Nereleri görmek istersin?</h3>
    <p class="muted" style="margin:-4px 0 6px">Hiçbirini seçmezsen her türden yer önerilir.</p>
    <div class="cats">${cats.map(([k, c]) => `<label class="catbox ${planOpts.cats.includes(k) ? "on" : ""}"><input type="checkbox" value="${k}" ${planOpts.cats.includes(k) ? "checked" : ""}>${c.icon} ${c.label}</label>`).join("")}</div>
    <div class="row timeRow"><span>🕘 Başlangıç saati</span><input type="time" id="pStart" value="${planOpts.start || hm(new Date())}"><button class="btn ghost small" id="pNow" ${planOpts.start ? "" : "disabled"}>Şimdi</button></div>
    <label class="switch">☕ Araya çay, tatlı, yemek molası eklensin mi? <input type="checkbox" id="pMola" ${planOpts.mola ? "checked" : ""}></label>
    <label class="switch">✅ Gezdiğim yerleri önermesin <input type="checkbox" id="pSkipV" ${planOpts.skipVisited ? "checked" : ""}></label>
    ${planOpts.exclude.length ? `<div class="banner info">🚫 Plandan çıkardığın ${planOpts.exclude.length} yer önerilmiyor. <a href="#" id="pExClr">Hepsini geri al</a></div>` : ""}
    <button class="btn" id="pGo" style="width:100%;margin-top:12px">✨ Planı oluştur</button>
    <div id="pOut"></div>`;
  const sync = () => LS.set("planOpts2", planOpts);
  $("#pH").oninput = (e) => { planOpts.hours = +e.target.value; $("#pHv").textContent = planOpts.hours + " saat"; sync(); };
  body.querySelectorAll(".catbox input").forEach(cb => cb.onchange = () => {
    planOpts.cats = [...body.querySelectorAll(".catbox input:checked")].map(x => x.value);
    cb.parentElement.classList.toggle("on", cb.checked); sync();
  });
  $("#pMola").onchange = (e) => { planOpts.mola = e.target.checked; sync(); };
  $("#pSkipV").onchange = (e) => { planOpts.skipVisited = e.target.checked; sync(); };
  $("#pStart").onchange = (e) => { planOpts.start = e.target.value || ""; sync(); $("#pNow").disabled = !planOpts.start; };
  $("#pNow").onclick = () => { planOpts.start = ""; sync(); $("#pStart").value = hm(new Date()); $("#pNow").disabled = true; };
  const xc = $("#pExClr"); if (xc) xc.onclick = (e) => { e.preventDefault(); planOpts.exclude = []; sync(); if (planResult) makePlan(); renderPlan(); };
  $("#pGo").onclick = () => {
    if (!me) startWatch();
    makePlan(); showPlan();
    setTimeout(() => $("#pOut").scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };
  if (planResult) showPlan();
}
function showPlan() {
  const r = planResult, out = $("#pOut");
  if (!r.items.length) { out.innerHTML = `<p class="muted">Bu sürede yürüme mesafesinde uygun yer bulunamadı. Süreyi artır veya başka türler seç.</p>`; return; }
  out.innerHTML = `
    <h3>Önerilen plan <span class="muted">(${r.from}, ${fmtDur(r.used)})</span></h3>
    ${r.items.map((it, i) => { const p = byId(it.id), c = CATS[p.cat];
      return `<div class="leg">🚶 ~${it.walk} dk</div><div class="stop"><div class="num">${i + 1}</div><div style="flex:1" data-open="${p.id}"><b>${c.icon} ${esc(p.name)}</b><div class="muted">${hm(it.arrive)} varış · ~${p.duration || 20} dk${S.visited[p.id] ? " · ✅ gezdin" : ""}</div></div><button class="mini" data-px="${p.id}" title="Bunu çıkar, yenisini öner">✕</button></div>`; }).join("")}
    <p class="muted">İstemediğin yerin yanındaki ✕'e bas, yerine başka bir yer önereyim.</p>
    <button class="btn" id="pUse" style="width:100%;margin:12px 0">🧭 Bu planı rotam yap</button>`;
  out.querySelectorAll("[data-open]").forEach(b => b.onclick = () => openDetail(b.dataset.open));
  out.querySelectorAll("[data-px]").forEach(b => b.onclick = () => {
    planOpts.exclude.push(b.dataset.px); LS.set("planOpts2", planOpts);
    const st = body.scrollTop; makePlan(); renderPlan(); body.scrollTop = st;
    toast(`${esc(byId(b.dataset.px).name)} çıkarıldı, plan yenilendi.`, 2200);
  });
  $("#pUse").onclick = () => {
    S.startAt = planOpts.start || ""; save("startAt");
    setRoute(r.items.map(i => i.id), "Planım");
    current = { tab: "route", detail: null }; selectTab("route"); render();
  };
}

// ═════════════ Rota paylaşma ═════════════
// Link: ...#r=<base64url(JSON)>  → {n: gönderen, s: [id | {n,a,o,c}]}
const b64e = (str) => btoa(String.fromCharCode(...new TextEncoder().encode(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64d = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));
function shareLink(name) {
  const stops = S.route.map(byId).filter(Boolean).map(p => p.custom
    ? { n: p.name, a: +p.lat.toFixed(5), o: +p.lng.toFixed(5), c: p.cat } : p.id);
  return location.origin + location.pathname + "#r=" + b64e(JSON.stringify({ n: name || "", s: stops }));
}
async function shareRoute() {
  let name = S.myName;
  if (!name) {
    name = (prompt("Adın ne? (Rotayı alan kişi kimden geldiğini görsün)") || "").trim();
    if (name) { S.myName = name; save("myName"); }
  }
  const url = shareLink(name);
  const text = `${name ? name + " sana" : "Sana"} bir İstanbul gezi rotası gönderdi (${S.route.length} durak) 🧭`;
  if (navigator.share) {
    try { await navigator.share({ title: "İstanbul Rotam", text, url }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(text + "\n" + url); toast("Link kopyalandı. WhatsApp'a yapıştırıp gönderebilirsin."); }
  catch { prompt("Bu linki kopyala ve gönder:", url); }
}
function receiveShared() {
  const m = location.hash.match(/^#r=(.+)$/);
  if (!m) return;
  history.replaceState(null, "", location.pathname + location.search);
  let d;
  try { d = JSON.parse(b64d(m[1])); } catch { toast("Paylaşılan rota açılamadı."); return; }
  if (!d || !Array.isArray(d.s) || !d.s.length) return;
  const entry = { id: "r" + Date.now(), from: d.n || "", at: new Date().toISOString(), stops: d.s };
  S.shared.unshift(entry); S.shared = S.shared.slice(0, 20); save("shared");
  current = { tab: "route", detail: null, incoming: entry.id }; selectTab("route"); setSheet("full");
}
// Paylaşılan rotadaki durakları id listesine çevir (arkadaşın kendi eklediği yerler buraya da eklenir)
function resolveStops(stops) {
  const ids = [];
  let added = false;
  for (const s of stops) {
    if (typeof s === "string") { if (byId(s)) ids.push(s); continue; }
    let ex = S.custom.find(c => c.name === s.n && Math.abs(c.lat - s.a) < 1e-4 && Math.abs(c.lng - s.o) < 1e-4);
    if (!ex) {
      ex = { id: "s" + Date.now() + ids.length, name: s.n, cat: CATS[s.c] ? s.c : "custom", lat: s.a, lng: s.o, area: "", history: "Arkadaşının eklediği yer.", duration: 20, hours: "always", hidden: [], tips: [] };
      S.custom.push(ex); added = true;
    }
    ids.push(ex.id);
  }
  if (added) { save("custom"); buildPlaces(); renderChips(); }
  return ids;
}
function loadShared(id) {
  const e = S.shared.find(x => x.id === id); if (!e) return;
  setRoute(resolveStops(e.stops), e.from ? e.from + "'in rotası" : "Paylaşılan rota");
  current = { tab: "route", detail: null }; render();
  toast(`${e.from ? esc(e.from) + "'in rotası" : "Rota"} yüklendi 🧭`);
}
function sharedHTML() {
  if (!S.shared.length) return "";
  return `<h3>📥 Sana gelen rotalar</h3>` + S.shared.map(e => {
    const names = e.stops.map(s => typeof s === "string" ? byId(s)?.name : s.n).filter(Boolean);
    const isNew = current.incoming === e.id;
    return `<div class="card" ${isNew ? 'style="border:2px solid var(--accent);background:#f0fdfa"' : ""}>
      ${isNew ? '<div class="pill ok" style="margin-bottom:6px">Yeni geldi!</div>' : ""}
      <div class="nm">${e.from ? "👤 " + esc(e.from) + "'in rotası" : "Paylaşılan rota"}</div>
      <div class="muted">${names.length} durak: ${esc(names.slice(0, 4).join(", "))}${names.length > 4 ? "…" : ""}</div>
      <div class="btns"><button class="btn small" data-sload="${e.id}">Bu rotayı aç</button><button class="btn ghost small" data-sdel="${e.id}">Sil</button></div></div>`;
  }).join("");
}
function bindShared() {
  body.querySelectorAll("[data-sload]").forEach(b => b.onclick = () => loadShared(b.dataset.sload));
  body.querySelectorAll("[data-sdel]").forEach(b => b.onclick = () => { S.shared = S.shared.filter(x => x.id !== b.dataset.sdel); save("shared"); render(); });
}

// ═════════════ Gezerken ayarları (Rota sekmesinin altında) ═════════════
function settingsHTML() {
  return `<h3>⚙️ Gezerken</h3>
    <label class="switch"><span>🔔 Yakına gelince uyar (200 m)</span><input type="checkbox" id="sAl" ${S.alerts ? "checked" : ""}></label>
    <label class="switch"><span>🔆 Ekranı açık tut</span><input type="checkbox" id="sWk" ${S.wake ? "checked" : ""}></label>`;
}
function bindSettings() {
  const a = $("#sAl"); if (!a) return;
  a.onchange = async (e) => {
    S.alerts = e.target.checked; save("alerts");
    if (S.alerts) {
      startWatch();
      if ("Notification" in window && Notification.permission === "default") { try { await Notification.requestPermission(); } catch { } }
      toast("Bir yerin 200 m yakınına gelince haber veririm (uygulama açıkken).");
    }
  };
  $("#sWk").onchange = (e) => { S.wake = e.target.checked; save("wake"); setWake(S.wake); };
}

// ═════════════ Yeni yer ekle ═════════════
let picking = false, draft = null;
$("#btnAdd").onclick = () => { draft = { lat: null, lng: null }; current = { tab: "add", detail: null }; setSheet("full"); render(); };
function renderAdd() {
  body.innerHTML = `
    <button class="back" id="aBack">← Vazgeç</button>
    <h2>➕ Yeni yer ekle</h2>
    <p class="muted">Instagram'da yeni bir yer gördün mü? Buraya ekle, haritada ve rotalarda çıksın.</p>
    <input type="text" id="aName" placeholder="Yerin adı (ör. Zal Mahmud Paşa Camii)" value="${esc(draft.name || "")}">
    <div style="margin:8px 0"><select id="aCat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}" ${(draft.cat || "custom") === k ? "selected" : ""}>${c.icon} ${c.label}</option>`).join("")}</select></div>
    <textarea id="aText" placeholder="Açıklama / Instagram'daki yazıyı buraya yapıştır">${esc(draft.history || "")}</textarea>
    <input type="text" id="aWho" placeholder="Kaynak (ör. @hesapadi), isteğe bağlı" style="margin-top:8px" value="${esc(draft.who || "")}">
    <h3>📍 Konum</h3>
    <div class="banner ${draft.lat ? "info" : "warn"}">${draft.lat ? `Seçildi: ${draft.lat.toFixed(5)}, ${draft.lng.toFixed(5)}` : "Henüz konum seçilmedi."}</div>
    <div class="btns">
      <button class="btn ghost" id="aPick">🗺️ Haritadan seç</button>
      <button class="btn ghost" id="aMe">📍 Şu an buradayım</button>
      <button class="btn ghost" id="aSearch">🔎 Adından bul</button>
    </div>
    <div id="aResults"></div>
    <button class="btn" id="aSave" style="width:100%;margin-top:8px">Kaydet</button>`;
  const keep = () => { draft.name = $("#aName").value; draft.cat = $("#aCat").value; draft.history = $("#aText").value; draft.who = $("#aWho").value; };
  $("#aBack").onclick = () => { stopPick(); current = { tab: "list", detail: null }; selectTab("list"); setSheet("peek"); render(); };
  $("#aPick").onclick = () => { keep(); picking = true; document.body.classList.add("picking"); setSheet("min"); toast("Haritada yerin üstüne dokun.", 4000); };
  $("#aMe").onclick = () => { keep(); if (!me) { startWatch(); toast("Konum alınıyor, birkaç saniye sonra tekrar bas."); return; } setDraftPos(me.lat, me.lng); };
  $("#aSearch").onclick = async () => {
    keep(); if (!draft.name) { toast("Önce adını yaz."); return; }
    const box = $("#aResults"); box.innerHTML = '<p class="muted">Aranıyor…</p>';
    try {
      const j = await fetch(`https://photon.komoot.io/api/?limit=6&lat=41.01&lon=28.97&bbox=28.4,40.8,29.6,41.35&q=${encodeURIComponent(draft.name)}`).then(r => r.json());
      const res = (j.features || []).map(f => ({ name: f.properties.name || "?", where: [f.properties.district, f.properties.city || f.properties.county].filter(Boolean).join(", "), lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0] }));
      if (!res.length) { box.innerHTML = '<p class="muted">Bulunamadı. Haritadan seç.</p>'; return; }
      box.innerHTML = '<p class="muted">Hangisi? (doğru değilse haritadan seç)</p>' + res.map((r, i) => `<button class="btn ghost small" style="width:100%;justify-content:flex-start;margin:3px 0" data-r="${i}">📍 ${esc(r.name)} <span class="muted">${esc(r.where)}</span></button>`).join("");
      box.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { const r = res[+b.dataset.r]; setDraftPos(r.lat, r.lng); });
    } catch { box.innerHTML = '<p class="muted">Arama yapılamadı.</p>'; }
  };
  $("#aSave").onclick = () => {
    keep();
    if (!draft.name.trim()) { toast("Ad gerekli."); return; }
    if (!draft.lat) { toast("Konum seç."); return; }
    const p = { id: "c" + Date.now(), name: draft.name.trim(), cat: draft.cat, lat: draft.lat, lng: draft.lng, area: "", history: draft.history.trim(), duration: 20, hours: draft.cat === "cami" ? "mosque" : "always", hidden: [], tips: [] };
    if (draft.who.trim()) p.src = { who: draft.who.trim(), text: draft.history.trim().slice(0, 160) };
    S.custom.push(p); save("custom"); stopPick(); buildPlaces(); renderChips(); drawMarkers();
    toast("Eklendi ⭐"); openDetail(p.id);
  };
}
function setDraftPos(lat, lng) {
  draft.lat = lat; draft.lng = lng;
  if (pickMarker) pickMarker.setLatLng([lat, lng]); else pickMarker = L.marker([lat, lng]).addTo(map);
  map.setView([lat, lng], 17); setSheet("full"); render();
}
function stopPick() { picking = false; document.body.classList.remove("picking"); if (pickMarker) { pickMarker.remove(); pickMarker = null; } }
map.on("click", (e) => { if (picking) { picking = false; document.body.classList.remove("picking"); setDraftPos(e.latlng.lat, e.latlng.lng); } });

// ═════════════ Başlat ═════════════
receiveShared();
renderChips(); drawMarkers(); updateBadges(); render(); drawRouteLine(); labelZoom();
window.addEventListener("hashchange", () => { if (location.hash.startsWith("#r=")) { receiveShared(); render(); } });
loadPrayer();
if (S.alerts) startWatch();
else if (navigator.permissions) navigator.permissions.query({ name: "geolocation" }).then(r => { if (r.state === "granted") startWatch(); }).catch(() => { });
if (S.wake) setWake(true);
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => { });
})();
