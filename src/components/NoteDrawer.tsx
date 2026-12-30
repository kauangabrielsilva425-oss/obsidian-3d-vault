import { ArrowUpRight, Network, X } from 'lucide-react';
import type { ClusterMeta, VaultNode } from '../types/vault';

interface NoteDrawerProps {
  node: VaultNode | null;
  cluster: ClusterMeta | null;
  connectedNodes: VaultNode[];
  onClose: () => void;
  onJumpToNode: (nodeId: string) => void;
}

export function NoteDrawer({ node, cluster, connectedNodes, onClose, onJumpToNode }: NoteDrawerProps) {
  return (
    <aside
      className={`note-drawer ${node ? 'is-open' : ''}`}
      aria-label="Detalhes da nota selecionada"
      aria-hidden={!node}
    >
      {node && (
        <div className="note-drawer-inner">
          <div className="drawer-top">
            <span
              className="drawer-cluster-pill"
              style={{
                borderColor: cluster ? `${cluster.color}66` : undefined,
                color: cluster?.color,
              }}
            >
              <span
                className="cluster-swatch"
                style={{ backgroundColor: cluster?.color ?? '#8B5CF6' }}
                aria-hidden="true"
              />
              {cluster?.label ?? node.cluster}
            </span>

            <button
              type="button"
              className="drawer-close"
              onClick={onClose}
              aria-label="Fechar painel da nota"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <h2 className="drawer-title">{node.title}</h2>

          <div className="drawer-meta">
            <span className="drawer-degree">
              <Network size={13} aria-hidden="true" />
              {node.degree} conexões
            </span>
            <span className="drawer-id">[[{node.id}]]</span>
          </div>

          <p className="drawer-summary">{node.summary}</p>

          <div className="drawer-section">
            <h3 className="drawer-section-label">Tópicos-chave</h3>
            <ul className="drawer-highlights">
              {node.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {node.tags.length > 0 && (
            <div className="drawer-section">
              <h3 className="drawer-section-label">Tags</h3>
              <div className="drawer-tags">
                {node.tags.map((tag) => (
                  <span key={tag} className="drawer-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {connectedNodes.length > 0 && (
            <div className="drawer-section">
              <h3 className="drawer-section-label">
                Sinapses diretas ({connectedNodes.length})
              </h3>
              <ul className="drawer-links">
                {connectedNodes.map((target) => (
                  <li key={target.id}>
                    <button
                      type="button"
                      className="drawer-link-btn"
                      onClick={() => onJumpToNode(target.id)}
                    >
                      <span>{target.title}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
