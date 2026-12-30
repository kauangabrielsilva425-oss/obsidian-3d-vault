import glob
import json
import math
import os
import re

VAULT_DIR = r"c:\Users\Admin\Documents\Projetos\vault"
OUT_PATH = r"c:\Users\Admin\Documents\Projetos\obsidian-3d-vault\src\data\vaultGraph.ts"

CLUSTERS = [
    {
        "id": "core",
        "label": "Core & Índice",
        "shortLabel": "Core",
        "color": "#8B5CF6",
        "center": [0.0, 0.0, 0.0],
    },
    {
        "id": "ai",
        "label": "IA & Agentes",
        "shortLabel": "IA",
        "color": "#38BDF8",
        "center": [14.0, 5.0, -6.0],
    },
    {
        "id": "web",
        "label": "Web Elite & UX",
        "shortLabel": "Web",
        "color": "#E6B84C",
        "center": [-13.0, 6.0, 7.0],
    },
    {
        "id": "motion",
        "label": "Motion & Vídeo",
        "shortLabel": "Motion",
        "color": "#F472B6",
        "center": [-10.0, -8.0, -11.0],
    },
    {
        "id": "growth",
        "label": "Negócios & Escala",
        "shortLabel": "Negócios",
        "color": "#34D399",
        "center": [11.0, -7.0, 11.0],
    },
]

CLUSTER_MAP = {c["id"]: c for c in CLUSTERS}

CLUSTER_BY_STEM = {
    "_HOME": "core",
    "00_MASTER_PLAYBOOK": "core",
    "11_Obsidian_Segundo_Cerebro": "core",
    "13_Memoria_Infinita_Graphify_AIMemory": "core",
    "QG_MINHA_VIDA": "core",
    "DOSSIE_COMPLETO_KAUAN": "core",
    "CHEATSHEET_CLI": "core",
    "03_API_Connectors": "ai",
    "06_SaaS_Security_Hardening": "ai",
    "10_Orquestracao_Multi_Agentes_Worktree": "ai",
    "12_Stack_IA_4_Camadas_2026": "ai",
    "14_Dominando_Claude_7_Movimentos": "ai",
    "15_Empresa_Autonoma_VPS_Paperclip_Habblaud": "ai",
    "16_Hermes_Agent_VPS_Telegram": "ai",
    "17_Contingencia_Tokens_Modelos_Ilimitados": "ai",
    "18_Curadoria_30_Projetos_OpenSource": "ai",
    "ARSENAL_PROMPTS": "ai",
    "08_Design_Engineer_Skills_Transformation": "web",
    "19_Apps_Viciantes_Retencao_Emocao": "web",
    "ANTI_AI_SLOP_WRITING": "web",
    "MEMORIA_JACK_PORTFOLIO": "web",
    "PADRAO_WEB_ELITE": "web",
    "01_Motion_Presets": "motion",
    "09_Fabrica_Cortes_Virais_Claude": "motion",
    "20_Clonagem_Animacoes_Reanimate": "motion",
    "21_Motion_Graphics_Fable_Higgsfield": "motion",
    "22_7_Ferramentas_Edicao_Claude_Code": "motion",
    "23_Edicao_Video_Claude_MotionEdit": "motion",
    "PADRAO_CS2_FRAGMOVIE": "motion",
    "02_Campaign_Funnels": "growth",
    "04_Meta_Ads_Algorithm_Scale": "growth",
    "05_Trincheira_LowTicket_Playbook": "growth",
    "07_Data_Backed_Validation": "growth",
    "24_Curadoria_Reels_Agentes_Negocios_UX": "growth",
    "24_Prospeccao_Venda_Sites_IA_2026": "growth",
}

