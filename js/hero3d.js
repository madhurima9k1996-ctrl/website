/* Interactive 3D hero scene for Madhurima — Data Analyst:
   A glossy gradient-blue analytics tile with extruded 3D bars and trend nodes,
   orbited by a KPI ring (torus), a SQL database stack, and a rising bar cluster.
   Renders only while visible and falls back to assets/logo-mark.svg without WebGL. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const host = document.getElementById('hero3d');
if (host) init();

function makeGradientMaterial(w, h, d, c0Hex, c1Hex) {
  const geo = new RoundedBoxGeometry(w, h, d, 6, 0.42);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c0 = new THREE.Color().setStyle(c0Hex, THREE.LinearSRGBColorSpace);
  const c1 = new THREE.Color().setStyle(c1Hex, THREE.LinearSRGBColorSpace);
  const c = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const tx = (pos.getX(i) - bb.min.x) / (bb.max.x - bb.min.x);
    const ty = (bb.max.y - pos.getY(i)) / (bb.max.y - bb.min.y);
    c.copy(c0).lerp(c1, Math.min(1, Math.max(0, (tx + ty) / 2))).convertSRGBToLinear();
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    envMapIntensity: 0.65
  });
  return new THREE.Mesh(geo, mat);
}

function init() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return; /* SVG fallback remains visible */
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 6);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  /* ---------- centerpiece: glossy analytics tile ---------- */
  const plaque = new THREE.Group();
  const tile = makeGradientMaterial(2.35, 2.35, 0.44, '#18a8fc', '#030d9e');
  plaque.add(tile);

  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.28,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14
  });
  const coralMat = new THREE.MeshPhysicalMaterial({
    color: 0xff5470,
    roughness: 0.25,
    clearcoat: 1,
    clearcoatRoughness: 0.12
  });

  /* 3 extruded chart bars on the front face */
  const barSpecs = [
    { x: -0.58, h: 0.62 },
    { x: 0.0, h: 0.96 },
    { x: 0.58, h: 1.32 }
  ];
  barSpecs.forEach(({ x, h }) => {
    const bar = new THREE.Mesh(new RoundedBoxGeometry(0.32, h, 0.18, 4, 0.08), whiteMat);
    bar.position.set(x, -0.72 + h / 2, 0.24);
    plaque.add(bar);
  });

  /* rising trend line + focal nodes above the bars */
  const pts = [
    new THREE.Vector3(-0.58, 0.16, 0.27),
    new THREE.Vector3(-0.08, 0.52, 0.27),
    new THREE.Vector3(0.2, 0.36, 0.27),
    new THREE.Vector3(0.62, 0.78, 0.27)
  ];
  const curve = new THREE.CatmullRomCurve3(pts);
  const lineMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.055, 10, false), whiteMat);
  plaque.add(lineMesh);

  const startDot = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 20), coralMat);
  startDot.position.copy(pts[0]).setZ(0.28);
  const endDot = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 20), whiteMat);
  endDot.position.copy(pts[3]).setZ(0.28);
  plaque.add(startDot, endDot);

  root.add(plaque);

  /* ---------- three orbiting data objects ---------- */
  /* 1. KPI Donut Ring (coral) */
  const donut = new THREE.Group();
  const ringMain = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.11, 20, 48), coralMat);
  const ringAccent = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.115, 20, 24, Math.PI * 0.65),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3, clearcoat: 0.9 })
  );
  ringAccent.rotation.z = 0.4;
  donut.add(ringMain, ringAccent);

  /* 2. SQL Database Stack */
  const dbStack = new THREE.Group();
  const discGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.13, 32);
  [-0.2, 0, 0.2].forEach((y, idx) => {
    const discMat = idx === 1
      ? new THREE.MeshPhysicalMaterial({ color: 0x1a4fe6, roughness: 0.28, clearcoat: 0.9 })
      : whiteMat;
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.position.y = y;
    dbStack.add(disc);
  });

  /* 3. Rising Forecast Bars */
  const bars = new THREE.Group();
  [[0.34, 0x9ad7ff], [0.58, 0x3d8bff], [0.86, 0x1a4fe6]].forEach(([h, c], i) => {
    const b = new THREE.Mesh(
      new RoundedBoxGeometry(0.18, h, 0.18, 3, 0.05),
      new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.14 })
    );
    b.position.set((i - 1) * 0.25, h / 2 - 0.42, 0);
    bars.add(b);
  });

  const floaters = [
    { o: donut, p: [1.58, 1.16, 0.48], r: [0.35, -0.45, -0.2], sp: 0.9, ph: 0 },
    { o: dbStack, p: [-1.68, -0.52, 0.45], r: [0.22, 0.45, 0.12], sp: 0.75, ph: 2 },
    { o: bars, p: [1.5, -1.04, 0.62], r: [0.12, -0.5, 0], sp: 0.65, ph: 4 }
  ];
  floaters.forEach(f => {
    f.o.position.set(...f.p);
    f.o.rotation.set(...f.r);
    root.add(f.o);
  });

  /* ---------- soft contact shadow ---------- */
  const sc = document.createElement('canvas');
  sc.width = sc.height = 128;
  const g = sc.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(3,13,80,.32)');
  grd.addColorStop(1, 'rgba(3,13,80,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.75;
  root.add(shadow);

  /* ---------- sizing ---------- */
  const T = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 2;
  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0.15, Math.max(4.4 / (T * camera.aspect), 4.4 / T));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    draw(performance.now());
  }
  new ResizeObserver(resize).observe(host);

  /* ---------- pointer + scroll ---------- */
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => {
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  const t0 = performance.now();
  const intro = reduce ? 0 : 1400;

  function draw(now) {
    const t = (now - t0) / 1000;
    const k = Math.min(1, (now - t0) / intro || 1);
    const e = 1 - Math.pow(1 - k, 3);
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;
    const scVal = Math.min(1, Math.max(0, scrollY / (host.offsetTop + host.offsetHeight)));
    const m = reduce ? 0 : 1;

    root.rotation.y = mx * 0.35 + scVal * 0.6;
    root.rotation.x = my * 0.12 + scVal * 0.15;
    root.position.y = scVal * 0.6;

    plaque.rotation.y = (1 - e) * -2.4 + Math.sin(t * 0.6) * 0.22 * m;
    plaque.rotation.x = Math.sin(t * 0.5) * 0.04 * m;
    plaque.position.y = Math.sin(t * 0.9) * 0.06 * m + (1 - e) * -0.4;
    plaque.scale.setScalar(0.7 + 0.3 * e);

    floaters.forEach((f, i) => {
      const d = Math.min(1, Math.max(0, (now - t0 - 500 - i * 160) / 900));
      const de = reduce ? 1 : 1 - Math.pow(1 - d, 3);
      f.o.scale.setScalar(Math.max(0.001, de));
      f.o.position.y = f.p[1] + Math.sin(t * f.sp + f.ph) * 0.09 * m;
      f.o.rotation.y = f.r[1] + Math.sin(t * f.sp * 0.7 + f.ph) * 0.3 * m;
    });

    shadow.material.opacity = 0.9 * e;
    renderer.render(scene, camera);
  }

  /* only animate while hero is visible and tab is active */
  let on = true;
  let raf = 0;
  const loop = now => {
    draw(now);
    raf = (on && !reduce) ? requestAnimationFrame(loop) : 0;
  };
  new IntersectionObserver(([en]) => {
    on = en.isIntersecting;
    if (on && !raf && !reduce) raf = requestAnimationFrame(loop);
  }).observe(host);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (on && !reduce) {
      raf = requestAnimationFrame(loop);
    }
  });

  if (reduce) {
    addEventListener('pointermove', () => requestAnimationFrame(draw), { passive: true });
  }

  resize();
  host.classList.add('live');
  raf = requestAnimationFrame(loop);
}
