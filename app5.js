
(()=>{try{
const THREE=window.THREE,mergeGeometries=(a,u)=>THREE.BufferGeometryUtils.mergeBufferGeometries(a,u);
const __m_office = (() => {
/* ==========================================================================
   LAZY EMPLOYEE HUNTER — office.js  (Phase 1: geometry, furniture, lighting)
   Procedural Three.js office styled from the reference images:
   light-grey porcelain tile, white walls, blue patterned curtains, wooden
   doors, white desks with stone partitions, black mesh chairs, blue
   monitors, round downlights, potted plants, "Digital Seba" logo wall.
   World units = metres. Building footprint x:-16..16, z:-10..10, ceiling 3.2.
   Front (entrance) is the +z side.
   ========================================================================== */


const H = 3.2;
const TAU = Math.PI * 2;
const FONT = '"Poppins","Segoe UI","Noto Sans Bengali","Kalpurush","Nirmala UI",Arial,sans-serif';

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------------------------------------------------------------- textures */
function canvasTex(w, h, draw, repeat = false) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function rr(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

function makeTextures(rand) {
  const T = {};
  const tile = (base, grout, speck) => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3000; i++) {
      g.fillStyle = rand() < 0.5 ? `rgba(255,255,255,${0.03 + rand() * 0.07})` : `rgba(${speck},${0.03 + rand() * 0.07})`;
      g.fillRect(rand() * w, rand() * h, 1 + rand() * 2.5, 1 + rand() * 2.5);
    }
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      g.fillStyle = `rgba(255,255,255,${rand() * 0.05})`; g.fillRect(i * 256, j * 256, 256, 256);
    }
    g.strokeStyle = grout; g.lineWidth = 5; g.strokeRect(0, 0, w, h);
    g.beginPath(); g.moveTo(256, 0); g.lineTo(256, h); g.moveTo(0, 256); g.lineTo(w, 256); g.stroke();
  }, true);
  T.tileOffice = tile('#d7d8dc', '#a9abb2', '110,115,125');
  T.tileLobby = tile('#e6e2d8', '#bdb7a8', '130,120,100');
  T.tileCorr = tile('#8d9099', '#6d7079', '40,45,55');
  T.tilePantry = tile('#efe8da', '#c9bda6', '150,130,100');
  T.concrete = tile('#b9b8b4', '#9d9c97', '70,70,70');

  T.wood = canvasTex(512, 512, (g, w, h) => {
    const rows = 8, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = -rand() * 200;
      while (x < w) {
        const len = 180 + rand() * 160;
        g.fillStyle = `hsl(26,${45 + rand() * 10}%,${34 + rand() * 9}%)`; g.fillRect(x, r * rh, len, rh);
        for (let k = 0; k < 12; k++) { g.fillStyle = `rgba(40,20,5,${0.04 + rand() * 0.06})`; g.fillRect(x + rand() * len, r * rh + rand() * rh, 20 + rand() * 60, 1); }
        g.strokeStyle = 'rgba(30,15,5,.55)'; g.lineWidth = 2; g.strokeRect(x, r * rh, len, rh);
        x += len;
      }
    }
  }, true);

  T.carpet = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#46546b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '10,15,30'},${0.04 + rand() * 0.08})`; g.fillRect(rand() * w, rand() * h, 1.5, 1.5); }
  }, true);

  T.rug = canvasTex(256, 192, (g, w, h) => {
    g.fillStyle = '#5a1f26'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d8b66a'; g.lineWidth = 6; g.strokeRect(12, 12, w - 24, h - 24);
    g.strokeStyle = '#d8b66a'; g.lineWidth = 2; g.strokeRect(24, 24, w - 48, h - 48);
    g.fillStyle = '#7b2c35';
    for (let i = 0; i < 5; i++) { g.save(); g.translate(w / 2, h / 2); g.rotate(Math.PI / 4); g.fillRect(-40 + i * 4 - 8, -40 + i * 4 - 8, 80 - i * 8, 80 - i * 8); g.restore(); }
    g.fillStyle = '#d8b66a'; g.beginPath(); g.arc(w / 2, h / 2, 16, 0, TAU); g.fill();
  });

  T.ceiling = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#f3f3f0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 800; i++) { g.fillStyle = `rgba(150,150,145,${rand() * 0.08})`; g.fillRect(rand() * w, rand() * h, 2, 1); }
    g.strokeStyle = '#cfcfca'; g.lineWidth = 3; g.strokeRect(0, 0, w, h);
    g.beginPath(); g.moveTo(128, 0); g.lineTo(128, h); g.moveTo(0, 128); g.lineTo(w, 128); g.stroke();
  }, true);

  T.marble = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#cbced2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) {
      g.strokeStyle = `rgba(${90 + rand() * 40},${95 + rand() * 40},${105 + rand() * 40},${0.12 + rand() * 0.18})`;
      g.lineWidth = 1 + rand() * 2; g.beginPath(); let x = rand() * w, y = 0; g.moveTo(x, y);
      while (y < h) { x += (rand() - 0.5) * 40; y += 20 + rand() * 20; g.lineTo(x, y); } g.stroke();
    }
  }, true);

  T.slats = canvasTex(256, 256, (g, w, h) => {
    for (let x = 0; x < w; x += 32) {
      g.fillStyle = `hsl(25,45%,${24 + rand() * 8}%)`; g.fillRect(x, 0, 32, h);
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x + 29, 0, 3, h);
      for (let k = 0; k < 10; k++) { g.fillStyle = 'rgba(255,200,150,.06)'; g.fillRect(x + rand() * 28, rand() * h, 1, 30 + rand() * 60); }
    }
  }, true);

  T.door = canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(30,12,2,${0.05 + rand() * 0.1})`; g.fillRect(rand() * w, rand() * h, 1, 20 + rand() * 80); }
    g.strokeStyle = '#4e2b15'; g.lineWidth = 6;
    rr(g, 36, 34, 184, 190, 4); g.stroke(); rr(g, 36, 250, 184, 220, 4); g.stroke();
    g.lineWidth = 2; g.strokeStyle = 'rgba(255,200,140,.25)'; rr(g, 46, 44, 164, 170, 3); g.stroke(); rr(g, 46, 260, 164, 200, 3); g.stroke();
  });

  T.curtain = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#2c5fc2'; g.fillRect(0, 0, w, h);
    for (let y = 0; y <= h; y += 64) for (let x = 0; x <= w; x += 64) {
      const ox = ((y / 64) % 2) * 32;
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x + ox, y - 24); g.lineTo(x + ox + 24, y); g.lineTo(x + ox, y + 24); g.lineTo(x + ox - 24, y); g.closePath(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(x + ox, y, 5, 0, TAU); g.fill();
    }
  }, true);

  T.sky = canvasTex(8, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#79b8ee'); gr.addColorStop(1, '#dff0fb');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });

  // monitor screens
  const screen = (kind) => canvasTex(256, 150, (g, w, h) => {
    if (kind === 'desk') {
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1c56d6'); gr.addColorStop(1, '#6db7ff');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#f4f7ff'; g.fillRect(24, 16, 150, 100); g.fillStyle = '#2f6fd6'; g.fillRect(24, 16, 150, 14);
      g.fillStyle = '#9db6e8'; for (let i = 0; i < 6; i++) g.fillRect(34, 40 + i * 12, 60 + (i * 17) % 70, 5);
      g.fillStyle = '#1c2a4a'; g.fillRect(0, h - 12, w, 12);
    } else if (kind === 'sheet') {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f7a45'; g.fillRect(0, 0, w, 14);
      g.strokeStyle = '#c9d3cc'; g.lineWidth = 1;
      for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 14); g.lineTo(x, h); g.stroke(); }
      for (let y = 14; y < h; y += 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.fillStyle = '#2f6fd6'; for (let i = 0; i < 7; i++) g.fillRect(34 + (i % 3) * 64, 30 + i * 14, 20 + (i * 9) % 28, 6);
    } else {
      g.fillStyle = '#10121a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff2f4f'; rr(g, 98, 50, 60, 42, 10); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(120, 60); g.lineTo(140, 71); g.lineTo(120, 82); g.fill();
      g.fillStyle = '#3a3f55'; g.fillRect(20, h - 20, w - 40, 4); g.fillStyle = '#ff2f4f'; g.fillRect(20, h - 20, 90, 4);
    }
  });
  T.screenDesk = screen('desk'); T.screenSheet = screen('sheet'); T.screenVideo = screen('video');

  T.flag = canvasTex(256, 154, (g, w, h) => {
    g.fillStyle = '#006a4e'; g.fillRect(0, 0, w, h); g.fillStyle = '#f42a41';
    g.beginPath(); g.arc(w * 0.45, h / 2, h * 0.3, 0, TAU); g.fill();
  });

  T.clock = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#d9dde3'; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill();
    g.fillStyle = '#fafafa'; g.beginPath(); g.arc(128, 128, 114, 0, TAU); g.fill();
    g.fillStyle = '#222';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.save(); g.translate(128 + Math.sin(a) * 98, 128 - Math.cos(a) * 98); g.rotate(a); g.fillRect(-3, -9, 6, 18); g.restore(); }
  });
  return T;
}

function signTexture(w, h, draw) { return canvasTex(w, h, draw); }

/* --------------------------------------------------------------- materials */
function makeMaterials(T) {
  const S = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, ...o });
  const M = {};
  M.wall = S(0xf0eee8, { roughness: 0.92 });
  M.wallBlue = S(0x2b62c9, { roughness: 0.8 });
  M.skirt = S(0xd5d2ca, { roughness: 0.7 });
  M.ceiling = S(0xffffff, { map: T.ceiling, roughness: 0.95, side: THREE.DoubleSide });
  M.lightEm = new THREE.MeshBasicMaterial({ color: 0xfff6e0 });
  M.lightRing = S(0xeeeeea, { roughness: 0.4 });
  M.floorOffice = S(0xffffff, { map: T.tileOffice, roughness: 0.28 });
  M.floorLobby = S(0xffffff, { map: T.tileLobby, roughness: 0.22 });
  M.floorCorr = S(0xffffff, { map: T.tileCorr, roughness: 0.3 });
  M.floorPantry = S(0xffffff, { map: T.tilePantry, roughness: 0.3 });
  M.floorWood = S(0xffffff, { map: T.wood, roughness: 0.4 });
  M.carpet = S(0xffffff, { map: T.carpet, roughness: 1 });
  M.rug = S(0xffffff, { map: T.rug, roughness: 1 });
  M.stripe = S(0x2f6fd6, { roughness: 0.3 });
  M.concrete = S(0xffffff, { map: T.concrete, roughness: 0.9 });
  M.asphalt = S(0x35383d, { roughness: 1 });
  M.paint = S(0xf2f2f2, { roughness: 0.9 });
  M.glass = new THREE.MeshStandardMaterial({ color: 0xbfe3f5, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, depthWrite: false });
  M.frosted = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, roughness: 0.6, depthWrite: false });
  M.alu = S(0xdfe3e8, { metalness: 0.6, roughness: 0.35 });
  M.chrome = S(0xcfd4da, { metalness: 0.95, roughness: 0.15 });
  M.black = S(0x15171b, { roughness: 0.5 });
  M.darkGrey = S(0x3b3f47, { roughness: 0.6 });
  M.deskWhite = S(0xf6f6f4, { roughness: 0.35 });
  M.stone = S(0xffffff, { map: T.marble, roughness: 0.35 });
  M.woodWarm = S(0x8a5a35, { roughness: 0.55 });
  M.woodDark = S(0x4a2c18, { roughness: 0.5 });
  M.woodLight = S(0xc9a272, { roughness: 0.6 });
  M.slats = S(0xffffff, { map: T.slats, roughness: 0.6 });
  M.doorWood = S(0xffffff, { map: T.door, roughness: 0.55 });
  M.leather = S(0x4a2a18, { roughness: 0.45 });
  M.chairSeat = S(0x26292f, { roughness: 0.85 });
  M.chairMesh = S(0x2d3138, { roughness: 0.9 });
  M.chairFrame = S(0x15171b, { roughness: 0.5 });
  M.sofa = S(0x2f5fb8, { roughness: 0.9 });
  M.sofaGrey = S(0x7d828c, { roughness: 0.9 });
  M.accent = S(0xff8a1f, { roughness: 0.7 });
  M.leaf = S(0x3d9a4b, { roughness: 0.7 });
  M.leafDark = S(0x2a7a3a, { roughness: 0.7 });
  M.pot = S(0xf1f1ee, { roughness: 0.4 });
  M.soil = S(0x3a2a1c, { roughness: 1 });
  M.paper = S(0xfafafa, { roughness: 0.9 });
  M.cardboard = S(0xb8895a, { roughness: 0.9 });
  M.tape = S(0xd9c6a0, { roughness: 0.6 });
  M.metalGrey = S(0xaeb4bc, { metalness: 0.5, roughness: 0.45 });
  M.metalLight = S(0xd0d4da, { metalness: 0.4, roughness: 0.45 });
  M.bottle = new THREE.MeshStandardMaterial({ color: 0x6db8ff, transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false });
  M.tapBlue = S(0x2f6fd6); M.tapRed = S(0xd33a2c);
  M.screenDesk = new THREE.MeshStandardMaterial({ map: T.screenDesk, emissive: 0xffffff, emissiveMap: T.screenDesk, emissiveIntensity: 0.9, roughness: 0.3 });
  M.screenSheet = new THREE.MeshStandardMaterial({ map: T.screenSheet, emissive: 0xffffff, emissiveMap: T.screenSheet, emissiveIntensity: 0.9, roughness: 0.3 });
  M.screenVideo = new THREE.MeshStandardMaterial({ map: T.screenVideo, emissive: 0xffffff, emissiveMap: T.screenVideo, emissiveIntensity: 0.9, roughness: 0.3 });
  M.screenOff = S(0x0e1014, { roughness: 0.2 });
  M.kb = S(0x1b1c20, { roughness: 0.6 });
  M.steel = S(0xc4c9cf, { metalness: 0.8, roughness: 0.3 });
  M.ceramic = S(0xf8f8f6, { roughness: 0.3 });
  M.sill = S(0xe3e0d8, { roughness: 0.6 });
  M.blackGlass = new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.12, metalness: 0.35 });
  M.curtain = new THREE.MeshStandardMaterial({ map: T.curtain, roughness: 0.95, side: THREE.DoubleSide });
  M.rod = S(0x777c84, { metalness: 0.7, roughness: 0.4 });
  M.flag = new THREE.MeshStandardMaterial({ map: T.flag, roughness: 0.8, side: THREE.DoubleSide });
  M.gold = S(0xd4af37, { metalness: 0.9, roughness: 0.3 });
  M.logoPlate = S(0x111111, { roughness: 0.4 });
  M.books = [0xc0392b, 0x2f6fd6, 0xe0a82e, 0x2e8b57, 0x6a4fb5, 0xeeeeee].map((c) => S(c, { roughness: 0.8 }));
  M.clockHand = S(0x111111, { roughness: 0.5 });
  M.clockHandRed = new THREE.MeshBasicMaterial({ color: 0xd33a2c });
  M.water = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false });
  M.ledStrip = new THREE.MeshBasicMaterial({ color: 0xcfe6ff });
  for (const k of ['glass', 'frosted', 'bottle', 'water']) M[k].userData.noShadow = true;
  M.lightEm.userData.noShadow = true; M.ledStrip.userData.noShadow = true;
  return M;
}

/* ----------------------------------------------- geometry merge (draw calls) */
function scaleUV(g, su, sv) {
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  uv.needsUpdate = true;
}

/** Merge all static meshes under `root` into one mesh per material. Subtrees flagged userData.dynamic stay intact. */
function consolidate(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  const meshes = [];
  root.traverse((o) => {
    if (o === root || !o.isMesh || o.userData.keep) return;
    for (let p = o.parent; p && p !== root; p = p.parent) if (p.userData.dynamic) return;
    meshes.push(o);
  });
  const rel = new THREE.Matrix4();
  for (const o of meshes) {
    const g = o.geometry.clone();
    g.applyMatrix4(rel.multiplyMatrices(inv, o.matrixWorld));
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.index) { const n = g.attributes.position.count; const ix = new Uint32Array(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new THREE.BufferAttribute(ix, 1)); }
    const key = o.material.uuid;
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, geos: [] });
    buckets.get(key).geos.push(g);
    o.parent.remove(o); o.geometry.dispose();
  }
  for (const { mat, geos } of buckets.values()) {
    let list;
    const merged = mergeGeometries(geos, false);
    if (merged) list = [merged]; else list = geos;
    for (const geo of list) {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = !mat.transparent && !mat.userData.noShadow;
      m.receiveShadow = !mat.userData.noShadow;
      m.matrixAutoUpdate = false;
      root.add(m);
    }
  }
}

/* ========================================================================== */
function buildOffice(opts = {}) {
  const setRoof=()=>{};
  const rand = mulberry(20261216);
  const T = makeTextures(rand);
  const M = makeMaterials(T);

  const root = new THREE.Group(); root.name = 'LazyOffice';
  const S = new THREE.Group(); S.name = 'static';
  const D = new THREE.Group(); D.name = 'dynamic';
  const CEIL = new THREE.Group(); CEIL.name = 'ceiling';
  const LIGHTS = new THREE.Group(); LIGHTS.name = 'lights';
  root.add(S, D, CEIL, LIGHTS);

  const colliders = [];
  const obstacles = [];
  const anchors = { seats: [], doors: {}, clocks: [], chairs: [], views: {}, props: {} };
  const obstRect = (cx, cz, hw, hd, tall = false) => obstacles.push({ k: 'r', minX: cx - hw, maxX: cx + hw, minZ: cz - hd, maxZ: cz + hd, tall });
  const obstCircle = (x, z, r) => obstacles.push({ k: 'c', x, z, r });

  if (opts.logoURL) {
    new THREE.TextureLoader().load(opts.logoURL, (t) => {
      t.colorSpace = THREE.SRGBColorSpace; M.logoPlate.map = t; M.logoPlate.color.set(0xffffff); M.logoPlate.needsUpdate = true;
    });
  }

  /* ---------- tiny mesh helpers ---------- */
  const mk = (geo, m) => new THREE.Mesh(geo, m);
  const box = (p, w, h, d, m, x = 0, y = 0, z = 0) => { const o = mk(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
  const cyl = (p, rt, rb, h, m, x = 0, y = 0, z = 0, seg = 18) => { const o = mk(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); p.add(o); return o; };
  const sph = (p, r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = mk(new THREE.SphereGeometry(r, 12, 8), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); p.add(o); return o; };
  const pln = (p, w, h, m, x, y, z, ry = 0, su = 1, sv = 1) => { const g = new THREE.PlaneGeometry(w, h); if (su !== 1 || sv !== 1) scaleUV(g, su, sv); const o = mk(g, m); o.position.set(x, y, z); o.rotation.y = ry; p.add(o); return o; };
  const place = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };

  // wall-mount frame: local +z points into the room
  const SIDE = {
    S: { ry: Math.PI, at: (c, i) => [c, 10 - i] },
    N: { ry: 0, at: (c, i) => [c, -10 + i] },
    E: { ry: -Math.PI / 2, at: (c, i) => [16 - i, c] },
    W: { ry: Math.PI / 2, at: (c, i) => [-16 + i, c] },
  };
  const onWall = (side, c, y, inset, obj, parent = S) => { const [x, z] = SIDE[side].at(c, inset); obj.position.set(x, y, z); obj.rotation.y = SIDE[side].ry; if (inset === 0) parent.add(obj); return obj; };

  /* ---------- floors / ceilings ---------- */
  function floor(x0, z0, x1, z1, m, tile = 1.2, y = 0) {
    const w = x1 - x0, d = z1 - z0;
    const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); scaleUV(g, w / tile, d / tile);
    const o = mk(g, m); o.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); S.add(o); return o;
  }
  function ceiling(x0, z0, x1, z1) {
    const w = x1 - x0, d = z1 - z0;
    const g = new THREE.PlaneGeometry(w, d); g.rotateX(Math.PI / 2); scaleUV(g, w / 1.2, d / 1.2);
    const o = mk(g, M.ceiling); o.position.set((x0 + x1) / 2, H, (z0 + z1) / 2); CEIL.add(o);
  }
  function downlights(x0, z0, x1, z1, step = 3) {
    const nx = Math.max(1, Math.round((x1 - x0) / step)), nz = Math.max(1, Math.round((z1 - z0) / step));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = x0 + ((i + 0.5) * (x1 - x0)) / nx, z = z0 + ((j + 0.5) * (z1 - z0)) / nz;
      const c = mk(new THREE.CircleGeometry(0.12, 20), M.lightEm); c.rotation.x = Math.PI / 2; c.position.set(x, H - 0.004, z); CEIL.add(c);
      const r = mk(new THREE.RingGeometry(0.12, 0.155, 20), M.lightRing); r.rotation.x = Math.PI / 2; r.position.set(x, H - 0.003, z); CEIL.add(r);
    }
  }
  function ledStrip(x0, z0, x1, z1) { // linear LED strip in corridors
    const alongX = x1 - x0 > z1 - z0;
    const len = alongX ? x1 - x0 : z1 - z0;
    box(CEIL, alongX ? len : 0.1, 0.02, alongX ? 0.1 : len, M.ledStrip, (x0 + x1) / 2, H - 0.02, (z0 + z1) / 2);
    box(CEIL, alongX ? len : 0.16, 0.015, alongX ? 0.16 : len, M.lightRing, (x0 + x1) / 2, H - 0.012, (z0 + z1) / 2);
  }

  // Zones
  floor(-16, -3, -6, 10, M.floorOffice);               // lift lobby
  floor(-6, -3, 16, 10, M.floorOffice);               // main office
  floor(-16, -5, 16, -3, M.floorCorr);                // corridor
  floor(-16, -10, -6, -5, M.floorWood);               // boss chamber
  floor(-6, -10, 3, -5, M.carpet, 0.6);               // meeting room
  floor(3, -10, 16, -5, M.floorPantry);               // pantry
  { const g = new THREE.PlaneGeometry(32, 0.5); g.rotateX(-Math.PI / 2); const o = mk(g, M.stripe); o.position.set(0, 0.004, -4); S.add(o); }
  { // boss rug
    const g = new THREE.PlaneGeometry(3.6, 2.7); g.rotateX(-Math.PI / 2); const o = mk(g, M.rug); o.position.set(-11.2, 0.006, -7.3); S.add(o);
  }
  ceiling(-16, -10, 16, 10);
  downlights(-16, -3, -6, 10, 3.2); downlights(-6, -3, 16, 10, 3.0);
  downlights(-16, -10, -6, -5, 2.5); downlights(-6, -10, 3, -5, 2.25); downlights(3, -10, 16, -5, 3.2);
  ledStrip(-15.5, -4, 15.5, -4);

  /* ---------- walls / glass / doors / windows ---------- */
  const doorTargets = [];
  function addWall({ x1, z1, x2, z2, t = 0.2, h = H, m = M.wall, glass = false, ops = [] }) {
    const alongX = Math.abs(z1 - z2) < 1e-6;
    const a = alongX ? Math.min(x1, x2) : Math.min(z1, z2), b = alongX ? Math.max(x1, x2) : Math.max(z1, z2);
    const fixed = alongX ? z1 : x1;
    if (glass) t = 0.06;
    const list = [...ops].sort((p, q) => p.c - q.c);
    const seg = (u0, u1, y0, y1) => {
      if (u1 - u0 < 1e-4 || y1 - y0 < 1e-4) return;
      const len = u1 - u0, hh = y1 - y0, uc = (u0 + u1) / 2, yc = (y0 + y1) / 2;
      const px = alongX ? uc : fixed, pz = alongX ? fixed : uc;
      const sz = (l, d) => (alongX ? [l, d] : [d, l]);
      if (!glass) {
        const [w, d] = sz(len, t); box(S, w, hh, d, m, px, yc, pz);
        if (y0 === 0 && y1 >= h - 0.01) { const [sw, sd] = sz(len, t + 0.03); box(S, sw, 0.1, sd, M.skirt, px, 0.05, pz); }
      } else {
        const [w, d] = sz(len, 0.02); box(S, w, hh, d, M.glass, px, yc, pz);
        const [rw, rd] = sz(len, 0.07);
        box(S, rw, 0.05, rd, M.alu, px, y1 - 0.025, pz);
        box(S, rw, y0 === 0 ? 0.1 : 0.05, rd, M.alu, px, y0 === 0 ? 0.05 : y0 + 0.025, pz);
        for (const u of [u0, u1]) { const [vw, vd] = sz(0.05, 0.07); box(S, vw, hh, vd, M.alu, alongX ? u : fixed, yc, alongX ? fixed : u); }
        if (y0 === 0 && y1 > 2.0 && len > 0.6) { const [fw, fd] = sz(len - 0.05, 0.025); box(S, fw, 0.5, fd, M.frosted, px, 1.15, pz); }
        if (len > 2.2) { // mid mullion
          const n = Math.floor(len / 1.6);
          for (let i = 1; i < n; i++) { const u = u0 + (len * i) / n; const [vw, vd] = sz(0.04, 0.06); box(S, vw, hh, vd, M.alu, alongX ? u : fixed, yc, alongX ? fixed : u); }
        }
      }
      if (y0 === 0) {
        const pad = 0.02;
        const col = alongX ? { minX: u0, maxX: u1, minZ: fixed - t / 2 - pad, maxZ: fixed + t / 2 + pad } : { minX: fixed - t / 2 - pad, maxX: fixed + t / 2 + pad, minZ: u0, maxZ: u1 };
        col.glass = glass; colliders.push(col);
      }
    };
    let cur = a;
    for (const op of list) {
      const u0 = op.c - op.w / 2, u1 = op.c + op.w / 2, sill = op.sill || 0;
      if (u0 > cur) seg(cur, u0, 0, h);
      if (sill > 0) seg(u0, u1, 0, sill);
      if (sill + op.h < h) seg(u0, u1, sill + op.h, h);
      cur = u1;
    }
    if (cur < b) seg(cur, b, 0, h);
  }

  function addWindow({ alongX, c, fixed, w, h, sill, t = 0.2 }) {
    const px = (u, y) => [alongX ? u : fixed, y, alongX ? fixed : u];
    const sz = (l, d) => (alongX ? [l, d] : [d, l]);
    const fd = t + 0.04, ft = 0.06;
    let [bw, bd] = sz(w, fd); box(S, bw, ft, bd, M.alu, ...px(c, sill + ft / 2));
    box(S, bw, ft, bd, M.alu, ...px(c, sill + h - ft / 2));
    for (const s of [-1, 1]) { [bw, bd] = sz(ft, fd); box(S, bw, h, bd, M.alu, ...px(c + (s * (w - ft)) / 2, sill + h / 2)); }
    if (w > 2.0) { [bw, bd] = sz(0.05, fd * 0.8); box(S, bw, h, bd, M.alu, ...px(c, sill + h / 2)); }
    [bw, bd] = sz(w - 0.1, 0.02); box(S, bw, h - 0.1, bd, M.glass, ...px(c, sill + h / 2));
    [bw, bd] = sz(w + 0.2, t + 0.18); box(S, bw, 0.04, bd, M.sill, ...px(c, sill - 0.02));
  }

  function addDoor({ name, alongX, c, fixed, w = 1.0, h = 2.1, type = 'wood', double = false, open = 0, t = 0.2, hingeRight = false }) {
    const frame = new THREE.Group();
    frame.position.set(alongX ? c : fixed, 0, alongX ? fixed : c); frame.rotation.y = alongX ? 0 : Math.PI / 2;
    const fm = type === 'glass' ? M.alu : M.woodDark;
    box(frame, 0.06, h, t + 0.04, fm, -w / 2 - 0.03, h / 2, 0); box(frame, 0.06, h, t + 0.04, fm, w / 2 + 0.03, h / 2, 0);
    box(frame, w + 0.12, 0.06, t + 0.04, fm, 0, h + 0.03, 0);
    S.add(frame);
    const mkLeaf = (lw, sign) => {
      const pivot = new THREE.Group(); pivot.userData.dynamic = true;
      const hx = sign * (double ? w / 2 : w / 2);               // hinge x on frame
      const hingeAt = double ? hx : (hingeRight ? w / 2 : -w / 2);
      const dir = double ? -sign : (hingeRight ? -1 : 1);
      pivot.position.set(hingeAt, 0, 0);
      const g = new THREE.Group(); g.position.set(0, 0, 0);
      if (type === 'wood') {
        box(g, lw - 0.03, h - 0.03, 0.045, M.doorWood, dir * lw / 2, h / 2, 0);
        for (const zz of [-0.03, 0.03]) { box(g, 0.14, 0.03, 0.03, M.chrome, dir * (lw - 0.12), 1.0, zz * 1.2); }
        box(g, 0.025, 0.025, 0.1, M.chrome, dir * (lw - 0.1), 1.0, 0);
      } else {
        const fw = 0.06;
        box(g, lw - 0.03, h - 0.03, 0.012, M.glass, dir * lw / 2, h / 2, 0);
        box(g, lw - 0.03, 0.09, 0.05, M.alu, dir * lw / 2, 0.06, 0); box(g, lw - 0.03, 0.09, 0.05, M.alu, dir * lw / 2, h - 0.07, 0);
        box(g, fw, h - 0.03, 0.05, M.alu, dir * 0.03, h / 2, 0); box(g, fw, h - 0.03, 0.05, M.alu, dir * (lw - 0.03), h / 2, 0);
        box(g, lw - 0.03, 0.5, 0.016, M.frosted, dir * lw / 2, 1.15, 0);
        for (const zz of [-0.05, 0.05]) cyl(g, 0.012, 0.012, 0.7, M.chrome, dir * (lw - 0.14), 1.05, zz, 8);
      }
      consolidate(g);
      pivot.add(g); pivot.userData.dir = dir; frame.add(pivot); return pivot;
    };
    const leaves = double ? [mkLeaf(w / 2, -1), mkLeaf(w / 2, 1)] : [mkLeaf(w, 1)];
    // pivots live inside the (static) frame group → move them to D at world transform
    frame.updateMatrixWorld(true);
    const entries = [];
    for (const p of leaves) {
      const wp = new THREE.Vector3(); p.getWorldPosition(wp);
      frame.remove(p); D.add(p); p.position.copy(wp); p.rotation.y = frame.rotation.y; p.userData.base = frame.rotation.y; entries.push(p);
    }
    anchors.doors[name || `door${Object.keys(anchors.doors).length}`] = { pivots: entries, open: 0, openAngle: 1.7, x: frame.position.x, z: frame.position.z };
    return entries;
  }

  // ---- exterior shell
  const EXT = [
    { x1: -16, z1: 10, x2: 16, z2: 10, ops: [
      { c: -14.6, w: 1.6, h: 1.5, sill: 0.9 }, { c: -11, w: 2.2, h: 2.3 }, { c: -7.4, w: 2.0, h: 1.5, sill: 0.9 },
      { c: -3, w: 3.2, h: 1.5, sill: 0.9 }, { c: 2, w: 3.2, h: 1.5, sill: 0.9 }, { c: 7, w: 3.2, h: 1.5, sill: 0.9 }, { c: 13, w: 2.0, h: 2.3 }] },
    { x1: -16, z1: -10, x2: 16, z2: -10, ops: [{ c: -11, w: 2.4, h: 1.3, sill: 1.0 }, { c: -1.5, w: 3.0, h: 1.3, sill: 1.0 }, { c: 14.4, w: 1.8, h: 1.2, sill: 1.1 }] },
    { x1: 16, z1: -10, x2: 16, z2: 10, ops: [{ c: 3.0, w: 2.6, h: 1.5, sill: 0.9 }, { c: 7.5, w: 2.6, h: 1.5, sill: 0.9 }] },
    { x1: -16, z1: -10, x2: -16, z2: 10, ops: [] },
  ];
  for (const w of []) {
    addWall(w);
    const alongX = Math.abs(w.z1 - w.z2) < 1e-6;
    for (const op of w.ops) if (op.sill) addWindow({ alongX, c: op.c, fixed: alongX ? w.z1 : w.x1, w: op.w, h: op.h, sill: op.sill });
  }

  // ---- interior walls
  addWall({ x1: -16, z1: -5, x2: -6, z2: -5, ops: [{ c: -8.5, w: 1.1, h: 2.1 }] });                 // boss / corridor
  addWall({ x1: -6, z1: -5, x2: 3, z2: -5, glass: true, ops: [{ c: 0.5, w: 1.0, h: 2.1 }] });        // meeting glass
  addWall({ x1: 3, z1: -5, x2: 16, z2: -5, ops: [{ c: 5.0, w: 1.2, h: 2.1 }] });                     // pantry
  addWall({ x1: -6, z1: -10, x2: -6, z2: -5 });                                                      // boss | meeting
  addWall({ x1: 3, z1: -10, x2: 3, z2: -5 });                                                        // meeting | pantry
  addWall({ x1: -16, z1: -3, x2: 16, z2: -3, glass: true, ops: [{ c: -6, w: 2.0, h: 2.4 }, { c: 5, w: 2.4, h: 2.4 }] }); // corridor glass
  addWall({ x1: -6, z1: -3, x2: -6, z2: 10, glass: true, ops: [{ c: 4.5, w: 2.0, h: 2.4 }] });       // reception | office
  addDoor({ name: 'boss', alongX: true, c: -8.5, fixed: -5, w: 1.1, h: 2.1, type: 'wood', open: 0 });
  addDoor({ name: 'meeting', alongX: true, c: 0.5, fixed: -5, w: 1.0, h: 2.1, type: 'glass' });
  addDoor({ name: 'pantry', alongX: true, c: 5.0, fixed: -5, w: 1.2, h: 2.1, type: 'glass' });

  // roof parapet
  for (const [w, d, x, z] of [[32.4, 0.25, 0, 10], [32.4, 0.25, 0, -10], [0.25, 20, 16, 0], [0.25, 20, -16, 0]]) ;

  /* ---------- signs & art ---------- */
  function signPlate(text, w, h, { bg = '#1d3f8f', fg = '#ffffff', size = 0.55, basic = false, sub = null } = {}) {
    const tx = signTexture(512, Math.round(512 * h / w), (g, cw, ch) => {
      g.fillStyle = bg; rr(g, 0, 0, cw, ch, 14); g.fill();
      g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 ${Math.round(ch * size * (sub ? 0.75 : 1))}px ${FONT}`; g.fillText(text, cw / 2, sub ? ch * 0.38 : ch / 2);
      if (sub) { g.font = `600 ${Math.round(ch * 0.3)}px ${FONT}`; g.fillText(sub, cw / 2, ch * 0.74); }
    });
    const m = basic ? new THREE.MeshBasicMaterial({ map: tx }) : new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 });
    m.userData.noShadow = basic;
    return mk(new THREE.PlaneGeometry(w, h), m);
  }
  function poster(l1, l2, w = 0.7, h = 0.9) {
    const g = new THREE.Group();
    box(g, w + 0.06, h + 0.06, 0.03, M.black, 0, 0, 0);
    const tx = signTexture(256, Math.round(256 * h / w), (c, cw, ch) => {
      c.fillStyle = '#fff'; c.fillRect(0, 0, cw, ch);
      c.fillStyle = '#2f6fd6'; c.beginPath(); c.arc(cw / 2, ch * 0.33, cw * 0.2, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.fillRect(cw / 2 - 14, ch * 0.3, 28, 6);
      c.fillStyle = '#1b1f2a'; c.textAlign = 'center'; c.font = `700 ${cw * 0.13}px ${FONT}`;
      c.fillText(l1, cw / 2, ch * 0.7); c.fillText(l2, cw / 2, ch * 0.83);
    });
    const p = mk(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 })); p.position.z = 0.02; g.add(p);
    return g;
  }
  function logoSign(w, h) {
    const paint = (g, cw, ch, img) => {
      g.fillStyle = '#111419'; g.fillRect(0, 0, cw, ch);
      if (img) { const k = Math.min(cw * 0.92 / img.width, ch * 0.8 / img.height); g.drawImage(img, (cw - img.width * k) / 2, (ch - img.height * k) / 2, img.width * k, img.height * k); }
    };
    let cvs = null, gctx = null, cW = 0, cH = 0;
    const tx = signTexture(768, Math.round(768 * h / w), (g, cw, ch) => { gctx = g; cvs = g.canvas; cW = cw; cH = ch; paint(g, cw, ch, null); });
    if (opts.logoWideURL) { const im = new Image(); im.onload = () => { paint(gctx, cW, cH, im); tx.needsUpdate = true; }; im.src = opts.logoWideURL; }
    return mk(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 }));
  }

  /* ---------- furniture builders ---------- */
  function makeChair({ exec = false } = {}) {
    const root = new THREE.Group(); root.name = 'chair';
    const base = new THREE.Group(), top = new THREE.Group();
    cyl(base, 0.045, 0.045, 0.06, M.chairFrame, 0, 0.1, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU;
      const leg = box(base, 0.3, 0.025, 0.05, M.chairFrame, Math.cos(a) * 0.15, 0.075, Math.sin(a) * 0.15); leg.rotation.y = -a;
      sph(base, 0.03, M.black, Math.cos(a) * 0.29, 0.035, Math.sin(a) * 0.29);
    }
    cyl(base, 0.025, 0.025, 0.3, M.chrome, 0, 0.27, 0, 10);
    top.position.y = 0.43;
    const seatMat = exec ? M.leather : M.chairSeat, backMat = exec ? M.leather : M.chairMesh;
    box(top, exec ? 0.56 : 0.5, 0.09, exec ? 0.54 : 0.48, seatMat, 0, 0.04, 0.02);
    box(top, 0.28, 0.03, 0.28, M.chairFrame, 0, -0.02, 0);
    const bh = exec ? 0.82 : 0.52;
    const back = box(top, exec ? 0.54 : 0.46, bh, exec ? 0.1 : 0.04, exec ? M.leather : M.chairFrame, 0, 0.1 + bh / 2, -0.26); back.rotation.x = -0.1;
    if (!exec) { const mesh = box(top, 0.4, bh - 0.08, 0.02, backMat, 0, 0.1 + bh / 2, -0.285); mesh.rotation.x = -0.1; box(top, 0.3, 0.1, 0.05, M.chairFrame, 0, 0.3, -0.22); }
    box(top, 0.05, 0.28, 0.03, M.chairFrame, 0, 0.1, -0.2);
    for (const sx of [-1, 1]) { box(top, 0.03, 0.2, 0.03, M.chairFrame, sx * 0.27, 0.14, -0.02); box(top, 0.065, 0.028, 0.26, M.black, sx * 0.27, 0.25, 0.04); }
    if (exec) box(top, 0.34, 0.2, 0.09, M.leather, 0, 0.1 + bh + 0.1, -0.3).rotation.x = -0.1;
    else box(top, 0.3, 0.14, 0.06, M.chairMesh, 0, 0.1 + bh + 0.05, -0.28).rotation.x = -0.1;
    consolidate(base); consolidate(top);
    root.add(base, top); root.userData.top = top; root.userData.dynamic = true;
    return root;
  }

  function makeMonitor(screenMat) {
    const g = new THREE.Group();
    box(g, 0.22, 0.012, 0.16, M.black, 0, 0.006, 0); box(g, 0.04, 0.2, 0.03, M.black, 0, 0.11, -0.03);
    box(g, 0.56, 0.33, 0.022, M.black, 0, 0.38, -0.02);
    pln(g, 0.52, 0.29, screenMat, 0, 0.38, -0.0085);
    return g;
  }

  const SCREENS = [M.screenDesk, M.screenDesk, M.screenSheet, M.screenVideo];
  function makeWorkstation(i = 0) {
    const g = new THREE.Group();
    box(g, 1.4, 0.035, 0.7, M.deskWhite, 0, 0.7225, 0);
    box(g, 1.4, 0.036, 0.012, M.wallBlue, 0, 0.7225, 0.347);
    for (const sx of [-1, 1]) box(g, 0.03, 0.705, 0.64, M.stone, sx * 0.685, 0.3525, 0);
    box(g, 1.3, 0.38, 0.02, M.stone, 0, 0.5, -0.3);
    box(g, 0.4, 0.58, 0.5, M.metalLight, 0.46, 0.3, -0.02);
    for (let k = 0; k < 3; k++) { box(g, 0.37, 0.17, 0.012, M.deskWhite, 0.46, 0.12 + k * 0.19, 0.24); box(g, 0.14, 0.018, 0.02, M.chrome, 0.46, 0.17 + k * 0.19, 0.255); }
    const mon = makeMonitor(SCREENS[i % SCREENS.length]); mon.position.set(0, 0.74, -0.2); g.add(mon);
    box(g, 0.42, 0.015, 0.14, M.kb, 0, 0.7475 + 0.0075, 0.12); box(g, 0.065, 0.022, 0.105, M.black, 0.3, 0.76, 0.13);
    if (i % 3 === 0) box(g, 0.2, 0.03, 0.28, M.paper, -0.5, 0.7525 + 0.015, 0.02);
    if (i % 4 === 1) { cyl(g, 0.04, 0.035, 0.09, M.ceramic, -0.5, 0.8, 0.1); }
    if (i % 5 === 2) { box(g, 0.08, 0.012, 0.16, M.black, -0.42, 0.76, 0.15); }  // phone lying on desk
    return g;
  }

  function buildPod(px, pz, idx) {
    const pod = new THREE.Group(); pod.position.set(px, 0, pz);
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.4;
      const a = makeWorkstation(idx * 4 + i); a.position.set(x, 0, 0.35); pod.add(a);
      const b = makeWorkstation(idx * 4 + i + 2); b.position.set(x, 0, -0.35); b.rotation.y = Math.PI; pod.add(b);
      for (const [row, z, ry] of [[0, 1.13, Math.PI], [1, -1.13, 0]]) {
        const ch = makeChair(); const sw = (rand() - 0.5) * 0.5;
        ch.position.set(px + x, 0, pz + z + (row ? -1 : 1) * 0.0); ch.rotation.y = ry + sw;
        D.add(ch);
        anchors.chairs.push(ch);
        anchors.seats.push({ x: px + x, z: pz + z, rotY: ry, chair: ch });
      }
    }
    box(pod, 2.8, 0.46, 0.04, M.stone, 0, 0.97, 0);     // partition above desk
    box(pod, 2.8, 0.025, 0.06, M.alu, 0, 1.2, 0);
    pod.userData.obst = { hw: 1.4, hd: 0.72 };
    S.add(pod);
  }
  [0.9, 5.1].forEach((pz, r) => [-2.6, 2.2, 7.0, 11.8].forEach((px, c) => buildPod(px, pz, r * 4 + c)));

  function makeFiling() {
    const g = new THREE.Group();
    box(g, 0.46, 1.3, 0.62, M.metalGrey, 0, 0.65, 0);
    for (let k = 0; k < 4; k++) { box(g, 0.42, 0.28, 0.012, M.metalLight, 0, 0.17 + k * 0.31, 0.316); box(g, 0.16, 0.025, 0.025, M.chrome, 0, 0.27 + k * 0.31, 0.335); box(g, 0.1, 0.05, 0.005, M.paper, 0, 0.3 + k * 0.31, 0.324); }
    g.userData.obst = { hw: 0.25, hd: 0.33 };
    return g;
  }
  function makeTallCabinet(w = 0.9) {
    const g = new THREE.Group();
    box(g, w, 2.0, 0.45, M.metalLight, 0, 1.0, 0);
    box(g, w / 2 - 0.02, 1.0, 0.012, M.deskWhite, -w / 4, 1.5, 0.23); box(g, w / 2 - 0.02, 1.0, 0.012, M.deskWhite, w / 4, 1.5, 0.23);
    box(g, w / 2 - 0.02, 0.9, 0.012, M.deskWhite, -w / 4, 0.5, 0.23); box(g, w / 2 - 0.02, 0.9, 0.012, M.deskWhite, w / 4, 0.5, 0.23);
    for (const sx of [-1, 1]) for (const y of [0.9, 1.1]) box(g, 0.02, 0.14, 0.02, M.chrome, sx * 0.04, y, 0.245);
    g.userData.obst = { hw: w / 2, hd: 0.25, tall: true };
    return g;
  }
  function makeBookshelf(w = 2.0, h = 2.1) {
    const g = new THREE.Group(), d = 0.35;
    box(g, w, h, 0.03, M.woodDark, 0, h / 2, -d / 2);
    for (const sx of [-1, 1]) box(g, 0.04, h, d, M.woodWarm, sx * (w / 2 - 0.02), h / 2, 0);
    const n = 5;
    for (let i = 0; i <= n; i++) box(g, w, 0.035, d, M.woodWarm, 0, 0.02 + (i * (h - 0.04)) / n, 0);
    for (let i = 0; i < n; i++) {
      let x = -w / 2 + 0.08; const y0 = 0.04 + (i * (h - 0.04)) / n + 0.0175;
      while (x < w / 2 - 0.12) {
        const bw = 0.03 + rand() * 0.04, bh = 0.24 + rand() * 0.12;
        if (rand() < 0.12) { x += 0.2; continue; }
        box(g, bw, bh, 0.24, M.books[Math.floor(rand() * M.books.length)], x + bw / 2, y0 + bh / 2, 0.02); x += bw + 0.004;
      }
    }
    g.userData.obst = { hw: w / 2, hd: 0.2, tall: true };
    return g;
  }
  function makePrinterStation() {
    const g = new THREE.Group();
    box(g, 0.95, 0.04, 0.62, M.deskWhite, 0, 0.74, 0); for (const sx of [-1, 1]) box(g, 0.04, 0.72, 0.58, M.metalLight, sx * 0.44, 0.36, 0);
    box(g, 0.9, 0.3, 0.02, M.metalLight, 0, 0.45, -0.28);
    box(g, 0.56, 0.3, 0.48, M.ceramic, 0, 0.92, 0); box(g, 0.56, 0.04, 0.48, M.darkGrey, 0, 1.08, 0);
    box(g, 0.2, 0.01, 0.12, M.screenOff, 0.12, 1.105, 0.15); box(g, 0.44, 0.015, 0.2, M.paper, 0, 0.99, 0.32); box(g, 0.4, 0.05, 0.28, M.paper, 0, 0.785, 0.05);
    box(g, 0.1, 0.02, 0.01, M.leafDark, -0.2, 1.0, 0.245);
    g.userData.obst = { hw: 0.5, hd: 0.35 };
    return g;
  }
  function makeDispenser() {
    const g = new THREE.Group();
    box(g, 0.32, 0.92, 0.34, M.ceramic, 0, 0.46, 0); box(g, 0.3, 0.2, 0.012, M.darkGrey, 0, 0.6, 0.176);
    box(g, 0.05, 0.05, 0.05, M.tapBlue, -0.06, 0.74, 0.18); box(g, 0.05, 0.05, 0.05, M.tapRed, 0.06, 0.74, 0.18);
    box(g, 0.2, 0.012, 0.1, M.metalGrey, 0, 0.62, 0.19);
    cyl(g, 0.14, 0.14, 0.42, M.bottle, 0, 1.15, 0); cyl(g, 0.12, 0.12, 0.3, M.water, 0, 1.08, 0); cyl(g, 0.06, 0.1, 0.06, M.bottle, 0, 1.39, 0);
    g.userData.obst = { r: 0.22 };
    return g;
  }
  function makePlant(kind = 'ficus', s = 1) {
    const g = new THREE.Group(), pr = 0.2 * s;
    cyl(g, pr, pr * 0.75, 0.38 * s, M.pot, 0, 0.19 * s, 0, 20); cyl(g, pr * 0.92, pr * 0.92, 0.02, M.soil, 0, 0.37 * s, 0, 16);
    if (kind === 'snake') {
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU + rand(), r = 0.05 * s + rand() * 0.06 * s, hh = (0.5 + rand() * 0.5) * s;
        const c = mk(new THREE.ConeGeometry(0.045 * s, hh, 5), i % 2 ? M.leaf : M.leafDark);
        c.position.set(Math.cos(a) * r, 0.37 * s + hh / 2, Math.sin(a) * r); c.rotation.set(Math.sin(a) * 0.15, 0, -Math.cos(a) * 0.15); g.add(c);
      }
    } else if (kind === 'palm') {
      cyl(g, 0.025 * s, 0.035 * s, 0.9 * s, M.woodDark, 0, 0.8 * s, 0, 8);
      for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; const f = sph(g, 0.3 * s, i % 2 ? M.leaf : M.leafDark, Math.cos(a) * 0.28 * s, 1.25 * s, Math.sin(a) * 0.28 * s, 1, 0.1, 0.32); f.rotation.set(0, -a, -0.4); }
      sph(g, 0.14 * s, M.leaf, 0, 1.28 * s, 0, 1, 0.5, 1);
    } else {
      cyl(g, 0.025 * s, 0.035 * s, 0.7 * s, M.woodDark, 0, 0.7 * s, 0, 8);
      for (let i = 0; i < 8; i++) { const a = rand() * TAU, r = rand() * 0.16 * s; sph(g, (0.15 + rand() * 0.07) * s, i % 2 ? M.leaf : M.leafDark, Math.cos(a) * r, (0.95 + rand() * 0.45) * s, Math.sin(a) * r); }
    }
    g.userData.obst = { r: 0.22 * s };
    return g;
  }
  function makeClock(r = 0.22) {
    const g = new THREE.Group();
    cyl(g, r + 0.02, r + 0.02, 0.04, M.black, 0, 0, 0, 28).rotation.x = Math.PI / 2;
    const face = mk(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({ map: T.clock })); face.position.z = 0.022; face.material.userData.noShadow = true; g.add(face);
    const hand = (len, wd, mat) => { const p = new THREE.Group(); p.position.z = 0.03; p.userData.dynamic = true; const b = box(p, wd, len, 0.006, mat, 0, len / 2 - 0.02, 0); g.add(p); return p; };
    const hh = hand(r * 0.5, 0.014, M.clockHand), mh = hand(r * 0.75, 0.01, M.clockHand), sh = hand(r * 0.8, 0.004, M.clockHandRed);
    const keep = [hh, mh, sh]; g.userData.hands = { hh, mh, sh }; g.userData.dynamic = true;
    consolidateKeep(g, keep);
    anchors.clocks.push(g.userData.hands);
    return g;
  }
  function consolidateKeep(g) { /* hands flagged dynamic stay animated; body is small, leave as-is */ }

  function makeSofa(len = 2.2, mat = M.sofa) {
    const g = new THREE.Group();
    box(g, len, 0.28, 0.9, M.chairFrame, 0, 0.16, 0); box(g, len - 0.3, 0.18, 0.72, mat, 0, 0.37, 0.08);
    box(g, len, 0.55, 0.22, mat, 0, 0.62, -0.34); box(g, 0.2, 0.5, 0.9, mat, -len / 2 + 0.1, 0.45, 0); box(g, 0.2, 0.5, 0.9, mat, len / 2 - 0.1, 0.45, 0);
    if (len > 1.5) { box(g, 0.4, 0.38, 0.12, M.accent, -len / 4, 0.62, -0.12).rotation.z = 0.15; box(g, 0.4, 0.38, 0.12, M.paper, len / 4, 0.62, -0.12).rotation.z = -0.15; }
    g.userData.obst = { hw: len / 2, hd: 0.45 };
    return g;
  }
  function makeTable(w, d, h, topMat = M.woodLight) {
    const g = new THREE.Group();
    box(g, w, 0.04, d, topMat, 0, h - 0.02, 0);
    for (const sx of [-1, 1]) box(g, 0.05, h - 0.04, d - 0.2, M.darkGrey, sx * (w / 2 - 0.15), (h - 0.04) / 2, 0);
    g.userData.obst = { hw: w / 2, hd: d / 2 };
    return g;
  }
  function makeCarton(w, h, d) {
    const g = new THREE.Group(); box(g, w, h, d, M.cardboard, 0, h / 2, 0); box(g, 0.06, 0.004, d + 0.002, M.tape, 0, h + 0.001, 0); box(g, 0.06, h + 0.002, 0.003, M.tape, 0, h / 2, d / 2); g.userData.obst = { hw: w / 2, hd: d / 2 }; return g;
  }
  function makeAC() {
    const g = new THREE.Group();
    box(g, 1.0, 0.3, 0.22, M.ceramic, 0, 0, 0.11); box(g, 0.9, 0.05, 0.02, M.darkGrey, 0, -0.1, 0.22); box(g, 0.03, 0.03, 0.01, M.leaf, 0.4, 0.05, 0.221);
    return g;
  }
  function makeCurtains(w, bottom = 0.35, top = 2.8, parent = S) {
    const g = new THREE.Group(), ph = top - bottom, pw = Math.min(1.1, w * 0.34);
    for (const sx of [-1, 1]) {
      const geo = new THREE.PlaneGeometry(pw, ph, Math.max(8, Math.round(pw * 12)), 1);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / pw) * TAU * 2.5) * 0.06);
      geo.computeVertexNormals(); scaleUV(geo, pw * 1.3, ph * 1.3);
      const m = mk(geo, M.curtain); m.position.set(sx * (w / 2 - pw / 2 + 0.05), bottom + ph / 2, 0.14); g.add(m);
    }
    cyl(g, 0.016, 0.016, w + 0.5, M.rod, 0, top + 0.03, 0.13, 8).rotation.z = Math.PI / 2;
    return g;
  }

  const photoTex = new THREE.TextureLoader().load('data:image/webp;base64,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');
  photoTex.colorSpace = THREE.SRGBColorSpace; photoTex.wrapS = THREE.RepeatWrapping;
  M.photoCurtain = new THREE.MeshStandardMaterial({ map: photoTex, roughness: 0.95, side: THREE.DoubleSide });
  function makePhotoCurtains(w, bottom = 0.15, top = 2.8) { // closed two-panel curtain, like the real office one
    const g = new THREE.Group(), ph = top - bottom, pw = w / 2;
    for (const sx of [-1, 1]) {
      const geo = new THREE.PlaneGeometry(pw - 0.02, ph, 24, 1), p = geo.attributes.position, n = Math.max(1, Math.round(pw / 0.75));
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / pw) * TAU * 3) * 0.045);
      geo.computeVertexNormals(); scaleUV(geo, n, 1);
      const m = mk(geo, M.photoCurtain); m.position.set(sx * pw / 2, bottom + ph / 2, 0.14); g.add(m);
    }
    cyl(g, 0.016, 0.016, w + 0.3, M.rod, 0, top - 0.06, 0.13, 8).rotation.z = Math.PI / 2;
    return g;
  }

  {
    const t = canvasTex(1024, 192, (c, w, h) => { c.fillStyle = '#0b2545'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 110px Arial'; c.fillText('📞 CALL CENTER', w / 2, h / 2); });
    const sm = new THREE.MeshBasicMaterial({ map: t }), steel = new THREE.MeshStandardMaterial({ color: 0xaab2bb, metalness: 0.8, roughness: 0.35 });
    const add = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); S.add(o); return o; };
    for (const [x, y, z, ry, w] of [[-6.14, 2.75, 4.5, -Math.PI / 2, 3]]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.1875), sm); o.position.set(x, y, z); o.rotation.y = ry; S.add(o); }
  }

  /* ---------- main office extras ---------- */
  {
    // east wall storage block: printer, filing, tall cabinets, water
    const pr = makePrinterStation(); place(pr, 15.45, 0, -1.9, -Math.PI / 2); S.add(pr);
    for (const z of [-0.45, 0.25]) { const f = makeFiling(); place(f, 15.55, 0, z, -Math.PI / 2); S.add(f); }
    const tc = makeTallCabinet(0.9); place(tc, 15.7, 0, 1.0, -Math.PI / 2); S.add(tc);
    const wd = makeDispenser(); place(wd, 14.1, 0, 9.35, Math.PI); S.add(wd);
    const wd2 = makeDispenser(); place(wd2, 3.6, 0, -2.5, 0); S.add(wd2);
    const f2 = makeFiling(); place(f2, 15.55, 0, 9.2, -Math.PI / 2); S.add(f2);
    for (const [x, z, k, s] of [[15.3, 2.35, 'ficus', 1.0], [15.3, 9.4, 'snake', 1.0], [-5.4, 9.4, 'palm', 1.1], [5.2, 9.45, 'ficus', 1.0], [10.0, 9.45, 'snake', 1.0], [-5.4, 0.4, 'ficus', 1.0]]) { const p = makePlant(k, s); p.position.set(x, 0, z); S.add(p); }
    for (const [x, z, w, h, d, r] of [[14.4, 8.4, 0.6, 0.5, 0.45, 0.2], [14.9, 7.6, 0.5, 0.4, 0.4, -0.3], [14.5, -2.5, 0.5, 0.5, 0.5, 0.0], [11.5, 9.3, 0.55, 0.45, 0.4, 0.1], [12.1, 9.4, 0.4, 0.4, 0.4, 0.3]]) { const c = makeCarton(w, h, d); place(c, x, 0, z, r); S.add(c); }
    // curtains: south office windows (blue pattern from the reference) + east windows + boss
    for (const c of [-3, 2, 7]) onWall('S', c, 0, 0.12, makePhotoCurtains(3.2));
    for (const c of [3.0, 7.5]) onWall('E', c, 0, 0.12, makePhotoCurtains(2.6));
    onWall('S', -7.4, 0, 0.12, makeCurtains(2.0)); onWall('S', -14.6, 0, 0.12, makeCurtains(1.6));
    // wall clock + AC + posters on east wall gaps
    const cl = makeClock(0.26); onWall('E', 5.25, 2.35, 0.12, cl, D);
    const ac = makeAC(); onWall('E', 5.25, 2.85, 0.1, ac); ac.scale.set(0.8, 0.8, 0.8);
    const cl2 = makeClock(0.22); onWall('S', 10.4, 2.4, 0.12, cl2, D);
    const ex = signPlate('EXIT', 0.9, 0.28, { bg: '#0a8f3c', size: 0.6, basic: true }); onWall('S', 13, 2.55, 0.12, ex);
    const ac2 = makeAC(); onWall('S', 10.4, 2.8, 0.1, ac2);
    // fire extinguisher by exit
    const fe = new THREE.Group(); cyl(fe, 0.07, 0.07, 0.4, M.tapRed, 0, 0.3, 0, 12); cyl(fe, 0.02, 0.02, 0.1, M.black, 0, 0.55, 0, 8); fe.position.set(11.5, 0.2, 9.8); S.add(fe);
  }

  /* ---------- corridor ---------- */
  {
    
    for (const [x, k] of [[-15.3, 'palm'], [15.3, 'snake']]) { const p = makePlant(k, 1.0); p.position.set(x, 0, -3.65); S.add(p); }
    const cl = makeClock(0.22); cl.position.set(-12.5, 2.4, -4.89); D.add(cl);
  }

  /* ---------- boss chamber ---------- */
  {
    const bx = -11.2;
    pln(S, 5.0, H, M.slats, -15.895, H / 2, -7.5, Math.PI / 2, 2.2, 1.4);
    pln(S, 3.6, H, M.slats, -13.9, H / 2, -9.895, 0, 1.6, 1.4); pln(S, 3.8, H, M.slats, -7.9, H / 2, -9.895, 0, 1.6, 1.4);
    const desk = new THREE.Group(); desk.position.set(bx, 0, -7.4);
    box(desk, 2.4, 0.06, 1.1, M.woodDark, 0, 0.76, 0); for (const sx of [-1, 1]) box(desk, 0.62, 0.73, 0.95, M.woodWarm, sx * 0.85, 0.365, 0);
    box(desk, 2.3, 0.5, 0.03, M.woodWarm, 0, 0.5, 0.42);
    const mon = makeMonitor(M.screenSheet); mon.position.set(-0.25, 0.79, -0.15); mon.rotation.y = Math.PI; desk.add(mon); box(desk, 0.45, 0.015, 0.15, M.kb, -0.25, 0.795, 0.18);
    const pl = signPlate('BOSS', 0.4, 0.1, { bg: '#d4af37', fg: '#3a2a08', size: 0.7 }); pl.position.set(0.5, 0.84, 0.35); pl.rotation.x = -0.4; desk.add(pl);
    const flag = new THREE.Group(); cyl(flag, 0.06, 0.07, 0.02, M.black, 0, 0.01, 0, 12); cyl(flag, 0.008, 0.008, 0.4, M.chrome, 0, 0.2, 0, 6); box(flag, 0.3, 0.18, 0.004, M.flag, 0.15, 0.32, 0); flag.position.set(0.85, 0.79, -0.25); desk.add(flag);
    box(desk, 0.25, 0.01, 0.35, M.paper, -0.9, 0.795, 0.05); cyl(desk, 0.04, 0.04, 0.1, M.metalGrey, 0.2, 0.84, -0.2, 10);
    S.add(desk); obstRect(bx, -7.4, 1.2, 0.55);
    const cred = new THREE.Group(); cred.position.set(bx, 0, -9.68); box(cred, 2.2, 0.75, 0.45, M.woodWarm, 0, 0.375, 0); box(cred, 2.24, 0.04, 0.48, M.woodDark, 0, 0.77, 0); S.add(cred); obstRect(bx, -9.68, 1.1, 0.25);
    const bc = makeChair({ exec: true }); bc.position.set(bx, 0, -8.35); bc.rotation.y = 0; D.add(bc); anchors.chairs.push(bc); anchors.props.bossChair = bc;
    for (const x of [-12.0, -10.4]) { const v = makeChair(); v.position.set(x, 0, -6.1); v.rotation.y = Math.PI + (x > -11 ? 0.1 : -0.1); D.add(v); anchors.chairs.push(v); }
    for (const z of [-8.6, -6.4]) { const b = makeBookshelf(1.8, 2.1); place(b, -15.7, 0, z, Math.PI / 2); S.add(b); }
    const sofa = makeSofa(2.2, M.leather); place(sofa, -6.75, 0, -7.6, -Math.PI / 2); S.add(sofa);
    const ct = makeTable(1.0, 0.55, 0.42, M.woodDark); place(ct, -8.3, 0, -7.6, Math.PI / 2); S.add(ct); cyl(S, 0.04, 0.035, 0.09, M.ceramic, -8.3, 0.46, -7.6, 10);
    for (const [x, z, k, s] of [[-15.2, -5.6, 'palm', 1.3], [-6.6, -9.5, 'ficus', 1.1], [-14.6, -9.4, 'snake', 1.0]]) { const p = makePlant(k, s); p.position.set(x, 0, z); S.add(p); }
    
    const ac = makeAC(); onWall('N', -8.0, 2.7, 0.1, ac);
    const cl = makeClock(0.24); onWall('N', -14.0, 2.4, 0.12, cl, D);
    
    const lamp = new THREE.Group(); cyl(lamp, 0.07, 0.08, 0.02, M.black, 0, 0.01, 0, 10); cyl(lamp, 0.01, 0.01, 0.3, M.black, 0, 0.17, 0, 6); cyl(lamp, 0.01, 0.1, 0.1, M.accent, 0, 0.35, 0, 10); lamp.position.set(bx + 0.9, 0.79, -7.8); S.add(lamp);
    anchors.props.bossDoor = { x: -8.5, z: -5.0 };
  }

  /* ---------- meeting room ---------- */
  {
    const cx = -1.5, cz = -7.5;
    const tb = makeTable(4.8, 1.4, 0.76, M.woodLight); place(tb, cx, 0, cz); S.add(tb);
    for (let i = 0; i < 5; i++) {
      const x = cx - 2.1 + i * 1.05;
      const a = makeChair(); place(a, x, 0, cz - 1.05, 0); D.add(a); anchors.chairs.push(a);
      const b = makeChair(); place(b, x, 0, cz + 1.05, Math.PI); D.add(b); anchors.chairs.push(b);
      box(S, 0.3, 0.012, 0.22, M.paper, x, 0.766, cz - 0.4); box(S, 0.3, 0.012, 0.22, M.paper, x, 0.766, cz + 0.4);
      cyl(S, 0.035, 0.03, 0.1, M.glass, x + 0.25, 0.81, cz - 0.3, 8);
    }
    for (const sx of [-1, 1]) { const e = makeChair(); place(e, cx + sx * 2.95, 0, cz, sx > 0 ? -Math.PI / 2 : Math.PI / 2); D.add(e); anchors.chairs.push(e); }
    cyl(S, 0.14, 0.14, 0.03, M.black, cx, 0.775, cz, 6);
    pln(S, 2.4, 1.2, new THREE.MeshStandardMaterial({ map: signTexture(256, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f6fd6'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, 90); g.lineTo(70, 60); g.lineTo(120, 75); g.lineTo(220, 25); g.stroke(); g.fillStyle = '#1b1f2a'; g.font = `700 20px ${FONT}`; g.fillText('Q4 Plan', 20, 30); }), roughness: 0.3 }), 2.94, 1.55, cz, -Math.PI / 2);
    box(S, 2.5, 0.05, 0.03, M.alu, 2.935, 0.96, cz);
    const scr = signPlate('', 2.4, 1.5, { bg: '#f4f4f4' }); onWall('W', -7.5, 1.9, 0.0, scr); scr.position.x = -5.9; scr.rotation.y = Math.PI / 2; box(S, 2.5, 0.06, 0.06, M.black, -5.93, 2.67, cz);
    box(S, 0.3, 0.12, 0.25, M.ceramic, cx, H - 0.25, cz); cyl(S, 0.01, 0.01, 0.15, M.metalGrey, cx, H - 0.12, cz, 6);
    box(S, 0.5, 0.8, 2.4, M.woodWarm, 2.7, 0.4, cz); obstRect(2.7, cz, 0.25, 1.2); cyl(S, 0.1, 0.1, 0.3, M.bottle, 2.7, 0.95, cz - 0.6, 12);
    for (const [x, z] of [[-5.4, -9.4], [2.5, -9.4]]) { const p = makePlant('ficus', 1.0); p.position.set(x, 0, z); S.add(p); }
    onWall('N', -1.5, 0, 0.12, makeCurtains(3.0, 0.9, 2.7));
    const cl = makeClock(0.22); onWall('N', 1.9, 2.5, 0.12, cl, D);
  }

  /* ---------- pantry / tea corner ---------- */
  {
    box(S, 8.2, 0.86, 0.6, M.wallBlue, 8.5, 0.43, -9.68); obstRect(8.5, -9.68, 4.1, 0.3); box(S, 8.3, 0.04, 0.66, M.stone, 8.5, 0.88, -9.66);
    box(S, 3.6, 0.7, 0.35, M.deskWhite, 6.3, 1.95, -9.82);
    box(S, 0.8, 0.012, 0.42, M.black, 7.0, 0.91, -9.66); cyl(S, 0.012, 0.012, 0.25, M.chrome, 7.0, 1.04, -9.88, 8);
    box(S, 0.45, 0.28, 0.35, M.steel, 4.9, 1.04, -9.66);                                                // microwave
    // kettle & tea set
    const k = new THREE.Group(); cyl(k, 0.1, 0.12, 0.22, M.steel, 0, 0.11, 0, 14); cyl(k, 0.015, 0.03, 0.14, M.steel, 0.14, 0.15, 0, 6).rotation.z = -0.9; k.position.set(9.6, 0.9, -9.7); S.add(k);
    for (let i = 0; i < 5; i++) { const c = cyl(S, 0.04, 0.03, 0.07, M.ceramic, 10.2 + i * 0.12, 0.945, -9.75, 10); }
    box(S, 0.5, 0.02, 0.3, M.woodDark, 10.45, 0.91, -9.55); box(S, 0.3, 0.3, 0.26, M.paper, 11.3, 1.05, -9.8); cyl(S, 0.09, 0.09, 0.2, M.accent, 11.75, 1.0, -9.75, 12);
    box(S, 0.35, 0.4, 0.32, M.darkGrey, 11.2, 1.1, -9.62);
    const fr = new THREE.Group(); box(fr, 0.8, 1.8, 0.7, M.steel, 0, 0.9, 0); box(fr, 0.02, 1.7, 0.01, M.black, 0, 0.9, 0.355); box(fr, 0.03, 0.4, 0.03, M.chrome, 0.3, 1.2, 0.37); fr.position.set(12.9, 0, -9.55); S.add(fr); obstRect(12.9, -9.55, 0.4, 0.35, true);
    const sg = signPlate('TEA CORNER · চা', 2.2, 0.5, { bg: '#2b1a10', fg: '#ffd27a', size: 0.46 }); sg.position.set(10.2, 2.2, -9.88);
    for (const x of [9.0, 12.5]) {
      const t = new THREE.Group(); cyl(t, 0.55, 0.55, 0.04, M.deskWhite, 0, 0.74, 0, 24); cyl(t, 0.04, 0.04, 0.72, M.darkGrey, 0, 0.36, 0, 8); cyl(t, 0.25, 0.25, 0.03, M.darkGrey, 0, 0.015, 0, 16); t.position.set(x, 0, -6.9); S.add(t); obstCircle(x, -6.9, 0.55);
      for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; const s = new THREE.Group(); cyl(s, 0.17, 0.17, 0.05, M.accent, 0, 0.5, 0, 14); cyl(s, 0.025, 0.025, 0.48, M.metalGrey, 0, 0.25, 0, 6); cyl(s, 0.14, 0.14, 0.02, M.darkGrey, 0, 0.01, 0, 12); s.position.set(x + Math.cos(a) * 0.85, 0, -6.9 + Math.sin(a) * 0.85); S.add(s); obstCircle(s.position.x, s.position.z, 0.2); }
      cyl(S, 0.04, 0.04, 0.07, M.ceramic, x, 0.79, -6.9, 8);
    }
    const wd = makeDispenser(); place(wd, 15.55, 0, -8.2, -Math.PI / 2); S.add(wd);
    const bin = new THREE.Group(); cyl(bin, 0.17, 0.14, 0.45, M.metalGrey, 0, 0.225, 0, 12); bin.position.set(15.4, 0, -6.2); S.add(bin); obstCircle(15.4, -6.2, 0.2);
    for (const [x, z, k2, s] of [[3.6, -9.5, 'snake', 1.0], [15.3, -5.7, 'ficus', 1.0]]) { const p = makePlant(k2, s); p.position.set(x, 0, z); S.add(p); }
    const cl = makeClock(0.22); onWall('E', -7.5, 2.4, 0.12, cl, D);
    const nb = new THREE.Group(); box(nb, 1.2, 0.8, 0.03, M.woodLight, 0, 0, 0); box(nb, 0.2, 0.25, 0.005, M.paper, -0.3, 0.1, 0.02); box(nb, 0.2, 0.25, 0.005, M.accent, 0.1, -0.1, 0.02); onWall('E', -6.3, 1.7, 0.12, nb);
  }

  /* ---------- lighting rig ---------- */
  const sun = new THREE.DirectionalLight(0xfff0d2, 3.2);
  sun.position.set(22, 34, 26); sun.target.position.set(0, 0, 0);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 110 });
  sun.shadow.mapSize.set(opts.shadowSize || 2048, opts.shadowSize || 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  LIGHTS.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xe6f0ff, 0x9a9585, 0.55); LIGHTS.add(hemi);

  const lamps = [];
  const lamp = (x, y, z, i = 28, dist = 11) => { const l = new THREE.PointLight(0xfff1d8, i, dist, 2); l.position.set(x, y, z); LIGHTS.add(l); lamps.push({ l, base: i }); return l; };
  lamp(4.5, 2.9, 3.0, 55, 17); lamp(-11, 2.9, 3.5, 40, 14);                                  // office, reception
  lamp(-8, 2.9, -6.0, 38, 14); lamp(6, 2.9, -6.0, 45, 16);                                    // rooms + corridor
  const bossSpot = new THREE.SpotLight(0xffe2b0, 40, 8, 0.6, 0.6, 2); bossSpot.position.set(-11.2, 3.1, -6.2); bossSpot.target.position.set(-11.2, 0.8, -7.8); LIGHTS.add(bossSpot, bossSpot.target);
  lamps.push({ l: bossSpot, base: 40 });

  const MODES = {
    day: { bg: 0xbfe0f7, sun: [0xfff0d2, 3.2, [22, 34, 26]], hemi: [0xe6f0ff, 0x9a9585, 0.55], lamp: 0.55, fix: 0xfff6e0, env: 0.45, exposure: 1.0, lampColor: 0xfff1d8 },
    evening: { bg: 0xf2a06a, sun: [0xff9a55, 2.0, [30, 11, 12]], hemi: [0xffc9a0, 0x50404a, 0.4], lamp: 0.95, fix: 0xffe2b0, env: 0.25, exposure: 1.05, lampColor: 0xffd9a0 },
    night: { bg: 0x0a1024, sun: [0x6f8cff, 0.3, [10, 30, 10]], hemi: [0x1d2a55, 0x07070d, 0.2], lamp: 1.25, fix: 0xfff6e0, env: 0.07, exposure: 1.1, lampColor: 0xfff1d8 },
    alarm: { bg: 0x1a0708, sun: [0xff2a1a, 0.15, [10, 30, 10]], hemi: [0x551111, 0x120404, 0.25], lamp: 1.1, fix: 0xff5a4a, env: 0.05, exposure: 1.0, lampColor: 0xff2a1a },
  };
  let mode = 'day', alarmT = 0;
  function setLightMode(name) {
    const m = MODES[name]; if (!m) return null; mode = name;
    sun.color.set(m.sun[0]); sun.intensity = m.sun[1]; sun.position.set(...m.sun[2]);
    hemi.color.set(m.hemi[0]); hemi.groundColor.set(m.hemi[1]); hemi.intensity = m.hemi[2];
    for (const { l, base } of lamps) { l.color.set(m.lampColor); l.intensity = base * m.lamp; }
    M.lightEm.color.set(m.fix);
    return { bg: m.bg, env: m.env, exposure: m.exposure };
  }
  function setShadows(on) { sun.castShadow = on; }
  /* ---------- collect obstacles for navigation / player collision ---------- */
  S.traverse((o) => {
    const t = o.userData.obst; if (!t || o.parent !== S) return;
    if (t.r) { obstCircle(o.position.x, o.position.z, t.r); return; }
    const c = Math.abs(Math.cos(o.rotation.y)), sn = Math.abs(Math.sin(o.rotation.y));
    obstRect(o.position.x, o.position.z, c * t.hw + sn * t.hd, sn * t.hw + c * t.hd, !!t.tall);
  });
  for (const ch of anchors.chairs) obstCircle(ch.position.x, ch.position.z, 0.3);

  /* ---------- finalize: merge statics, shadow flags ---------- */
  consolidate(S);
  consolidate(CEIL);
  for (const m of CEIL.children) { m.castShadow = m.material === M.ceiling; m.receiveShadow = false; }
  for (const c of anchors.chairs) c.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  for (const d of Object.values(anchors.doors)) for (const p of d.pivots) p.traverse((o) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });

  /* ---------- camera presets & spawn anchors ---------- */
  anchors.views = {
    building: { pos: [-9, 10, 43], target: [-3, 5.5, 10], roof: true },
    overview: { pos: [0, 30, 27], target: [0, 0, 1], roof: false },
    entrance: { pos: [-11, 1.7, 19], target: [-11, 1.4, 8], roof: true },
    reception: { pos: [-7.5, 2.0, 9.2], target: [-12.5, 1.1, 0], roof: true },
    office: { pos: [-4, 2.4, 9.0], target: [8, 0.9, 1], roof: true },
    corridor: { pos: [-15, 1.6, -4], target: [15, 1.4, -4], roof: true },
    boss: { pos: [-6.6, 2.1, -5.6], target: [-12.5, 1.0, -8], roof: true },
    meeting: { pos: [2.4, 2.1, -5.6], target: [-2, 0.9, -8], roof: true },
    pantry: { pos: [4.0, 2.2, -5.6], target: [11, 1.0, -8.5], roof: true },
  };
  anchors.entrancePoint = new THREE.Vector3(-11, 0, 10.5);
  anchors.exitPoint = new THREE.Vector3(13, 0, 10.5);
  anchors.bossSpawn = new THREE.Vector3(-8.5, 0, -6.0);
  anchors.escapeLane = new THREE.Vector3(9.4, 0, 9.0);
  anchors.walkStart = { pos: [-11, 1.65, 8.5], yaw: 0 };
  anchors.chamber = { x: -8.5, z: -6.0, face: -2.4 };          // boss home spot (inside his door, facing his desk)
  anchors.pois = {
    reception: [{ x: -11.0, z: 5.8, face: 0 }, { x: -8.2, z: 5.0, face: Math.PI / 2 }, { x: -12.5, z: 0.6, face: 0 }],
    meeting: [{ x: -5.3, z: -7.5, face: Math.PI / 2 }],
    pantry: [{ x: 10.2, z: -8.55, face: Math.PI }, { x: 10.75, z: -6.0, face: Math.PI }],
  };
  anchors.wanderRect = { x0: -5.5, x1: 15.0, z0: -2.3, z1: 9.4 };

  /* ---------- per-frame update ---------- */
  const tmpDate = new Date();
  function update(dt, t) {
    tmpDate.setTime(Date.now());
    const h = tmpDate.getHours() % 12, mi = tmpDate.getMinutes(), s = tmpDate.getSeconds();
    for (const c of anchors.clocks) {
      c.hh.rotation.z = -((h + mi / 60) / 12) * TAU; c.mh.rotation.z = -((mi + s / 60) / 60) * TAU; c.sh.rotation.z = -(s / 60) * TAU;
    }
    for (const d of Object.values(anchors.doors)) for (const p of d.pivots) {
      const target = p.userData.base + p.userData.dir * d.open * d.openAngle;
      p.rotation.y += (target - p.rotation.y) * Math.min(1, dt * 6);
    }
    if (mode === 'alarm') { alarmT += dt; const k = 0.6 + 0.4 * Math.sin(alarmT * 6); for (const { l, base } of lamps) l.intensity = base * 1.1 * k; }
  }
  function setDoor(name, open) { if (anchors.doors[name]) anchors.doors[name].open = open ? 1 : 0; }
  function toggleDoor(name) { const d = anchors.doors[name]; if (d) d.open = d.open ? 0 : 1; }

  setLightMode('day');
  return { root, anchors, colliders, obstacles, update, setLightMode, setShadows, setRoof, setDoor, toggleDoor, ceiling: CEIL, sun, hemi, lamps, MODES };
}