SAFE_OVERRIDES = {
    "QG_MINHA_VIDA": {
        "title": "Central de Operações & Contexto Estratégico",
        "tags": ["core", "arquitetura", "workflow"],
        "summary": "Nó central que conecta projetos ativos, padrões permanentes de engenharia e rotinas de automação em nuvem.",
        "highlights": [
            "Roteamento lazy de contexto para manter baixo consumo de tokens",
            "Governança única de projetos web, vídeo e agentes autônomos",
            "Integração contínua entre captura móvel e execução local",
            "Registro consolidado de decisões técnicas e lições aprendidas",
        ],
    },
    "DOSSIE_COMPLETO_KAUAN": {
        "title": "Perfil Técnico & Stack de Engenharia",
        "tags": ["core", "stack", "engenharia"],
        "summary": "Mapa consolidado da stack tecnológica, princípios de design de alto padrão, metodologias de execução e objetivos de produto.",
        "highlights": [
            "Frontend dark-first com React, TypeScript estrito e WebGL",
            "Pipelines de mídia headless e automação criativa",
            "Orquestração multi-agente com isolamento via worktrees",
            "Direção de arte autoral e foco em performance a 60fps",
        ],
    },
    "MEMORIA_JACK_PORTFOLIO": {
        "title": "Arquitetura de Portfólio & Direção Visual",
        "tags": ["web", "portfolio", "design"],
        "summary": "Registro de decisões visuais, componentes interativos e parâmetros de refinamento aplicados em portfólios autorais.",
        "highlights": [
            "Sistema tipográfico editorial e hierarquia de alto contraste",
            "Microinterações GPU-only respeitando prefers-reduced-motion",
            "Otimização de mídia, carregamento e responsividade mobile",
            "Curadoria enxuta para destacar projetos reais sem ruído",
        ],
    },
}

EMAIL_RE = re.compile(r"[\w.+-]+@[\w-]+\.[\w.-]+")
URL_RE = re.compile(r"https?://\S+")
WIN_PATH_RE = re.compile(r"[A-Za-z]:\\[^\s`\"')>]+")
FILE_URI_RE = re.compile(r"file:///\S+")
LONG_ID_RE = re.compile(r"\b[A-Za-z0-9_-]{28,}\b")
HANDLE_RE = re.compile(r"kauangabrielsilva\w*", re.I)
EMOJI_RE = re.compile(
    "[\U0001F300-\U0001FAFF\U00002600-\U000027BF\U0000FE0F\U0000200D]+",
    flags=re.UNICODE,
)


