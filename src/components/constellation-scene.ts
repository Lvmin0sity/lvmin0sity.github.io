import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { KnowledgeMap } from "../content/types";

const homeDirection = new THREE.Vector3(0.1, 0.06, 1).normalize();
const arrowKeys = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
} as const;

type Bounds = { x: number; y: number; width: number; height: number };

function intersects(a: Bounds, b: Bounds) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function mountConstellation(plot: HTMLDivElement, canvas: HTMLCanvasElement, map: KnowledgeMap) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  } catch {
    return null;
  }

  const scene = new THREE.Scene();
  const model = new THREE.Group();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.copy(homeDirection).multiplyScalar(9);
  const controls = new OrbitControls(camera, canvas);
  controls.cursorStyle = "grab";
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-3, 4, 6);
  scene.add(model, key, new THREE.AmbientLight(0xffffff, 0.75));

  const star = new THREE.SphereGeometry(1, 16, 12);
  const pearl = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
  const wheat = new THREE.MeshStandardMaterial({ roughness: 0.45 });
  const wire = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.45 });
  const highlight = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.95 });
  const guide = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.25 });
  const dust = new THREE.PointsMaterial({ size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0.55 });
  const geometries: THREE.BufferGeometry[] = [star];

  const buttons = new Map(Array.from(plot.querySelectorAll<HTMLButtonElement>("[data-topic-id]"), (button) => [button.dataset.topicId, button]));
  const nodes = new Map(map.topics.map(({ id, position: [x, y, depth = 0] }) => {
    const mesh = new THREE.Mesh(star, pearl);
    mesh.position.set((x / 100 - 0.5) * 7.4, (0.5 - y / 100) * 5.4, depth);
    model.add(mesh);
    const button = buttons.get(id);
    return [id, { mesh, button, label: button?.querySelector<HTMLElement>(".knowledge-map__label") }];
  }));
  const radius = Math.max(2.5, ...Array.from(nodes.values(), ({ mesh }) => mesh.position.length() + 0.16));
  controls.maxTargetRadius = radius * 0.65;

  const edges = map.connections.flatMap(({ from, to }) => {
    const start = nodes.get(from);
    const end = nodes.get(to);
    if (!start || !end) return [];
    const geometry = new THREE.BufferGeometry().setFromPoints([start.mesh.position, end.mesh.position]);
    const line = new THREE.Line(geometry, wire);
    model.add(line);
    geometries.push(geometry);
    return [{ from, to, line }];
  });

  const orbitGeometry = new THREE.BufferGeometry().setFromPoints(
    new THREE.EllipseCurve(0, 0, 1, 1).getPoints(95).slice(0, -1),
  );
  geometries.push(orbitGeometry);
  for (const inclination of [-0.68, 0.68]) {
    const orbit = new THREE.LineLoop(orbitGeometry, guide);
    orbit.rotation.set(inclination, inclination * 0.52, inclination * 0.22);
    orbit.scale.set(3.35, 2.45, 1);
    model.add(orbit);
  }

  const dustGeometry = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 88 }, (_, i) => (
    new THREE.Vector3(((i * 71 + i * i * 7) % 997) / 997 - 0.5, ((i * 103 + i * i * 19) % 991) / 991 - 0.5, -0.35 - (i % 13) * 0.18)
  )));
  const dustField = new THREE.Points(dustGeometry, dust);
  dustField.scale.set(11, 9, 2);
  model.add(dustField);
  geometries.push(dustGeometry);

  const projected = new THREE.Vector3();
  let frame = 0;
  let width = 0;
  let height = 0;
  let homeDistance = 9;
  let lost = false;
  let selected: string | undefined;

  function requestDraw() {
    if (!frame && !lost && width && height) frame = window.requestAnimationFrame(draw);
  }

  function draw() {
    frame = 0;
    renderer.render(scene, camera);
    plot.dataset.scene = "3d";

    const visible = [];
    for (const [id, { mesh, button, label }] of nodes) {
      if (!button || !label) continue;
      mesh.getWorldPosition(projected).project(camera);
      const offscreen = Math.abs(projected.x) > 1 || Math.abs(projected.y) > 1 || Math.abs(projected.z) > 1;
      button.toggleAttribute("data-offscreen", offscreen);
      if (offscreen) continue;
      const x = (projected.x + 1) * width / 2;
      const y = (1 - projected.y) * height / 2;
      visible.push({ id, button, label, x, y, depth: projected.z });
    }
    visible.sort((a, b) => Number(b.id === selected) - Number(a.id === selected) || a.depth - b.depth);
    const occupied: Bounds[] = visible.map(({ x, y }) => ({ x: x - 10, y: y - 10, width: 20, height: 20 }));
    for (const { button, label, x, y } of visible) {
      const labelWidth = label.offsetWidth + 4;
      const labelHeight = label.offsetHeight + 4;
      const candidates = [
        [x - labelWidth / 2, y + 16],
        [x - labelWidth / 2, y - 16 - labelHeight],
        [x + 19, y - labelHeight / 2],
        [x - 19 - labelWidth, y - labelHeight / 2],
      ].map(([left, top]) => ({
        x: THREE.MathUtils.clamp(left, 4, width - labelWidth - 4),
        y: THREE.MathUtils.clamp(top, 4, height - labelHeight - 4),
        width: labelWidth,
        height: labelHeight,
      }));
      const bounds = candidates.find((candidate) => occupied.every((other) => !intersects(candidate, other))) ?? candidates[0];
      occupied.push(bounds);
      button.style.setProperty("--projected-x", `${x}px`);
      button.style.setProperty("--projected-y", `${y}px`);
      button.style.setProperty("--label-x", `${bounds.x + 2 - x}px`);
      button.style.setProperty("--label-y", `${bounds.y + 2 - y}px`);
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const limitingHalfFov = Math.min(halfFov, Math.atan(Math.tan(halfFov) * camera.aspect));
    const nextHomeDistance = Math.max(9, radius / Math.sin(limitingHalfFov) * 1.08);
    camera.position.sub(controls.target).multiplyScalar(nextHomeDistance / homeDistance).add(controls.target);
    homeDistance = nextHomeDistance;
    controls.minDistance = Math.max(radius * 1.6, homeDistance * 0.6);
    controls.maxDistance = homeDistance * 1.8;
    controls.update();
    requestDraw();
  }

  function recolor() {
    const palette = getComputedStyle(plot);
    const accent = palette.getPropertyValue("--wheat").trim();
    const scaffold = palette.getPropertyValue("--map-wire").trim();
    wheat.color.setStyle(accent);
    highlight.color.setStyle(accent);
    for (const material of [wire, guide, dust]) material.color.setStyle(scaffold);
    requestDraw();
  }

  function select(id: string | undefined) {
    selected = id;
    for (const [nodeId, { mesh }] of nodes) {
      const active = nodeId === id;
      mesh.material = active ? wheat : pearl;
      mesh.scale.setScalar(active ? 0.125 : 0.086);
    }
    for (const edge of edges) edge.line.material = edge.from === id || edge.to === id ? highlight : wire;
    requestDraw();
  }

  function zoom(direction: number) {
    if (direction > 0) controls.dollyIn(0.84);
    else controls.dollyOut(0.84);
  }

  function resetView() {
    controls.target.set(0, 0, 0);
    camera.position.copy(homeDirection).multiplyScalar(homeDistance);
    controls.update();
  }

  function handleKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const arrow = arrowKeys[event.key as keyof typeof arrowKeys];
    if (arrow) {
      const [x, y] = arrow;
      if (event.shiftKey) controls.pan(-x * 18, -y * 18);
      else if (x) controls.rotateLeft(-x * Math.PI / 18);
      else controls.rotateUp(-y * Math.PI / 18);
    } else if (event.key === "+" || event.key === "=") zoom(1);
    else if (event.key === "-") zoom(-1);
    else if (event.key === "Home") resetView();
    else return;
    event.preventDefault();
  }

  function focusView() {
    canvas.focus({ preventScroll: true });
  }

  function letPageScroll(event: WheelEvent) {
    if (document.activeElement !== canvas || event.ctrlKey || event.metaKey) event.stopImmediatePropagation();
  }

  function onContextLost(event: Event) {
    event.preventDefault();
    lost = true;
    controls.enabled = false;
    window.cancelAnimationFrame(frame);
    frame = 0;
    delete plot.dataset.scene;
  }

  function onContextRestored() {
    lost = false;
    controls.enabled = true;
    requestDraw();
  }

  const resizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(recolor);
  resizeObserver.observe(canvas);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  controls.addEventListener("change", requestDraw);
  canvas.addEventListener("pointerdown", focusView);
  canvas.addEventListener("keydown", handleKey);
  canvas.addEventListener("wheel", letPageScroll, { capture: true, passive: true });
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  resize();
  recolor();
  select(map.topics[0]?.id);

  return {
    select,
    zoom,
    resetView,
    dispose() {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      controls.removeEventListener("change", requestDraw);
      controls.dispose();
      canvas.removeEventListener("pointerdown", focusView);
      canvas.removeEventListener("keydown", handleKey);
      canvas.removeEventListener("wheel", letPageScroll, true);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      for (const geometry of geometries) geometry.dispose();
      for (const material of [pearl, wheat, wire, highlight, guide, dust]) material.dispose();
      renderer.dispose();
      delete plot.dataset.scene;
    },
  };
}
