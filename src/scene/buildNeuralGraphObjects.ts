import * as THREE from 'three';
import type { ClusterId, VaultGraphData, VaultLink, VaultNode } from '../types/vault';
import { createFresnelRimMaterial, createRadialGlowTexture } from './neuralShaders';

export interface NodeVisual {
  data: VaultNode;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  coreMat: THREE.MeshPhysicalMaterial;
  rimMat: THREE.ShaderMaterial;
  glowMat: THREE.SpriteMaterial;
  basePos: THREE.Vector3;
  baseColor: THREE.Color;
  phase: number;
  currentScale: number;
}

export interface PulseItem {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  linkIndex: number;
  t: number;
  speed: number;
  direction: 1 | -1;
  boost: number;
}

export interface NeuralSceneObjects {
  nodeVisuals: NodeVisual[];
  nodeById: Map<string, NodeVisual>;
  hitMeshes: THREE.Object3D[];
  adjacency: Map<string, Set<string>>;
  validLinks: VaultLink[];
  clusterCenter: Map<ClusterId, THREE.Vector3>;
  lineGeo: THREE.BufferGeometry;
  pulses: PulseItem[];
  dust: THREE.Points;
  ringA: THREE.Mesh;
  ringB: THREE.Mesh;
  dispose: () => void;
}

export function buildNeuralGraphObjects(scene: THREE.Scene, graph: VaultGraphData): NeuralSceneObjects {
  const clusterColor = new Map<ClusterId, string>(graph.clusters.map((c) => [c.id, c.color]));
  const clusterCenter = new Map<ClusterId, THREE.Vector3>(
    graph.clusters.map((c) => [c.id, new THREE.Vector3(...c.center)]),
  );

  const glowTex = createRadialGlowTexture([
    [0, 'rgba(255,255,255,0.95)'],
    [0.24, 'rgba(210,190,255,0.45)'],
    [0.58, 'rgba(139,92,246,0.12)'],
    [1, 'rgba(0,0,0,0)'],
  ]);

  const pulseTex = createRadialGlowTexture(
    [
      [0, 'rgba(255,255,255,1)'],
      [0.35, 'rgba(255,255,255,0.72)'],
      [1, 'rgba(255,255,255,0)'],
    ],
    64,
  );

  // Subtle volumetric dust field
  const dustCount = 420;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const r = 18 + Math.random() * 48;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.78;
    dustPos[i * 3 + 2] = r * Math.cos(phi);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: glowTex,
    color: 0xa78bfa,
    size: 0.48,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // Faint orbital rings for depth
  const coreRingMat = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(13.5, 0.035, 8, 128), coreRingMat);
  ringA.rotation.set(Math.PI / 2.2, 0.25, 0);
  scene.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(19.5, 0.025, 8, 128), coreRingMat);
  ringB.rotation.set(Math.PI / 3.1, -0.45, 0.2);
  scene.add(ringB);

  const sphereGeo = new THREE.SphereGeometry(1, 28, 28);
  const nodeVisuals: NodeVisual[] = [];
  const nodeById = new Map<string, NodeVisual>();
  const hitMeshes: THREE.Object3D[] = [];
  const adjacency = new Map<string, Set<string>>();

  graph.nodes.forEach((node, idx) => {
    const colorHex = clusterColor.get(node.cluster) ?? '#8B5CF6';
    const baseColor = new THREE.Color(colorHex);
    const group = new THREE.Group();
    const basePos = new THREE.Vector3(...node.position);
    group.position.copy(basePos);
    group.scale.setScalar(node.size);

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0d0d16'),
      emissive: baseColor,
      emissiveIntensity: node.isHub ? 0.58 : 0.34,
      roughness: 0.18,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.14,
      transparent: true,
      opacity: 0.96,
    });
    const coreMesh = new THREE.Mesh(sphereGeo, coreMat);
    coreMesh.userData = { nodeId: node.id };
    group.add(coreMesh);
    hitMeshes.push(coreMesh);

    const rimMat = createFresnelRimMaterial(colorHex, 2.4, node.isHub ? 1.15 : 0.85);
    const rimMesh = new THREE.Mesh(sphereGeo, rimMat);
    rimMesh.scale.setScalar(1.06);
    group.add(rimMesh);

    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: baseColor,
      transparent: true,
      opacity: node.isHub ? 0.42 : 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(node.isHub ? 4.4 : 3.2);
    group.add(glow);

    scene.add(group);
    const nv: NodeVisual = {
      data: node,
      group,
      hitMesh: coreMesh,
      coreMat,
      rimMat,
      glowMat,
      basePos,
      baseColor,
      phase: idx * 0.77,
      currentScale: node.size,
    };
    nodeVisuals.push(nv);
    nodeById.set(node.id, nv);
    adjacency.set(node.id, new Set());
  });

  const validLinks = graph.links.filter((l) => nodeById.has(l.source) && nodeById.has(l.target));
  validLinks.forEach((l) => {
    adjacency.get(l.source)?.add(l.target);
    adjacency.get(l.target)?.add(l.source);
  });

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(validLinks.length * 6), 3));
  lineGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(validLinks.length * 6), 3));
  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  scene.add(new THREE.LineSegments(lineGeo, lineMat));

  const pulseCount = Math.min(48, Math.max(20, Math.floor(validLinks.length * 0.48)));
  const goldColor = new THREE.Color('#F5C400');
  const cyanColor = new THREE.Color('#38BDF8');
  const pulses: PulseItem[] = [];
  for (let i = 0; i < pulseCount; i++) {
    const mat = new THREE.SpriteMaterial({
      map: pulseTex,
      color: i % 2 === 0 ? goldColor : cyanColor,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.setScalar(0.36);
    scene.add(sprite);
    pulses.push({
      sprite,
      mat,
      linkIndex: validLinks.length > 0 ? i % validLinks.length : 0,
      t: Math.random(),
      speed: 0.2 + Math.random() * 0.28,
      direction: i % 3 === 0 ? -1 : 1,
      boost: 0,
    });
  }

  return {
    nodeVisuals,
    nodeById,
    hitMeshes,
    adjacency,
    validLinks,
    clusterCenter,
    lineGeo,
    pulses,
    dust,
    ringA,
    ringB,
    dispose: () => {
      sphereGeo.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      glowTex.dispose();
      pulseTex.dispose();
      coreRingMat.dispose();
      ringA.geometry.dispose();
      ringB.geometry.dispose();
      nodeVisuals.forEach((nv) => {
        nv.coreMat.dispose();
        nv.rimMat.dispose();
        nv.glowMat.dispose();
      });
      pulses.forEach((p) => p.mat.dispose());
    },
  };
}
