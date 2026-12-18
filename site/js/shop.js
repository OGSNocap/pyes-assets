/* PYÈS · boutique (panier, atelier, commande, suivi, saisons, assistant)
   ============================================================
   RÉGLAGES : le seul endroit à modifier.
   ============================================================ */
const PYES = {
  boutique: location.origin,          // 'https://jmsaha-mk.myshopify.com' : à activer à l'ouverture (paiements + envoi de la photo branchés)
  whatsapp: null,          // aucun numéro dans le code public (règle PYÈS)
  whatsappAffiche: null,  // le numéro n'est jamais affiché : WhatsApp seulement pour les urgences
  email: 'pyes.contact@gmail.com',
  delai: 'environ 2 à 5 semaines',   // Printify : 10 à 30 jours de transport vers les DOM + fabrication ; à confirmer avec la commande test
  delaiJours: 35,          // délai maximum en jours : sert aux dates « commande avant le… » ; à ajuster après la commande test
  instagram: 'https://www.instagram.com/ti_pyes/',
  tiktok: null,
  analytics: null          // ex. { src: 'https://plausible.io/js/script.js', domain: 'pyes.gp' }
};

const FORMATS = {
  petit: { nom: 'Petit', pieces: 110, taille: 'env. 27 × 22 cm', pour: 'parfait pour les enfants', prix: 34.90, vue: [8, 6], print: [3150, 2550] },
  moyen: { nom: 'Moyen', pieces: 520, taille: 'env. 53 × 43 cm', pour: 'à faire en famille', prix: 49.90, vue: [12, 9], print: [6300, 5100] },
  grand: { nom: 'Grand', pieces: 1014, taille: 'env. 74 × 49 cm', pour: 'pour les plus patients', prix: 74.90, vue: [16, 12], print: [8700, 5768] }
};

/* Variantes Shopify (produit « Puzzle photo personnalisé », relié à Printify) */
const VARIANTES = {
  petit: { paysage: 68863170412850, portrait: 68874232463666 },
  moyen: { paysage: 68863170445618, portrait: 68874232496434 },
  grand: { paysage: 68863170478386, portrait: 68874232529202 }
};
const FICHES = { paysage: 'puzzle-photo-personnalise', portrait: 'puzzle-photo-personnalise-en-hauteur' };

/* Territoires. Créole seulement là où la tournure est sûre ; sinon, français. */
const TERRI = {
  gp: { nom: 'Guadeloupe', de: 'de la Guadeloupe', en: 'en Guadeloupe', pour: 'Pour toute la Guadeloupe.', cp: /^971\d\d$/, img: 'gpe', nick: 'Karukera', hello: 'Bienvenue en Guadeloupe', salut: 'Bonjou', doudou: 'ton doudou', ville: 'Ex. Le Gosier', code: '971', apt: 'PTP', video: 'gpe',
        close: 'Des Saintes à la Désirade, chaque photo a une histoire. Mets-la en pièces, puis reconstruis-la en famille.' },
  mq: { nom: 'Martinique', de: 'de la Martinique', en: 'en Martinique', pour: 'Pour toute la Martinique.', cp: /^972\d\d$/, img: 'mtq', nick: 'Madinina', hello: 'Bienvenue en Martinique', salut: 'Bonjou', doudou: 'ton doudou', ville: 'Ex. Le Lamentin', code: '972', apt: 'FDF', video: 'mtq',
        close: 'De la Pelée aux Salines, chaque photo a une histoire. Mets-la en pièces, puis reconstruis-la en famille.' },
  gf: { nom: 'Guyane', de: 'de la Guyane', en: 'en Guyane', pour: 'Pour toute la Guyane.', cp: /^973\d\d$/, img: 'guy', nick: 'Lagwiyann', hello: 'Bienvenue en Guyane', salut: 'Bonjour', doudou: 'ton amour', ville: 'Ex. Cayenne', code: '973', apt: 'CAY', video: 'guy',
        close: 'Du Maroni à l\'Oyapock, chaque photo a une histoire. Mets-la en pièces, puis reconstruis-la en famille.' },
  re: { nom: 'La Réunion', de: 'de La Réunion', en: 'à La Réunion', pour: 'Pour toute La Réunion.', cp: /^974\d\d$/, img: 're', nick: 'L\'île intense', hello: 'Bienvenue à La Réunion', salut: 'Bonzour', doudou: 'ton amour', ville: 'Ex. Saint-Denis', code: '974', apt: 'RUN', video: 're',
        close: 'Du piton de la Fournaise au lagon de l\'Ouest, chaque photo a une histoire. Mets-la en pièces, puis reconstruis-la en famille.' },
  mf: { nom: 'Saint-Martin', en: 'à Saint-Martin', cp: /^97150$/, liste: false },
  bl: { nom: 'Saint-Barthélemy', en: 'à Saint-Barthélemy', cp: /^97133$/, liste: false }
};
const LISTE = ['gp', 'mq', 'gf', 're'];

