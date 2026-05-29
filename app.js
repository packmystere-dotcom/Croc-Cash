// ─── BASE DE DONNÉES (IndexedDB) ─────────────────────────────────────────────
const DB_NAME = 'croccash', DB_VERSION = 1
let db

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = e => {
      const d = e.target.result
      if (!d.objectStoreNames.contains('config')) d.createObjectStore('config', { keyPath: 'cle' })
      if (!d.objectStoreNames.contains('caissiers')) d.createObjectStore('caissiers', { keyPath: 'id', autoIncrement: true })
      if (!d.objectStoreNames.contains('categories')) d.createObjectStore('categories', { keyPath: 'id', autoIncrement: true })
      if (!d.objectStoreNames.contains('produits')) d.createObjectStore('produits', { keyPath: 'id', autoIncrement: true })
      if (!d.objectStoreNames.contains('ventes')) { const s = d.createObjectStore('ventes', { keyPath: 'id', autoIncrement: true }); s.createIndex('date', 'date') }
      if (!d.objectStoreNames.contains('vente_lignes')) { const s = d.createObjectStore('vente_lignes', { keyPath: 'id', autoIncrement: true }); s.createIndex('vente_id', 'vente_id') }
    }
    req.onsuccess = e => { db = e.target.result; resolve(db) }
    req.onerror = () => reject(req.error)
  })
}

function tx(stores, mode = 'readonly') {
  return db.transaction(stores, mode)
}

function getAll(store) {
  return new Promise((res, rej) => {
    const r = tx(store).objectStore(store).getAll()
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  })
}

function put(store, data) {
  return new Promise((res, rej) => {
    const r = tx(store, 'readwrite').objectStore(store).put(data)
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  })
}

function add(store, data) {
  return new Promise((res, rej) => {
    const r = tx(store, 'readwrite').objectStore(store).add(data)
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  })
}

function getByIndex(store, index, val) {
  return new Promise((res, rej) => {
    const r = tx(store).objectStore(store).index(index).getAll(val)
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  })
}

// ─── SEED DONNÉES ────────────────────────────────────────────────────────────
const CATS_ANIMAUX = ['Croquettes Chien','Croquettes Chat','Pâtées & Humide','Colliers & Laisses','GPS & Repérage','Sonnailles & Cloches','Protection Chien']
const CAT_EMOJI = { 'Croquettes Chien':'🦴','Croquettes Chat':'🐱','Pâtées & Humide':'🍖','Colliers & Laisses':'🪢','GPS & Repérage':'📡','Sonnailles & Cloches':'🔔','Protection Chien':'🦺','T-Shirts & Sweats':'👕','Pantalons & Vestes':'🧥','Accessoires Vestim.':'🧢','Chaussures & Guêtres':'👟','Sacs & Bagagerie':'🎒','Optique & Thermique':'🔭','Caméras & Surveillance':'📷','Produits Sangliers':'🐗','Armes & Accessoires':'🎯' }

const SEED_CAISSIERS = [
  { id:1, code:'001', nom:'Admin', password:'admin123', role:'admin' },
  { id:2, code:'002', nom:'Marie', password:'marie123', role:'caissier' },
  { id:3, code:'003', nom:'Thomas', password:'thomas123', role:'caissier' },
]

const SEED_CATS = [
  {id:1,nom:'Croquettes Chien',icone:'🦴'},{id:2,nom:'Croquettes Chat',icone:'🐱'},{id:3,nom:'Pâtées & Humide',icone:'🍖'},
  {id:4,nom:'Colliers & Laisses',icone:'🪢'},{id:5,nom:'GPS & Repérage',icone:'📡'},{id:6,nom:'Sonnailles & Cloches',icone:'🔔'},
  {id:7,nom:'Protection Chien',icone:'🦺'},{id:8,nom:'T-Shirts & Sweats',icone:'👕'},{id:9,nom:'Pantalons & Vestes',icone:'🧥'},
  {id:10,nom:'Accessoires Vestim.',icone:'🧢'},{id:11,nom:'Chaussures & Guêtres',icone:'👟'},{id:12,nom:'Sacs & Bagagerie',icone:'🎒'},
  {id:13,nom:'Optique & Thermique',icone:'🔭'},{id:14,nom:'Caméras & Surveillance',icone:'📷'},{id:15,nom:'Produits Sangliers',icone:'🐗'},{id:16,nom:'Armes & Accessoires',icone:'🎯'}
]

