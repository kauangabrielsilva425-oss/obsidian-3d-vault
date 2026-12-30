export type ClusterId = 'core' | 'ai' | 'web' | 'motion' | 'growth';

export interface ClusterMeta {
  id: ClusterId;
  label: string;
  shortLabel: string;
  color: string;
  center: [number, number, number];
}

export interface VaultNode {
  id: string;
  title: string;
  cluster: ClusterId;
  tags: string[];
  summary: string;
  highlights: string[];
  position: [number, number, number];
  degree: number;
  size: number;
  isHub?: boolean;
}

export interface VaultLink {
  source: string;
  target: string;
}

export interface VaultGraphData {
  clusters: ClusterMeta[];
  nodes: VaultNode[];
  links: VaultLink[];
  stats: {
    noteCount: number;
    synapseCount: number;
    clusterCount: number;
  };
}

export interface ProjectedLabel {
  id: string;
  title: string;
  cluster: ClusterId;
  x: number;
  y: number;
  visible: boolean;
  emphasis: 'selected' | 'hover' | 'hub';
}