return { H, buildOffice, consolidate };
})();
const __m_character = (() => {
/* character.js — cartoon characters (Boss + seated employees), procedural rig & animation.
   Boss look follows the reference sheet: cream panjabi with blue embroidered collar/placket,
   black trousers, brown loafers, curly black hair, round glasses, thick black beard, round belly. */

const { consolidate } = __m_office;
const TAU = Math.PI * 2;
const L1 = 0.4, L2 = 0.4, ANK = 0.07, HIP_H = L1 + L2 + ANK, LEFF = 0.74;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function mulberry(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------------------------------------------------------------- textures */
let TX = null;
function cv(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function lattice(g, x0, x1, h, step) {
  g.fillStyle = '#9dbfe8'; g.fillRect(x0, 0, x1 - x0, h);
  g.strokeStyle = '#3d6cb2'; g.lineWidth = 2;
  for (let y = 0; y < h + step; y += step) for (let x = x0; x < x1 + step; x += step) {
    const ox = ((y / step) % 2) * (step / 2);
    g.beginPath(); g.moveTo(x + ox, y - step / 2); g.lineTo(x + ox + step / 2, y); g.lineTo(x + ox, y + step / 2); g.lineTo(x + ox - step / 2, y); g.closePath(); g.stroke();
  }
}
function textures() {
  if (TX) return TX;
  TX = {};
  TX.placket = cv(128, 256, (g, w, h) => {
    g.fillStyle = '#ece9df'; g.fillRect(0, 0, w, h);
    g.save(); g.beginPath(); g.rect(0, 0, 46, h); g.rect(w - 46, 0, 46, h); g.clip(); lattice(g, 0, w, h, 22); g.restore();
    g.fillStyle = '#ece9df'; g.fillRect(46, 0, w - 92, h);
    g.fillStyle = '#c9c5b8'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(w / 2, 34 + i * 46, 6, 0, TAU); g.fill(); }
  });
  TX.collar = cv(256, 32, (g, w, h) => { lattice(g, 0, w, h, 16); }, true);
  return TX;
}

/* --------------------------------------------------------------- materials */
const MC = new Map();
function mat(key, color, o = {}) {
  if (!MC.has(key)) MC.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0, ...o }));
  return MC.get(key);
}

