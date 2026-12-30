import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { ClusterId, ProjectedLabel, VaultGraphData } from '../types/vault';
import { buildNeuralGraphObjects } from './buildNeuralGraphObjects';

export interface NeuralSceneCallbacks {
  onHoverNode: (nodeId: string | null) => void;
  onSelectNode: (nodeId: string | null) => void;
  onProjectLabels: (labels: ProjectedLabel[]) => void;
  onAutoTourStop?: () => void;
}

export interface NeuralSceneController {
  focusNode: (nodeId: string) => void;
  focusCluster: (clusterId: ClusterId | null) => void;
  resetCamera: () => void;
  triggerCascade: (nodeId?: string) => void;
  setAutoTour: (enabled: boolean) => void;
  setSelectedId: (nodeId: string | null) => void;
  setActiveCluster: (clusterId: ClusterId | null) => void;
  dispose: () => void;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0, 7, 36);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

export function createNeuralScene(
  canvas: HTMLCanvasElement,
  graph: VaultGraphData,
  callbacks: NeuralSceneCallbacks,
): NeuralSceneController {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#050508');
  scene.fog = new THREE.FogExp2(0x050508, 0.0115);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 180);
  camera.position.copy(DEFAULT_CAM_POS);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 8;
  controls.maxDistance = 62;
  controls.rotateSpeed = 0.58;
  controls.zoomSpeed = 0.85;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.45, 0.72);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  scene.add(new THREE.HemisphereLight(0xdcd6ff, 0x0b0818, 1.35));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.0);
  keyLight.position.set(-14, 20, 22);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, 0.75);
  rimLight.position.set(18, -10, -18);
  scene.add(rimLight);

  const objs = buildNeuralGraphObjects(scene, graph);
  const { nodeVisuals, nodeById, hitMeshes, adjacency, validLinks, clusterCenter, lineGeo, pulses } = objs;

  let hoveredId: string | null = null;
  let selectedId: string | null = null;
  let activeCluster: ClusterId | null = null;
  let autoTour = false;
  let tourIndex = 0;
  let tourTimer = 0;
  let desiredCamPos: THREE.Vector3 | null = null;
  let desiredTarget: THREE.Vector3 | null = null;

  const hubTourIds = graph.nodes.filter((n) => n.isHub).map((n) => n.id);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-10, -10);
  const dragStart = new THREE.Vector2();
  const tmpVec = new THREE.Vector3();
  const dimColor = new THREE.Color('#131120');
  const mixA = new THREE.Color();
  const mixB = new THREE.Color();

  const flyTo = (camPos: THREE.Vector3, target: THREE.Vector3): void => {
    desiredCamPos = camPos.clone();
    desiredTarget = target.clone();
  };

  const triggerCascade = (nodeId?: string): void => {
    const sourceId = nodeId ?? selectedId ?? '_HOME';
    const matchingLinks: number[] = [];
    validLinks.forEach((l, idx) => {
      if (l.source === sourceId || l.target === sourceId) matchingLinks.push(idx);
    });
    if (matchingLinks.length === 0) return;
    for (let i = 0; i < Math.min(matchingLinks.length, 16); i++) {
      const pulse = pulses[i % pulses.length];
      const lkIdx = matchingLinks[i % matchingLinks.length];
      pulse.linkIndex = lkIdx;
      pulse.direction = validLinks[lkIdx].source === sourceId ? 1 : -1;
      pulse.t = pulse.direction === 1 ? 0 : 1;
      pulse.boost = 1.0;
    }
  };

  const focusNode = (nodeId: string): void => {
    const nv = nodeById.get(nodeId);
    if (!nv) return;
    selectedId = nodeId;
    const pos = nv.group.position.clone();
    const dir = pos.lengthSq() > 1 ? pos.clone().normalize() : new THREE.Vector3(0.4, 0.25, 1).normalize();
    flyTo(pos.clone().add(dir.multiplyScalar(11.5).add(new THREE.Vector3(0, 2.2, 0))), pos);
    triggerCascade(nodeId);
  };

  const focusCluster = (clusterId: ClusterId | null): void => {
    activeCluster = clusterId;
    if (!clusterId) {
      flyTo(DEFAULT_CAM_POS, DEFAULT_TARGET);
      return;
    }
    const center = clusterCenter.get(clusterId) ?? DEFAULT_TARGET;
    const dir = center.lengthSq() > 0.5 ? center.clone().normalize() : new THREE.Vector3(0, 0.2, 1);
    flyTo(center.clone().add(dir.multiplyScalar(20)).add(new THREE.Vector3(0, 4, 0)), center);
  };

  const setSize = (): void => {
    const width = canvas.parentElement?.clientWidth ?? window.innerWidth;
    const height = canvas.parentElement?.clientHeight ?? window.innerHeight;
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    bloomPass.setSize(width, height);
  };
  setSize();

  const onControlsStart = (): void => {
    desiredCamPos = null;
    desiredTarget = null;
    if (autoTour) {
      autoTour = false;
      callbacks.onAutoTourStop?.();
    }
  };
  controls.addEventListener('start', onControlsStart);

  const onPointerMove = (e: PointerEvent): void => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    const nextHover = hits.length > 0 ? (hits[0].object.userData.nodeId as string) : null;
    if (nextHover !== hoveredId) {
      hoveredId = nextHover;
      canvas.style.cursor = hoveredId ? 'pointer' : 'grab';
      callbacks.onHoverNode(hoveredId);
    }
  };

  const onPointerDown = (e: PointerEvent): void => { dragStart.set(e.clientX, e.clientY); };
  const onPointerUp = (e: PointerEvent): void => {
    if (Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y) > 6) return;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.nodeId as string;
      focusNode(id);
      callbacks.onSelectNode(id);
    }
  };

  const resizeObserver = new ResizeObserver(setSize);
  if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let isHidden = document.hidden;
  const onVisibility = (): void => {
    isHidden = document.hidden;
    if (!isHidden) lastTime = performance.now();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const animate = (now: number): void => {
    rafId = window.requestAnimationFrame(animate);
    if (isHidden) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += prefersReduced ? 0 : dt;

    if (autoTour && hubTourIds.length > 0) {
      tourTimer += dt;
      if (tourTimer > 4.2) {
        tourTimer = 0;
        tourIndex = (tourIndex + 1) % hubTourIds.length;
        const nextId = hubTourIds[tourIndex];
        focusNode(nextId);
        callbacks.onSelectNode(nextId);
      }
    }

    if (desiredCamPos && desiredTarget) {
      const k = 1 - Math.exp(-3.4 * dt);
      camera.position.lerp(desiredCamPos, k);
      controls.target.lerp(desiredTarget, k);
      if (camera.position.distanceTo(desiredCamPos) < 0.08 && controls.target.distanceTo(desiredTarget) < 0.08) {
        desiredCamPos = null;
        desiredTarget = null;
      }
    }
    controls.update();

    objs.dust.rotation.y = elapsed * 0.018;
    objs.ringA.rotation.z = elapsed * 0.035;
    objs.ringB.rotation.z = -elapsed * 0.022;

    const focusId = hoveredId ?? selectedId;
    const neighborSet = focusId ? adjacency.get(focusId) : undefined;
    for (const nv of nodeVisuals) {
      const bob = prefersReduced ? 0 : Math.sin(elapsed * 0.9 + nv.phase) * 0.28;
      nv.group.position.set(nv.basePos.x, nv.basePos.y + bob, nv.basePos.z);

      const inCluster = !activeCluster || nv.data.cluster === activeCluster;
      const isFocused = nv.data.id === selectedId || nv.data.id === hoveredId;
      const isNeighbor = neighborSet?.has(nv.data.id) ?? false;
      const targetScale = nv.data.size * (isFocused ? 1.42 : isNeighbor ? 1.14 : inCluster ? 1 : 0.72);
      nv.currentScale += (targetScale - nv.currentScale) * Math.min(1, dt * 8);
      nv.group.scale.setScalar(nv.currentScale);

      const dimFactor = focusId ? (isFocused ? 1 : isNeighbor ? 0.85 : 0.22) : inCluster ? 1 : 0.18;
      nv.coreMat.emissiveIntensity = (nv.data.isHub ? 0.65 : 0.36) * dimFactor + (isFocused ? 0.65 : 0);
      nv.glowMat.opacity = (nv.data.isHub ? 0.44 : 0.24) * dimFactor + (isFocused ? 0.35 : 0);
      nv.rimMat.uniforms.uStrength.value = (nv.data.isHub ? 1.2 : 0.85) * dimFactor + (isFocused ? 0.75 : 0);
    }

    const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = lineGeo.getAttribute('color') as THREE.BufferAttribute;
    for (let i = 0; i < validLinks.length; i++) {
      const l = validLinks[i];
      const a = nodeById.get(l.source);
      const b = nodeById.get(l.target);
      if (!a || !b) continue;
      posAttr.setXYZ(i * 2, a.group.position.x, a.group.position.y, a.group.position.z);
      posAttr.setXYZ(i * 2 + 1, b.group.position.x, b.group.position.y, b.group.position.z);

      const activeLink = focusId === l.source || focusId === l.target;
      const sameCluster = !activeCluster || a.data.cluster === activeCluster || b.data.cluster === activeCluster;
      const w = activeLink ? 1.0 : focusId ? 0.08 : sameCluster ? 0.24 : 0.06;
      const gain = activeLink ? 1.15 : 1;
      mixA.copy(activeLink ? a.baseColor : dimColor).lerp(a.baseColor, activeLink ? 0 : w);
      mixB.copy(activeLink ? b.baseColor : dimColor).lerp(b.baseColor, activeLink ? 0 : w);
      colAttr.setXYZ(i * 2, mixA.r * gain, mixA.g * gain, mixA.b * gain);
      colAttr.setXYZ(i * 2 + 1, mixB.r * gain, mixB.g * gain, mixB.b * gain);
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;

    if (validLinks.length > 0 && !prefersReduced) {
      for (const p of pulses) {
        p.t += p.speed * p.direction * dt * (1 + p.boost * 1.4);
        p.boost = Math.max(0, p.boost - dt * 0.65);
        if (p.t > 1 || p.t < 0) {
          p.linkIndex = Math.floor(Math.random() * validLinks.length);
          p.t = p.direction === 1 ? 0 : 1;
        }
        const lk = validLinks[p.linkIndex];
        const a = nodeById.get(lk.source);
        const b = nodeById.get(lk.target);
        if (a && b) {
          p.sprite.position.lerpVectors(a.group.position, b.group.position, Math.max(0, Math.min(1, p.t)));
          p.sprite.scale.setScalar(0.34 + p.boost * 0.28);
          p.mat.opacity = 0.62 + p.boost * 0.38;
        }
      }
    }

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const labels: ProjectedLabel[] = [];
    for (const nv of nodeVisuals) {
      const emphasis: ProjectedLabel['emphasis'] | null =
        nv.data.id === selectedId ? 'selected' : nv.data.id === hoveredId ? 'hover' : nv.data.isHub ? 'hub' : null;
      if (!emphasis) continue;
      tmpVec.copy(nv.group.position);
      tmpVec.y += nv.currentScale + 0.55;
      tmpVec.project(camera);
      labels.push({
        id: nv.data.id,
        title: nv.data.title,
        cluster: nv.data.cluster,
        x: (tmpVec.x * 0.5 + 0.5) * w,
        y: (-tmpVec.y * 0.5 + 0.5) * h,
        visible: tmpVec.z >= -1 && tmpVec.z <= 1,
        emphasis,
      });
    }
    callbacks.onProjectLabels(labels);
    composer.render();
  };
  rafId = window.requestAnimationFrame(animate);

  return {
    focusNode,
    focusCluster,
    resetCamera: () => {
      selectedId = null;
      activeCluster = null;
      autoTour = false;
      flyTo(DEFAULT_CAM_POS, DEFAULT_TARGET);
    },
    triggerCascade,
    setAutoTour: (enabled: boolean) => { autoTour = enabled; tourTimer = 4.5; },
    setSelectedId: (nodeId: string | null) => { selectedId = nodeId; },
    setActiveCluster: (clusterId: ClusterId | null) => { activeCluster = clusterId; },
    dispose: () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      controls.removeEventListener('start', onControlsStart);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      objs.dispose();
      composer.dispose();
      renderer.dispose();
    },
  };
}
