import { Compass, Play, RotateCcw, Search, Square, Volume2, VolumeX, Zap } from 'lucide-react';

interface TopHudProps {
  noteCount: number;
  synapseCount: number;
  autoTour: boolean;
  audioEnabled: boolean;
  onOpenSearch: () => void;
  onTriggerPulse: () => void;
  onToggleTour: () => void;
  onReset: () => void;
  onToggleAudio: () => void;
}

export function TopHud({
  noteCount,
  synapseCount,
  autoTour,
  audioEnabled,
  onOpenSearch,
  onTriggerPulse,
  onToggleTour,
  onReset,
  onToggleAudio,
}: TopHudProps) {
  return (
    <header className="top-hud">
      <div className="brand-block">
        <div className="brand-row">
          <span className="brand-dot" aria-hidden="true" />
          <h1 className="brand-title">OBSIDIAN // 3D</h1>
        </div>
        <p className="brand-telemetry" aria-live="polite">
          <span>{noteCount} notas</span>
          <span className="telemetry-sep" aria-hidden="true">/</span>
          <span>{synapseCount} sinapses</span>
        </p>
      </div>

      <nav className="hud-controls" aria-label="Controles da visualização 3D">
        <button
          type="button"
          className="hud-btn hud-btn-search"
          onClick={onOpenSearch}
          aria-label="Buscar notas no grafo (Ctrl+K)"
        >
          <Search size={15} aria-hidden="true" />
          <span className="hud-btn-label">Buscar</span>
          <kbd className="hud-kbd">⌘K</kbd>
        </button>

        <button
          type="button"
          className="hud-btn"
          onClick={onTriggerPulse}
          aria-label="Disparar pulso sináptico"
          title="Disparar pulso"
        >
          <Zap size={15} aria-hidden="true" />
          <span className="hud-btn-label">Pulso</span>
        </button>

        <button
          type="button"
          className={`hud-btn ${autoTour ? 'is-active' : ''}`}
          onClick={onToggleTour}
          aria-pressed={autoTour}
          aria-label={autoTour ? 'Parar Auto-Tour cinemático' : 'Iniciar Auto-Tour cinemático'}
        >
          {autoTour ? <Square size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span className="hud-btn-label">Tour</span>
        </button>

        <button
          type="button"
          className="hud-btn hud-btn-icon"
          onClick={onReset}
          aria-label="Resetar câmera"
          title="Resetar câmera"
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>

        <button
          type="button"
          className={`hud-btn hud-btn-icon ${audioEnabled ? 'is-active' : ''}`}
          onClick={onToggleAudio}
          aria-pressed={audioEnabled}
          aria-label={audioEnabled ? 'Desativar áudio ambiente' : 'Ativar áudio ambiente'}
          title={audioEnabled ? 'Som ligado' : 'Som desligado'}
        >
          {audioEnabled ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
        </button>
      </nav>

      <div className="orbit-hint" aria-hidden="true">
        <Compass size={13} />
        <span>Arraste para orbitar · Scroll para zoom</span>
      </div>
    </header>
  );
}
