/* Metwaly Motors — 360° showroom viewer (self-hosted, no CDN) */
import * as THREE from 'three';
import { GLTFLoader } from './GLTFLoader.js';
import { MeshoptDecoder } from './meshopt_decoder.module.js';
import { RGBELoader } from './RGBELoader.js';

const stage = document.getElementById('stage');
const cv = document.getElementById('carCanvas');
if (stage && cv) start();

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  {
    const c = document.createElement('canvas'); c.width = 8; c.height = 512;
    const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, '#2b3037'); gr.addColorStop(0.45, '#181c21'); gr.addColorStop(0.62, '#0e1114'); gr.addColorStop(1, '#08090b');
    g.fillStyle = gr; g.fillRect(0, 0, 8, 512);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    scene.background = t;
  }

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  new RGBELoader().load('./car3d/studio.hdr', tex => {
    tex.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = pmrem.fromEquirectangular(tex).texture;
    scene.environmentIntensity = 1.0;
    tex.dispose();
  });

  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(3.5, 9.5, 4.5); scene.add(key);
  const fill = new THREE.DirectionalLight(0xdae4f2, 1.1); fill.position.set(-7, 5, 5); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xeaf1fb, 1.2); rim.position.set(-6, 5, -8); scene.add(rim);

  {
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
    const rg = g.createRadialGradient(512, 512, 20, 512, 512, 512);
    rg.addColorStop(0, '#191d22'); rg.addColorStop(0.45, '#12151a'); rg.addColorStop(0.8, '#0d1013'); rg.addColorStop(1, '#08090b');
    g.fillStyle = rg; g.fillRect(0, 0, 1024, 1024);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ map: t, color: 0x848a92, roughness: 0.62, metalness: 0.05 }));
    floor.rotation.x = -Math.PI / 2; scene.add(floor);
  }
  scene.fog = new THREE.Fog(0x0c0e11, 12, 34);

  const PAINT = new THREE.Color('#0a0b0e');
  let doorNode = null, doorNodeL = null, doorTarget = 0, doorAngle = 0;
  let az = 0.72, elev = 0.17, dist = 9.5;
  const target = new THREE.Vector3(0, 0.72, 0);
  let lastInteract = performance.now();
  const insideLight = new THREE.PointLight(0xffe8cc, 0, 9, 2);
  insideLight.position.set(0.15, 1.32, 0.55); scene.add(insideLight);
  let mode = 'hero';
  let tw = null; /* {t0,dur,cf,ct,lf,lt} */
  const FOV_HERO = 32, FOV_IN = 58;
  const INSIDE = { pos: new THREE.Vector3(0.34, 1.24, -0.70), look: new THREE.Vector3(0, 1.02, 1.4) };
  let radius = 3, cy = 0.72;

  function place() {
    const ce = Math.cos(elev), se = Math.sin(elev);
    camera.position.set(
      target.x + dist * ce * Math.sin(az),
      target.y + dist * se,
      target.z + dist * ce * Math.cos(az));
    camera.lookAt(target);
  }

  function fit() {
    const r = cv.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const f = 0.87;
    dist = Math.max(radius / Math.sin(vFov / 2), radius / Math.sin(hFov / 2)) * f;
    place();
  }
  fit();

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  loader.load('./car3d/exec.glb', gltf => {
    const root = gltf.scene;
    root.traverse(o => {
      if (!o.isMesh) return;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) {
        if (!m) continue;
        const n = (m.name || '').toLowerCase();
        if (n.indexOf('paint') === 0 || n.indexOf('body') > -1) {
          m.map = null; m.color = PAINT; m.metalness = 0.5; m.roughness = 0.30;
          m.envMapIntensity = 1.15;
          if ('clearcoat' in m) { m.clearcoat = 1.0; m.clearcoatRoughness = 0.05; }
          m.needsUpdate = true;
        }
        if (n === 'glass') { m.color = new THREE.Color(0x1b2026); m.opacity = 0.72; m.transparent = true; m.roughness = 0.06; m.metalness = 0.2; m.envMapIntensity = 1.4; m.needsUpdate = true; }
        if (n === 'tyre' || n === 'tire') { m.color = new THREE.Color(0x131415); m.roughness = 0.92; m.needsUpdate = true; }
        if (n === 'rim') { m.color = new THREE.Color(0xd3d8dd); m.metalness = 1; m.roughness = 0.22; m.needsUpdate = true; }
        if (n.indexOf('plate') === 0) { m.map = null; m.color = new THREE.Color(0x1c1f23); m.metalness = 0.3; m.roughness = 0.6; m.needsUpdate = true; }
      }
    });
    scene.add(root);
    const box = new THREE.Box3().setFromObject(root);
    root.position.y -= box.min.y;
    const size = new THREE.Vector3(); box.getSize(size);
    const len = Math.max(size.x, size.z), wid = Math.min(size.x, size.z);
    const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;

    const g0 = new THREE.CircleGeometry(0.5, 64); g0.rotateX(-Math.PI / 2);
    const layers = [[1.04, 1.00, 0.09], [0.88, 0.84, 0.11], [0.72, 0.68, 0.13], [0.52, 0.48, 0.13]];
    for (const L of layers) {
      const m = new THREE.Mesh(g0, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, depthWrite: false, opacity: L[2] }));
      m.scale.set(wid * L[0], 1, len * L[1]);
      m.position.set(cx, 0.006, cz);
      m.renderOrder = 2; scene.add(m);
    }

    /* showroom badge on the front plate: logo kept at its exact 3.105:1 ratio */
    const LW = 0.481, LH = LW / 3.105, LY = 0.3799, LZ = 2.3795, LR = 2.6;
    const curved = (w, h, r) => new THREE.CylinderGeometry(r, r, h, 48, 1, true, -w / r / 2, w / r);
    (function () {
      const c = document.createElement('canvas'); c.width = 768; c.height = 256;
      const x = c.getContext('2d'), r = 26, w = c.width, h = c.height;
      x.fillStyle = '#0a0a0b';
      x.beginPath();
      x.moveTo(r, 0); x.lineTo(w - r, 0); x.quadraticCurveTo(w, 0, w, r);
      x.lineTo(w, h - r); x.quadraticCurveTo(w, h, w - r, h);
      x.lineTo(r, h); x.quadraticCurveTo(0, h, 0, h - r);
      x.lineTo(0, r); x.quadraticCurveTo(0, 0, r, 0); x.closePath(); x.fill();
      x.lineWidth = 4; x.strokeStyle = 'rgba(70,72,78,0.55)'; x.stroke();
      const grd = x.createLinearGradient(0, 0, 0, h * 0.45);
      grd.addColorStop(0, 'rgba(255,255,255,0.05)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = grd; x.fill();
      const g = new THREE.CanvasTexture(c); g.colorSpace = THREE.SRGBColorSpace;
      const back = new THREE.Mesh(curved(LW * 1.06, LH * 1.06, LR),
        new THREE.MeshStandardMaterial({ map: g, transparent: true, alphaTest: 0.02, metalness: 0.15, roughness: 0.78, envMapIntensity: 0.6 }));
      back.position.set(0, LY, LZ - 0.0027 - LR); root.add(back);
    })();
    new THREE.TextureLoader().load('./car3d/logo.png', tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const badge = new THREE.Mesh(curved(LW, LH, LR),
        new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.03, metalness: 0.35, roughness: 0.42, envMapIntensity: 0.85 }));
      badge.position.set(0, LY, LZ - LR);
      root.add(badge);
    });

    doorNode = root.getObjectByName('Door_FR');
    doorNodeL = root.getObjectByName('Door_FL');
    cy = size.y * 0.48;
    target.set(cx, cy, cz);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    radius = sphere.radius;
    fit();

    stage.classList.remove('stage--no360');
    stage.classList.add('stage--3d', 'stage--ready');
    cv.setAttribute('aria-label', 'عارض ٣٦٠ درجة لعربية المعرض');
  }, undefined, e => { console.error('GLB', e); });

  /* interaction */
  let drag = false, lx = 0, ly = 0;
  cv.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; lastInteract = performance.now(); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => {
    if (!drag || mode === 'inside') return;
    az -= (e.clientX - lx) * 0.0075;
    elev = Math.min(0.85, Math.max(-0.02, elev + (e.clientY - ly) * 0.0045));
    lx = e.clientX; ly = e.clientY; lastInteract = performance.now(); place();
  });
  const stop = () => { drag = false; lastInteract = performance.now(); };
  cv.addEventListener('pointerup', stop);
  cv.addEventListener('pointercancel', stop);
  cv.addEventListener('pointerleave', stop);

  const btn = document.getElementById('doorBtn');
  const isEN = () => document.documentElement.classList.contains('is-en');
  const label = () => {
    if (!btn) return;
    const open = doorTarget > 0.05;
    btn.textContent = isEN() ? (open ? 'Close both doors' : 'Open both doors') : (open ? 'اقفل البابين' : 'افتح البابين');
  };
  const card = document.getElementById('insideCard');
  if (btn) btn.addEventListener('click', () => {
    doorTarget = doorTarget > 0.05 ? 0 : 1;
    const opening = doorTarget > 0.05;
    btn.classList.toggle('on', opening);
    label(); lastInteract = performance.now();
    if (opening) {
      mode = 'inside';
      tw = { t0: performance.now(), dur: 1900,
             cf: camera.position.clone(), ct: INSIDE.pos.clone(),
             lf: target.clone(), lt: INSIDE.look.clone() };
      stage.classList.add('stage--inside');
      setTimeout(() => { if (card && mode === 'inside') card.classList.add('show'); }, 1500);
    } else {
      mode = 'hero';
      if (card) card.classList.remove('show');
      stage.classList.remove('stage--inside');
      tw = { t0: performance.now(), dur: 1300,
             cf: camera.position.clone(), ct: null,
             lf: INSIDE.look.clone(), lt: null };
    }
  });
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  addEventListener('resize', fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(cv);

  const MAXA = THREE.MathUtils.degToRad(66);
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  (function tick() {
    requestAnimationFrame(tick);
    if (tw) {
      const p = Math.min(1, (performance.now() - tw.t0) / tw.dur), e = ease(p);
      if (tw.ct) { /* going in */
        camera.position.lerpVectors(tw.cf, tw.ct, e);
        const look = new THREE.Vector3().lerpVectors(tw.lf, tw.lt, e);
        camera.lookAt(look);
        insideLight.intensity = 2.9 * e;
        camera.fov = FOV_HERO + (FOV_IN - FOV_HERO) * e; camera.updateProjectionMatrix();
        if (p >= 1) { tw = null; }
      } else { /* coming back */
        place();
        const pos = camera.position.clone();
        camera.position.lerpVectors(tw.cf, pos, e);
        camera.lookAt(target);
        insideLight.intensity = 2.9 * (1 - e);
        camera.fov = FOV_IN + (FOV_HERO - FOV_IN) * e; camera.updateProjectionMatrix();
        if (p >= 1) { tw = null; insideLight.intensity = 0; camera.fov = FOV_HERO; camera.updateProjectionMatrix(); }
      }
    } else if (mode === 'inside') {
      camera.position.copy(INSIDE.pos); camera.lookAt(INSIDE.look);
      insideLight.intensity = 2.9;
      if (camera.fov !== FOV_IN) { camera.fov = FOV_IN; camera.updateProjectionMatrix(); }
    } else if (!drag && performance.now() - lastInteract > 4000) { az += 0.0018; place(); }
    const goal = doorTarget * MAXA;
    if (Math.abs(goal - doorAngle) > 0.0005) {
      doorAngle += (goal - doorAngle) * 0.12;
      if (doorNode) doorNode.rotation.y = -doorAngle;
      if (doorNodeL) doorNodeL.rotation.y = doorAngle;
    }
    renderer.render(scene, camera);
  })();
}
