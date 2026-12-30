import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import type { ClusterMeta, VaultNode } from '../types/vault';

interface CommandPaletteProps {
  open: boolean;
  nodes: VaultNode[];
  clusters: ClusterMeta[];
  onClose: () => void;
  onSelect: (nodeId: string) => void;
}

export function CommandPalette({ open, nodes, clusters, onClose, onSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const clusterById = useMemo(
    () => new Map(clusters.map((c) => [c.id, c])),
    [clusters],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...nodes].sort((a, b) => b.degree - a.degree).slice(0, 12);
    return nodes
      .filter((n) => {
        const hay = `${n.title} ${n.id} ${n.tags.join(' ')} ${n.summary} ${n.cluster}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.degree - a.degree)
      .slice(0, 14);
  }, [nodes, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[cursor]) {
      e.preventDefault();
      onSelect(results[cursor].id);
      onClose();
    }
  };

  return (
    <div
      className="palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar notas no Obsidian 3D"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="palette-panel" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <Search size={16} className="palette-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Buscar nota, tag ou cluster…"
            value={query}
            spellCheck={false}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
          />
          <button
            type="button"
            className="palette-close"
            onClick={onClose}
            aria-label="Fechar busca"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <ul className="palette-list" role="listbox" aria-label="Resultados da busca">
          {results.length === 0 ? (
            <li className="palette-empty">Nenhuma nota encontrada para “{query}”.</li>
          ) : (
            results.map((node, idx) => {
              const cluster = clusterById.get(node.cluster);
              const isSelected = idx === cursor;
              return (
                <li key={node.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`palette-item ${isSelected ? 'is-selected' : ''}`}
                    onMouseEnter={() => setCursor(idx)}
                    onClick={() => {
                      onSelect(node.id);
                      onClose();
                    }}
                  >
                    <span
                      className="cluster-swatch"
                      style={{ backgroundColor: cluster?.color ?? '#8B5CF6' }}
                      aria-hidden="true"
                    />
                    <span className="palette-item-main">
                      <span className="palette-item-title">{node.title}</span>
                      <span className="palette-item-sub">
                        {cluster?.shortLabel ?? node.cluster} · {node.degree} sinapses
                      </span>
                    </span>
                    {isSelected && <CornerDownLeft size={14} className="palette-enter" aria-hidden="true" />}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
