import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NeuralAudioEngine } from './audio/neuralAudio';
import { ClusterDock } from './components/ClusterDock';
import { CommandPalette } from './components/CommandPalette';
import { NoteDrawer } from './components/NoteDrawer';
import { TopHud } from './components/TopHud';
import { vaultGraph } from './data/vaultGraph';
import { createNeuralScene } from './scene/createNeuralScene';
import type { NeuralSceneController } from './scene/createNeuralScene';
import type { ClusterId, ProjectedLabel } from './types/vault';

export function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<NeuralSceneController | null>(null);
  const audioRef = useRef<NeuralAudioEngine | null>(null);
  const labelElsRef = useRef<Map<string, HTMLDivElement>>(new Map());

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeCluster, setActiveCluster] = useState<ClusterId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const nodeById = useMemo(
    () => new Map(vaultGraph.nodes.map((n) => [n.id, n])),
    [],
  );
  const clusterById = useMemo(
    () => new Map(vaultGraph.clusters.map((c) => [c.id, c])),
    [],
  );

  const selectedNode = selectedId ? (nodeById.get(selectedId) ?? null) : null;
  const selectedCluster = selectedNode ? (clusterById.get(selectedNode.cluster) ?? null) : null;

  const connectedNodes = useMemo(() => {
    if (!selectedId) return [];
    const ids = new Set<string>();
    vaultGraph.links.forEach((l) => {
      if (l.source === selectedId) ids.add(l.target);
      else if (l.target === selectedId) ids.add(l.source);
    });
    return [...ids]
      .map((id) => nodeById.get(id))
      .filter((n): n is NonNullable<typeof n> => Boolean(n))
      .sort((a, b) => b.degree - a.degree);
  }, [selectedId, nodeById]);

  const handleProjectLabels = useCallback((labels: ProjectedLabel[]) => {
    const activeMap = new Map(labels.map((l) => [l.id, l]));
    labelElsRef.current.forEach((el, id) => {
      const info = activeMap.get(id);
      if (!info || !info.visible) {
        el.style.opacity = '0';
        return;
      }
      el.style.opacity = info.emphasis === 'hub' ? '0.82' : '1';
      el.style.transform = `translate3d(${info.x.toFixed(1)}px, ${info.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.className = `node-label is-${info.emphasis}`;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const audio = new NeuralAudioEngine();
    audioRef.current = audio;

    const controller = createNeuralScene(canvas, vaultGraph, {
      onHoverNode: (id) => {
        if (id) audio.playHover();
      },
      onSelectNode: (id) => {
        setSelectedId(id);
        if (id) audio.playSelect();
      },
      onProjectLabels: handleProjectLabels,
      onAutoTourStop: () => setAutoTour(false),
    });
    sceneRef.current = controller;

    return () => {
      controller.dispose();
      audio.dispose();
      sceneRef.current = null;
      audioRef.current = null;
    };
  }, [handleProjectLabels]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && !searchOpen && selectedId) {
        setSelectedId(null);
        sceneRef.current?.setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, selectedId]);

  const handleSelectNode = useCallback((nodeId: string) => {
    setSelectedId(nodeId);
    sceneRef.current?.focusNode(nodeId);
    audioRef.current?.playSelect();
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedId(null);
    sceneRef.current?.setSelectedId(null);
  }, []);

  const handleSelectCluster = useCallback((clusterId: ClusterId | null) => {
    setActiveCluster(clusterId);
    setAutoTour(false);
    sceneRef.current?.setAutoTour(false);
    sceneRef.current?.focusCluster(clusterId);
    audioRef.current?.playPulse();
  }, []);

  const handleToggleTour = useCallback(() => {
    setAutoTour((prev) => {
      const next = !prev;
      sceneRef.current?.setAutoTour(next);
      if (next) audioRef.current?.playPulse();
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    setSelectedId(null);
    setActiveCluster(null);
    setAutoTour(false);
    sceneRef.current?.resetCamera();
    audioRef.current?.playPulse();
  }, []);

  const handleTriggerPulse = useCallback(() => {
    sceneRef.current?.triggerCascade(selectedId ?? '_HOME');
    audioRef.current?.playPulse();
  }, [selectedId]);

  const handleToggleAudio = useCallback(() => {
    const next = audioRef.current?.toggle() ?? false;
    setAudioEnabled(next);
  }, []);

  return (
    <main className="app-shell">
      <div className="neural-stage">
        <canvas ref={canvasRef} className="neural-canvas" aria-label="Grafo 3D interativo do Obsidian Vault" />
      </div>
      <div className="vignette-layer" aria-hidden="true" />

      <div className="labels-layer" aria-hidden="true">
        {vaultGraph.nodes.map((node) => (
          <div
            key={node.id}
            ref={(el) => {
              if (el) labelElsRef.current.set(node.id, el);
              else labelElsRef.current.delete(node.id);
            }}
            className="node-label"
          >
            {node.title}
          </div>
        ))}
      </div>

      <TopHud
        noteCount={vaultGraph.stats.noteCount}
        synapseCount={vaultGraph.stats.synapseCount}
        autoTour={autoTour}
        audioEnabled={audioEnabled}
        onOpenSearch={() => setSearchOpen(true)}
        onTriggerPulse={handleTriggerPulse}
        onToggleTour={handleToggleTour}
        onReset={handleReset}
        onToggleAudio={handleToggleAudio}
      />

      <ClusterDock
        clusters={vaultGraph.clusters}
        nodes={vaultGraph.nodes}
        activeCluster={activeCluster}
        onSelectCluster={handleSelectCluster}
      />

      <NoteDrawer
        node={selectedNode}
        cluster={selectedCluster}
        connectedNodes={connectedNodes}
        onClose={handleCloseDrawer}
        onJumpToNode={handleSelectNode}
      />

      <CommandPalette
        open={searchOpen}
        nodes={vaultGraph.nodes}
        clusters={vaultGraph.clusters}
        onClose={() => setSearchOpen(false)}
        onSelect={handleSelectNode}
      />
    </main>
  );
}
