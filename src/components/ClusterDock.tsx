import type { ClusterId, ClusterMeta, VaultNode } from '../types/vault';

interface ClusterDockProps {
  clusters: ClusterMeta[];
  nodes: VaultNode[];
  activeCluster: ClusterId | null;
  onSelectCluster: (clusterId: ClusterId | null) => void;
}

export function ClusterDock({ clusters, nodes, activeCluster, onSelectCluster }: ClusterDockProps) {
  const countByCluster = (id: ClusterId): number => nodes.filter((n) => n.cluster === id).length;

  return (
    <div className="cluster-dock-wrap">
      <nav className="cluster-dock" aria-label="Filtrar por cluster">
        <button
          type="button"
          className={`cluster-chip ${activeCluster === null ? 'is-active' : ''}`}
          aria-pressed={activeCluster === null}
          onClick={() => onSelectCluster(null)}
        >
          <span className="cluster-chip-label">Todos</span>
          <span className="cluster-chip-count">{nodes.length}</span>
        </button>

        {clusters.map((cluster) => {
          const isActive = activeCluster === cluster.id;
          return (
            <button
              key={cluster.id}
              type="button"
              className={`cluster-chip ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelectCluster(isActive ? null : cluster.id)}
            >
              <span
                className="cluster-swatch"
                style={{ backgroundColor: cluster.color }}
                aria-hidden="true"
              />
              <span className="cluster-chip-label">{cluster.shortLabel}</span>
              <span className="cluster-chip-count">{countByCluster(cluster.id)}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
