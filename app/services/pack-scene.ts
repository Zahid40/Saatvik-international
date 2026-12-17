// 3D private-label mock-up (three.js): a PET jar, a stand-up pouch and a pillow pouch (added 2026-11-25) carrying a generic "Your Brand Name"
// mark (client 2026-11-20: show the buyer's brand, not the Saatvik logo), turning slowly through 360°.
// Drag to spin. Loaded on demand by ./pack-showcase.tsx; never imported on the server.
//
// Labels are drawn on canvases. Product names on the packs are examples to show the idea, not a retail range.
import * as THREE from 'three';

export interface PackScene {
  setActive(active: boolean): void;
  setReducedMotion(reduced: boolean): void;
  dispose(): void;
}

interface Options {
  reducedMotion: boolean;
}

const INK = '#461025';
const GREEN = '#1c3d2b';
const GOLD = '#a8862f';
const CREAM = '#fcf4e6';
const PLUM = '#5a1f3c';
const PERI = '#e0412b';


function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color: string, weight = 700, font = 'Outfit, Arial, sans-serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2);
  ctx.fill();
}

/** Generic placeholder brand mark: a small leaf sprig over "Your / Brand / NAME". `scale` 1 = ~300 px tall. */
function brandMark(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number) {
  const s = scale;
  // leaf sprig
  ctx.save();
  ctx.translate(cx, cy - 118 * s);
  ctx.fillStyle = GOLD;
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.rotate(dir * 0.7);
    ctx.beginPath();
    ctx.ellipse(0, -22 * s, 11 * s, 24 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  text(ctx, 'Your', cx, cy - 62 * s, 52 * s, GREEN, 500, 'Georgia, "Times New Roman", serif');
  text(ctx, 'Brand', cx, cy + 12 * s, 112 * s, GREEN, 800, 'Ubuntu, Arial, sans-serif');
  ctx.save();
  ctx.font = `700 ${30 * s}px Outfit, Arial, sans-serif`;
  ctx.letterSpacing = `${10 * s}px`;
  ctx.fillStyle = GOLD;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NAME', cx + 5 * s, cy + 86 * s);
  ctx.restore();
}

/** Wrap-around jar label: front panel with the brand mark, back panel with pack notes. */
function jarLabel(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 820;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // top + bottom bands
  ctx.fillStyle = GREEN;
  ctx.fillRect(0, 0, canvas.width, 70);
  ctx.fillRect(0, canvas.height - 70, canvas.width, 70);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, 70, canvas.width, 12);
  ctx.fillRect(0, canvas.height - 82, canvas.width, 12);

  // Front (u = 0.5 faces the camera at rotation 0 with texture offset.x = 0.5).
  const fx = canvas.width * 0.5;
  brandMark(ctx, fx, 245, 1.08);
  text(ctx, 'ROASTED MAKHANA', fx, 468, 76, GREEN, 800, 'Ubuntu, Arial, sans-serif');
  pill(ctx, fx, 575, 390, 82, '#e4512c');
  text(ctx, 'PERI PERI', fx, 577, 46, CREAM, 800);
  text(ctx, 'Nitrogen flushed · Food-grade pack', fx, 674, 36, INK, 700);

  // Back
  for (const bx of [canvas.width * 0.0, canvas.width * 1.0]) {
    text(ctx, 'PRIVATE LABEL', bx, 290, 64, GREEN, 800, 'Ubuntu, Arial, sans-serif');
    text(ctx, 'Your product · Your flavour', bx, 385, 42, INK, 700);
    text(ctx, 'Your pack format', bx, 446, 42, INK, 700);
    text(ctx, 'Nitrogen flushed', bx, 560, 36, GREEN, 800);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

/** Front face of the stand-up pouch. */
function pouchFront(back = false, maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1400;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#24503a');
  gradient.addColorStop(1, GREEN);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // zip line + tear notches
  ctx.fillStyle = '#ffffff22';
  ctx.fillRect(0, 150, canvas.width, 10);
  // cream panel
  ctx.fillStyle = CREAM;
  ctx.beginPath();
  ctx.roundRect(90, 240, canvas.width - 180, 880, 60);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 8;
  ctx.stroke();
  const cx = canvas.width / 2;
  if (!back) {
    brandMark(ctx, cx, 462, 1.2);
    text(ctx, 'JOWAR PUFFS', cx, 650, 82, GREEN, 800, 'Ubuntu, Arial, sans-serif');
    pill(ctx, cx, 770, 420, 90, '#c7712a');
    text(ctx, 'MASALA', cx, 772, 50, CREAM, 800);
    text(ctx, 'Millet-based puffs', cx, 900, 44, INK, 700);
    text(ctx, 'Nitrogen flushed', cx, 1010, 42, GREEN, 800);
  } else {
    text(ctx, 'YOUR BRAND,', cx, 470, 76, GREEN, 800, 'Ubuntu, Arial, sans-serif');
    text(ctx, 'OUR SUPPLY', cx, 560, 76, GREEN, 800, 'Ubuntu, Arial, sans-serif');
    text(ctx, 'Product · Flavour · Pack', cx, 700, 44, INK, 700);
    brandMark(ctx, cx, 940, 0.85);
  }
  text(ctx, 'FOOD-GRADE PACKING', cx, 1250, 46, CREAM, 800);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

/** Front/back of the pillow pouch: plum film, cream window panel, peri-peri makhana example. */
function pillowFront(back = false, maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1300;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#7a2b52');
  gradient.addColorStop(1, PLUM);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // crimp texture bands where the top and bottom seals sit
  ctx.fillStyle = '#ffffff18';
  for (let x = 0; x < canvas.width; x += 26) {
    ctx.fillRect(x, 0, 12, 110);
    ctx.fillRect(x, canvas.height - 110, 12, 110);
  }
  const cx = canvas.width / 2;
  ctx.fillStyle = CREAM;
  ctx.beginPath();
  ctx.roundRect(110, 200, canvas.width - 220, 860, 70);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 8;
  ctx.stroke();
  if (!back) {
    brandMark(ctx, cx, 420, 1.1);
    text(ctx, 'ROASTED MAKHANA', cx, 610, 72, PLUM, 800, 'Ubuntu, Arial, sans-serif');
    pill(ctx, cx, 730, 440, 92, PERI);
    text(ctx, 'PERI PERI', cx, 732, 52, CREAM, 800);
    text(ctx, 'Nitrogen flushed', cx, 880, 44, PLUM, 800);
    text(ctx, 'Pillow pouch', cx, 960, 40, INK, 700);
  } else {
    // back fin seal down the centre, with a soft shadow either side
    ctx.fillStyle = '#00000022';
    ctx.fillRect(cx - 58, 0, 116, canvas.height);
    ctx.fillStyle = '#4a1832';
    ctx.fillRect(cx - 40, 0, 80, canvas.height);
    ctx.fillStyle = '#ffffff14';
    for (let y = 0; y < canvas.height; y += 24) ctx.fillRect(cx - 40, y, 80, 10);
    // panel content sits beside the seal
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.roundRect(110, 200, canvas.width - 220, 860, 70);
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.stroke();
    text(ctx, 'YOUR BRAND,', cx, 430, 74, PLUM, 800, 'Ubuntu, Arial, sans-serif');
    text(ctx, 'OUR SUPPLY', cx, 520, 74, PLUM, 800, 'Ubuntu, Arial, sans-serif');
    text(ctx, 'Pouch · Stand-up · Pillow · Jar', cx, 650, 40, INK, 700);
    brandMark(ctx, cx, 880, 0.8);
  }
  text(ctx, 'FOOD-GRADE PACKING', cx, 1150, 46, CREAM, 800);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

/** Pillow pouch face: flat crimp seals top and bottom, puffed in both directions in between. */
function pillowFace(width: number, height: number, bulge: number): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(width, height, 40, 56);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const seal = 0.085; // share of the height taken by each crimp seal
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / (width / 2); // -1..1
    const v = (y + height / 2) / height; // 0..1
    const inner = Math.min(1, Math.max(0, (v - seal) / (1 - 2 * seal)));
    const onSeal = v < seal || v > 1 - seal;
    const across = Math.cos((u * Math.PI) / 2) ** 0.8;
    const along = Math.sin(inner * Math.PI) ** 0.55;
    pos.setZ(i, onSeal ? 0 : bulge * across * along);
    // the film pulls in slightly at the waist of the seals
    pos.setX(i, x * (onSeal ? 1 : 1 - 0.04 * along));
  }
  g.computeVertexNormals();
  return g;
}

/** A pillowed rectangle: a plane whose middle bulges outwards like a filled pouch. */
function pouchFace(width: number, height: number, bulge: number, gusset: number): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(width, height, 40, 56);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / (width / 2); // -1..1
    const v = (y + height / 2) / height; // 0 bottom .. 1 top
    const sealTop = v > 0.9 ? 0 : 1; // flat heat seal at the top
    const across = Math.cos((u * Math.PI) / 2);
    const along = Math.sin(Math.min(1, v / 0.9) * Math.PI) ** 0.6;
    const base = v < 0.18 ? (1 - v / 0.18) * gusset : 0; // bottom gusset pushes out
    pos.setZ(i, (bulge * across * along + base * across) * sealTop);
    // pouch narrows slightly towards the top seal
    pos.setX(i, x * (1 - 0.05 * v));
  }
  g.computeVertexNormals();
  return g;
}