/* Drapeaux (3:2) */
function star(cx, cy, r, fill) {
  const p = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .4 : r; p.push((cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2)); }
  return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
}
const FLAGS = {
  gp: '<rect width="30" height="10" fill="#DA121A"/><rect y="10" width="30" height="10" fill="#008000"/>' + star(15, 10.4, 5.2, '#FCDD09'),
  mq: '<rect width="30" height="10" fill="#00A650"/><rect y="10" width="30" height="10" fill="#231F1E"/><polygon points="0,0 13,10 0,20" fill="#EF1923"/>',
  gf: '<polygon points="0,0 30,0 0,20" fill="#00923F"/><polygon points="30,0 30,20 0,20" fill="#FDE021"/>' + star(15, 10.4, 4.6, '#E81E25'),
  re: '<rect width="30" height="20" fill="#1C3F94"/><g fill="#FCD116"><polygon points="15,11 11.2,0 12.8,0"/><polygon points="15,11 13.9,0 16.1,0"/><polygon points="15,11 17.2,0 18.8,0"/><polygon points="15,11 6.5,0 8.4,0"/><polygon points="15,11 21.6,0 23.5,0"/></g><polygon points="15,10 7,20 23,20" fill="#E2231A"/>',
  mf: '<rect width="30" height="20" fill="#fff"/>', bl: '<rect width="30" height="20" fill="#fff"/>'
};
const flag = (c, w = 30) => `<svg class="flag" viewBox="0 0 30 20" width="${w}" height="${w * 2 / 3}" aria-hidden="true">${FLAGS[c]}</svg>`;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const euro = (n) => n.toFixed(2).replace('.', ',') + ' €';
const fois = (total, n) => { const c = Math.round(total * 100), r = Math.floor(c / n), p = c - (n - 1) * r; return p === r ? `${n} × ${euro(r / 100)}` : `${euro(p / 100)} puis ${n - 1} × ${euro(r / 100)}`; };
const store = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Saisons : le site change de message tout seul ---------- */
function paques(y) { // calcul grégorien (Meeus)
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
}
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
function dimanche(y, m, rang) { // rang > 0 : n-ième dimanche ; -1 : dernier
  if (rang > 0) { const d = new Date(y, m, 1); return addD(d, (7 - d.getDay()) % 7 + 7 * (rang - 1)); }
  const d = new Date(y, m + 1, 0); return addD(d, -d.getDay());
}
const jourMois = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
function saison(now, t) {
  const y = now.getFullYear(), d = new Date(y, now.getMonth(), now.getDate()), between = (a, b) => d >= a && d <= b;
  const noel = new Date(y, 11, 25), cendres = addD(paques(y), -46), valentin = new Date(y, 1, 14);
  const meres = dimanche(y, 4, -1), peres = dimanche(y, 5, 3);
  const T = TERRI[t] || TERRI.gp;
  if (between(new Date(y, 10, 15), new Date(y, 11, 24))) {
    const tard = (noel - d) / 864e5 < 35; // délai de fabrication + transport vers les DOM
    return { id: 'noel', pill: tard ? 'Noël · fabriqué à la commande' : 'Noël approche · fabriqué à la commande', h: 'Pour Noël, un souvenir <em>à reconstruire</em> ensemble.',
      p: tard ? `Chaque puzzle est fabriqué à la commande, en ${PYES.delai}. Pour le 25, c'est serré : glisse un mot dans la carte et offre-le pour la nouvelle année.` : `Chaque puzzle est fabriqué à la commande, en ${PYES.delai}. Pour l'avoir à Noël, commande dès maintenant.` };
  }
  if (d >= new Date(y, 11, 25) || d <= new Date(y, 0, 6)) return { id: 'nouvel-an', pill: 'Bonne année !', h: 'Une nouvelle année, <em>les souvenirs</em> de la dernière.', p: 'Les photos des fêtes dorment dans ton téléphone. Fais-en un puzzle à monter en famille, le dimanche après le repas.' };
  if (between(addD(valentin, -PYES.delaiJours - 21), addD(valentin, -PYES.delaiJours))) return { id: 'valentin', pill: `Saint-Valentin · commande avant le ${jourMois(addD(valentin, -PYES.delaiJours))}`, h: `Pour ${T.doudou}, <em>votre plus belle photo</em>.`, p: `Votre première photo ensemble, ce voyage dont vous parlez encore. Fabriqué à la commande : pour l'avoir le 14, commande avant le ${jourMois(addD(valentin, -PYES.delaiJours))}.` };
  if (t !== 're' && between(new Date(y, 0, 7), cendres)) return { id: 'carnaval', pill: 'Saison du carnaval', h: 'Le carnaval, <em>en mille pièces</em>.', p: 'Ton groupe, les costumes, les défilés du dimanche : garde la plus belle photo de la saison en puzzle.' };
  if (between(addD(meres, -PYES.delaiJours - 28), addD(meres, -PYES.delaiJours))) return { id: 'fete-des-meres', pill: `Fête des mères · commande avant le ${jourMois(addD(meres, -PYES.delaiJours))}`, h: 'Pour maman, <em>toute la famille</em> sur une photo.', p: `Ses enfants et petits-enfants réunis sur une seule image. Fabriqué à la commande : pour le ${jourMois(meres)}, commande avant le ${jourMois(addD(meres, -PYES.delaiJours))}.` };
  if (between(addD(peres, -PYES.delaiJours - 28), addD(peres, -PYES.delaiJours))) return { id: 'fete-des-peres', pill: `Fête des pères · commande avant le ${jourMois(addD(peres, -PYES.delaiJours))}`, h: 'Pour papa, <em>une photo qui compte</em>.', p: `La pêche du dimanche, le match, les enfants sur ses épaules. Fabriqué à la commande : pour le ${jourMois(peres)}, commande avant le ${jourMois(addD(peres, -PYES.delaiJours))}.` };
  if (between(new Date(y, 6, 1), new Date(y, 7, 25))) return { id: 'vacances', pill: 'Grandes vacances', h: 'Les grandes vacances, <em>pièce par pièce</em>.', p: 'La famille revenue au pays, la plage, les pique-niques : garde la photo de l\'été en puzzle.' };
  if (between(new Date(y, 7, 26), new Date(y, 8, 20))) return { id: 'rentree', pill: 'C\'est la rentrée', h: 'Pour la rentrée, <em>la photo de l\'été</em>.', p: 'Un puzzle à faire en famille les soirs de semaine, avec les souvenirs des vacances.' };
  return { id: 'toute-annee', pill: 'Anniversaire, mariage, naissance', h: 'Le cadeau qui fait parler <em>toute la famille</em>.', p: 'Un souvenir de chez nous, en pièces, à reconstruire ensemble. Chaque puzzle est fabriqué à partir de ta photo.' };
}
function applySaison() {
  const q = new URLSearchParams(location.search), forced = q.get('date');
  const now = forced && /^\d{4}-\d\d-\d\d$/.test(forced) ? new Date(forced + 'T12:00:00') : new Date();
  const s = saison(now, terri);
  document.documentElement.dataset.saison = s.id;
  $$('[data-saison=pill]').forEach((el) => { el.textContent = s.pill; });
  $$('[data-saison=h]').forEach((el) => { el.innerHTML = s.h; });
  $$('[data-saison=p]').forEach((el) => { el.textContent = s.p; });
}

