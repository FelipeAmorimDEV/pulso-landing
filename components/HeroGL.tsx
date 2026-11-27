'use client';

// Cena WebGL do hero (Three.js): anéis concêntricos pulsando a 128 bpm + campo de partículas.
// Mouse inclina a cena; o scroll leva a câmera para dentro dos anéis.
// Sem WebGL ou com movimento reduzido, o SVG dos anéis permanece.
import { useEffect, useRef } from 'react';

export default function HeroGL() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const root = document.documentElement;
    const hero = canvas?.closest('section');
    const svgRings = hero?.querySelector<SVGSVGElement>('.hero__rings');
    if (!canvas || !hero || !svgRings || !root.classList.contains('motion')) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;
    import('three')
      .then((THREE) => {
        if (cancelled) return;
        try { dispose = init(THREE, canvas, hero, svgRings); } catch (err) { console.warn('[pulso] WebGL indisponível:', err); }
      })
      .catch(() => {});
    return () => { cancelled = true; dispose?.(); };
  }, []);

  return <canvas ref={ref} className="hero__gl" aria-hidden="true" />;
}

type Three = typeof import('three');

function init(THREE: Three, canvas: HTMLCanvasElement, hero: HTMLElement, svgRings: SVGSVGElement) {
  const root = document.documentElement;
  const GREEN = new THREE.Color('#B6F90A');
  const PAPER = new THREE.Color('#F2F0E9');
  const BPM = 128;
  const RADII = [90, 142, 194, 246, 298, 350, 402, 454, 506, 558];
  const isSmall = matchMedia('(max-width: 1179px)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // --- Anéis ---------------------------------------------------------------
  const rings = new THREE.Group();
  scene.add(rings);
  const ringGeo = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 256 }, (_, i) => {
      const a = (i / 256) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
    })
  );
  type RingData = { r: number; i: number; base: number; tiltX: number; tiltY: number };
  const ringMeshes = RADII.map((r, i) => {
    const mat = new THREE.LineBasicMaterial({ color: GREEN, transparent: true, opacity: 0.9 - i * 0.075 });
    const line = new THREE.LineLoop(ringGeo, mat);
    line.userData = { r, i, base: mat.opacity, tiltX: (Math.random() - 0.5) * 0.12, tiltY: (Math.random() - 0.5) * 0.12 } satisfies RingData;
    rings.add(line);
    return line;
  });
  const core = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true }));
  rings.add(core);
  const haloMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: GREEN }, uBeat: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform vec3 uColor; uniform float uBeat; varying vec2 vUv; void main(){ float d = length(vUv-.5)*2.; float a = pow(1.-clamp(d,0.,1.), 3.) * (.18 + uBeat*.25); gl_FragColor = vec4(uColor, a); }',
  });
  const halo = new THREE.Mesh(new THREE.CircleGeometry(1, 64), haloMat);
  rings.add(halo);

  // --- Partículas ------------------------------------------------------------
  const COUNT = isSmall ? 700 : 1800;
  const pos = new Float32Array(COUNT * 3);
  const seed = new Float32Array(COUNT);
  const col = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 22;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pos[i * 3 + 2] = -14 + Math.random() * 16;
    seed[i] = Math.random();
    const c = Math.random() < 0.22 ? GREEN : PAPER;
    col.set([c.r, c.g, c.b], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  pGeo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  const pMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uScroll: { value: 0 }, uBeat: { value: 0 }, uIntro: { value: 0 } },
    vertexShader: `
      uniform float uTime, uPx, uScroll, uBeat, uIntro;
      attribute float aSeed; attribute vec3 aColor;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * .35 + aSeed * 6.2831) * .18;
        p.x += cos(uTime * .22 + aSeed * 12.566) * .12;
        p.z += uScroll * 9.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        float kick = 1. + uBeat * .8 * step(.85, aSeed);
        gl_PointSize = uPx * (1.2 + aSeed * 2.6) * kick * (10. / -mv.z);
        vAlpha = smoothstep(.4, 3., -mv.z) * (1. - smoothstep(14., 24., -mv.z)) * uIntro * (.35 + aSeed * .5);
        vColor = aColor;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - .5);
        if (d > .5) discard;
        gl_FragColor = vec4(vColor, vAlpha * smoothstep(.5, .0, d));
      }`,
  });
  scene.add(new THREE.Points(pGeo, pMat));

  // --- Layout: alinha a cena ao SVG do design --------------------------------
  let ringScale = 1;
  const center = new THREE.Vector3();
  function layout() {
    const hr = hero.getBoundingClientRect();
    const W = Math.max(1, hr.width);
    renderer.setSize(W, hr.height, false);
    camera.aspect = W / hr.height;
    camera.updateProjectionMatrix();
    const visibleH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const unitsPerPx = visibleH / hr.height;
    const sr = svgRings.getBoundingClientRect();
    const cx = sr.left - hr.left + sr.width / 2;
    const cy = sr.top - hr.top + sr.height / 2;
    center.set((cx - W / 2) * unitsPerPx, -(cy - hr.height / 2) * unitsPerPx, 0);
    ringScale = (sr.width / 1100) * unitsPerPx;
  }
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(hero);

  // --- Interação -------------------------------------------------------------
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let intro = 0;
  let introStart: number | null = null;
  const startIntro = () => { if (introStart === null) introStart = performance.now(); };
  window.addEventListener('pulso:intro', startIntro, { once: true });
  const introTimer = window.setTimeout(startIntro, 4200);

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); });
  io.observe(hero);
  const onVis = () => { if (!document.hidden) loop(); };
  document.addEventListener('visibilitychange', onVis);

  // --- Loop ------------------------------------------------------------------
  const t0 = performance.now();
  let running = false;
  let stopped = false;
  let scrollP = 0;
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

  function frame() {
    if (stopped || !visible || document.hidden) { running = false; return; }
    requestAnimationFrame(frame);
    const t = (performance.now() - t0) / 1000;
    if (introStart !== null) intro = Math.min(1, (performance.now() - introStart) / 2200);
    const ei = easeOut(intro);

    const hr = hero.getBoundingClientRect();
    const target = THREE.MathUtils.clamp(-hr.top / Math.max(1, hr.height), 0, 1);
    scrollP += (target - scrollP) * 0.12;

    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    const beatPhase = (t * BPM) / 60;
    const beat = Math.pow(1 - (beatPhase % 1), 6);

    rings.position.set(center.x, center.y, scrollP * 4.5);
    rings.rotation.set(-mouse.y * 0.18 + scrollP * 0.9, mouse.x * 0.28 - scrollP * 0.5, scrollP * 0.4);
    ringMeshes.forEach((m) => {
      const { r, i, base, tiltX, tiltY } = m.userData as RingData;
      const wave = Math.pow(1 - ((((beatPhase - i * 0.07) % 1) + 1) % 1), 8);
      const appear = THREE.MathUtils.clamp(ei * 1.6 - i * 0.06, 0, 1);
      m.scale.setScalar(r * ringScale * (0.6 + 0.4 * appear) * (1 + wave * 0.025));
      m.position.z = -i * 0.32 * (1 + scrollP * 7);
      m.rotation.set(tiltX * (1 + scrollP * 4), tiltY * (1 + scrollP * 4), 0);
      (m.material as InstanceType<Three['LineBasicMaterial']>).opacity = base * appear * (0.65 + wave * 0.35) * (1 - scrollP * 0.6);
    });
    const coreS = 64 * ringScale * ei * (1 + beat * 0.08);
    core.scale.setScalar(Math.max(coreS, 0.0001));
    core.position.z = 0.01;
    halo.scale.setScalar(Math.max(coreS * 4.2, 0.0001));
    halo.position.z = 0.02;
    haloMat.uniforms.uBeat.value = beat;

    camera.position.x = mouse.x * 0.35;
    camera.position.y = -mouse.y * 0.2;
    camera.lookAt(0, 0, 0);

    pMat.uniforms.uTime.value = t;
    pMat.uniforms.uScroll.value = scrollP;
    pMat.uniforms.uBeat.value = beat;
    pMat.uniforms.uIntro.value = ei;

    renderer.render(scene, camera);
  }
  function loop() { if (!stopped && !running && visible && !document.hidden) { running = true; requestAnimationFrame(frame); } }

  root.classList.add('has-gl');
  loop();

  return () => {
    stopped = true;
    root.classList.remove('has-gl');
    ro.disconnect();
    io.disconnect();
    clearTimeout(introTimer);
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pulso:intro', startIntro);
    document.removeEventListener('visibilitychange', onVis);
    scene.traverse((o) => {
      const mesh = o as InstanceType<Three['Mesh']>;
      mesh.geometry?.dispose();
      const mat = mesh.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose()); else mat?.dispose();
    });
    renderer.dispose();
  };
}
