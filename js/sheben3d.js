/* Щебень (Sheben): интерактивная 3D-модель самолёта (three.js). Вращение мышью/пальцем; без зума, страница скроллится свободно. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = document.querySelector('.rk-view');
if (el) { try { init(el); } catch (e) { console.error('sheben init', e); window.__rkFail && window.__rkFail(); } }

function init(el) {
  const ARIA = { ru: 'Интерактивная 3D-модель самолёта Щебень', en: 'Interactive 3D model of the Sheben aircraft', uk: 'Інтерактивна 3D-модель літака Щебінь', kk: 'Щебень ұшағының интерактивті 3D моделі' };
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

  const key = new THREE.DirectionalLight(0xfff1e0, 3.2); key.position.set(6, 10, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd0d6e2, 1.8); rim.position.set(-8, 4, -9); scene.add(rim);

  const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, side: THREE.DoubleSide });
  // серо-чёрный матовый: высокая шероховатость, почти без металла и без бликов
  const mats = { body: std(0x34363a, 0.92, 0.04), canopy: std(0x17181b, 0.6, 0.1), mount: std(0x55595f, 0.7, 0.4), tail: std(0x34363a, 0.92, 0.04) };
  const pick = (n) => /canopy/.test(n) ? 'canopy' : /gps|16_16|hatch/.test(n) ? 'mount' : /vertical|elevator|tip/.test(n) ? 'tail' : 'body';

  // Логотипы на верхней поверхности крыльев (всё лежит в Vercel Blob).
  // Вид сверху, нос вверху: слева (+X, левое крыло) — НИИ, справа (-X, правое крыло) — Щебень.
  const BLOB = 'https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com';
  const DECALS = [
    { url: BLOB + '/img/logo-latin.png', wing: /^wing_l/, x: 112, z: -112 },
    { url: BLOB + '/img/Sheben/sheben-logo.png', wing: /^wing_r/, x: -112, z: -112 },
  ];
  const BOX_W = 110, BOX_H = 64;            // макс. размер логотипа в мм-единицах модели (размах x хорда)
  const texLoader = new THREE.TextureLoader(); texLoader.setCrossOrigin('anonymous');
  function addDecals(obj) {
    obj.updateMatrixWorld(true);
    const wings = []; obj.traverse((m) => { if (m.isMesh && /^wing_[lr]($|_)/.test(m.name.toLowerCase())) wings.push(m); });
    const ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0);
    DECALS.forEach((d) => {
      const targets = wings.filter((m) => d.wing.test(m.name.toLowerCase()));
      if (!targets.length) return;
      texLoader.load(d.url, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = R.capabilities.getMaxAnisotropy();
        const img = tex.image, asp = img.width / img.height;
        let w = BOX_W, h = w / asp; if (h > BOX_H) { h = BOX_H; w = h * asp; }
        // верхняя точка крыла под центром логотипа (в мировых координатах)
        const top = obj.localToWorld(new THREE.Vector3(d.x, 60, d.z));
        ray.set(top, down.clone().transformDirection(obj.matrixWorld));
        const hit = ray.intersectObjects(targets, false)[0];
        if (!hit) { console.warn('decal: нет попадания', d.url); return; }
        const sc = obj.matrixWorld.getMaxScaleOnAxis();
        // проектор: X = вправо по логотипу (мир -X), Y = «вверх» логотипа (нос, +Z), Z = нормаль вверх (+Y)
        const rot = new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
        const eul = new THREE.Euler().setFromRotationMatrix(rot);
        const geo = new DecalGeometry(hit.object, hit.point, eul, new THREE.Vector3(w * sc, h * sc, 9 * sc));
        const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.85, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
        const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = 2; scene.add(mesh);
      }, undefined, (e) => console.warn('decal texture', d.url, e));
    });
  }


  // Толкающий винт сзади: мотор на пилоне 16_16 (центр x=0, y=13.5, торец z=-248.5), ось вращения = ось Z модели, нос в +Z.
  let prop = null;
  function addProp(obj) {
    const dark = std(0x1b1c1f, 0.55, 0.15), blade = std(0xb9bcc2, 0.5, 0.1), metal = std(0x6b6f76, 0.45, 0.6);
    const g = new THREE.Group(); g.position.set(0, 13.5, -248.5); obj.add(g);
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 13.5, 32).rotateX(Math.PI / 2), metal);
    motor.position.z = -6.75; g.add(motor);
    const spin = new THREE.Group(); spin.position.z = -13.5; g.add(spin);   // вращающаяся часть
    const cone = new THREE.Mesh(new THREE.ConeGeometry(9, 15, 32).rotateX(-Math.PI / 2), dark);
    cone.position.z = -7.5; spin.add(cone);
    // лопасть: сужающаяся пластина от r=9 до r=75 с закруглённым концом и шагом (наклоном) 24°
    const sh = new THREE.Shape();
    sh.moveTo(9, -7); sh.lineTo(58, -5.5); sh.quadraticCurveTo(75, -5, 75, 0); sh.quadraticCurveTo(75, 4, 58, 5); sh.lineTo(9, 8); sh.closePath();
    const bg = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }).translate(0, 0, -0.8).rotateX(24 * Math.PI / 180);
    for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(bg, blade); b.rotation.z = i * Math.PI; b.position.z = -1; spin.add(b); }
    // лёгкий диск-«размытие» от вращения
    const disc = new THREE.Mesh(new THREE.CircleGeometry(75, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide }));
    disc.position.z = -1; disc.renderOrder = 3; spin.add(disc);
    prop = spin;
  }

  let D = 10, ready = false, R0 = 4;
  const dir = new THREE.Vector3(0.75, 0.42, 0.9).normalize();
  function resize() {
    const w = el.clientWidth, h = Math.round(el.clientHeight * 1.4); if (!w || !h) return;   // холст выше блока на 20% сверху и снизу
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const HA = 17 * Math.PI / 180;
    const half = Math.min(HA, Math.atan(Math.tan(HA) * cam.aspect));
    D = R0 / Math.sin(half);
    if (ready) dir.copy(cam.position).sub(ctl.target).normalize();
    ctl.target.set(0, 0, 0); cam.position.copy(dir).multiplyScalar(D);
  }
  resize(); new ResizeObserver(resize).observe(el);

  new OBJLoader().load('models/sheben.obj?v=3', (obj) => {
    obj.traverse((m) => {
      if (!m.isMesh) return;
      m.geometry.deleteAttribute('normal'); m.geometry.deleteAttribute('uv');
      m.geometry = toCreasedNormals(m.geometry, 0.6); m.material = mats[pick(m.name.toLowerCase())];
    });
    const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
    const w = new THREE.Group(); w.add(obj); obj.position.copy(c).negate();
    const s = 8 / Math.max(sz.x, sz.z); w.scale.setScalar(s);
    scene.add(w); w.updateMatrixWorld(true); addDecals(obj); addProp(obj); R0 = sz.length() * s / 2 * 0.82;   // сфера, в которую влезает самолёт при любом повороте
    ready = true; resize();
  }, undefined, (e) => { console.error('sheben.obj', e); window.__rkFail && window.__rkFail(); });

  let vis = true;
  new IntersectionObserver((e) => { vis = e[0].isIntersecting; }).observe(el);
  const clock = new THREE.Clock(), RPS = reduce ? 1.5 : 14;   // рад/с
  (function loop() {
    requestAnimationFrame(loop); const dt = Math.min(clock.getDelta(), 0.05); if (!vis) return;
    if (prop) prop.rotation.z -= dt * RPS;
    ctl.update(); R.render(scene, cam); if (ready && !window.__rk) { window.__rk = 1; const fb = el.querySelector('img'); if (fb) fb.remove(); }
  })();
}