/* ---------- Territoire ---------- */
let terri = store.get('pyes-terri', 'gp');
if (typeof terri !== 'string' || !Object.hasOwn(TERRI, terri) || TERRI[terri].liste === false) terri = 'gp';
function setTerri(c) {
  if (!LISTE.includes(c)) return;
  terri = c; store.set('pyes-terri', c); applyTerri();
}
function applyTerri() {
  const t = TERRI[terri];
  document.documentElement.dataset.island = terri;
  $$('[data-flag]').forEach((el) => { el.innerHTML = flag(terri, Number(el.dataset.flag) || 24); });
  $$('[data-terri-nom]').forEach((el) => { el.textContent = t.nom; });
  $$('[data-t]').forEach((el) => { const v = t[el.dataset.t]; if (v != null) el.textContent = v; });
  $$('[data-t-img]').forEach((el) => { el.src = `${window.PYES_BASE||''}img/${t.img}-${el.dataset.tImg}.webp`; });
  $$('[data-t-ph]').forEach((el) => { el.placeholder = t[el.dataset.tPh]; });
  $$('.ff[data-f]').forEach((el) => { el.innerHTML = flag(el.dataset.f, 34); });
  $$('.terri__list button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.c === terri)));
  applySaison();
  if (window.PYES_preview) window.PYES_preview(false);
}
function terriPicker() {
  const root = $('.terri'); if (!root) return;
  const btn = $('.chip', root), list = $('.terri__list', root);
  list.innerHTML = LISTE.map((c) => `<button type="button" role="menuitemradio" data-c="${c}">${flag(c, 28)}<span>${TERRI[c].nom}</span></button>`).join('');
  const close = () => { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => {
    if (window.PYES_globe) { window.PYES_globe(); return; } // accueil : on retourne sur le globe
    const o = list.hidden; list.hidden = !o; btn.setAttribute('aria-expanded', String(o)); if (o) $('button', list).focus();
  });
  $$('button', list).forEach((b) => b.addEventListener('click', () => { setTerri(b.dataset.c); close(); btn.focus(); }));
  document.addEventListener('click', (e) => { if (!root.contains(e.target)) close(); });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); btn.focus(); } });
}

/* ---------- En-tête ---------- */
function header() {
  const head = $('.top'), btn = $('.menu-btn'); if (!head || !btn) return;
  const close = () => { head.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Ouvrir le menu'); };
  btn.addEventListener('click', () => {
    const open = !head.classList.contains('is-open');
    head.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  $$('.nav a').forEach((a) => a.addEventListener('click', close));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && head.classList.contains('is-open')) { close(); btn.focus(); } });
}