def clean_text(text: str) -> str:
    text = EMAIL_RE.sub("[contato]", text)
    text = FILE_URI_RE.sub("", text)
    text = URL_RE.sub("", text)
    text = WIN_PATH_RE.sub("", text)
    text = HANDLE_RE.sub("", text)
    text = re.sub(r"\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"`([^`]*)`", r"\1", text)
    text = re.sub(r"[*_~]+", "", text)
    text = EMOJI_RE.sub("", text)
    text = LONG_ID_RE.sub("", text)
    text = re.sub(r"^\s*[>#\-•|]+\s*", "", text)
    text = re.sub(r"\s+", " ", text).strip(" :-|\"'")
    return text


def is_safe_line(line: str) -> bool:
    low = line.lower()
    banned = ("email", "e-mail", "gmail", "token", "secret", "api_key", "doc id", "id:", "senha", "cpf", "cnpj", "whatsapp", "telefone", "repo:", "github.com/")
    if any(b in low for b in banned):
        return False
    if len(line) < 18 or len(line) > 190:
        return False
    return True


def parse_note(path: str, stems: set[str]) -> dict:
    stem = os.path.splitext(os.path.basename(path))[0]
    raw = open(path, encoding="utf-8", errors="ignore").read()

    # Extract wikilinks
    links = sorted({
        m.split("|")[0].split("#")[0].strip()
        for m in re.findall(r"\[\[([^\]]+)\]\]", raw)
    })
    valid_links = [l for l in links if l in stems and l != stem]

    # Strip frontmatter
    body = re.sub(r"^---\s*\n.*?\n---\s*\n", "", raw, count=1, flags=re.S)

    if stem in SAFE_OVERRIDES:
        ov = SAFE_OVERRIDES[stem]
        return {
            "id": stem,
            "title": ov["title"],
            "cluster": CLUSTER_BY_STEM.get(stem, "core"),
            "tags": ov["tags"],
            "summary": ov["summary"],
            "highlights": ov["highlights"],
            "raw_links": valid_links,
        }

    title_m = re.search(r"^title:\s*(.+)$", raw, re.M)
    h1_m = re.search(r"^#\s+(.+)$", body, re.M)
    raw_title = title_m.group(1) if title_m else (h1_m.group(1) if h1_m else stem.replace("_", " "))
    title = clean_text(raw_title)
    if len(title) > 58:
        title = title[:55].rsplit(" ", 1)[0].strip() + "…"
    if not title:
        title = stem.replace("_", " ")

    tags_m = re.search(r"^tags:\s*\[([^\]]+)\]", raw, re.M)
    tags = []
    if tags_m:
        for t in tags_m.group(1).split(","):
            ct = clean_text(t).lower().replace(" ", "-")
            if ct and ct not in tags and len(ct) <= 20:
                tags.append(ct)
    if not tags:
        tags = [CLUSTER_BY_STEM.get(stem, "core")]
    tags = tags[:4]

    headings = []
    for hm in re.finditer(r"^#{2,3}\s+(.+)$", body, re.M):
        ch = clean_text(hm.group(1))
        ch = re.sub(r"^\d+[\.\)\-–—:\s]+", "", ch).strip()
        if ch and is_safe_line(ch + " — tópico") and len(ch) <= 72 and ch.lower() not in [h.lower() for h in headings]:
            headings.append(ch)
        if len(headings) == 4:
            break

    # Extract summary paragraph
    summary = ""
    for line in body.splitlines():
        s = line.strip()
        if not s or s.startswith(("#", "```", "|", "---", "> **Voltar", "> Voltar", "- [")):
            continue
        cs = clean_text(s)
        if is_safe_line(cs) and len(cs) >= 38:
            summary = cs
            break

    if not summary:
        if headings:
            summary = f"Nota técnica cobrindo {', '.join(h.lower() for h in headings[:3])} dentro do ecossistema Obsidian."
        else:
            summary = "Documento de referência conectado ao grafo central do Segundo Cérebro."

    if len(summary) > 195:
        summary = summary[:192].rsplit(" ", 1)[0].strip() + "…"

    highlights = headings[:4]
    if len(highlights) < 3:
        for line in body.splitlines():
            if re.match(r"^\s*[-*]\s+\*\*[^*]+\*\*", line):
                cl = clean_text(line)
                if is_safe_line(cl) and cl not in highlights:
                    highlights.append(cl[:82] + ("…" if len(cl) > 82 else ""))
                if len(highlights) == 4:
                    break
    if not highlights:
        highlights = [
            f"Cluster: {CLUSTER_MAP[CLUSTER_BY_STEM.get(stem, 'core')]['label']}",
            "Integrado ao grafo de conhecimento por wikilinks",
            "Resumo público sanitizado sem dados pessoais",
        ]

    return {
        "id": stem,
        "title": title,
        "cluster": CLUSTER_BY_STEM.get(stem, "core"),
        "tags": tags,
        "summary": summary,
        "highlights": highlights,
        "raw_links": valid_links,
    }


def deterministic_offset(idx: int, seed: int = 13) -> tuple[float, float, float]:
    a = (idx * 2.399963229728653) + seed
    b = math.sin(idx * 1.73 + 0.4)
    r = 3.2 + (idx % 5) * 1.1
    return (math.cos(a) * r, b * 3.8, math.sin(a) * r)


def main() -> None:
    files = sorted(glob.glob(os.path.join(VAULT_DIR, "*.md")))
    stems = {os.path.splitext(os.path.basename(f))[0] for f in files}
    notes = [parse_note(f, stems) for f in files]

    # Build undirected unique edges
    edge_set: set[tuple[str, str]] = set()
    for n in notes:
        for target in n["raw_links"]:
            a, b = sorted((n["id"], target))
            if a != b:
                edge_set.add((a, b))

    # Connect orphan notes to _HOME or cluster hub so graph stays cohesive
    deg: dict[str, int] = {n["id"]: 0 for n in notes}
    for a, b in edge_set:
        deg[a] += 1
        deg[b] += 1

    for n in notes:
        if deg[n["id"]] == 0 and n["id"] != "_HOME":
            edge_set.add(tuple(sorted((n["id"], "_HOME"))))
            deg[n["id"]] += 1
            deg["_HOME"] += 1

    links = [{"source": a, "target": b} for a, b in sorted(edge_set)]

    # Initialize deterministic positions around cluster centers
    pos: dict[str, list[float]] = {}
    for i, n in enumerate(notes):
        cx, cy, cz = CLUSTER_MAP[n["cluster"]]["center"]
        if n["id"] == "_HOME":
            pos[n["id"]] = [0.0, 0.8, 0.0]
        elif n["id"] == "00_MASTER_PLAYBOOK":
            pos[n["id"]] = [2.6, -1.6, 2.2]
        else:
            ox, oy, oz = deterministic_offset(i)
            pos[n["id"]] = [cx + ox, cy + oy, cz + oz]

    # Deterministic 3D force relaxation
    ids = [n["id"] for n in notes]
    cluster_of = {n["id"]: n["cluster"] for n in notes}
    for _ in range(90):
        forces = {nid: [0.0, 0.0, 0.0] for nid in ids}

        # Pairwise repulsion
        for i in range(len(ids)):
            a = ids[i]
            pa = pos[a]
            for j in range(i + 1, len(ids)):
                b = ids[j]
                pb = pos[b]
                dx = pa[0] - pb[0]
                dy = pa[1] - pb[1]
                dz = pa[2] - pb[2]
                dist2 = dx * dx + dy * dy + dz * dz + 0.08
                dist = math.sqrt(dist2)
                if dist < 11.5:
                    rep = 14.0 / dist2
                    fx, fy, fz = (dx / dist) * rep, (dy / dist) * rep, (dz / dist) * rep
                    forces[a][0] += fx; forces[a][1] += fy; forces[a][2] += fz
                    forces[b][0] -= fx; forces[b][1] -= fy; forces[b][2] -= fz

        # Link spring attraction
        for lk in links:
            a, b = lk["source"], lk["target"]
            pa, pb = pos[a], pos[b]
            dx = pb[0] - pa[0]
            dy = pb[1] - pa[1]
            dz = pb[2] - pa[2]
            dist = math.sqrt(dx * dx + dy * dy + dz * dz) + 0.01
            target_len = 5.4 if cluster_of[a] == cluster_of[b] else 11.5
            pull = (dist - target_len) * 0.032
            fx, fy, fz = (dx / dist) * pull, (dy / dist) * pull, (dz / dist) * pull
            forces[a][0] += fx; forces[a][1] += fy; forces[a][2] += fz
            forces[b][0] -= fx; forces[b][1] -= fy; forces[b][2] -= fz

        # Cluster gravity
        for nid in ids:
            cx, cy, cz = CLUSTER_MAP[cluster_of[nid]]["center"]
            grav = 0.14 if nid == "_HOME" else 0.065
            forces[nid][0] += (cx - pos[nid][0]) * grav
            forces[nid][1] += (cy - pos[nid][1]) * grav
            forces[nid][2] += (cz - pos[nid][2]) * grav

        # Integrate with damping
        for nid in ids:
            if nid == "_HOME":
                pos[nid] = [0.0, 0.4, 0.0]
                continue
            for k in range(3):
                step = max(-1.2, min(1.2, forces[nid][k] * 0.18))
                pos[nid][k] += step

    # Rank hubs
    hub_ids = {nid for nid, _ in sorted(deg.items(), key=lambda kv: -kv[1])[:6]}

    out_nodes = []
    for n in notes:
        d = deg[n["id"]]
        size = round(0.46 + min(d, 26) * 0.032, 3)
        if n["id"] == "_HOME":
            size = 1.18
        elif n["id"] == "00_MASTER_PLAYBOOK":
            size = 1.02
        out_nodes.append({
            "id": n["id"],
            "title": n["title"],
            "cluster": n["cluster"],
            "tags": n["tags"],
            "summary": n["summary"],
            "highlights": n["highlights"],
            "position": [round(v, 2) for v in pos[n["id"]]],
            "degree": d,
            "size": size,
            "isHub": n["id"] in hub_ids,
        })

    data = {
        "clusters": CLUSTERS,
        "nodes": out_nodes,
        "links": links,
        "stats": {
            "noteCount": len(out_nodes),
            "synapseCount": len(links),
            "clusterCount": len(CLUSTERS),
        },
    }

    # Final safety check for leaked emails or private handles
    serialized = json.dumps(data, ensure_ascii=False, indent=2)
    assert not EMAIL_RE.search(serialized), "Email leaked in output!"
    assert "1V9i7" not in serialized, "Private Doc ID leaked in output!"
    assert "kauangabrielsilva" not in serialized.lower(), "Private handle leaked in output!"

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    ts = (
        "import type { VaultGraphData } from '../types/vault';\n\n"
        f"export const vaultGraph: VaultGraphData = {serialized};\n"
    )
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(ts)

    print(f"WROTE {OUT_PATH}: {len(out_nodes)} nodes, {len(links)} unique synapses, {len(CLUSTERS)} clusters")


if __name__ == "__main__":
    main()