export function createPackScene(container: HTMLElement, options: Options): PackScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const maxAnisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.55, 11);
  camera.lookAt(0, 0.02, 0);

  scene.add(new THREE.HemisphereLight('#fff6e8', '#7a4a2a', 1.6));
  const key = new THREE.DirectionalLight('#ffffff', 2.2);
  key.position.set(4, 6, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#ffd7a0', 1.2);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const turntable = new THREE.Group();
  scene.add(turntable);

  // Motion state (declared before anything can call render()).
  let reduced = options.reducedMotion;
  let active = false;
  let disposed = false;
  let frame = 0;
  let last = 0;
  let cycleTime = 0;
  const autoAngles = [0, 0, 0];
  const dragAngles = [0, 0, 0];
  let velocity = 0;
  let dragging = false;
  let dragPack = 0;
  let lastX = 0;

  // ---------- jar ----------
  const jar = new THREE.Group();
  jar.position.set(-2.26, -0.2, 0);
  const jarR = 1.05, jarH = 2.9;
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(jarR, jarR, jarH, 64, 1, true),
    new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, roughness: 0.06, metalness: 0, clearcoat: 1, side: THREE.DoubleSide }),
  );
  jar.add(body);
  // contents visible above and below the label
  const fill = new THREE.Mesh(
    new THREE.CylinderGeometry(jarR * 0.94, jarR * 0.94, jarH * 0.9, 48),
    new THREE.MeshStandardMaterial({ color: '#e7b96a', roughness: 0.95 }),
  );
  fill.position.y = -jarH * 0.03;
  jar.add(fill);
  const labelMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 });
  const label = new THREE.Mesh(new THREE.CylinderGeometry(jarR * 1.01, jarR * 1.01, jarH * 0.62, 96, 1, true), labelMat);
  label.position.y = -0.08;
  jar.add(label);
  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(jarR * 1.04, jarR * 1.04, 0.5, 64),
    new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.35, metalness: 0.55 }),
  );
  lid.position.y = jarH / 2 + 0.22;
  jar.add(lid);
  const lidTop = new THREE.Mesh(new THREE.CylinderGeometry(jarR * 0.98, jarR * 1.04, 0.06, 64), new THREE.MeshStandardMaterial({ color: '#c9a443', roughness: 0.3, metalness: 0.6 }));
  lidTop.position.y = jarH / 2 + 0.49;
  jar.add(lidTop);
  const baseDisc = new THREE.Mesh(new THREE.CircleGeometry(jarR, 64), new THREE.MeshStandardMaterial({ color: '#e9c98f' }));
  baseDisc.rotation.x = Math.PI / 2;
  baseDisc.position.y = -jarH / 2;
  jar.add(baseDisc);
  turntable.add(jar);

  // ---------- pouch ----------
  const pouch = new THREE.Group();
  pouch.position.set(2.26, -0.05, 0);
  const pw = 2.3, ph = 3.3;
  const frontMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.45, metalness: 0.05 });
  const backMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.45, metalness: 0.05 });
  const front = new THREE.Mesh(pouchFace(pw, ph, 0.38, 0.22), frontMat);
  const back = new THREE.Mesh(pouchFace(pw, ph, 0.38, 0.22), backMat);
  back.rotation.y = Math.PI;
  pouch.add(front, back);
  // side seals
  const sealMat = new THREE.MeshStandardMaterial({ color: GREEN, roughness: 0.5 });
  for (const side of [-1, 1]) {
    const seal = new THREE.Mesh(new THREE.BoxGeometry(0.05, ph, 0.05), sealMat);
    seal.position.x = side * (pw / 2) * 0.975;
    pouch.add(seal);
  }
  const topSeal = new THREE.Mesh(new THREE.BoxGeometry(pw * 0.95, 0.22, 0.05), sealMat);
  topSeal.position.y = ph / 2 - 0.1;
  pouch.add(topSeal);
  turntable.add(pouch);

  // ---------- pillow pouch (client 2026-11-25) ----------
  const pillow = new THREE.Group();
  pillow.position.set(0, -0.36, 0.65);
  const lw = 2.0, lh = 2.7;
  const pillowFrontMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4, metalness: 0.08 });
  const pillowBackMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4, metalness: 0.08 });
  const pillowFrontMesh = new THREE.Mesh(pillowFace(lw, lh, 0.42), pillowFrontMat);
  const pillowBackMesh = new THREE.Mesh(pillowFace(lw, lh, 0.42), pillowBackMat);
  pillowBackMesh.rotation.y = Math.PI;
  pillow.add(pillowFrontMesh, pillowBackMesh);
  // crimped top and bottom seals: thin ridged strips
  const crimpMat = new THREE.MeshStandardMaterial({ color: PLUM, roughness: 0.55 });
  for (const side of [-1, 1]) {
    const crimp = new THREE.Mesh(new THREE.BoxGeometry(lw, lh * 0.085, 0.04, 24, 1, 1), crimpMat);
    const cp = crimp.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < cp.count; i++) cp.setZ(i, cp.getZ(i) + Math.sin(cp.getX(i) * 40) * 0.012);
    crimp.geometry.computeVertexNormals();
    crimp.position.y = side * (lh / 2 - (lh * 0.085) / 2);
    pillow.add(crimp);
  }
  // The back fin seal is painted on the back label (a flat strip floated off the curved film side-on).
  pillow.rotation.z = -0.05;
  turntable.add(pillow);

  // soft floor shadow
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d')!;
  const grad = sctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, 'rgba(70,16,37,0.35)');
  grad.addColorStop(1, 'rgba(70,16,37,0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.95;
  scene.add(shadow);

  // ---------- textures (redrawn once web fonts are ready) ----------
  const textures: THREE.Texture[] = [];
  function applyTextures() {
    textures.forEach(t => t.dispose());
    textures.length = 0;
    const jarTex = jarLabel(maxAnisotropy);
    const frontTex = pouchFront(false, maxAnisotropy);
    const backTex = pouchFront(true, maxAnisotropy);
    const pillowFrontTex = pillowFront(false, maxAnisotropy);
    const pillowBackTex = pillowFront(true, maxAnisotropy);
    textures.push(jarTex, frontTex, backTex, pillowFrontTex, pillowBackTex);
    pillowFrontMat.map = pillowFrontTex;
    pillowBackMat.map = pillowBackTex;
    pillowFrontMat.needsUpdate = pillowBackMat.needsUpdate = true;
    labelMat.map = jarTex;
    // Cylinder UV u = 0 faces +z camera; front panel is drawn at u = 0.5, so shift by 0.5.
    jarTex.wrapS = THREE.RepeatWrapping;
    jarTex.offset.x = 0.5;
    frontMat.map = frontTex;
    backMat.map = backTex;
    labelMat.needsUpdate = frontMat.needsUpdate = backMat.needsUpdate = true;
    render();
  }
  applyTextures();
  document.fonts?.ready.then(() => { if (!disposed) applyTextures(); }).catch(() => undefined);

  // ---------- size ----------
  function resize() {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    // Keep all three packs framed cleanly without excess distance zooming (keeps labels sharp on mobile).
    const halfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max(10.6, 3.72 / (halfFov * Math.max(aspect, 0.72)));
    camera.updateProjectionMatrix();
    render();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  // ---------- motion ----------
  const packs = [jar, pillow, pouch];
  const HOLD_S = 0.45;
  const SPIN_S = 4.4;
  const SLOT_S = HOLD_S + SPIN_S;
  const CYCLE_S = SLOT_S * packs.length;

  function render() {
    packs.forEach((pack, i) => {
      pack.rotation.y = autoAngles[i] + dragAngles[i];
    });
    renderer.render(scene, camera);
  }

  function wrapAngle(a: number): number {
    const wrapped = (a + Math.PI) % (Math.PI * 2);
    return (wrapped < 0 ? wrapped + Math.PI * 2 : wrapped) - Math.PI;
  }

  function hasResidualDrag(): boolean {
    return dragAngles.some(a => Math.abs(a) > 0.002);
  }

  function tick(now: number) {
    frame = 0;
    if (disposed || !active) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (!dragging) {
      if (Math.abs(velocity) > 0.0005) {
        dragAngles[dragPack] += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) <= 0.0005) {
          velocity = 0;
          dragAngles[dragPack] = wrapAngle(dragAngles[dragPack]);
        }
      } else if (!reduced) {
        // One by one: each pack turns 360 deg in sequence while the others stay front-facing.
        cycleTime = (cycleTime + dt) % CYCLE_S;
        const activeIdx = Math.floor(cycleTime / SLOT_S);
        const slotElapsed = cycleTime - activeIdx * SLOT_S;
        const u = slotElapsed <= HOLD_S ? 0 : Math.min(1, (slotElapsed - HOLD_S) / SPIN_S);
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * u);
        for (let i = 0; i < packs.length; i++) {
          autoAngles[i] = i === activeIdx ? eased * Math.PI * 2 : 0;
          if (Math.abs(dragAngles[i]) > 0.002) {
            dragAngles[i] *= Math.exp(-3.5 * dt);
            if (Math.abs(dragAngles[i]) <= 0.002) dragAngles[i] = 0;
          }
        }
      }
    }
    render();
    if (!reduced || dragging || Math.abs(velocity) > 0.0005) frame = requestAnimationFrame(tick);
  }
  function start() {
    if (!frame && active && !disposed) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  const canvas = renderer.domElement;
  canvas.style.touchAction = 'pan-y';
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function pickPack(event: PointerEvent): number {
    const rect = canvas.getBoundingClientRect();
    if (rect.width && rect.height) {
      pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(packs, true);
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj) {
          const idx = packs.indexOf(obj as THREE.Group);
          if (idx !== -1) return idx;
          obj = obj.parent;
        }
      }
    }
    // Fallback: rotate whichever pack is currently in turn.
    return Math.floor(cycleTime / SLOT_S) % packs.length;
  }

  function onDown(event: PointerEvent) {
    dragging = true;
    dragPack = pickPack(event);
    const activeIdx = Math.floor(cycleTime / SLOT_S) % packs.length;
    dragAngles[dragPack] = wrapAngle(autoAngles[dragPack] + dragAngles[dragPack]);
    autoAngles[dragPack] = 0;
    if (dragPack === activeIdx) {
      cycleTime = ((dragPack + 1) % packs.length) * SLOT_S;
    }
    lastX = event.clientX;
    velocity = 0;
    canvas.setPointerCapture(event.pointerId);
    start();
  }
  function onMove(event: PointerEvent) {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    lastX = event.clientX;
    dragAngles[dragPack] += dx * 0.012;
    velocity = dx * 0.012;
    render();
  }
  function onUp(event: PointerEvent) {
    dragging = false;
    if (hasResidualDrag() && Math.abs(velocity) <= 0.0005) {
      dragAngles[dragPack] = wrapAngle(dragAngles[dragPack]);
    }
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    start();
  }
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  resize();

  return {
    setActive(value) {
      active = value;
      if (active) start();
    },
    setReducedMotion(value) {
      reduced = value;
      start();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      textures.forEach(t => t.dispose());
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => { (material as THREE.MeshStandardMaterial).map?.dispose(); material.dispose(); });
        }
      });
      renderer.dispose();
      canvas.remove();
    },
  };
}