/* ---------- Panier ---------- */
let cart = store.get('pyes-panier', []);
if (!Array.isArray(cart)) cart = [];
cart = cart.filter((it) => it && typeof it.format === 'string' && Object.hasOwn(FORMATS, it.format) && Number.isInteger(it.qte) && it.qte >= 1 && it.qte <= 9 && (it.orientation === 'portrait' || it.orientation === 'paysage') && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(it.mini || ''));
const saveCart = () => { store.set('pyes-panier', cart); renderCart(); };
const cartTotal = () => cart.reduce((s, it) => s + (FORMATS[it.format]?.prix || 0) * it.qte, 0);
const cartCount = () => cart.reduce((s, it) => s + it.qte, 0);
function renderCart() {
  $$('[data-panier-nb]').forEach((el) => { const n = cartCount(); el.textContent = n; el.hidden = n === 0; });
  $$('[data-panier-total]').forEach((el) => { el.textContent = euro(cartTotal()); });
  const go = $('#panier-commander'); if (go) go.setAttribute('aria-disabled', String(!cart.length));
  const list = $('#panier-liste'); if (!list) return;
  list.innerHTML = !cart.length ? '<p class="vide">Ton panier est vide. Ajoute ta photo dans l\'atelier pour créer ton puzzle.</p>' : cart.map((it, i) => {
    const f = FORMATS[it.format];
    return `<div class="ligne"><img src="${it.mini}" alt="" width="72" height="72">
      <div class="ligne__t"><b>Puzzle ${f.nom} · ${f.pieces} pièces</b><span>${it.orientation === 'portrait' ? 'En hauteur' : 'En largeur'}</span>
        <div class="qte"><button type="button" data-moins="${i}" aria-label="Retirer un exemplaire">−</button><span>${it.qte}</span><button type="button" data-plus="${i}" aria-label="Ajouter un exemplaire">+</button></div></div>
      <div class="ligne__p"><b>${euro(f.prix * it.qte)}</b><button type="button" class="suppr" data-suppr="${i}">Retirer</button></div></div>`;
  }).join('');
}
function cartDrawer() {
  if (PYES.boutique) { $$('[data-ouvrir-panier]').forEach((b) => b.addEventListener('click', () => { location.href = '/cart'; })); fetch('/cart.js').then((r) => r.json()).then((c) => { $$('[data-panier-nb]').forEach((el) => { el.textContent = c.item_count; el.hidden = !c.item_count; }); }).catch(() => {}); window.openCart = () => { location.href = '/cart'; }; return; }
  const d = $('#panier'); if (!d) return;
  let back = null;
  const open = () => { back = document.activeElement; d.hidden = false; document.body.style.overflow = 'hidden'; $('.x', d).focus(); };
  const close = () => { d.hidden = true; document.body.style.overflow = ''; back && back.focus && back.focus(); };
  $$('[data-ouvrir-panier]').forEach((b) => b.addEventListener('click', open));
  $('.x', d).addEventListener('click', close);
  $('.panier__fond', d).addEventListener('click', close);
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  d.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.plus != null) { cart[+t.dataset.plus].qte = Math.min(9, cart[+t.dataset.plus].qte + 1); saveCart(); }
    if (t.dataset.moins != null) { const it = cart[+t.dataset.moins]; it.qte > 1 ? it.qte-- : cart.splice(+t.dataset.moins, 1); saveCart(); }
    if (t.dataset.suppr != null) { cart.splice(+t.dataset.suppr, 1); saveCart(); }
  });
  $('#panier-commander')?.addEventListener('click', (e) => { if (!cart.length) e.preventDefault(); });
  window.openCart = open;
}