const SEED_PRODS = [
  {id:1,nom:'BONMASCOTA Daily',prix:23.50,stock:50,seuil:5,cat_id:1,icone:'🦴'},
  {id:2,nom:'BONMASCOTA Plus',prix:33.60,stock:50,seuil:5,cat_id:1,icone:'🦴'},
  {id:3,nom:'BONMASCOTA Energy',prix:35.90,stock:50,seuil:5,cat_id:1,icone:'⚡'},
  {id:4,nom:'BONMASCOTA Extrem',prix:37.90,stock:50,seuil:5,cat_id:1,icone:'💪'},
  {id:5,nom:'BONMASCOTA Junior',prix:44.90,stock:50,seuil:5,cat_id:1,icone:'🐶'},
  {id:6,nom:'BONMASCOTA Saumon & Riz',prix:35.90,stock:50,seuil:5,cat_id:1,icone:'🐟'},
  {id:7,nom:'AMITY Adult',prix:19.90,stock:30,seuil:5,cat_id:1,icone:'🦴'},
  {id:8,nom:'AMITY Endurance',prix:25.90,stock:30,seuil:5,cat_id:1,icone:'🏃'},
  {id:9,nom:'AMITY Marathon',prix:29.50,stock:30,seuil:5,cat_id:1,icone:'🏅'},
  {id:10,nom:'PASKIDOG Super',prix:21.90,stock:30,seuil:5,cat_id:1,icone:'🐕'},
  {id:11,nom:'PASKIDOG ENERCROCK',prix:26.20,stock:30,seuil:5,cat_id:1,icone:'⚡'},
  {id:12,nom:'Marine Elite',prix:48.90,stock:20,seuil:5,cat_id:1,icone:'🐟'},
  {id:13,nom:'BONMASCOTA Complet Cat',prix:23.00,stock:50,seuil:5,cat_id:2,icone:'🐱'},
  {id:14,nom:'Patee Chiens poulet',prix:1.29,stock:100,seuil:10,cat_id:3,icone:'🍗'},
  {id:15,nom:'Patee Chiens boeuf',prix:1.29,stock:100,seuil:10,cat_id:3,icone:'🥩'},
  {id:16,nom:'Patee Chats poulet',prix:0.99,stock:100,seuil:10,cat_id:3,icone:'🍗'},
  {id:17,nom:'Patee Chats saumon',prix:0.99,stock:100,seuil:10,cat_id:3,icone:'🐟'},
  {id:18,nom:'Collier BIOTHANE BETA',prix:10.60,stock:20,seuil:5,cat_id:4,icone:'🪢'},
  {id:19,nom:'Laisse plate nylon 120cm',prix:9.30,stock:20,seuil:5,cat_id:4,icone:'🐕'},
  {id:20,nom:'Longe tubulaire 5m BIOTHANE',prix:48.10,stock:10,seuil:3,cat_id:4,icone:'🐕'},
  {id:21,nom:'Longe tubulaire 10m BIOTHANE',prix:92.00,stock:5,seuil:2,cat_id:4,icone:'🐕'},
  {id:22,nom:'Mousqueton simple',prix:4.20,stock:30,seuil:5,cat_id:4,icone:'🔗'},
  {id:23,nom:'Baudrier CANICROSS RAIDLIGHT',prix:55.00,stock:10,seuil:3,cat_id:4,icone:'🏃'},
  {id:24,nom:'Pack GPS GARMIN Alpha 300',prix:1099.99,stock:3,seuil:1,cat_id:5,icone:'📡'},
  {id:25,nom:'Collier GARMIN TT25',prix:399.99,stock:5,seuil:2,cat_id:5,icone:'📡'},
  {id:26,nom:'Collier DOGTRA Pathfinder2',prix:565.00,stock:3,seuil:1,cat_id:5,icone:'📡'},
  {id:27,nom:'Collier anti fugue DOGTRA GPS',prix:250.00,stock:5,seuil:2,cat_id:5,icone:'📡'},
  {id:28,nom:'Sonnaillon DABAN',prix:10.00,stock:15,seuil:3,cat_id:6,icone:'🔔'},
  {id:29,nom:'Sonnaille Overejas Serie A',prix:22.00,stock:10,seuil:3,cat_id:6,icone:'🔔'},
  {id:30,nom:'Gilet CANIHUNT Protect Pro',prix:209.00,stock:5,seuil:2,cat_id:7,icone:'🦺'},
  {id:31,nom:'Gilet CANIHUNT Dog Armor V3',prix:199.00,stock:5,seuil:2,cat_id:7,icone:'🦺'},
  {id:32,nom:'T-Shirt Rose fluo L&L',prix:29.00,stock:15,seuil:3,cat_id:8,icone:'👕'},
  {id:33,nom:'Sweat Rose Fluo L&L',prix:66.90,stock:10,seuil:3,cat_id:8,icone:'👕'},
  {id:34,nom:'Polaire Rose Fluo L&L',prix:69.90,stock:10,seuil:3,cat_id:8,icone:'🧥'},
  {id:35,nom:'T-shirt Ground Sanglier',prix:26.95,stock:10,seuil:3,cat_id:8,icone:'👕'},
  {id:36,nom:'T-shirt Branded Cerf',prix:26.95,stock:10,seuil:3,cat_id:8,icone:'👕'},
  {id:37,nom:'Pantalon HART Armotion XHP',prix:129.00,stock:8,seuil:2,cat_id:9,icone:'👖'},
  {id:38,nom:'Pantalon HART Egur-T',prix:99.95,stock:8,seuil:2,cat_id:9,icone:'👖'},
  {id:39,nom:'Veste HART Armotion SPORT',prix:235.00,stock:5,seuil:2,cat_id:9,icone:'🧥'},
  {id:40,nom:'Veste HART Egur-S',prix:73.00,stock:8,seuil:2,cat_id:9,icone:'🧥'},
  {id:41,nom:'Gilet HART Udana-V',prix:59.95,stock:8,seuil:2,cat_id:9,icone:'🦺'},
  {id:42,nom:'Casquette HART',prix:29.75,stock:10,seuil:3,cat_id:10,icone:'🧢'},
  {id:43,nom:'Casquette Mesh-C',prix:19.00,stock:15,seuil:3,cat_id:10,icone:'🧢'},
  {id:44,nom:'Gants Ural-GC',prix:28.25,stock:10,seuil:3,cat_id:10,icone:'🧤'},
  {id:45,nom:'Chaussettes Tanatex',prix:16.95,stock:15,seuil:3,cat_id:10,icone:'🧦'},
  {id:46,nom:'Chaussures HART Norden ATL',prix:126.00,stock:5,seuil:2,cat_id:11,icone:'👟'},
  {id:47,nom:'Chaussures HART ROBSON',prix:109.00,stock:5,seuil:2,cat_id:11,icone:'👟'},
  {id:48,nom:'Guetres HART ARMOTION EVO',prix:59.75,stock:8,seuil:2,cat_id:11,icone:'🥾'},
  {id:49,nom:'Sac HART Strone 50L',prix:96.00,stock:5,seuil:2,cat_id:12,icone:'🎒'},
  {id:50,nom:'Sac HART Kragg 40',prix:139.95,stock:5,seuil:2,cat_id:12,icone:'🎒'},
  {id:51,nom:'Housse carabine Softcase',prix:99.95,stock:3,seuil:1,cat_id:12,icone:'🎿'},
  {id:52,nom:'JUMELLES ELEMENT OPTIC HD',prix:499.99,stock:3,seuil:1,cat_id:13,icone:'🔭'},
  {id:53,nom:'HIKMICRO Monoculaire Lynx S',prix:499.00,stock:2,seuil:1,cat_id:13,icone:'🔭'},
  {id:54,nom:'HIKMICRO Thunder CLIP-ON',prix:3099.00,stock:1,seuil:1,cat_id:13,icone:'🔭'},
  {id:55,nom:'Lunette HAWKE 1-8x24',prix:399.00,stock:3,seuil:1,cat_id:13,icone:'🔭'},
  {id:56,nom:'Camera SHOTKAM GEN 4',prix:799.00,stock:2,seuil:1,cat_id:14,icone:'📷'},
  {id:57,nom:'Camera SPYPOINT Flex-M',prix:125.00,stock:5,seuil:2,cat_id:14,icone:'📷'},
  {id:58,nom:'Goudron BLACKFIRE',prix:7.80,stock:20,seuil:5,cat_id:15,icone:'🧴'},
  {id:59,nom:'SCROFIX VITEX 20kg',prix:27.30,stock:10,seuil:3,cat_id:15,icone:'🐗'},
  {id:60,nom:'SCROLIQ VITEX 6 bouteilles',prix:47.00,stock:5,seuil:2,cat_id:15,icone:'🧴'},
]