/* -------------------------------------------------------------------- poses
   [sLx, sLz, eL, eLin, sRx, sRz, eR, eRin, lean, headPitch, swing]
   x: negative = forward lift, z: abduction, e: elbow flexion, in: forearm turned inward */
const POSES = {
  relaxed: [0, 0.14, 0.18, 0, 0, 0.14, 0.18, 0, 0, 0, 1],
  behind: [0.55, 0.2, 0.7, 0.9, 0.55, 0.2, 0.7, 0.9, 0.04, 0, 0.15],
  hips: [0.25, 0.62, 1.45, 0.9, 0.25, 0.62, 1.45, 0.9, 0, 0, 0.3],
  chin: [-0.55, 0.05, 1.5, 0.5, -0.85, 0.1, 2.1, 0.2, 0.06, 0.08, 0],
  talk: [-0.3, 0.25, 0.9, 0.2, -0.7, 0.3, 1.2, 0.1, 0.03, 0, 0.2],
  point: [0.25, 0.62, 1.45, 0.9, -1.5, 0.05, 0.05, 0, 0.08, 0, 0],
  angry: [-0.6, 0.35, 1.4, 0.3, -0.6, 0.35, 1.4, 0.3, 0.14, 0.12, 0],
  wave: [0, 0.14, 0.18, 0, 0, 2.35, 0.6, 0, 0, 0, 0.3],
  type: [-0.95, 0.12, 1.15, 0.1, -0.95, 0.12, 1.15, 0.1, 0.12, 0.18, 0],
  phone: [-0.7, 0.1, 1.3, 0.5, -0.9, 0.1, 2.0, 0.2, 0.18, 0.4, 0],
  sleep: [-0.1, 1.5, 2.2, 0.5, -0.1, 1.5, 2.2, 0.5, -0.25, -0.45, 0],
  run: [0, 0.12, 1.25, 0, 0, 0.12, 1.25, 0, 0.2, 0, 1.7],
};
const EXPR = { happy: [-0.12, 0.124, 0.3], focus: [0.14, 0.12, 0.0], angry: [0.58, 0.104, 0.9], scared: [-0.35, 0.135, 0.5] };
const RED = new THREE.Color(0xd9503a);