/* ---------- Atelier ---------- */
function edge(x, y, dx, dy, L, sgn) {
  if (!sgn) return `L${x + dx * L} ${y + dy * L}`;
  const nx = dy, ny = -dx, h = .26 * sgn, P = (t, s) => `${(x + dx * L * t + nx * L * s).toFixed(1)} ${(y + dy * L * t + ny * L * s).toFixed(1)}`;
  return `L${P(.36, 0)}C${P(.44, 0)} ${P(.28, h)} ${P(.5, h)}C${P(.72, h)} ${P(.56, 0)} ${P(.64, 0)}L${P(1, 0)}`;
}
function pieces(cols, rows, W, H, seed) {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const v = [...Array(rows)].map(() => [...Array(cols - 1)].map(() => rnd() < .5 ? 1 : -1)), h = [...Array(rows - 1)].map(() => [...Array(cols)].map(() => rnd() < .5 ? 1 : -1));
  const w = W / cols, hh = H / rows, out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * w, y = r * hh;
    out.push({ x, y, w, h: hh, d: `M${x} ${y}` + edge(x, y, 1, 0, w, r ? -h[r - 1][c] : 0) + edge(x + w, y, 0, 1, hh, c < cols - 1 ? v[r][c] : 0) + edge(x + w, y + hh, -1, 0, w, r < rows - 1 ? h[r][c] : 0) + edge(x, y + hh, 0, -1, hh, c ? -v[r][c - 1] : 0) + 'Z' });
  }
  return out;
}
function studio() {
  const form = $('#atelier-form'); if (!form) return;
  const svg = $('#prev-svg'), box = $('.prev'), file = $('#photo'), drop = $('.drop');
  let photo = null, qte = 1, crop = { x: .5, y: .5, z: 1 };
  let dims = { W: 600, H: 450 };
  const draw = (animate) => {
    const f = FORMATS[form.format.value], portrait = form.orientation.value === 'portrait';
    const [a, b] = f.vue, cols = portrait ? b : a, rows = portrait ? a : b, r = f.print[1] / f.print[0], W = portrait ? Math.round(600 * r) : 600, H = portrait ? 600 : Math.round(600 * r);
    box.classList.toggle('is-portrait', portrait); svg.style.aspectRatio = `${W}/${H}`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const ps = pieces(cols, rows, W, H, 7), src = photo ? photo.url : `${window.PYES_BASE||''}img/${TERRI[terri].img}-hero.webp`;
    dims = { W, H };
    svg.innerHTML = `<defs><g id="art"><image id="art-img" href="${src}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/></g>${ps.map((p, i) => `<clipPath id="c${i}"><path d="${p.d}"/></clipPath>`).join('')}</defs>` +
      ps.map((p, i) => `<g class="pc"><g clip-path="url(#c${i})"><use href="#art"/></g><path d="${p.d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="${cols > 12 ? 1 : 1.4}"/></g>`).join('');
    place();
    if (animate && !reduce) $$('.pc', svg).forEach((g, i) => {
      const p = ps[i]; g.style.transformOrigin = `${p.x + p.w / 2}px ${p.y + p.h / 2}px`;
      g.animate([{ transform: `translate(${(Math.random() - .5) * 500}px,${(Math.random() - .5) * 340}px) rotate(${(Math.random() - .5) * 70}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 700 + Math.random() * 400, delay: 80 + i * (1100 / ps.length), easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' });
    });
    $('#prev-note').textContent = photo ? `${f.nom} · ${f.pieces} pièces · ${f.taille}. Le découpage réel compte ${f.pieces} pièces.` : `Exemple avec un paysage. Ajoute ta photo pour voir ton puzzle.`;
    $('#atelier-prix').textContent = euro(f.prix * qte);
    const fo = $('#atelier-fois'); if (fo) fo.textContent = `ou en 4 fois avec PayPal : ${fois(f.prix * qte, 4)}, selon éligibilité. Attention ! Un crédit coûte de l'argent et doit être remboursé.`;
    if (photo) quality();
  };
  window.PYES_preview = draw;
  function place() {
    const im = $('#art-img', svg); if (!im || !photo) return;
    const { W, H } = dims, s = Math.max(W / photo.w, H / photo.h) * crop.z, w = photo.w * s, h = photo.h * s;
    im.setAttribute('preserveAspectRatio', 'none');
    im.setAttribute('width', w.toFixed(1)); im.setAttribute('height', h.toFixed(1));
    im.setAttribute('x', ((W - w) * crop.x).toFixed(1)); im.setAttribute('y', ((H - h) * crop.y).toFixed(1));
  }
  let drag = null;
  svg.addEventListener('pointerdown', (e) => { if (!photo) return; drag = { x: e.clientX, y: e.clientY, cx: crop.x, cy: crop.y }; svg.setPointerCapture(e.pointerId); svg.classList.add('is-drag'); });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const r = svg.getBoundingClientRect(), k = dims.W / r.width, { W, H } = dims, s = Math.max(W / photo.w, H / photo.h) * crop.z;
    const ox = W - photo.w * s, oy = H - photo.h * s;
    if (ox < -1) crop.x = Math.min(1, Math.max(0, drag.cx + (e.clientX - drag.x) * k / ox));
    if (oy < -1) crop.y = Math.min(1, Math.max(0, drag.cy + (e.clientY - drag.y) * k / oy));
    place();
  });
  const end = () => { drag = null; svg.classList.remove('is-drag'); };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  const zoom = $('#zoom');
  zoom?.addEventListener('input', () => { crop.z = Number(zoom.value); place(); });
  $('#recentrer')?.addEventListener('click', () => { crop = { x: .5, y: .5, z: 1 }; if (zoom) zoom.value = 1; place(); });
  const quality = () => {
    const f = FORMATS[form.format.value], m = Math.min(photo.w, photo.h), need = f.pieces >= 1000 ? 2600 : f.pieces >= 500 ? 2000 : 1200, el = $('#photo-qualite');
    el.textContent = m >= need ? 'Bonne définition : ta photo convient à ce format.' : `Ta photo est un peu petite pour ${f.pieces} pièces (${photo.w} × ${photo.h} px). Le rendu risque d'être flou : choisis un format plus petit ou une photo plus grande.`;
    el.classList.toggle('tip--warn', m < need);
  };
  const load = (f) => {
    const err = $('#photo-err');
    if (!f || !/^image\/(jpeg|png|webp)$/.test(f.type)) { err.textContent = f && /hei[cf]/i.test(f.type + f.name) ? 'Photo iPhone (HEIC) : choisis-la depuis « Photos » plutôt que « Fichiers », elle sera convertie en JPG.' : 'Choisis une photo JPG ou PNG.'; return; }
    if (f.size > 30 * 1024 * 1024) { err.textContent = 'Cette image dépasse 30 Mo.'; return; }
    err.textContent = '';
    if (photo) URL.revokeObjectURL(photo.url);
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'), s = 160 / Math.max(im.width, im.height);
      c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      photo = { url, w: im.naturalWidth, h: im.naturalHeight, mini: c.toDataURL('image/jpeg', .7), nom: f.name };
      $('#drop-txt').innerHTML = `<b>Photo ajoutée</b><small>${esc(f.name)} · touche pour changer</small>`;
      if (im.naturalHeight > im.naturalWidth) form.orientation.value = 'portrait';
      crop = { x: .5, y: .5, z: 1 }; const z = $('#zoom'); if (z) z.value = 1; $('#cadrage').hidden = false;
      draw(true);
    };
    im.onerror = () => { err.textContent = 'Impossible de lire cette image. Essaie une photo JPG ou PNG.'; };
    im.src = url;
  };
  file.addEventListener('change', () => load(file.files[0]));
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => load(e.dataTransfer.files[0]));
  form.addEventListener('change', (e) => { if (e.target.name === 'format' || e.target.name === 'orientation') draw(true); });
  const out = $('#qte-val');
  $$('[data-qte]').forEach((b) => b.addEventListener('click', () => { qte = Math.max(1, Math.min(9, qte + Number(b.dataset.qte))); out.textContent = qte; draw(false); }));
  $$('[data-pick]').forEach((b) => b.addEventListener('click', () => { form.format.value = b.dataset.pick; draw(true); }));
  /* Rend la photo telle que cadrée (zoom + position), au format exact d'impression, puis l'ajoute au panier Shopify. */
  const rendu = () => new Promise((ok, ko) => {
    const f = FORMATS[form.format.value], portrait = form.orientation.value === 'portrait';
    const [pw, ph] = portrait ? [f.print[1], f.print[0]] : f.print;
    const s0 = Math.max(pw / photo.w, ph / photo.h) * crop.z;          // échelle « impression »
    const natW = pw / s0, natH = ph / s0;                               // zone visible, en pixels de la photo
    let outW = Math.min(pw, Math.round(natW)), outH = Math.round(outW * ph / pw); // jamais plus grand que la photo d'origine
    const MAX = 16e6; if (outW * outH > MAX) { const r = Math.sqrt(MAX / (outW * outH)); outW = Math.floor(outW * r); outH = Math.floor(outH * r); }
    const sx = (photo.w - natW) * crop.x, sy = (photo.h - natH) * crop.y;
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'); c.width = outW; c.height = outH;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, outW, outH);
      g.drawImage(im, sx, sy, natW, natH, 0, 0, outW, outH);
      c.toBlob((b) => b ? ok(b) : ko(new Error('rendu')), 'image/jpeg', 0.92);
    };
    im.onerror = ko; im.src = photo.url;
  });
  let envoi = false;
  const envoyer = async () => {
    if (envoi) return; envoi = true;
    const btn = form.querySelector('[type=submit]'), st = $('#atelier-statut'), txt = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Envoi de ta photo…'; }
    if (st) st.textContent = 'Envoi de ta photo en haute définition, quelques secondes…';
    try {
      const o = form.orientation.value === 'portrait' ? 'portrait' : 'paysage', blob = await rendu();
      const fd = new FormData();
      fd.append('id', VARIANTES[form.format.value][o]);
      fd.append('quantity', qte);
      fd.append('properties[Photo]', new File([blob], 'pyes-' + Date.now().toString(36) + '.jpg', { type: 'image/jpeg' }));
      fd.append('properties[Photo d\'origine]', photo.nom);
      fd.append('properties[_cadrage]', JSON.stringify({ x: +crop.x.toFixed(4), y: +crop.y.toFixed(4), z: +crop.z.toFixed(3), w: photo.w, h: photo.h }));
      const r = await fetch('/cart/add.js', { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('cart ' + r.status);
      location.href = '/cart';
    } catch (err) {
      envoi = false; if (btn) { btn.disabled = false; btn.innerHTML = txt; }
      if (st) st.textContent = 'L\'envoi n\'a pas marché. Vérifie ta connexion et réessaie.';
    }
  };
  draw(false);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!photo) { $('#photo-err').textContent = 'Ajoute d\'abord ta photo : c\'est elle qui sera imprimée.'; file.focus(); return; }
    if (PYES.boutique) { envoyer(); return; } // la photo cadrée part avec l'article du panier
    cart.push({ id: 'p' + Date.now().toString(36), format: form.format.value, orientation: form.orientation.value, qte, mini: photo.mini, fichier: photo.nom, cadrage: { ...crop } });
    saveCart();
    $('#atelier-statut').textContent = 'Ajouté à ton panier.';
    window.openCart && window.openCart();
  });
}