async function seedIfEmpty() {
  const existing = await getAll('caissiers')
  if (existing.length > 0) return
  for (const c of SEED_CAISSIERS) await put('caissiers', c)
  for (const c of SEED_CATS) await put('categories', c)
  for (const p of SEED_PRODS) await put('produits', p)
  await put('config', { cle: 'nom_magasin', valeur: "Croc'Cash" })
  console.log('Seed OK')
}

// ─── STATE ────────────────────────────────────────────────────────────────────
const S = {
  user: null, magasin: 'Tarbes',
  produits: [], categories: [],
  cart: [], discount: 0, payMode: 'cash',
  activeCat: 'Tous', searchQ: '',
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
async function init() {
  await openDB()
  await seedIfEmpty()
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(console.error)
  }
  showPage('login')
}

// ─── ROUTER ───────────────────────────────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'))
  document.getElementById('page-' + id).classList.add('active')
}

function showTab(tab) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'))
  document.querySelectorAll('.bnav-btn').forEach(b => b.classList.remove('active'))
  document.getElementById('tab-' + tab).classList.add('active')
  document.querySelector(`.bnav-btn[data-tab="${tab}"]`)?.classList.add('active')
  closePanier()
  if (tab === 'caisse') loadCaisse()
  if (tab === 'stock') loadStock()
  if (tab === 'histo') loadHisto()
  if (tab === 'stats') loadStats()
  if (tab === 'cloture') loadCloture()
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function toast(msg, type = 'success') {
  const el = document.createElement('div')
  el.className = `toast ${type}`
  el.innerHTML = `<i class="ti ti-${type==='success'?'check':type==='error'?'x':'alert-triangle'}"></i>${msg}`
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 3000)
}

// ─── MAGASIN ──────────────────────────────────────────────────────────────────
function selectShop(nom) {
  S.magasin = nom
  document.getElementById('shop-tarbes').className = 'shop-btn' + (nom==='Tarbes'?' active':'')
  document.getElementById('shop-sauvagnon').className = 'shop-btn' + (nom==='Sauvagnon'?' active':'')
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
async function doLogin() {
  const code = document.getElementById('lc').value.trim()
  const pass = document.getElementById('lp').value.trim()
  const err = document.getElementById('lerr')
  err.textContent = ''
  if (!code || !pass) { err.textContent = 'Remplissez les deux champs'; return }
  const caissiers = await getAll('caissiers')
  const user = caissiers.find(c => c.code === code && c.password === pass)
  if (user) {
    S.user = user
    document.getElementById('top-user').textContent = user.nom
    document.getElementById('top-shop').textContent = S.magasin
    showPage('app')
    showTab('caisse')
    checkAlertes()
  } else {
    err.textContent = 'Identifiants incorrects'
  }
}

document.getElementById('lp').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin() })

