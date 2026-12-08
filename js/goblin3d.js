/* Goblin: интерактивная 3D-модель самолёта (three.js). Вращение мышью/пальцем; без зума, страница скроллится свободно. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = document.querySelector('.rk-view');
if (el) { try { init(el); } catch (e) { console.error('goblin init', e); window.__rkFail && window.__rkFail(); } }

function init(el) {
  const ARIA = { ru: 'Интерактивная 3D-модель самолёта Goblin', en: 'Interactive 3D model of the Goblin aircraft', uk: 'Інтерактивна 3D-модель літака Goblin', kk: 'Goblin ұшағының интерактивті 3D моделі' };
  const setAria = () => el.setAttribute('aria-label', ARIA[document.documentElement.lang] || ARIA.en);
  setAria(); document.addEventListener('langchange', setAria);

  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  R.toneMapping = THREE.ACESFilmicToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
  el.appendChild(R.domElement);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(26, 2.6, 0.1, 200);
  const ctl = new OrbitControls(cam, R.domElement);
  ctl.enablePan = false; ctl.enableZoom = false; ctl.enableDamping = true;
  ctl.autoRotate = !reduce; ctl.autoRotateSpeed = 0.8;
  ctl.minPolarAngle = 0.35; ctl.maxPolarAngle = 2.1;
  R.domElement.style.touchAction = 'pan-y';          // вертикальный свайп скроллит страницу
  ctl.addEventListener('start', () => { ctl.autoRotate = false; clearTimeout(idle); });
  let idle; ctl.addEventListener('end', () => { if (!reduce) idle = setTimeout(() => (ctl.autoRotate = true), 4000); });

  const key = new THREE.DirectionalLight(0xfff1e0, 2.4); key.position.set(6, 10, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0x7fa6ff, 1.3); rim.position.set(-8, 4, -9); scene.add(rim);

  const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, side: THREE.DoubleSide });
  const mats = { body: std(0xf4f5f7, 0.35, 0.05), canopy: std(0x2a2d33, 0.25, 0.3), mount: std(0x9aa0aa, 0.4, 0.8), tail: std(0xf4f5f7, 0.4, 0.05) };
  const pick = (n) => /canopy/.test(n) ? 'canopy' : /gps|16_16|hatch/.test(n) ? 'mount' : /vertical|elevator|tip/.test(n) ? 'tail' : 'body';

  let D = 10, ready = false, R0 = 4;
  const dir = new THREE.Vector3(0.75, 0.42, 0.9).normalize();
  function resize() {
    const w = el.clientWidth, h = Math.round(el.clientHeight * 1.4); if (!w || !h) return;   // холст выше блока на 20% сверху и снизу
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const half = Math.min(13 * Math.PI / 180, Math.atan(Math.tan(13 * Math.PI / 180) * cam.aspect));
    D = R0 / Math.sin(half);
    if (ready) dir.copy(cam.position).sub(ctl.target).normalize();
    ctl.target.set(0, 0, 0); cam.position.copy(dir).multiplyScalar(D);
  }
  resize(); new ResizeObserver(resize).observe(el);

  new OBJLoader().load('models/goblin.obj?v=1', (obj) => {
    obj.traverse((m) => {
      if (!m.isMesh) return;
      m.geometry.deleteAttribute('normal'); m.geometry.deleteAttribute('uv');
      m.geometry = toCreasedNormals(m.geometry, 0.6); m.material = mats[pick(m.name.toLowerCase())];
    });
    const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
    const w = new THREE.Group(); w.add(obj); obj.position.copy(c).negate();
    const s = 8 / Math.max(sz.x, sz.z); w.scale.setScalar(s);
    scene.add(w); R0 = sz.length() * s / 2 * 0.92;   // сфера, в которую влезает самолёт при любом повороте
    ready = true; resize();
  }, undefined, (e) => { console.error('goblin.obj', e); window.__rkFail && window.__rkFail(); });

  let vis = true;
  new IntersectionObserver((e) => { vis = e[0].isIntersecting; }).observe(el);
  (function loop() {
    requestAnimationFrame(loop); if (!vis) return;
    ctl.update(); R.render(scene, cam); if (ready) window.__rk = 1;
  })();
}