/* ---------- Commande ---------- */
function checkout() {
  const form = $('#paiement'); if (!form) return;
  const sel = form.territoire;
  sel.innerHTML = '<option value="">Choisir…</option>' + Object.entries(TERRI).map(([c, t]) => `<option value="${c}">${t.nom}</option>`).join('');
  sel.value = terri;
  const fl = $('#terri-flag'), showFlag = () => { fl.innerHTML = LISTE.includes(sel.value) ? flag(sel.value, 30) : ''; }; showFlag();
  sel.addEventListener('change', showFlag);
  const recap = $('#recap');
  if (!cart.length) { recap.innerHTML = '<p class="vide">Ton panier est vide. <a class="inline" href="index.html#creer">Créer un puzzle</a></p>'; $('#payer').disabled = true; }
  else recap.innerHTML = cart.map((it) => { const f = FORMATS[it.format]; return `<div class="ligne ligne--sm"><img src="${it.mini}" alt="" width="56" height="56"><div class="ligne__t"><b>${f.nom} · ${f.pieces} pièces</b><span>Quantité : ${it.qte}</span></div><div class="ligne__p"><b>${euro(f.prix * it.qte)}</b></div></div>`; }).join('');
  $('#payer-montant').textContent = euro(cartTotal());
  const tot = cartTotal(), part = (n) => euro(Math.ceil(tot / n * 100) / 100);
  $('#pay-3x').textContent = `${fois(tot, 3)}, selon éligibilité`; $('#pay-4x').textContent = `${fois(tot, 4)}, selon éligibilité`;
  const rules = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Indique une adresse e-mail valide : c\'est là que tu recevras ton numéro de suivi.',
    tel: (v) => /^(\+\d{2,3}|0)\d{9}$/.test(v.replace(/[\s.-]/g, '')) ? '' : 'Indique un numéro de téléphone valide (le transporteur peut t\'appeler).',
    prenom: (v) => v.trim().length >= 2 ? '' : 'Indique ton prénom.',
    nom: (v) => v.trim().length >= 2 ? '' : 'Indique ton nom.',
    territoire: (v) => v ? '' : 'Choisis ton territoire.',
    adresse: (v) => v.trim().length >= 5 ? '' : 'Indique ton adresse (numéro et rue, ou lieu-dit).',
    cp: (v) => { const t = TERRI[sel.value]; if (!/^\d{5}$/.test(v)) return 'Le code postal a 5 chiffres.'; if (t && !t.cp.test(v)) return `Ce code postal ne correspond pas à ${t.nom}.`; return ''; },
    ville: (v) => v.trim().length >= 2 ? '' : 'Indique ta commune.',
    cgv: () => form.cgv.checked ? '' : 'Accepte les conditions de vente pour continuer.'
  };
  const check = (n) => {
    const el = form[n], msg = rules[n](el.value || ''), field = el.closest('.field, .check'), err = $('#err-' + n);
    if (err) err.textContent = msg;
    field?.classList.toggle('is-invalid', !!msg); el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };
  Object.keys(rules).forEach((n) => {
    form[n].addEventListener('blur', () => { if (form[n].value || n === 'cgv') check(n); });
    form[n].addEventListener(n === 'cgv' || n === 'territoire' ? 'change' : 'input', () => {
      if (form[n].getAttribute('aria-invalid') === 'true') check(n);
      const left = Object.keys(rules).filter((k) => form[k].getAttribute('aria-invalid') === 'true').length, g = $('#paiement-err');
      if (g.textContent) g.textContent = left ? 'Il reste ' + (left > 1 ? left + ' champs à corriger.' : 'un champ à corriger.') : '';
    });
  });
  sel.addEventListener('change', () => { if (form.cp.value) check('cp'); });
  const started = Date.now();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.site_web.value || Date.now() - started < 3000 || !cart.length) return; // anti-robot : champ piège + délai minimum
    const bad = Object.keys(rules).filter((n) => !check(n));
    if (bad.length) { $('#paiement-err').textContent = 'Il reste ' + (bad.length > 1 ? bad.length + ' champs à corriger.' : 'un champ à corriger.'); form[bad[0]].focus(); return; }
    $('#paiement-err').textContent = '';
    if (PYES.boutique) {
      // La photo est déposée sur la fiche produit Shopify (outil de personnalisation Printify),
      // qui l'envoie directement à l'imprimeur. On ouvre donc la fiche avec le bon format déjà choisi.
      const it = cart[0];
      const o = it.orientation === 'portrait' ? 'portrait' : 'paysage';
      location.href = PYES.boutique + '/products/' + FICHES[o] + '?variant=' + VARIANTES[it.format][o] + '&ref=site';
      return;
    }
    const num = 'PY-' + Math.floor(10000 + Math.random() * 89999);
    const cmd = { num, email: form.email.value.trim(), prenom: form.prenom.value.trim(), territoire: sel.value, total: cartTotal(), paiement: (form.querySelector('input[name=paiement]:checked') || {}).value || 'carte', articles: cart.map(({ mini, ...r }) => r), date: new Date().toISOString(), compte: form.compte.checked };
    store.set('pyes-derniere', cmd);
    const hist0 = store.get('pyes-commandes', []), hist = Array.isArray(hist0) ? hist0 : []; hist.unshift(cmd); store.set('pyes-commandes', hist.slice(0, 10));
    cart = []; store.set('pyes-panier', cart);
    location.href = 'merci.html';
  });
}
function merci() {
  const box = $('#merci'); if (!box) return;
  const c = store.get('pyes-derniere');
  if (!c) { box.innerHTML = '<h1>Aucune commande récente</h1><p>Rien à afficher sur cet appareil. <a class="inline" href="suivi.html">Suivre une commande</a></p>'; return; }
  $('#m-num').textContent = c.num; $('#m-prenom').textContent = c.prenom; $('#m-email').textContent = c.email;
  $('#m-total').textContent = euro(c.total); $('#m-terri').textContent = TERRI[c.territoire]?.nom || ''; $('#m-delai').textContent = PYES.delai;
  const P = { carte: 'Carte bancaire', paypal: 'PayPal', '3x': 'En 3 fois', '4x': 'En 4 fois' }; const mp = $('#m-pay'); if (mp) mp.textContent = P[c.paiement] || 'Carte bancaire';
}
function suivi() {
  const form = $('#suivi-form'); if (!form) return;
  const out = $('#suivi-res'), steps = ['Commande reçue', 'Photo vérifiée', 'En fabrication', 'Expédiée', 'Livrée'];
  const show = (c) => {
    const etape = 0; // aucun avancement inventé : l'étape réelle arrive par l'e-mail d'expédition (Shopify)
    out.innerHTML = `<div class="track"><p><b>Commande ${esc(c.num)}</b> · ${esc(TERRI[c.territoire]?.nom || '')}</p>
      <ol class="track__steps">${steps.map((s, i) => `<li class="${i <= etape ? 'is-done' : ''}${i === etape ? ' is-now' : ''}"><span>${s}</span>${i === 3 ? `<em>${i <= etape ? 'Numéro de suivi envoyé par e-mail' : 'Le numéro de suivi t\'est envoyé par e-mail'}</em>` : ''}</li>`).join('')}</ol></div>`;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (PYES.boutique) { location.href = PYES.boutique + '/account'; return; } // le vrai suivi : espace client Shopify
    const num = form.num.value.trim().toUpperCase(), email = form.email.value.trim().toLowerCase(), errN = $('#err-num'), errE = $('#err-email-s');
    errN.textContent = /^PY-\d{5}$/.test(num) ? '' : 'Le numéro ressemble à PY-12345 (dans ton e-mail de confirmation).';
    errE.textContent = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Indique l\'e-mail utilisé pour la commande.';
    if (errN.textContent || errE.textContent) return;
    const l0 = store.get('pyes-commandes', []), c = (Array.isArray(l0) ? l0 : []).find((x) => x && x.num === num && typeof x.email === 'string' && x.email.toLowerCase() === email);
    out.innerHTML = c ? '' : '<p class="track__none">Aucune commande trouvée avec ces informations. Vérifie le numéro dans ton e-mail de confirmation, ou écris-nous.</p>';
    if (c) show(c);
  });
  const last = store.get('pyes-derniere'); if (last) { form.num.value = last.num; form.email.value = last.email; }
}