function doLogout() {
  S.user = null; S.cart = []; S.discount = 0
  document.getElementById('lc').value = ''
  document.getElementById('lp').value = ''
  showPage('login')
}

// ─── CAISSE ───────────────────────────────────────────────────────────────────
async function loadCaisse() {
  S.produits = await getAll('produits')
  S.categories = await getAll('categories')
  S.activeCat = 'Tous'; S.searchQ = ''
  renderCats(); renderProducts()
}

function renderCats() {
  const allCats = ['Tous', ...S.categories.map(c => c.nom)]
  const cats = S.magasin === 'Tarbes' ? allCats.filter(c => c === 'Tous' || CATS_ANIMAUX.includes(c)) : allCats
  const alertes = {}
  S.produits.forEach(p => { if (p.stock > 0 && p.stock <= p.seuil) alertes[p.cat_nom] = (alertes[p.cat_nom]||0)+1 })
  document.getElementById('cats-scroll').innerHTML = cats.map(c => {
    const cat = S.categories.find(x => x.nom === c)
    const hasAlert = c !== 'Tous' && alertes[c] > 0
    return `<button class="cat-chip${c===S.activeCat?' active':''}" onclick="setCat('${c.replace(/'/g,"\\'")}')">
      ${CAT_EMOJI[c]||''} ${c}${hasAlert?' 🟠':''}
    </button>`
  }).join('')
}

function setCat(cat) {
  S.activeCat = cat; S.searchQ = ''
  document.getElementById('search-inp').value = ''
  document.getElementById('search-clr').style.display = 'none'
  renderCats(); renderProducts()
}

function onSearch(val) {
  S.searchQ = val
  document.getElementById('search-clr').style.display = val ? 'block' : 'none'
  renderProducts()
}

function clearSearch() {
  S.searchQ = ''
  document.getElementById('search-inp').value = ''
  document.getElementById('search-clr').style.display = 'none'
  renderProducts()
}

function getFiltered() {
  const q = S.searchQ.toLowerCase().trim()
  return S.produits.filter(p => {
    const cat = S.categories.find(c => c.id === p.cat_id)
    p.cat_nom = cat?.nom || ''
    const matchMag = S.magasin === 'Sauvagnon' || CATS_ANIMAUX.includes(p.cat_nom)
    const matchCat = S.activeCat === 'Tous' || p.cat_nom === S.activeCat
    const matchQ = !q || p.nom.toLowerCase().includes(q)
    return matchMag && matchCat && matchQ && p.stock > 0
  })
}

function renderProducts() {
  const filtered = getFiltered()
  const scroll = document.getElementById('prod-scroll')
  if (!filtered.length) {
    scroll.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--t3);padding:50px;text-align:center"><i class="ti ti-search-off" style="font-size:36px;opacity:.2"></i><span style="font-size:13px">Aucun produit</span></div>`
    return
  }
  if (S.activeCat === 'Tous' && !S.searchQ) {
    const groups = {}
    filtered.forEach(p => { if (!groups[p.cat_nom]) groups[p.cat_nom]=[]; groups[p.cat_nom].push(p) })
    scroll.innerHTML = Object.entries(groups).map(([cat, prods]) => {
      const alertes = prods.filter(p => p.stock <= p.seuil).length
      return `<div class="cat-section">
        <div class="cat-section-title">
          <span>${CAT_EMOJI[cat]||'📦'}</span><span>${cat}</span>
          <span class="ct-count">${prods.length}</span>
          ${alertes ? `<span class="ct-alert">⚠ ${alertes}</span>` : ''}
        </div>
        <div class="prod-grid">${prods.map(prodCard).join('')}</div>
      </div>`
    }).join('')
  } else {
    scroll.innerHTML = `<div class="prod-grid">${filtered.map(prodCard).join('')}</div>`
  }
}

function prodCard(p) {
  const low = p.stock > 0 && p.stock <= p.seuil
  return `<div class="prod-card${low?' low':''}" onclick="addToCart(${p.id}, this)">
    <div class="prod-dot${low?' low':''}"></div>
    <div class="prod-icon">${p.icone||'📦'}</div>
    <div class="prod-name">${p.nom}</div>
    <div class="prod-price">${p.prix.toFixed(2)} €</div>
    <div class="prod-stock${low?' low':''}">${low?`⚠ ${p.stock} rest.`:`Stock : ${p.stock}`}</div>
  </div>`
}

// ─── PANIER ───────────────────────────────────────────────────────────────────
function addToCart(id, el) {
  const prod = S.produits.find(p => p.id === id)
  if (!prod || prod.stock === 0) return
  const ex = S.cart.find(c => c.id === id)
  if (ex) { if (ex.qty >= prod.stock) { toast('Stock max atteint', 'warn'); return }; ex.qty++ }
  else S.cart.push({ id: prod.id, nom: prod.nom, prix: prod.prix, qty: 1, icone: prod.icone||'📦' })
  renderPanier()
  // Flash
  if (el) { el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 250) }
  // Bip
  playBeep(440, 60)
}

function removeFromCart(id) { S.cart = S.cart.filter(c => c.id !== id); renderPanier() }