/* =================================================================== build */
function makeCharacter(o = {}) {
  const boss = !!o.boss, sc = o.scale ?? (boss ? 0.86 : 0.8), fat = o.fat ?? (boss ? 1.0 : 0.8);
  const rng = mulberry(o.seed ?? 7), tx = textures();
  const shirt = mat('shirt' + (o.shirt ?? 0xeceae2), o.shirt ?? 0xeceae2, { roughness: 0.85 });
  const pants = mat('pants' + (o.pants ?? 0x17181c), o.pants ?? 0x17181c, { roughness: 0.8 });
  const shoeM = mat('shoe', 0x4a2a1c, { roughness: 0.35 });
  const hairM = mat('hair' + (o.hair ?? 0x0e0e12), o.hair ?? 0x0e0e12, { roughness: 0.55 });
  const baseSkin = new THREE.Color(o.skin ?? 0xc98a5e);
  const skin = new THREE.MeshStandardMaterial({ color: baseSkin.clone(), roughness: 0.62 });
  const embM = new THREE.MeshStandardMaterial({ map: tx.placket, roughness: 0.8 });
  const collarM = new THREE.MeshStandardMaterial({ map: tx.collar, roughness: 0.8, side: THREE.DoubleSide });
  const white = mat('white', 0xfafafa, { roughness: 0.4 }), black = mat('blk', 0x0b0b0d, { roughness: 0.4 });
  const dark = mat('mouth', 0x4a1417, { roughness: 0.6 }), frame = mat('frame', 0x16171b, { roughness: 0.35, metalness: 0.4 });

  const mk = (g, m) => new THREE.Mesh(g, m);
  const sph = (p, r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = mk(new THREE.SphereGeometry(r, 14, 10), m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); p.add(q); return q; };
  const cyl = (p, rt, rb, h, m, x, y, z, seg = 14) => { const q = mk(new THREE.CylinderGeometry(rt, rb, h, seg), m); q.position.set(x, y, z); p.add(q); return q; };
  const grp = (p, x = 0, y = 0, z = 0) => { const q = new THREE.Group(); q.position.set(x, y, z); p.add(q); return q; };

  const root = new THREE.Group(); root.scale.setScalar(sc);
  const hips = grp(root, 0, HIP_H, 0), torso = grp(hips);

  /* --- tunic (panjabi): lathe body + embroidered placket + collar --- */
  const prof = [[0.001, -0.31], [0.3, -0.31], [0.31, -0.15], [0.31, 0], [0.355, 0.2], [0.34, 0.38], [0.3, 0.52], [0.24, 0.62], [0.14, 0.69], [0.001, 0.73]].map(([r, y]) => [r * fat, y]);
  const rAt = (y) => { for (let i = 0; i < prof.length - 1; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1]; if (y >= y0 && y <= y1) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0 || 1); } return 0.1; };
  const bodyG = grp(torso);
  { const lg = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 28); lg.scale(1, 1, 1.08); bodyG.add(mk(lg, shirt)); }
  { // embroidered placket following the belly curve
    const rows = 16, cols = 6, pos = [], uv = [], idx = [];
    for (let r = 0; r <= rows; r++) {
      const t = r / rows, y = 0.675 - t * 0.55, hw = 0.075 * fat * (t < 0.82 ? 1 : (1 - t) / 0.18), rr = rAt(y);
      for (let c = 0; c <= cols; c++) {
        const u = (c / cols) * 2 - 1, x = u * hw, zz = Math.sqrt(Math.max(0, rr * rr * 1.1664 * (1 - (x * x) / (rr * rr)))) + 0.006;
        pos.push(x, y, zz); uv.push(c / cols, 1 - t);
      }
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals(); bodyG.add(mk(g, embM));
  }
  { const c = cyl(bodyG, 0.118 * fat + 0.02, 0.135 * fat + 0.02, 0.06, collarM, 0, 0.7, 0.01, 22); c.scale.z = 1.05; }
  cyl(bodyG, 0.075, 0.085, 0.12, skin, 0, 0.76, 0, 12);
  sph(bodyG, 0.105, shirt, 0.3 * fat + 0.02, 0.58, 0); sph(bodyG, 0.105, shirt, -0.3 * fat - 0.02, 0.58, 0);
  consolidate(bodyG);

  /* --- arms --- */
  const arm = (sgn) => {
    const sh = grp(torso, sgn * (0.3 * fat + 0.02), 0.58, 0);
    const ua = grp(sh); cyl(ua, 0.085, 0.075, 0.3, shirt, 0, -0.15, 0); consolidate(ua);
    const el = grp(sh, 0, -0.3, 0); el.rotation.order = 'YXZ'; sph(el, 0.075, shirt, 0, 0, 0);
    const fa = grp(el); cyl(fa, 0.07, 0.063, 0.26, shirt, 0, -0.13, 0); cyl(fa, 0.067, 0.067, 0.035, collarM, 0, -0.255, 0, 12);
    sph(fa, 0.064, skin, 0, -0.32, 0, 1, 1.2, 0.85); sph(fa, 0.026, skin, -sgn * 0.05, -0.3, 0.03); consolidate(fa);
    return { sh, el };
  };
  const aL = arm(1), aR = arm(-1);
  let phone = null;
  if (!boss) { phone = mk(new THREE.BoxGeometry(0.05, 0.1, 0.012), mat('phone', 0x14161c, { roughness: 0.3 })); phone.position.set(0, -0.34, 0.05); phone.visible = false; phone.userData.keep = true; aR.el.add(phone); }

  /* --- legs --- */
  const leg = (sgn) => {
    const hp = grp(hips, sgn * 0.13, 0, 0);
    const th = grp(hp); cyl(th, 0.115, 0.09, 0.4, pants, 0, -0.2, 0, 14); consolidate(th);
    const kn = grp(hp, 0, -L1, 0); sph(kn, 0.09, pants, 0, 0, 0);
    const sn = grp(kn); cyl(sn, 0.088, 0.075, 0.4, pants, 0, -0.2, 0, 14); sph(sn, 0.082, pants, 0, -0.38, 0, 1, 0.6, 1); consolidate(sn);
    const ft = grp(kn, 0, -L2, 0); sph(ft, 0.08, shoeM, 0, -0.04, 0.05, 1, 0.7, 2.1); cyl(ft, 0.07, 0.075, 0.012, black, 0, -0.068, 0.05, 10); consolidate(ft);
    return { hp, kn, ft };
  };
  const lL = leg(1), lR = leg(-1);

  /* --- head --- */
  const neck = grp(torso, 0, 0.74, 0), head = neck;
  const hb = grp(head, 0, 0.22, 0), face = grp(head, 0, 0.22, 0);
  const R = 0.235;
  sph(hb, R, skin, 0, 0, 0, 1, 1.06, 1);
  for (const s of [-1, 1]) sph(hb, 0.05, skin, s * 0.232, -0.01, 0, 0.5, 1, 0.8);
  sph(hb, 0.05, skin, 0, -0.005, 0.235, 1, 0.9, 1);
  for (const s of [-1, 1]) { sph(hb, 0.056, white, s * 0.087, 0.045, 0.19); sph(hb, 0.028, black, s * 0.087, 0.045, 0.236); }
  for (const s of [-1, 1]) { const t = mk(new THREE.TorusGeometry(0.079, 0.009, 6, 20), frame); t.position.set(s * 0.087, 0.045, 0.248); hb.add(t); const a = mk(new THREE.BoxGeometry(0.01, 0.01, 0.22), frame); a.position.set(s * 0.17, 0.05, 0.14); hb.add(a); }
  { const b = mk(new THREE.BoxGeometry(0.035, 0.009, 0.009), frame); b.position.set(0, 0.052, 0.25); hb.add(b); }
  if (o.beard ?? boss) { // thick black beard + moustache
    const bd = mk(new THREE.SphereGeometry(0.258, 20, 12, 0, TAU, Math.PI * 0.5, Math.PI * 0.5), hairM); bd.position.set(0, -0.03, 0); bd.scale.set(1.0, 1.05, 1.04); hb.add(bd);
    sph(hb, 0.1, hairM, 0, -0.2, 0.12, 1.2, 0.9, 0.9);
    for (const s of [-1, 1]) { sph(hb, 0.04, hairM, s * 0.04, -0.043, 0.252, 1.7, 0.75, 0.8); sph(hb, 0.06, hairM, s * 0.2, -0.05, 0.06, 0.7, 1.3, 1); }
  }
  // curly hair: cap + many curls
  { const cap = mk(new THREE.SphereGeometry(0.25, 24, 14, 0, TAU, 0, 1.18), hairM); cap.rotation.x = -0.32; cap.position.y = 0.01; cap.scale.y = 1.06; hb.add(cap); }
  const curls = boss ? 46 : 14, cr = boss ? 0.052 : 0.04;
  for (let i = 0; i < curls; i++) {
    const th = Math.acos(1 - rng() * 1.55), ph = rng() * TAU;
    const x = Math.sin(th) * Math.sin(ph), y = Math.cos(th), z = Math.sin(th) * Math.cos(ph);
    if (z > 0.2 && y < 0.62) continue;
    const rad = 0.245 + rng() * 0.02, s = cr + rng() * cr * 0.7;
    sph(hb, s, hairM, x * rad, y * rad * 1.06 + 0.01, z * rad);
  }
  if (o.headphones) {
    const band = mk(new THREE.TorusGeometry(0.255, 0.014, 6, 20, Math.PI), mat('hp', 0x1b2a4a, { roughness: 0.5 })); band.position.y = 0.0; hb.add(band);
    for (const s of [-1, 1]) { const c = cyl(hb, 0.065, 0.065, 0.05, mat('hp', 0x1b2a4a), s * 0.255, 0, 0, 14); c.rotation.z = Math.PI / 2; }
  }
  consolidate(hb);

  /* --- expressive parts (separate meshes) --- */
  const browM = hairM;
  const brows = [-1, 1].map((s) => { const b = mk(new THREE.BoxGeometry(0.1, 0.024, 0.03), browM); b.position.set(s * 0.087, 0.124, 0.214); face.add(b); return b; });
  const mouthArc = mk(new THREE.TorusGeometry(0.052, 0.011, 6, 14, Math.PI), dark); mouthArc.position.set(0, -0.066, boss ? 0.262 : 0.226); mouthArc.rotation.z = Math.PI; face.add(mouthArc);
  const mouthOpen = mk(new THREE.SphereGeometry(0.05, 12, 8), dark); mouthOpen.position.set(0, -0.085, boss ? 0.258 : 0.222); mouthOpen.scale.set(1.05, 0.6, 0.3); mouthOpen.visible = false; face.add(mouthOpen);
  const teeth = mk(new THREE.BoxGeometry(0.075, 0.017, 0.01), white); teeth.position.set(0, -0.064, boss ? 0.272 : 0.236); teeth.visible = false; face.add(teeth);

  /* --- shadows --- */
  root.traverse((q) => { if (q.isMesh) { q.castShadow = boss; q.receiveShadow = true; } });

  /* ------------------------------------------------------------ animation */
  const c = {
    root, hips, torso, head, boss, scale: sc, skin, anger: 0, seat: null, phase: 0, t: rng() * 10, walkAmt: 0, phone,
    cur: POSES.relaxed.slice(), expr: [-0.12, 0.124, 0.3], headYaw: 0, headPitch: 0, mouth: 0.3,
  };
  c.sit = (y, z = 0.1) => { c.seat = { y, z }; };
  c.stand = () => { c.seat = null; };

  /** inp: { dt, pose, expr, speed(m/s world), moved(m world), turn(rad/s), look:{yaw,pitch}, talk, anger } */
  c.update = (dt, inp) => {
    c.t += dt; const t = c.t, k = 1 - Math.exp(-dt * 9);
    const P = POSES[inp.pose] || POSES.relaxed, cur = c.cur;
    for (let i = 0; i < 11; i++) cur[i] += (P[i] - cur[i]) * k;

    // walking amplitude + phase driven by distance travelled → no foot sliding
    const speed = inp.speed || 0, turning = Math.abs(inp.turn || 0);
    let target = clamp(speed / 1.2, 0, 1.3); if (speed < 0.15 && turning > 0.6) target = 0.35;
    if (c.seat) target = 0;
    c.walkAmt += (target - c.walkAmt) * (1 - Math.exp(-dt * 8));
    const W = c.walkAmt, A = 0.5 * Math.min(W, 1.15);
    if (W > 0.02) {
      const dist = speed >= 0.15 ? (inp.moved || 0) / sc : turning * dt * 0.22;
      c.phase += clamp((Math.PI * dist) / (2 * LEFF * Math.max(A, 0.25)), 0, 0.5);
    }
    const ph = c.phase;

    // arms
    const sw = cur[10] * W, ang = inp.pose;
    let xL = 0, xR = 0, eL = 0, eR = 0, zR = 0;
    if (ang === 'talk') { xR = Math.sin(t * 3) * 0.25; eR = Math.sin(t * 4.4) * 0.35; xL = Math.sin(t * 2.3 + 1) * 0.12; }
    else if (ang === 'angry') { xL = Math.sin(t * 14) * 0.12; xR = Math.sin(t * 14 + 1) * 0.12; eL = Math.sin(t * 11) * 0.12; }
    else if (ang === 'point') xR = Math.sin(t * 6) * 0.04;
    else if (ang === 'wave') zR = Math.sin(t * 7) * 0.4;
    else if (ang === 'type') { xL = Math.sin(t * 9) * 0.05; eL = Math.sin(t * 13) * 0.1; xR = Math.sin(t * 10 + 2) * 0.05; eR = Math.sin(t * 12) * 0.1; }
    else if (ang === 'sleep') { eL = Math.sin(t * 1.5) * 0.03; }
    const swing = 0.55 * sw * Math.sin(ph);
    aL.sh.rotation.set(cur[0] + xL + swing, 0, cur[1]);
    aR.sh.rotation.set(cur[4] + xR - swing, 0, -(cur[5] + zR));
    aL.el.rotation.set(-(cur[2] + eL + 0.25 * W * (1 - Math.cos(ph)) * 0.5), -cur[3], 0);
    aR.el.rotation.set(-(cur[6] + eR + 0.25 * W * (1 + Math.cos(ph)) * 0.5), cur[7], 0);
    if (phone) phone.visible = ang === 'phone';

    // legs + ground contact
    if (c.seat) {
      const cp = clamp((c.seat.y - L2 - ANK) / L1, -1, 1), phi = Math.acos(cp);
      for (const [l, s] of [[lL, 1], [lR, -1]]) { l.hp.rotation.set(-phi, 0, s * 0.06); l.kn.rotation.set(phi, 0, 0); l.ft.rotation.x = 0; }
      hips.position.set(0, c.seat.y, c.seat.z);
    } else {
      let maxLen = 0;
      for (const [l, off] of [[lL, 0], [lR, Math.PI]]) {
        const p = ph + off, phi = A * Math.sin(p), sg = Math.max(0, Math.cos(p));
        const kb = 0.05 + 0.9 * (A / 0.5) * Math.pow(sg, 1.5);
        l.hp.rotation.set(-phi, 0, 0); l.kn.rotation.set(kb, 0, 0); l.ft.rotation.x = phi - kb - 0.22 * sg * (A / 0.5);
        const len = L1 * Math.cos(phi) + L2 * Math.cos(phi - kb) + ANK; if (len > maxLen) maxLen = len;
      }
      hips.position.set(Math.sin(ph) * 0.015 * W, maxLen, 0);
    }

    // torso
    const sh = inp.anger > 0.5 ? Math.sin(t * 38) * 0.006 : 0;
    torso.rotation.set(cur[8] + 0.04 * Math.min(W, 1), Math.sin(ph) * 0.1 * W, Math.sin(ph) * 0.03 * W - clamp((inp.turn || 0) * 0.02, -0.08, 0.08));
    torso.scale.y = 1 + Math.sin(t * 2) * 0.008; torso.position.x = sh;

    // head look
    const lk = inp.look || { yaw: 0, pitch: 0 }, k2 = 1 - Math.exp(-dt * 7);
    c.headYaw += (clamp(lk.yaw, -1.1, 1.1) - c.headYaw) * k2; c.headPitch += (clamp(lk.pitch, -0.4, 0.4) - c.headPitch) * k2;
    head.rotation.set(c.headPitch + cur[9], c.headYaw - torso.rotation.y * 0.5, 0);

    // face
    const E = EXPR[inp.expr] || EXPR.happy, ex = c.expr;
    for (let i = 0; i < 3; i++) ex[i] += (E[i] - ex[i]) * k;
    let mouth = ex[2]; if (inp.talk) mouth = Math.min(1, mouth + 0.4 * Math.abs(Math.sin(t * 13)));
    brows[0].rotation.z = -ex[0]; brows[1].rotation.z = ex[0]; brows[0].position.y = brows[1].position.y = ex[1];
    const open = mouth >= 0.12; mouthOpen.visible = open; teeth.visible = open && mouth > 0.2; mouthArc.visible = !open;
    mouthOpen.scale.y = 0.15 + 0.85 * mouth * 0.9; mouthArc.scale.y = ex[0] > 0.1 ? 0.3 : 1;
    c.anger += ((inp.anger || 0) - c.anger) * k;
    skin.color.copy(baseSkin).lerp(RED, 0.45 * c.anger);
  };
  return c;
}

