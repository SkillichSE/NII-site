/* Soma: интерактивная 3D-модель боевого робота 3 кг (three.js, models/soma.obj). Вращение мышью/пальцем; страница скроллится свободно. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = document.querySelector('.rk-view');
if (el) { try { init(el); } catch (e) { console.error('soma init', e); } }

function init(el) {
  const ARIA = { ru: 'Интерактивная 3D-модель робота Soma', en: 'Interactive 3D model of the Soma robot', uk: 'Інтерактивна 3D-модель робота Soma', kk: 'Soma роботының интерактивті 3D моделі' };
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
  R.domElement.style.touchAction = 'pan-y';
  let idle; ctl.addEventListener('start', () => { ctl.autoRotate = false; clearTimeout(idle); });
  ctl.addEventListener('end', () => { if (!reduce) idle = setTimeout(() => (ctl.autoRotate = true), 4000); });
  const key = new THREE.DirectionalLight(0xfff1e0, 3.2); key.position.set(6, 10, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd0d6e2, 1.8); rim.position.set(-8, 4, -9); scene.add(rim);

  // материалы по имени из OBJ: m<hex>[_m] (_m = металл)
  const cache = {};
  const mat = (n) => cache[n] || (cache[n] = new THREE.MeshStandardMaterial({
    color: parseInt(n.slice(1, 7), 16), metalness: /_m$/.test(n) ? 0.9 : 0.1, roughness: /_m$/.test(n) ? 0.34 : 0.55, side: THREE.DoubleSide }));

  let D = 10, ready = false, R0 = 4, w = null, spinG = null, disc = null;
  const dir = new THREE.Vector3(0.75, 0.55, 0.9).normalize();
  function resize() {
    const cw = el.clientWidth, h = Math.round(el.clientHeight * 1.4); if (!cw || !h) return;
    R.setSize(cw, h, false); cam.aspect = cw / h; cam.updateProjectionMatrix();
    const HA = 17 * Math.PI / 180, half = Math.min(HA, Math.atan(Math.tan(HA) * cam.aspect));
    D = R0 / Math.sin(half);
    if (ready) dir.copy(cam.position).sub(ctl.target).normalize();
    ctl.target.set(0, 0, 0); cam.position.copy(dir).multiplyScalar(D);
  }
  resize(); new ResizeObserver(resize).observe(el);

  new OBJLoader().load('models/soma.obj?v=4', (obj) => {
    const spins = [];
    obj.traverse((m) => { if (!m.isMesh) return; if (!m.geometry.attributes.normal) m.geometry.computeVertexNormals(); m.material = mat(m.material.name || 'mc6ccd5_m'); if (/^spin/.test(m.name)) spins.push(m); });
    // вращающаяся часть: планка + ступица вокруг оси мотора (x=12, y=40 в координатах модели, мм)
    spinG = new THREE.Group(); spinG.position.set(12, 40, 0); obj.add(spinG); obj.updateMatrixWorld(true);
    spins.forEach((m) => spinG.attach(m));
    disc = new THREE.Mesh(new THREE.CircleGeometry(127, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xdfe8ff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    disc.renderOrder = 3; spinG.add(disc);
    const back = new THREE.Mesh(new THREE.BoxGeometry(3, 60, 238), mat('m9aa2ad_m'));
    back.position.set(-148.5, 40, 0); obj.add(back);
    const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
    tl.load('https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/soma/photo.webp', (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = R.capabilities.getMaxAnisotropy();
      const lg = new THREE.Mesh(new THREE.PlaneGeometry(154, 154 * t.image.height / t.image.width).rotateY(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      lg.position.set(-150.4, 40, 0); obj.add(lg);
    }, undefined, (e) => console.warn('soma logo', e));
    const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
    w = new THREE.Group(); w.add(obj); obj.position.copy(c).negate();
    const s = 8 / Math.max(sz.x, sz.z); w.scale.setScalar(s);
    scene.add(w); R0 = sz.length() * s / 2 * 1.15;
    ready = true; resize();
  }, undefined, (e) => console.error('soma.obj', e));

  const bSpin = document.getElementById('sSpin'), bFlip = document.getElementById('sFlip');
  let spinT = 0, flipT = 0, om = 0, fl = 0;
  const tog = (b, f) => b && b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); f(on); });
  tog(bSpin, (on) => { spinT = on ? 32 : 0; });
  tog(bFlip, (on) => { flipT = on ? Math.PI : 0; });

  let vis = true;
  new IntersectionObserver((e) => { vis = e[0].isIntersecting; }).observe(el);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop); const dt = Math.min(clock.getDelta(), 0.05); if (!vis) return;
    om += (spinT - om) * Math.min(1, dt * 2.5); fl += (flipT - fl) * Math.min(1, dt * 4);
    if (spinG) { spinG.rotation.y += dt * om; disc.material.opacity = 0.16 * Math.min(1, om / 32); }
    if (w) w.rotation.x = fl;
    ctl.update(); R.render(scene, cam);
  })();
}