function changeQty(id, d) {
  const item = S.cart.find(c => c.id === id)
  const prod = S.produits.find(p => p.id === id)
  if (!item) return
  item.qty += d
  if (item.qty <= 0) return removeFromCart(id)
  if (item.qty > prod.stock) { item.qty = prod.stock; toast('Stock max', 'warn') }
  renderPanier()
}

function clearCart() { S.cart = []; S.discount = 0; document.querySelectorAll('.disc-btn').forEach(b=>b.classList.remove('on')); renderPanier() }

function getSub() { return S.cart.reduce((s,c) => s + c.prix * c.qty, 0) }
function getTotal() { return getSub() * (1 - S.discount / 100) }

function renderPanier() {
  const n = S.cart.reduce((s,c) => s + c.qty, 0)
  const total = getTotal()
  const sub = getSub()

  // FAB
  const fab = document.getElementById('fab-badge')
  fab.textContent = n; fab.style.display = n ? 'block' : 'none'

  // Badge et total mini
  document.getElementById('p-badge').textContent = n
  document.getElementById('p-total-mini').textContent = S.cart.length ? total.toFixed(2)+' €' : ''

  // Items
  const el = document.getElementById('panier-items')
  if (!S.cart.length) {
    el.innerHTML = `<div class="panier-empty"><i class="ti ti-shopping-cart-off"></i><span style="font-size:12px">Panier vide</span></div>`
  } else {
    el.innerHTML = S.cart.map(item => `
      <div class="cart-item">
        <span class="ci-ico">${item.icone}</span>
        <div class="ci-info"><div class="ci-nom">${item.nom}</div><div class="ci-pu">${item.prix.toFixed(2)} €/u</div></div>
        <div class="ci-qty">
          <button class="qbtn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qnum">${item.qty}</span>
          <button class="qbtn" onclick="changeQty(${item.id},1)">+</button>
        </div>
        <div class="ci-tot">${(item.prix*item.qty).toFixed(2)} €</div>
        <button class="ci-del" onclick="removeFromCart(${item.id})"><i class="ti ti-x"></i></button>
      </div>`).join('')
  }

  // Totaux
  let html = `<div class="tot-row"><span>Sous-total</span><span>${sub.toFixed(2)} €</span></div>`
  if (S.discount > 0) html += `<div class="tot-row" style="color:var(--orange)"><span>Remise ${S.discount}%</span><span>−${(sub-total).toFixed(2)} €</span></div>`
  html += `<div class="tot-row tot-main"><span>Total</span><span>${total.toFixed(2)} €</span></div>`
  document.getElementById('totals-mini').innerHTML = html
  document.getElementById('btn-valider').disabled = !S.cart.length
}

function setDisc(d) {
  S.discount = S.discount === d ? 0 : d
  document.querySelectorAll('.disc-btn').forEach(b => b.classList.toggle('on', parseInt(b.dataset.d)===S.discount))
  renderPanier()
}

function setPayMode(mode) {
  S.payMode = mode
  document.querySelectorAll('.pay-mode').forEach(b => b.classList.toggle('on', b.dataset.mode===mode))
}

function openPanier() {
  document.getElementById('panier-overlay').classList.add('open')
  document.getElementById('panier-sheet').classList.add('open')
}

function closePanier() {
  document.getElementById('panier-overlay').classList.remove('open')
  document.getElementById('panier-sheet').classList.remove('open')
}

// ─── PAIEMENT ─────────────────────────────────────────────────────────────────
function openPayModal() {
  if (!S.cart.length) return
  const total = getTotal()
  let inner = ''
  if (S.payMode === 'cash') {
    inner = `<div class="modal-handle"></div>
      <div class="modal-title"><i class="ti ti-cash" style="color:var(--green)"></i>Espèces</div>
      <div class="modal-amount">${total.toFixed(2)} €</div>
      <div class="modal-field"><label>Montant reçu</label>
        <input class="modal-input" type="number" id="m-cash" placeholder="0.00" oninput="calcMonnaie(${total})" step="0.01" min="0" inputmode="decimal">
      </div>
      <div class="monnaie-info" id="m-info">Saisir le montant reçu</div>
      <div class="modal-btns"><button class="btn-cancel" onclick="closeModal()">Annuler</button><button class="btn-confirm" id="m-ok" onclick="confirmSale(${total})" disabled>Valider</button></div>`
  } else if (S.payMode === 'card') {
    inner = `<div class="modal-handle"></div>
      <div class="modal-title"><i class="ti ti-credit-card" style="color:var(--blue)"></i>Carte</div>
      <div class="modal-amount">${total.toFixed(2)} €</div>
      <div class="card-info"><i class="ti ti-device-mobile"></i>Présenter la carte ou le terminal</div>
      <div class="modal-btns"><button class="btn-cancel" onclick="closeModal()">Annuler</button><button class="btn-confirm" onclick="confirmSale(${total})">Paiement reçu ✓</button></div>`
  } else {
    inner = `<div class="modal-handle"></div>
      <div class="modal-title"><i class="ti ti-circle-half-2" style="color:var(--orange)"></i>Mixte</div>
      <div class="modal-amount">${total.toFixed(2)} €</div>
      <div class="modal-field"><label>Montant carte</label>
        <input class="modal-input" type="number" id="m-card" placeholder="0.00" oninput="calcMixed(${total})" step="0.01" min="0" max="${total}" inputmode="decimal">
      </div>
      <div class="monnaie-info" id="m-info">Reste espèces : ${total.toFixed(2)} €</div>
      <div class="modal-btns"><button class="btn-cancel" onclick="closeModal()">Annuler</button><button class="btn-confirm" id="m-ok" onclick="confirmSale(${total})" disabled>Valider</button></div>`
  }
  document.getElementById('modal-wrap').style.display = 'block'
  document.getElementById('modal-wrap').innerHTML = `<div class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="modal-sheet">${inner}</div></div>`
  setTimeout(() => document.querySelector('.modal-input')?.focus(), 100)
}