/* ---------- Réglages affichés ---------- */
function bindConfig() {
  $$('[data-delai]').forEach((el) => { el.textContent = PYES.delai; });
  $$('[data-wa]').forEach((el) => { if (PYES.whatsapp) el.href = 'https://wa.me/' + PYES.whatsapp; else el.remove(); });
  $$('[data-social]').forEach((el) => { const u = PYES[el.dataset.social]; if (u) el.href = u; else el.closest('li')?.remove(); });
  $$('[data-demo]').forEach((el) => { el.hidden = !!PYES.boutique; });
  $$('[data-annee]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

/* ---------- Cookies ---------- */
function consent(show = true) {
  const box = $('#cookies'); if (!box) return;
  const choice = store.get('pyes-cookies');
  const load = () => { if (!PYES.analytics || $('#pyes-analytics')) return; const s = document.createElement('script'); s.id = 'pyes-analytics'; s.defer = true; s.src = PYES.analytics.src; s.dataset.domain = PYES.analytics.domain; document.head.appendChild(s); };
  if (!PYES.analytics) { box.remove(); $$('[data-gerer-cookies]').forEach((b) => b.closest('li')?.remove()); return; } // aucun traceur, donc aucune bannière
  if (choice === 'oui') load(); else if (!choice && show) box.classList.add('is-open');
  if (box.dataset.bound) return; box.dataset.bound = '1';
  $('[data-cookies="oui"]', box).addEventListener('click', () => { store.set('pyes-cookies', 'oui'); box.classList.remove('is-open'); load(); });
  $('[data-cookies="non"]', box).addEventListener('click', () => { store.set('pyes-cookies', 'non'); box.classList.remove('is-open'); });
  $$('[data-gerer-cookies]').forEach((b) => b.addEventListener('click', () => { box.classList.add('is-open'); $('button', box).focus(); }));
}
window.PYES_consent = consent;

/* ---------- Ti Pyès, l'assistant ---------- */
function assistant() {
  const root = $('#ti-pyes'); if (!root) return;
  const btn = $('.kb__btn', root), panel = $('.kb__panel', root), log = $('.kb__log', root), qs = $('.kb__qs', root);
  const A = {
    prix: () => `Petit (110 pièces) : ${euro(FORMATS.petit.prix)}. Moyen (520 pièces) : ${euro(FORMATS.moyen.prix)}. Grand (1014 pièces) : ${euro(FORMATS.grand.prix)}. Livraison incluse ${TERRI[terri].en}.`,
    delai: () => `Compte ${PYES.delai} entre ta commande et la livraison. Tu reçois ton numéro de suivi par e-mail dès l'expédition.`,
    livraison: () => 'On livre en Guadeloupe, en Martinique, en Guyane, à La Réunion, à Saint-Martin et à Saint-Barthélemy. La livraison est comprise dans le prix.',
    photo: () => 'Une photo nette, prise de jour, en taille originale (pas une capture d\'écran). L\'atelier te prévient si elle est trop petite pour le format choisi.',
    paiement: () => 'Par carte bancaire ou PayPal, et en 4 fois avec PayPal selon ton éligibilité (attention ! un crédit coûte de l\'argent et doit être remboursé). Le paiement se fait sur une page sécurisée : ta carte n\'est jamais transmise à PYÈS.',
    probleme: () => 'Colis abîmé, mal imprimé ou pas arrivé ? Écris-nous à pyes.contact@gmail.com dans les 30 jours suivant la livraison, avec ton numéro de commande et une photo. On le refait ou on te rembourse, sans renvoyer le colis.',
    suivi: () => 'Tu reçois un e-mail avec le numéro de suivi dès que ton colis part. Tu peux aussi le retrouver sur la page « Suivre ma commande ».'
  };
  const say = (t, who = 'bot') => { const p = document.createElement('p'); p.className = 'bub bub--' + who; p.textContent = t; log.appendChild(p); log.scrollTop = log.scrollHeight; };
  let greeted = false;
  const toggle = (open) => {
    panel.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    if (open && !greeted) { greeted = true; say(TERRI[terri].salut + ' ! Je suis Ti Pyès. Choisis une question, ou écris directement à l\'équipe.'); }
    if (open) $('button', qs).focus(); else btn.focus();
  };
  btn.addEventListener('click', () => toggle(panel.hidden));
  let st; addEventListener('scroll', () => { if (innerWidth > 700 || !panel.hidden) return; root.classList.add('is-away'); clearTimeout(st); st = setTimeout(() => root.classList.remove('is-away'), 900); }, { passive: true });
  $('.x', root).addEventListener('click', () => toggle(false));
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
  $$('button[data-q]', qs).forEach((b) => b.addEventListener('click', () => { say(b.textContent, 'me'); setTimeout(() => say(A[b.dataset.q]()), 200); }));
}

window.PYES_TERRI = TERRI; window.PYES_setTerri = setTerri; window.PYES_flag = flag; window.PYES_getTerri = () => terri;
const boot = () => {
  bindConfig(); terriPicker(); header(); cartDrawer(); renderCart(); studio(); applyTerri(); checkout(); merci(); suivi(); assistant();
  if (!document.body.classList.contains('locked')) consent();
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