/* ================================================================ employees */
const SHIRTS = [0x24347a, 0x1f8a46, 0x7b1f3d, 0x22252b, 0x1e7f86, 0xd9d4c8, 0x4a3a8c];
const SKINS = [0xc98a5e, 0xb9794d, 0xd39a6d, 0xa66a43];
function makeEmployee(i, activity) {
  const r = mulberry(1000 + i * 31);
  return makeCharacter({
    boss: false, seed: 100 + i, shirt: SHIRTS[Math.floor(r() * SHIRTS.length)], pants: r() < 0.55 ? 0xeeeeea : 0x1d2026,
    skin: SKINS[Math.floor(r() * SKINS.length)], scale: 0.76 + r() * 0.1, fat: 0.72 + r() * 0.12, beard: r() < 0.25, headphones: r() < 0.5 && activity !== 'sleep',
  });
}

return { POSES, makeCharacter, makeEmployee };
})();

const O=__m_office.buildOffice({});window.CCO=O;const R=O.root;
const drop=[];R.traverse(o=>{if(o.isLight||o.name==='lights'||o.name==='ceiling')drop.push(o)});drop.forEach(o=>o.parent&&o.parent.remove(o));
const SH=[0x24347a,0x1f8a46,0x7b1f3d,0x22252b,0x1e7f86,0xd9d4c8],emps=[];
O.anchors.seats.forEach((s,i)=>{if(i%3===2)return;const ch=__m_character.makeCharacter({boss:false,seed:100+i,shirt:SH[i%6],pants:0x1d2026,skin:0xc98a5e,scale:.8,fat:.76,beard:i%4===1,headphones:i%2===0});
const ry=s.chair.rotation.y;ch.root.position.set(s.x+Math.sin(ry)*.1,0,s.z+Math.cos(ry)*.1);ch.root.rotation.y=ry;ch.sit(.6/ch.scale,0);R.add(ch.root);emps.push(ch)});
const boss=__m_character.makeCharacter({boss:true,seed:11});boss.root.position.set(-8.5,0,-6);R.add(boss.root);
const st={pose:'type',expr:'neutral',speed:0,moved:0,turn:0,look:{yaw:0,pitch:.1},talk:false,anger:0};
const A=O.anchors,CL=.25,NX=128,NZ=80,grid=new Uint8Array(NX*NZ);
const obs=O.obstacles.concat([-14,-11,-8].flatMap(x=>[[x,2,.8,.5],[x,6,.8,.5]]).map(([x,z,w,d])=>({k:'r',minX:x-w,maxX:x+w,minZ:z-d,maxZ:z+d})));
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=-16+(i+.5)*CL,z=-10+(j+.5)*CL,p=.2;
grid[j*NX+i]=obs.some(o=>o.k==='c'?Math.hypot(x-o.x,z-o.z)<o.r+p:x>o.minX-p&&x<o.maxX+p&&z>o.minZ-p&&z<o.maxZ+p)?1:0}
const cell=(x,z)=>Math.max(0,Math.min(NZ-1,Math.floor((z+10)/CL)))*NX+Math.max(0,Math.min(NX-1,Math.floor((x+16)/CL)));
const pos=k=>[-16+(k%NX+.5)*CL,-10+(Math.floor(k/NX)+.5)*CL];
const free=(x,z)=>{let best=0,bd=1e9;grid.forEach((v,k)=>{if(v)return;const p=pos(k),d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;best=k}});return best};
function path(x0,z0,x1,z1){const a=free(x0,z0),b=free(x1,z1),from=new Int32Array(NX*NZ).fill(-1),q=[b];from[b]=b;
for(let h=0;h<q.length&&from[a]<0;h++){const k=q[h],i=k%NX,j=(k-i)/NX;[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([u,v])=>{const I=i+u,J=j+v,n=J*NX+I;
if(I<0||J<0||I>=NX||J>=NZ||from[n]>=0||grid[n]||(u&&v&&(grid[k+u]||grid[k+v*NX])))return;from[n]=k;q.push(n)})}
const out=[];if(from[a]>=0)for(let k=a;k!==b;k=from[k])out.push(pos(from[k]));out.push([x1,z1]);return out}
const bubble=c=>{const cv=document.createElement('canvas');cv.width=512;cv.height=128;const t=new THREE.CanvasTexture(cv),s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false}));
s.scale.set(3.2,.56,1);s.visible=false;R.add(s);return{c,s,cv,t,left:0}};
const say=(b,text,sec=3)=>{const g=b.cv.getContext('2d');g.clearRect(0,0,512,128);g.fillStyle='rgba(255,255,255,.95)';g.fillRect(4,14,504,100);g.fillStyle='#0b2545';g.font='bold 38px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,66,484);b.t.needsUpdate=true;b.left=sec};
const act=c=>({c,b:bubble(c),in:{...st},gen:null,home:{p:c.root.position.clone(),r:c.root.rotation.y}});
const staff=emps.map(act),B=act(boss);B.in.pose='relaxed';let bossSitting=false,visitor=null,wait=15,caught=0;
function*pause(a,s,pose,talk){a.in.pose=pose;a.in.talk=!!talk;while(s>0)s-=yield;a.in.talk=false}
function*walk(a,x,z){const r=a.c.root;a.c.stand();a.in.pose='relaxed';
for(const[tx,tz]of path(r.position.x,r.position.z,x,z)){for(;;){const dt=yield,dx=tx-r.position.x,dz=tz-r.position.z,d=Math.hypot(dx,dz),m=Math.min(d,1.4*dt);
if(d<.04)break;r.position.x+=dx/d*m;r.position.z+=dz/d*m;let e=Math.atan2(dx,dz)-r.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));r.rotation.y+=e*Math.min(1,dt*10);a.in.speed=.8;a.in.moved=m*.6}}
a.in.speed=a.in.moved=0}
const sitAt=(a,p,r)=>{a.c.root.position.copy(p);a.c.root.rotation.y=r;a.c.sit(.6/a.c.scale,0)};
const chair=A.props.bossChair.position,bossSeat=new THREE.Vector3(chair.x,0,chair.z+.1);
function*bossLife(){for(;;){
for(let n=0;n<4;n++){const e=staff[Math.floor(Math.random()*staff.length)];if(e===visitor)continue;const h=e.home;
yield*walk(B,h.p.x-Math.sin(h.r)*.8,h.p.z-Math.cos(h.r)*.8);B.c.root.rotation.y=h.r;
if(e.slack){say(B.b,'ফাঁকি দিচ্ছ? কাজ করো! ('+(++caught)+')');yield*pause(B,2.5,'angry',1);e.slack=null;e.in.pose='type';say(e.b,'সরি বস!');yield*pause(B,1.5,'point')}
else{say(B.b,'ভালো, চালিয়ে যাও');yield*pause(B,2,'talk',1)}}
yield*walk(B,chair.x+.9,chair.z);sitAt(B,bossSeat,0);bossSitting=true;B.in.pose='type';let s=30;while(s>0||visitor)s-=yield;bossSitting=false}}
function*visit(a){say(a.b,'বসের রুমে যাচ্ছি');yield*walk(a,chair.x,-6.5);a.c.root.rotation.y=Math.PI;
say(a.b,'বস, একটা কথা ছিল');yield*pause(a,3,'talk',1);say(B.b,'হ্যাঁ, বলো');B.in.talk=true;yield*pause(a,3,'relaxed');B.in.talk=false;
say(a.b,'ধন্যবাদ বস');yield*pause(a,2,'talk',1);yield*walk(a,a.home.p.x-Math.sin(a.home.r)*.6,a.home.p.z-Math.cos(a.home.r)*.6);sitAt(a,a.home.p,a.home.r);a.in.pose='type';visitor=null}
B.gen=bossLife();B.gen.next();
const bd=()=>window.VISIT&&VISIT.doors.find(d=>d.cc===A.doors.boss);let near=false,slackT=0;
const tick=dt=>{dt=Math.min(dt||0,.05);
if((slackT-=dt)<0){slackT=5;const e=staff[Math.floor(Math.random()*staff.length)];if(e!==visitor&&staff.filter(x=>x.slack).length<4){e.slack=Math.random()<.5?'phone':'sleep';e.in.pose=e.slack;say(e.b,e.slack==='phone'?'📱 ফেসবুক...':'😴 ঘুম...',4)}}
if(bossSitting&&!visitor&&(wait-=dt)<0){wait=20+Math.random()*25;const e=staff[Math.floor(Math.random()*staff.length)];e.slack=null;visitor=e;e.gen=visit(e);e.gen.next()}
let n=false;[B,...staff].forEach(a=>{if(a.gen&&a.gen.next(dt).done)a.gen=null;a.c.update(dt,a.in);const p=a.c.root.position;
if(Math.hypot(p.x+8.5,p.z+5)<1.3)n=true;if((a.b.left-=dt)>0){a.b.s.visible=true;a.b.s.position.set(p.x,2.3,p.z)}else a.b.s.visible=false});
if(n!==near){near=n;const d=bd();if(d)d.t=n?1:0}};tick(.016);
{const mt=c=>new THREE.MeshStandardMaterial({color:c,roughness:.8}),fab=mt(0x1f5f8b),wd=mt(0x8a5a33),dk=mt(0x23272e),wh=mt(0xf2f2f2),gr=mt(0x2e7d46);
const bx=(g,w,h,d,m,x,y,z)=>{const e=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);e.position.set(x,y,z);g.add(e);return e};
[-14,-11,-8].forEach(x=>[2,6].forEach(z=>{bx(R,1.6,.07,.8,wd,x,.74,z);for(const a of[-.7,.7])bx(R,.08,.72,.7,dk,x+a,.36,z);bx(R,.6,.4,.05,dk,x,1.1,z-.2);bx(R,.5,.33,.02,fab,x,1.1,z-.17);bx(R,.55,.09,.55,dk,x,.52,z+.75);bx(R,.55,.6,.08,dk,x,.9,z+1.05);
const ch=__m_character.makeCharacter({boss:false,seed:300-x*7+z,shirt:SH[(z-x)%6],pants:0x1d2026,skin:0xc98a5e,scale:.8,fat:.76,beard:z>3});ch.root.position.set(x,0,z+.65);ch.root.rotation.y=Math.PI;ch.sit(.6/ch.scale,0);R.add(ch.root);const a=act(ch);a.in.pose='type';staff.push(a)}));
for(const [x,z] of[[-15.2,9],[-15.2,-.2],[-7,9]]){bx(R,.5,.55,.5,wd,x,.27,z);const l=new THREE.Mesh(new THREE.SphereGeometry(.5,12,10),gr);l.position.set(x,1.05,z);l.scale.y=1.4;R.add(l)}
bx(R,.5,1.1,.5,wh,-7,.55,.2);const j=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.5,14),mt(0x7cc8f0));j.position.set(-7,1.35,.2);R.add(j);
const cv=document.createElement('canvas');cv.width=512;cv.height=128;const q=cv.getContext('2d');q.fillStyle='#0b2545';q.fillRect(0,0,512,128);q.fillStyle='#fff';q.font='bold 58px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('MODERATOR ROOM',256,66,490);
const s=new THREE.Mesh(new THREE.PlaneGeometry(3,.75),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));s.position.set(-6.1,2.3,1.5);s.rotation.y=-Math.PI/2;R.add(s);s.visible=false;window.CCS=s;window.CCwait=1}
R.scale.set(.556,.8,.65);R.position.set(-2.5,.21,0);floors[1].add(R);
{const G=new THREE.Group(),al=new THREE.MeshStandardMaterial({color:0x2b3138,metalness:.7,roughness:.4}),gl=new THREE.MeshStandardMaterial({color:0x9fd8ee,transparent:true,opacity:.3}),wl=new THREE.MeshStandardMaterial({color:0xf0eee8});
const bx=(w,h,d,m,x,y,z)=>{const e=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);e.position.set(x,y,z);G.add(e)};
bx(.65,2.9,.15,wl,6.72,1.65,.4);bx(2.95,2.9,.15,wl,10.12,1.65,.4);bx(1.6,.65,.15,wl,7.85,2.78,.4);
for(const x of[7.05,8.65])bx(.08,2.25,.2,al,x,1.33,.4);const leaf=(x,hx)=>{const L=new THREE.Group(),a=new THREE.Mesh(new THREE.BoxGeometry(.76,2.2,.04),gl),h=new THREE.Mesh(new THREE.BoxGeometry(.04,.5,.12),al);a.position.set(x,1.3,.4);h.position.set(hx,1.3,.4);L.add(a,h);G.add(L);return L};
const L1=leaf(7.45,7.75),L2=leaf(8.25,7.95);let op=0;const pt=window.peopleTick;window.peopleTick=(dt,n)=>{pt&&pt(dt,n);const want=cur===1||(lift.fl===1&&lift.state==='open')||!!(window.DSX&&DSX.F.m==='fp'&&DSX.F.y>FH-1&&DSX.F.y<5*FH+1.5&&Math.hypot(DSX.F.x-7.85,DSX.F.z-.4)<2.4);op+=((want?1:0)-op)*Math.min(1,dt*3);L1.position.x=-.72*op;L2.position.x=.72*op};
floors[1].add(G);window.CCG=G}
const inBoss=o=>{for(;o;o=o.parent)if(o===boss.root)return true;return false};
const copy=src=>{const a=[],keep=[];src.traverse(o=>{a.push(o);keep.push(o.userData);o.userData={}});const c=src.clone(true),b=[];c.traverse(o=>b.push(o));a.forEach((o,i)=>o.userData=keep[i]);return{c,a,b}};
const copies=[[2,{boss:true,seed:52,shirt:0x1f3a5f,pants:0x22252b,hair:0x8a8a8a,fat:1.15,scale:.9}],[3,{boss:true,seed:93,shirt:0x7b1f3d,pants:0x3a3f45,skin:0xa66a43,beard:true,fat:.82,scale:.84}],[4,{boss:true,seed:64,shirt:0x2b3a91,pants:0x22252b,fat:.9,scale:.86}],[5,{boss:true,seed:71,shirt:0x1d5c4a,pants:0x22252b,fat:.95,scale:.86}]].map(([f,o])=>{
const A_=copy(R),D=copy(window.CCG);floors[f].add(A_.c,D.c);const pairs=[];
[A_,D].forEach(k=>k.a.forEach((n,i)=>{if(inBoss(n)){if(n===boss.root)k.b[i].visible=false}else pairs.push([n,k.b[i]])}));
if(f===4){const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');q.fillStyle='#0b2545';q.fillRect(0,0,512,128);q.fillStyle='#fff';q.font='bold 58px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('EXECUTIVE ROOM',256,66,490);A_.b[A_.a.indexOf(window.CCS)].material=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})}
const nb=__m_character.makeCharacter(o);A_.c.add(nb.root);return{f,pairs,nb,sat:false}});
const prev=window.peopleTick;window.peopleTick=(dt,n)=>{prev&&prev(dt,n);tick(dt);const d=Math.min(dt||0,.05);
copies.forEach(k=>{if(!floors[k.f].visible)return;k.pairs.forEach(([a,b])=>{b.position.copy(a.position);b.quaternion.copy(a.quaternion);b.scale.copy(a.scale);b.visible=a.visible});
if(bossSitting!==k.sat){k.sat=bossSitting;bossSitting?k.nb.sit(.6/k.nb.scale,0):k.nb.stand()}k.nb.root.position.copy(boss.root.position);k.nb.root.rotation.y=boss.root.rotation.y;k.nb.update(d,B.in)})};
floors.forEach(f=>f.traverse(o=>{if(!o.isSprite)return;o.material=o.material.clone();o.onBeforeRender=(r,sc,cam)=>{const p=cam.position,y=p.y-f.position.y;o.material.opacity=Math.abs(p.x)<W/2&&Math.abs(p.z)<D/2&&y>0&&y<FH?1:0}}));
window.CCoffice=emps.length;window.CCchar=__m_character.makeCharacter;
}catch(e){console.error('call center',e);window.CCerr=e.stack}})();