function calcMonnaie(t) {
  const v = parseFloat(document.getElementById('m-cash').value)||0
  const info = document.getElementById('m-info'), btn = document.getElementById('m-ok')
  if (v >= t) {
    info.innerHTML = `Rendu : <span class="ok">${(v-t).toFixed(2)} €</span>`
    btn.disabled = false; btn.dataset.recu = v; btn.dataset.rendu = (v-t).toFixed(2)
  } else if (v > 0) { info.innerHTML = `Manque : <span class="err">${(t-v).toFixed(2)} €</span>`; btn.disabled = true }
  else { info.textContent = 'Saisir le montant reçu'; btn.disabled = true }
}

function calcMixed(t) {
  const v = parseFloat(document.getElementById('m-card').value)||0
  const info = document.getElementById('m-info'), btn = document.getElementById('m-ok')
  if (v > t) { info.innerHTML = `<span class="err">Montant CB > total</span>`; btn.disabled = true }
  else { info.innerHTML = `Reste espèces : <span class="ok">${(t-v).toFixed(2)} €</span>`; btn.disabled = false }
}

function closeModal() { document.getElementById('modal-wrap').style.display = 'none'; document.getElementById('modal-wrap').innerHTML = '' }

async function confirmSale(total) {
  const btn = document.getElementById('m-ok')
  const montantRecu = S.payMode === 'cash' && btn ? parseFloat(btn.dataset.recu)||0 : 0
  const renduMonnaie = S.payMode === 'cash' && btn ? parseFloat(btn.dataset.rendu)||0 : 0

  const now = new Date()
  const vente = { date: now.toISOString(), caissier: S.user.nom, magasin: S.magasin, total_ht: getSub(), remise: S.discount, total_ttc: total, mode_paiement: S.payMode, montant_recu: montantRecu, rendu_monnaie: renduMonnaie, statut: 'valide' }
  const vente_id = await add('ventes', vente)
  for (const item of S.cart) {
    await add('vente_lignes', { vente_id, produit_id: item.id, nom: item.nom, icone: item.icone, quantite: item.qty, prix_unitaire: item.prix, total_ligne: item.prix * item.qty })
    const prod = S.produits.find(p => p.id === item.id)
    if (prod) { prod.stock -= item.qty; await put('produits', prod) }
  }
  closeModal(); closePanier()
  playBeep(523, 80); setTimeout(() => playBeep(659, 120), 100)
  clearCart()
  renderProducts()
  toast(`Vente #${vente_id} validée !`, 'success')
  checkAlertes()
}

// ─── STOCK ────────────────────────────────────────────────────────────────────
async function loadStock() {
  const prods = await getAll('produits')
  const cats = await getAll('categories')
  const tbody = document.getElementById('stock-tbody')
  const filtered = S.magasin === 'Tarbes' ? prods.filter(p => { const c = cats.find(x=>x.id===p.cat_id); return CATS_ANIMAUX.includes(c?.nom) }) : prods
  tbody.innerHTML = filtered.map(p => {
    const cat = cats.find(c => c.id === p.cat_id)
    const s = p.stock === 0 ? 'out' : p.stock <= p.seuil ? 'low' : 'ok'
    return `<div class="st-row" style="grid-template-columns:1fr 80px 70px 36px">
      <div class="st-name"><span>${p.icone||'📦'}</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.nom}</span></div>
      <div style="font-size:10px;color:var(--t3)">${cat?.nom||'—'}</div>
      <div class="st-stock ${s}">${p.stock} <span style="font-size:9px;font-weight:400;color:var(--t3)">/ ${p.seuil}</span></div>
      <div><button class="btn-icon" onclick="openAddStock(${p.id},'${p.nom.replace(/'/g,"\\'")}')"><i class="ti ti-plus"></i></button></div>
    </div>`
  }).join('')
}

window._stockFilter = ''
function filterStock(q) {
  window._stockFilter = q
  document.querySelectorAll('#stock-tbody .st-row').forEach(r => {
    r.style.display = r.querySelector('.st-name')?.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none'
  })
}

function openAddStock(id, nom) {
  document.getElementById('modal-wrap').style.display = 'block'
  document.getElementById('modal-wrap').innerHTML = `<div class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="modal-sheet">
    <div class="modal-handle"></div>
    <div class="modal-title"><i class="ti ti-package" style="color:var(--green)"></i>Réception stock</div>
    <div style="font-size:12px;color:var(--t2);margin-bottom:12px">${nom}</div>
    <div class="modal-field"><label>Quantité</label><input class="modal-input" type="number" id="sq" min="1" value="1" inputmode="numeric"></div>
    <div class="modal-btns"><button class="btn-cancel" onclick="closeModal()">Annuler</button><button class="btn-confirm" onclick="confirmAddStock(${id})">Confirmer</button></div>
  </div></div>`
  setTimeout(() => document.getElementById('sq')?.focus(), 100)
}

