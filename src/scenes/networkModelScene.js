import {
  AmbientLight, BufferGeometry, Color, DirectionalLight, DodecahedronGeometry, EdgesGeometry,
  Group, IcosahedronGeometry, Line, LineBasicMaterial, LineLoop, LineSegments, MathUtils,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, OrthographicCamera, Points, PointsMaterial,
  Scene, SphereGeometry, TorusGeometry, Vector3, WebGLRenderer,
} from 'three';

const defaultOrbit = { yaw: 0.24, pitch: 0.34 };
const routes = [
  { radius: 2.2, squish: 0.96, tilt: [0.4, -0.12, 0.26], node: 0.25 },
  { radius: 2.47, squish: 0.86, tilt: [1.1, -0.65, -0.64], node: 2.6 },
  { radius: 2.38, squish: 0.92, tilt: [1.18, 0.82, 0.42], node: 4.2 },
];

function pointOnRoute(route, angle) {
  return new Vector3(Math.cos(angle) * route.radius, Math.sin(angle) * route.radius * route.squish, 0);
}

function buildModel(scene, layers) {
  const rig = new Group();
  scene.add(rig);
  const ambient = new AmbientLight('#dacbff', 1.8);
  const key = new DirectionalLight('#fff5ff', 3.2);
  key.position.set(2, 3, 4);
  const rim = new DirectionalLight('#c083ff', 3.4);
  rim.position.set(-3, 1.5, -3);
  scene.add(ambient, key, rim);

  const core = new Group();
  const coreGeometry = new IcosahedronGeometry(1.35, 0);
  const coreLight = new MeshStandardMaterial({
    color: '#a588d5', emissive: '#6d4296', emissiveIntensity: 0.28, roughness: 0.26, metalness: 0.28, flatShading: true,
  });
  core.add(new Mesh(coreGeometry, coreLight));
  core.add(new LineSegments(new EdgesGeometry(coreGeometry), new LineBasicMaterial({
    color: '#f9ecff', transparent: true, opacity: 0.7,
  })));
  const shellGeometry = new DodecahedronGeometry(1.65);
  core.add(new LineSegments(new EdgesGeometry(shellGeometry), new LineBasicMaterial({
    color: '#8b68ba', transparent: true, opacity: 0.44,
  })));
  shellGeometry.dispose();
  rig.add(core);

  const sphere = new SphereGeometry(1, 14, 10);
  const markerRing = new TorusGeometry(0.31, 0.009, 5, 40);
  const routeModels = routes.map((route, index) => {
    const color = layers[index].color;
    const group = new Group();
    group.rotation.set(...route.tilt);
    rig.add(group);
    const lineMaterial = new LineBasicMaterial({ color, transparent: true, opacity: 0.4 });
    const orbit = new LineLoop(new BufferGeometry().setFromPoints(
      Array.from({ length: 96 }, (_, i) => pointOnRoute(route, i / 96 * Math.PI * 2)),
    ), lineMaterial);
    group.add(orbit);

    const node = new Group();
    node.position.copy(pointOnRoute(route, route.node));
    const nucleus = new Mesh(sphere, new MeshBasicMaterial({ color }));
    nucleus.scale.setScalar(0.14);
    const halo = new Mesh(markerRing, new MeshBasicMaterial({ color, transparent: true, opacity: 0.55 }));
    node.add(nucleus, halo);
    group.add(node);
    const spoke = new Line(new BufferGeometry().setFromPoints([new Vector3(), node.position]), lineMaterial);
    group.add(spoke);

    const packet = new Mesh(sphere, new MeshBasicMaterial({ color }));
    packet.scale.setScalar(0.055);
    group.add(packet);
    return { node, halo, lineMaterial, packet };
  });

  let seed = 11;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const dust = new Points(new BufferGeometry().setFromPoints(Array.from({ length: 44 }, () =>
    new Vector3((random() - 0.5) * 8.5, (random() - 0.5) * 5.6, -1 - random() * 3)
  )), new PointsMaterial({ color: '#9b75bd', size: 0.03, opacity: 0.28, transparent: true }));
  scene.add(dust);
  return { rig, core, coreLight, routeModels };
}