async function confirmAddStock(id) {
  const qty = parseInt(document.getElementById('sq').value)
  if (!qty || qty < 1) { toast('Quantité invalide', 'warn'); return }
  const prods = await getAll('produits')
  const prod = prods.find(p => p.id === id)
  if (prod) { prod.stock += qty; await put('produits', prod); S.produits = await getAll('produits') }
  closeModal(); toast(`+${qty} unités ajoutées`, 'success')
  loadStock(); checkAlertes()
}

// ─── HISTORIQUE ───────────────────────────────────────────────────────────────
async function loadHisto(date) {
  const ventes = await getAll('ventes')
  const today = date || new Date().toISOString().slice(0,10)
  const filtered = ventes.filter(v => v.date.startsWith(today)).reverse()
  const el = document.getElementById('histo-list')
  if (!filtered.length) { el.innerHTML = `<div style="color:var(--t3);font-size:12px;padding:20px;text-align:center">Aucune vente ce jour</div>`; return }
  const lignesAll = await getAll('vente_lignes')
  el.innerHTML = filtered.map(v => {
    const lignes = lignesAll.filter(l => l.vente_id === v.id)
    const h = new Date(v.date).toLocaleTimeString('fr', {hour:'2-digit',minute:'2-digit'})
    const modeIcon = v.mode_paiement==='cash'?'💵':v.mode_paiement==='card'?'💳':'💳💵'
    const avoir = v.statut === 'avoir'
    return `<div class="histo-item" style="${avoir?'opacity:.5':''}">
      <div class="histo-header">
        <span class="histo-num">#${v.id} · ${h} · ${modeIcon}</span>
        <span class="histo-total${avoir?' avoir-text':''}">${avoir?'−':''}${v.total_ttc.toFixed(2)} €</span>
      </div>
      <div class="histo-meta">
        <span>${v.caissier}</span>
        ${v.remise>0?`<span style="color:var(--orange)">-${v.remise}%</span>`:''}
        ${avoir?'<span class="badge-avoir">Avoir</span>':'<span class="badge-ok">OK</span>'}
        ${!avoir?`<button onclick="confirmerAvoir(${v.id})" style="margin-left:auto;background:transparent;border:none;color:var(--t3);font-size:11px;cursor:pointer;display:flex;align-items:center;gap:3px"><i class="ti ti-arrow-back-up"></i>Rembourser</button>`:''}
      </div>
      <div class="histo-lignes">${lignes.map(l=>`${l.icone||'📦'} ${l.nom} ×${l.quantite}`).join(' · ')}</div>
      ${v.mode_paiement==='cash'&&v.montant_recu?`<div style="font-size:10px;color:var(--t3);margin-top:4px">Remis : ${v.montant_recu.toFixed(2)} € · Rendu : ${v.rendu_monnaie.toFixed(2)} €</div>`:''}
    </div>`
  }).join('')
}

function confirmerAvoir(vente_id) {
  document.getElementById('modal-wrap').style.display = 'block'
  document.getElementById('modal-wrap').innerHTML = `<div class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="modal-sheet">
    <div class="modal-handle"></div>
    <div class="modal-title"><i class="ti ti-arrow-back-up" style="color:var(--orange)"></i>Remboursement</div>
    <div style="font-size:13px;color:var(--t2);margin-bottom:16px">Annuler la vente <strong>#${vente_id}</strong> et remettre le stock ?</div>
    <div class="modal-btns"><button class="btn-cancel" onclick="closeModal()">Annuler</button><button class="btn-confirm" style="background:var(--orange)" onclick="executerAvoir(${vente_id})">Confirmer</button></div>
  </div></div>`
}

async function executerAvoir(vente_id) {
  const ventes = await getAll('ventes')
  const vente = ventes.find(v => v.id === vente_id)
  if (!vente) { closeModal(); return }
  vente.statut = 'avoir'; await put('ventes', vente)
  const lignes = await getByIndex('vente_lignes', 'vente_id', vente_id)
  for (const l of lignes) {
    const prod = S.produits.find(p => p.id === l.produit_id)
    if (prod) { prod.stock += l.quantite; await put('produits', prod) }
  }
  S.produits = await getAll('produits')
  closeModal(); toast('Remboursement effectué', 'success')
  loadHisto(); checkAlertes()
}

// ─── STATS ────────────────────────────────────────────────────────────────────
async function loadStats() {
  const ventes = await getAll('ventes')
  const today = new Date().toISOString().slice(0,10)
  const monthStart = today.slice(0,7)+'-01'
  const valides = ventes.filter(v => v.statut === 'valide')
  const todayV = valides.filter(v => v.date.startsWith(today))
  const monthV = valides.filter(v => v.date >= monthStart)
  document.getElementById('s-ca-day').textContent = todayV.reduce((s,v)=>s+v.total_ttc,0).toFixed(2)+' €'
  document.getElementById('s-nb-day').textContent = todayV.length
  const mCA = monthV.reduce((s,v)=>s+v.total_ttc,0)
  document.getElementById('s-ca-month').textContent = mCA.toFixed(2)+' €'
  document.getElementById('s-pm').textContent = monthV.length ? (mCA/monthV.length).toFixed(2)+' €' : '—'
  // Bar chart 7 jours
  const chart = document.getElementById('bar-chart')
  const days = []
  for (let i=6;i>=0;i--) { const d = new Date(); d.setDate(d.getDate()-i); days.push(d.toISOString().slice(0,10)) }
  const maxCA = Math.max(...days.map(d => valides.filter(v=>v.date.startsWith(d)).reduce((s,v)=>s+v.total_ttc,0)),1)
  chart.innerHTML = days.map(d => {
    const ca = valides.filter(v=>v.date.startsWith(d)).reduce((s,v)=>s+v.total_ttc,0)
    const h = Math.max(3,Math.round((ca/maxCA)*70))
    const day = new Date(d).toLocaleDateString('fr',{weekday:'short'})
    return `<div class="bar-group"><div class="bar" style="height:${h}px" title="${ca.toFixed(2)} €"></div><div class="bar-lbl">${day}</div></div>`
  }).join('')
  // Alertes
  const prods = await getAll('produits')
  const alertes = prods.filter(p => p.stock <= p.seuil)
  document.getElementById('alertes-list').innerHTML = alertes.length
    ? alertes.map(p => `<div class="alerte-item"><i class="ti ti-alert-triangle"></i><span style="flex:1;font-size:12px;font-weight:600">${p.icone} ${p.nom}</span><span style="font-size:11px;color:var(--orange);font-weight:700">${p.stock} rest.</span></div>`).join('')
    : '<div class="no-alertes"><i class="ti ti-circle-check" style="color:var(--green)"></i>Aucune alerte stock</div>'
}

async function checkAlertes() {
  const prods = await getAll('produits')
  const nb = prods.filter(p => p.stock <= p.seuil).length
  const badge = document.getElementById('bnav-badge')
  badge.style.display = nb ? 'block' : 'none'
}

// ─── CLÔTURE ──────────────────────────────────────────────────────────────────
async function loadCloture() {
  const ventes = await getAll('ventes')
  const today = new Date().toISOString().slice(0,10)
  const valides = ventes.filter(v => v.date.startsWith(today) && v.statut==='valide')
  const avoirs = ventes.filter(v => v.date.startsWith(today) && v.statut==='avoir')
  const ca = valides.reduce((s,v)=>s+v.total_ttc,0)
  const esp = valides.filter(v=>v.mode_paiement==='cash').reduce((s,v)=>s+v.total_ttc,0)
  const carte = valides.filter(v=>v.mode_paiement==='card').reduce((s,v)=>s+v.total_ttc,0)
  const mixte = valides.filter(v=>v.mode_paiement==='mixed').reduce((s,v)=>s+v.total_ttc,0)
  const el = document.getElementById('cloture-content')
  el.innerHTML = `
    <div style="font-size:11px;color:var(--t2);margin-bottom:12px">Journée du <strong style="color:var(--t1)">${new Date().toLocaleDateString('fr')}</strong></div>
    <div class="tot-row-lg"><span>Ventes</span><span>${valides.length}</span></div>
    <div class="tot-row-lg"><span>Espèces</span><span>${esp.toFixed(2)} €</span></div>
    <div class="tot-row-lg"><span>Carte</span><span>${carte.toFixed(2)} €</span></div>
    <div class="tot-row-lg"><span>Mixte</span><span>${mixte.toFixed(2)} €</span></div>
    <div class="tot-row-lg"><span>Avoirs</span><span>${avoirs.length}</span></div>
    <div class="tot-final-lg"><span>Total caisse</span><span>${ca.toFixed(2)} €</span></div>
    <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn-secondary" style="flex:1" onclick="exportCSV()"><i class="ti ti-file-spreadsheet"></i>Export CSV</button>
    </div>`
}

function exportCSV() {
  getAll('ventes').then(ventes => {
    const today = new Date().toISOString().slice(0,10)
    const rows = ventes.filter(v=>v.date.startsWith(today))
    let csv = 'ID;Date;Caissier;Total HT;Remise;Total TTC;Mode;Statut\n'
    rows.forEach(v => { csv += `${v.id};${v.date};${v.caissier};${v.total_ht.toFixed(2)};${v.remise}%;${v.total_ttc.toFixed(2)};${v.mode_paiement};${v.statut}\n` })
    const blob = new Blob(['\uFEFF'+csv], {type:'text/csv'})
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `croccash_${today}.csv`
    a.click()
    toast('Export CSV téléchargé !', 'success')
  })
}

// ─── SON ──────────────────────────────────────────────────────────────────────
let _ctx = null
function playBeep(freq=440, dur=80) {
  try {
    if (!_ctx) _ctx = new (window.AudioContext||window.webkitAudioContext)()
    const o = _ctx.createOscillator(), g = _ctx.createGain()
    o.connect(g); g.connect(_ctx.destination)
    o.frequency.value = freq; o.type = 'sine'
    g.gain.setValueAtTime(0.06, _ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, _ctx.currentTime+dur/1000)
    o.start(); o.stop(_ctx.currentTime+dur/1000)
  } catch(e) {}
}

// ─── START ────────────────────────────────────────────────────────────────────
init()