export function mountNetworkModel(canvas, frame, layers, setStatus) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!context) throw new Error('WebGL 2 unavailable');

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 3, -3, 0.1, 28);
  camera.position.set(0, 0, 9);
  const { rig, core, coreLight, routeModels } = buildModel(scene, layers);
  const orbit = { ...defaultOrbit };
  const packets = routes.map(() => new Vector3());
  const tint = new Color();
  let preferences = { layer: 0, rotating: false };
  let raf = 0;
  let lastTime = null;
  let elapsed = 0;
  let onscreen = true;
  let lost = false;

  function draw(time) {
    raf = 0;
    if (lost || document.hidden || !onscreen) return;
    if (preferences.rotating && lastTime !== null) elapsed += Math.min((time - lastTime) / 1000, 0.045);
    lastTime = time;
    rig.rotation.set(orbit.pitch + Math.sin(elapsed * 0.45) * 0.12, orbit.yaw + elapsed * 0.23, 0);
    core.rotation.set(0.22 + elapsed * 0.14, -0.2 + elapsed * 0.29, 0.15);
    coreLight.emissive.copy(tint.set(layers[preferences.layer].color));
    routeModels.forEach((route, index) => {
      const selected = index === preferences.layer;
      route.lineMaterial.opacity = selected ? 0.82 : 0.5;
      route.node.scale.setScalar(selected ? 1.26 : 0.9);
      route.halo.material.opacity = selected ? 0.9 : 0.48;
      const config = routes[index];
      const angle = config.node + 0.8 + elapsed * (0.64 + index * 0.16);
      packets[index].set(Math.cos(angle) * config.radius, Math.sin(angle) * config.radius * config.squish, 0);
      route.packet.position.copy(packets[index]);
    });
    renderer.render(scene, camera);
    if (preferences.rotating) invalidate();
  }

  function invalidate() {
    if (!raf && !lost && !document.hidden && onscreen) raf = requestAnimationFrame(draw);
  }

  function suspend() {
    cancelAnimationFrame(raf);
    raf = 0;
    lastTime = null;
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = frame;
    if (!width || !height) return;
    const aspect = width / height;
    const vertical = 3 / Math.min(1, aspect);
    camera.left = -vertical * aspect;
    camera.right = vertical * aspect;
    camera.top = vertical;
    camera.bottom = -vertical;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    invalidate();
  }

  function visibility() {
    if (document.hidden) suspend(); else invalidate();
  }

  function contextLost(event) {
    event.preventDefault();
    lost = true;
    suspend();
    setStatus('static');
  }

  function contextRestored() {
    lost = false;
    resize();
    setStatus('ready');
  }

  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(frame);
  const viewObserver = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    if (onscreen) invalidate(); else suspend();
  });
  viewObserver.observe(frame);
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);
  document.addEventListener('visibilitychange', visibility);
  resize();
  setStatus('ready');

  return {
    update(next) {
      if (next.rotating !== preferences.rotating) lastTime = null;
      preferences = next;
      invalidate();
    },
    orbit(dx, dy) {
      orbit.yaw += dx * 0.012;
      orbit.pitch = MathUtils.clamp(orbit.pitch + dy * 0.012, -Math.PI / 2, Math.PI / 2);
      invalidate();
    },
    reset() {
      Object.assign(orbit, defaultOrbit);
      elapsed = 0;
      lastTime = null;
      invalidate();
    },
    dispose() {
      suspend();
      sizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', contextLost);
      canvas.removeEventListener('webglcontextrestored', contextRestored);
      document.removeEventListener('visibilitychange', visibility);
      const resources = new Set();
      scene.traverse(object => {
        if (object.geometry) resources.add(object.geometry);
        if (object.material) resources.add(object.material);
      });
      resources.forEach(resource => resource.dispose());
      renderer.dispose();
    },
  };
}
