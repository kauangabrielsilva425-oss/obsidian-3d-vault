import type { VaultGraphData } from '../types/vault';

export const vaultGraph: VaultGraphData = {
  "clusters": [
    {
      "id": "core",
      "label": "Core & Índice",
      "shortLabel": "Core",
      "color": "#8B5CF6",
      "center": [
        0.0,
        0.0,
        0.0
      ]
    },
    {
      "id": "ai",
      "label": "IA & Agentes",
      "shortLabel": "IA",
      "color": "#38BDF8",
      "center": [
        14.0,
        5.0,
        -6.0
      ]
    },
    {
      "id": "web",
      "label": "Web Elite & UX",
      "shortLabel": "Web",
      "color": "#E6B84C",
      "center": [
        -13.0,
        6.0,
        7.0
      ]
    },
    {
      "id": "motion",
      "label": "Motion & Vídeo",
      "shortLabel": "Motion",
      "color": "#F472B6",
      "center": [
        -10.0,
        -8.0,
        -11.0
      ]
    },
    {
      "id": "growth",
      "label": "Negócios & Escala",
      "shortLabel": "Negócios",
      "color": "#34D399",
      "center": [
        11.0,
        -7.0,
        11.0
      ]
    }
  ],
  "nodes": [
    {
      "id": "00_MASTER_PLAYBOOK",
      "title": "MANUAL MESTRE DE ENGENHARIA, TRÁFEGO & DESIGN DE ALTO…",
      "cluster": "core",
      "tags": [
        "home",
        "playbook",
        "segundo-cerebro",
        "ecc"
      ],
      "summary": "$$\\text{Valor Total} = \\text{Lance} + \\text{Taxa de Ação Estimada (EAR)} + \\text{Valor do Usuário}$$",
      "highlights": [
        "Playbook de Trincheira Low Ticket & Contingência (Cristian Lourenço) —",
        "Vitrines de Marca Vivas (Caíque Perez - NAMI)",
        "A Empresa Autônoma de 37 Agentes (Divjot Sahni) — 07DataBackedValidation",
        "A Transformação por Skills de Design Engineer (Gustavo Campelo) —"
      ],
      "position": [
        0.9,
        -3.65,
        -0.02
      ],
      "degree": 26,
      "size": 1.02,
      "isHub": true
    },
    {
      "id": "01_Motion_Presets",
      "title": "Presets de Motion Graphics & Vídeo IA (Higgsfield /…",
      "cluster": "motion",
      "tags": [
        "motion",
        "design",
        "video",
        "higgsfield"
      ],
      "summary": "Conecta com HOME, 03APIConnectors, 09FabricaCortesViraisClaude, e .",
      "highlights": [
        "Estilo Tech Minimalista / 3D Dark (Padrão Awwwards)",
        "Estilo Editorial / Documentário (Estilo Vox / Magnates)",
        "Paleta: Preto profundo (#000000, zinc-950), cinzas médios (zinc-600), acento ciano…",
        "Ritmo de Corte: Cenas rápidas de 2.5s a 3.5s."
      ],
      "position": [
        -9.92,
        -3.06,
        -4.7
      ],
      "degree": 6,
      "size": 0.652,
      "isHub": false
    },
    {
      "id": "02_Campaign_Funnels",
      "title": "Funis Validados de Alta Conversão",
      "cluster": "growth",
      "tags": [
        "funil",
        "ads",
        "negocios",
        "low-ticket"
      ],
      "summary": "Conecta com HOME, 04MetaAdsAlgorithmScale, e .",
      "highlights": [
        "Funil de Doação White Hat (Diego Higoshi & Low Ticket)",
        "Ticket Médio: R$ 35,00 (micro-ticket sem atrito).",
        "Valores Pré-definidos: R$ 15,00 / R$ 35,00 / R$ 60,00 / R$ 100,00.",
        "Estrutura da Landing Page"
      ],
      "position": [
        9.28,
        -10.08,
        8.58
      ],
      "degree": 6,
      "size": 0.652,
      "isHub": false
    },
    {
      "id": "03_API_Connectors",
      "title": "Central de Conectores & APIs",
      "cluster": "ai",
      "tags": [
        "agentes",
        "mcp",
        "conectores",
        "apis"
      ],
      "summary": "Conecta com HOME, 12StackIA4Camadas2026, , e CHEATSHEETCLI.",
      "highlights": [
        "Higgsfield AI (Motion Graphics, Vídeo & Voz)",
        "Segmind (Geração de Imagens & Modelos de Difusão)",
        "Playwright (Navegação & Controle Autônomo)"
      ],
      "position": [
        9.99,
        3.13,
        0.04
      ],
      "degree": 8,
      "size": 0.716,
      "isHub": false
    },
    {
      "id": "04_Meta_Ads_Algorithm_Scale",
      "title": "Decodificação do Algoritmo do Meta Ads para Escala…",
      "cluster": "growth",
      "tags": [
        "ads",
        "negocios",
        "funil",
        "meta-ads"
      ],
      "summary": "Conecta com HOME, 02CampaignFunnels, e 09FabricaCortesViraisClaude.",
      "highlights": [
        "A Fórmula Sagrada do Leilão",
        "\"O Criativo É a Sua Segmentação",
        "Qualidade do Sinal: CAPI & EMQ (Nota 8 a 10)"
      ],
      "position": [
        1.97,
        -5.52,
        9.94
      ],
      "degree": 6,
      "size": 0.652,
      "isHub": false
    },
    {
      "id": "05_Trincheira_LowTicket_Playbook",
      "title": "Playbook de Trincheira Low Ticket & Escala (Cristian…",
      "cluster": "growth",
      "tags": [
        "ads",
        "funil",
        "negocios",
        "low-ticket"
      ],
      "summary": "Conecta com HOME, 02CampaignFunnels, 04MetaAdsAlgorithmScale, 09FabricaCortesViraisClaude e .",
      "highlights": [
        "As 2 Estratégias por Nível de Caixa",
        "Estrutura de Campanha & Criativos",
        "Modelo Mental de Quem Faz 100k",
        "Playbook Prático Low Ticket com IA (1kevones)"
      ],
      "position": [
        9.49,
        -3.52,
        7.58
      ],
      "degree": 9,
      "size": 0.748,
      "isHub": false
    },
    {
      "id": "06_SaaS_Security_Hardening",
      "title": "Checklist de Blindagem de Segurança para SaaS & Apps…",
      "cluster": "ai",
      "tags": [
        "seguranca",
        "saas",
        "supabase",
        "rls"
      ],
      "summary": "Conecta com HOME, , 16HermesAgentVPSTelegram, e .",
      "highlights": [
        "Vulnerabilidades Críticas de Apps Gerados por IA",
        "Trava Anti-Alucinação & Anti-Clonagem em Produção",
        "Checklist Anti-Quebra de Apps Gerados por IA (Cenários Reais)"
      ],
      "position": [
        13.75,
        -0.86,
        -2.31
      ],
      "degree": 10,
      "size": 0.78,
      "isHub": true
    },
    {
      "id": "07_Data_Backed_Validation",
      "title": "Validação por Dados Reais & Organização Agêntica…",
      "cluster": "growth",
      "tags": [
        "negocios",
        "validacao",
        "agentes",
        "similarweb"
      ],
      "summary": "Modelos de linguagem tendem a aprovar qualquer ideia do usuário (\"Essa é uma ideia fantástica de SaaS!\"). Isso é perigoso e leva a gastar tempo e dinheiro em ofertas fracas.",
      "highlights": [
        "Antídoto contra IA \"Bajuladora\" (Anti-Sycophancy)",
        "A Empresa de 37 Agentes Autônomos (Divjot Sahni)",
        "Regra de Ouro: \"Não deixa a IA aprovar a tua ideia. Deixa os dados testarem ela.",
        "Base de Conhecimento Central (Knowledge Base): Todo agente deve ler a base de conh…"
      ],
      "position": [
        14.16,
        -6.25,
        3.53
      ],
      "degree": 4,
      "size": 0.588,
      "isHub": false
    },
    {
      "id": "08_Design_Engineer_Skills_Transformation",
      "title": "A Skill do Vídeo: emilkowalski/skills (Gustavo Campelo…",
      "cluster": "web",
      "tags": [
        "design",
        "motion",
        "skills",
        "ui-ux"
      ],
      "summary": "Conecta com HOME, , , e CHEATSHEETCLI.",
      "highlights": [
        "Repositório Exato Mostrado no Vídeo (03:08)",
        "As 20 Skills Instaladas no Pacote",
        "Regra de Aplicação"
      ],
      "position": [
        -8.69,
        4.07,
        5.08
      ],
      "degree": 7,
      "size": 0.684,
      "isHub": false
    },
    {
      "id": "09_Fabrica_Cortes_Virais_Claude",
      "title": "Fábrica de Cortes Virais no Claude (Canal LABS —…",
      "cluster": "motion",
      "tags": [
        "video",
        "motion",
        "cortes",
        "gta6"
      ],
      "summary": "Conecta com HOME, 01MotionPresets, , , e .",
      "highlights": [
        "Visão Geral",
        "Pipeline Completo Passo a Passo",
        "Estratégia de Monetização"
      ],
      "position": [
        -7.91,
        -9.07,
        -3.19
      ],
      "degree": 8,
      "size": 0.716,
      "isHub": false
    },
    {
      "id": "10_Orquestracao_Multi_Agentes_Worktree",
      "title": "Orquestração Multi-Agentes & Isolamento com Git…",
      "cluster": "ai",
      "tags": [
        "agentes",
        "worktree",
        "orquestracao",
        "paralelismo"
      ],
      "summary": "Conecta com HOME, 12StackIA4Camadas2026, , e .",
      "highlights": [
        "A Regra de Ouro do Paralelismo Seguro",
        "Os 4 Níveis & Ferramentas do Ecossistema",
        "Vídeo: Pare de Usar 1 Agente de IA Por Vez: Orquestre Agentes de IA (8jvrucR7QCU)",
        "Autor: Kauã Miguel (@kc1t)"
      ],
      "position": [
        14.72,
        -2.07,
        -9.07
      ],
      "degree": 7,
      "size": 0.684,
      "isHub": false
    },
    {
      "id": "11_Obsidian_Segundo_Cerebro",
      "title": "Segundo Cérebro & Memória Infinita com Obsidian…",
      "cluster": "core",
      "tags": [
        "obsidian",
        "segundo-cerebro",
        "claude-code",
        "memoria"
      ],
      "summary": "Título: CLAUDE CODE + OBSIDIAN: como dar memória infinita pra sua IA (passo a passo)",
      "highlights": [
        "Por que Arquivos .md + Obsidian?",
        "Estrutura do Vault (Cofre) Recomendada",
        "Fluxo Operacional Contínuo (IA $\\leftrightarrow$ Vault)",
        "Como Abrir Este Vault no Obsidian (Windows)"
      ],
      "position": [
        0.37,
        2.17,
        4.46
      ],
      "degree": 9,
      "size": 0.748,
      "isHub": false
    },
    {
      "id": "12_Stack_IA_4_Camadas_2026",
      "title": "A Stack Perfeita de IA em 2026: Arquitetura em 4…",
      "cluster": "ai",
      "tags": [
        "stack-2026",
        "segundo-cerebro",
        "skills",
        "orquestracao"
      ],
      "summary": "Quando você junta a memória do 11ObsidianSegundoCerebro com várias IAs trabalhando juntas, você deixa de ter um chat e passa a ter um time inteiro que conhece o seu negócio.",
      "highlights": [
        "Visão Geral do Sistema",
        "As 4 Camadas da Stack",
        "Camada 1 — Memória (\"Quem Você É\")",
        "Camada 2 — Habilidades / Skills (\"Como Você Faz\")"
      ],
      "position": [
        6.47,
        3.66,
        -8.92
      ],
      "degree": 13,
      "size": 0.876,
      "isHub": true
    },
    {
      "id": "13_Memoria_Infinita_Graphify_AIMemory",
      "title": "Memória Infinita Gratuita para Qualquer IA de Código…",
      "cluster": "core",
      "tags": [
        "memoria",
        "obsidian",
        "mcpvault",
        "graphify"
      ],
      "summary": "Complementa diretamente , 11ObsidianSegundoCerebro e 12StackIA4Camadas2026.",
      "highlights": [
        "Os 3 Níveis de Memória Nativa & Roteamento Lazy",
        "Os 3 Degraus Gratuitos de Memória Persistente",
        "Conectar ao Claude Code via MCP",
        "Alerta de Segurança: Sempre usar versões atualizadas do mcpvault (versões antigas …"
      ],
      "position": [
        4.46,
        -6.85,
        -1.33
      ],
      "degree": 10,
      "size": 0.78,
      "isHub": true
    },
    {
      "id": "14_Dominando_Claude_7_Movimentos",
      "title": "Dominando o Claude Code em 7 Movimentos (Davi Xavier —…",
      "cluster": "ai",
      "tags": [
        "agentes",
        "claudecode",
        "prompting",
        "skills"
      ],
      "summary": "A diferença entre resposta genérica que dá vergonha e trabalho profissional de agência não está no modelo — está no tipo de instrução, no mapa de contexto e na estrutura do pedido.",
      "highlights": [
        "Os 7 Movimentos Práticos",
        "Movimento 1 — Parar de Conversar e Passar a Operar (Claude Code)",
        "Movimento 2 — Separar os 2 Tipos de Instrução",
        "Movimento 4 — Modo Plano Antes de Construir"
      ],
      "position": [
        5.48,
        8.71,
        -3.83
      ],
      "degree": 6,
      "size": 0.652,
      "isHub": false
    },
    {
      "id": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud",
      "title": "Empresa Autônoma 24h em VPS com Paperclip + Escritório…",
      "cluster": "ai",
      "tags": [
        "agentes",
        "vps",
        "paperclip",
        "habblaud"
      ],
      "summary": "Conecta diretamente com 07DataBackedValidation (Empresa de 37 Agentes), e 16HermesAgentVPSTelegram.",
      "highlights": [
        "Arquitetura do Ecossistema Open-Source",
        "Roteiro Prático de Implantação & Troubleshooting na VPS",
        "Regra de Ouro de Início Seguro"
      ],
      "position": [
        12.88,
        8.59,
        -8.37
      ],
      "degree": 6,
      "size": 0.652,
      "isHub": false
    },
    {
      "id": "16_Hermes_Agent_VPS_Telegram",
      "title": "Primeiro Agente 24h do Zero: Hermes Agent + Docker +…",
      "cluster": "ai",
      "tags": [
        "agentes",
        "hermes-agent",
        "vps",
        "docker"
      ],
      "summary": "Conecta com e 06SaaSSecurityHardening.",
      "highlights": [
        "Escolha de Infraestrutura: PC vs Servidor Local vs VPS",
        "Por que Instalar em Docker (e Não One-Click)?",
        "Fluxo Técnico de Configuração Passo a Passo"
      ],
      "position": [
        16.33,
        5.94,
        -1.1
      ],
      "degree": 5,
      "size": 0.62,
      "isHub": false
    },
    {
      "id": "17_Contingencia_Tokens_Modelos_Ilimitados",
      "title": "Plano B & Contingência de Tokens: Multi-Provider…",
      "cluster": "ai",
      "tags": [
        "contingencia",
        "tokens",
        "omniroute",
        "kimi"
      ],
      "summary": "Quando o limite semanal do Claude Code, Codex e Gemini estoura no meio de uma entrega para cliente no domingo, você precisa de roteamento multi-provedor e handoff de memória para não parar.",
      "highlights": [
        "Agregadores Custom Providers & Lições Técnicas (Xico — Z7lAubrQuKE)",
        "Diretriz de Segurança ECC para Ferramentas Terceiras",
        "Estratégia \"Combo Somente Gratuitos",
        "Memória Portátil de Handoff (handoff.md / Padrão 5X)"
      ],
      "position": [
        8.78,
        -2.07,
        -10.02
      ],
      "degree": 6,
      "size": 0.652,
      "isHub": false
    },
    {
      "id": "18_Curadoria_30_Projetos_OpenSource",
      "title": "Curadoria de 30 Projetos Open-Source de Elite no…",
      "cluster": "ai",
      "tags": [
        "opensource",
        "github",
        "ferramentas",
        "agentes"
      ],
      "summary": "Catálogo organizado por função prática para substituir ferramentas pagas caras e dar superpoderes de CLI/MCP/Docker aos agentes. Conecta com 12StackIA4Camadas2026, e .",
      "highlights": [
        "Agentes, Orquestração & Segurança (Blindagem ECC)",
        "Vídeo, Voz Offline, Cortes & Apresentações",
        "Visualização 3D, Diagramas, Banco, Infra & Carga",
        "Top Destaque de Aplicação Imediata no Nosso Stack"
      ],
      "position": [
        13.53,
        3.34,
        -7.96
      ],
      "degree": 8,
      "size": 0.716,
      "isHub": false
    },
    {
      "id": "19_Apps_Viciantes_Retencao_Emocao",
      "title": "O Segredo dos Aplicativos Viciantes & Retenção…",
      "cluster": "web",
      "tags": [
        "design",
        "ux",
        "retencao",
        "design-emocional"
      ],
      "summary": "Complementa diretamente e o Pilar 1 & 2 da criação de interfaces.",
      "highlights": [
        "As 3 Dimensões do Design Emocional (Don Norman)",
        "Táticas Comprovadas dos Maiores Apps do Mundo",
        "A. Engenharia de Fluidez & Autoestima (Instagram)",
        "B. Fricção Mínima de Hábito Diário (Duolingo 2018 & TikTok Streak)"
      ],
      "position": [
        -9.73,
        3.89,
        11.82
      ],
      "degree": 4,
      "size": 0.588,
      "isHub": false
    },
    {
      "id": "20_Clonagem_Animacoes_Reanimate",
      "title": "Clonagem & Engenharia Reversa Fiel de Animações Web…",
      "cluster": "motion",
      "tags": [
        "motion",
        "skill",
        "reanimate",
        "threejs"
      ],
      "summary": "Referência do Vídeo: (repositório GitHub da skill Reanimate` mostrada no vídeo).",
      "highlights": [
        "O Que É a Skill Reanimate",
        "Checklist de Briefing de 6 Pontos Antes de Clonar/Adaptar",
        "Regra Prática de Uso"
      ],
      "position": [
        -12.95,
        -7.39,
        -9.77
      ],
      "degree": 4,
      "size": 0.588,
      "isHub": false
    },
    {
      "id": "21_Motion_Graphics_Fable_Higgsfield",
      "title": "Pipeline End-to-End de Motion Graphics 3D no Claude +…",
      "cluster": "motion",
      "tags": [
        "motion-graphics",
        "claude",
        "fable",
        "higgsfield"
      ],
      "summary": "Conecta com 01MotionPresets, 03APIConnectors, 09FabricaCortesViraisClaude e .",
      "highlights": [
        "Integração Multimodal com Higgsfield MCP",
        "Anatomia do Briefing de Vídeo Explicativo / Jornalístico (9:16, 60–90s)",
        "Curadoria de Áudio & Loop de Feedback"
      ],
      "position": [
        -3.28,
        -8.83,
        -7.97
      ],
      "degree": 9,
      "size": 0.748,
      "isHub": false
    },
    {
      "id": "22_7_Ferramentas_Edicao_Claude_Code",
      "title": "As 7 Ferramentas Grátis (+ 4 Bônus) que Fazem o Claude…",
      "cluster": "motion",
      "tags": [
        "video",
        "claudecode",
        "whisperx",
        "ffmpeg"
      ],
      "summary": "Base técnica direta para 09FabricaCortesViraisClaude (cloud-clipper), e .",
      "highlights": [
        "As 7 Ferramentas Essenciais (100% Gratuitas & Locais)",
        "As 4 Ferramentas Bônus Avançadas"
      ],
      "position": [
        -7.23,
        -1.09,
        -10.78
      ],
      "degree": 8,
      "size": 0.716,
      "isHub": false
    },
    {
      "id": "23_Edicao_Video_Claude_MotionEdit",
      "title": "Workflow Prático de Edição com Claude Code + Skill…",
      "cluster": "motion",
      "tags": [
        "video",
        "edicao",
        "claudecode",
        "skill"
      ],
      "summary": "A Higgsfield cria (imagens, ícones animados, voz clonada, trilha, SFX) e o Claude edita (FFmpeg + Whisper + HyperFrames + Python) tudo localmente sem abrir Premiere ou After Effects.",
      "highlights": [
        "Arquitetura em 3 Camadas para Edição Local",
        "Regra Crítica de Armazenamento (Armadilha Fatal de Render)",
        "Estratégia de Setup e Produção em 2 Skills",
        "Aplicações Comerciais"
      ],
      "position": [
        -3.74,
        -4.64,
        -13.56
      ],
      "degree": 7,
      "size": 0.684,
      "isHub": false
    },
    {
      "id": "24_Curadoria_Reels_Agentes_Negocios_UX",
      "title": "Curadoria de Reels — Negócios, UX, Design & Agentes",
      "cluster": "growth",
      "tags": [
        "agentes",
        "negocios",
        "ux",
        "design"
      ],
      "summary": "Conectado a HOME, , 06SaaSSecurityHardening, ANTIAISLOPWRITING e CHEATSHEETCLI.",
      "highlights": [
        "Vendas, Low Ticket & Negócios",
        "Design, UI & Copywriting",
        "Agentes, Escala & UX Mobile"
      ],
      "position": [
        9.48,
        -2.62,
        13.37
      ],
      "degree": 5,
      "size": 0.62,
      "isHub": false
    },
    {
      "id": "24_Prospeccao_Venda_Sites_IA_2026",
      "title": "24 — Prospecção & Venda de Sites com IA (Playbook 2026)",
      "cluster": "growth",
      "tags": [
        "growth"
      ],
      "summary": "Fontes: Síntese frame-a-frame de 6 vídeos práticos de Web Design, Prospecção Local e Vendas com IA (Pv9XybVB8Zs, -QPz3Dq6Zs, eIhI1--zjDg, 1-K5OXrNhYE, Rfx19wXbubI, LBQK6rnVsLE).",
      "highlights": [
        "Estratégia do \"Pequeno Sim\" (Foot-in-the-Door: 17% → 76%)",
        "Prospecção Local & Inteligência de Dados",
        "Método de Simula (Funil de 7 Etapas na Abordagem)",
        "Site Pronto Antes de Oferecer (Pré-Construção com IA + Antigravity)"
      ],
      "position": [
        3.84,
        -9.83,
        11.39
      ],
      "degree": 5,
      "size": 0.62,
      "isHub": false
    },
    {
      "id": "ANTI_AI_SLOP_WRITING",
      "title": "Anti-AI Slop Writing — 30 Sinais de Texto Gerado por IA",
      "cluster": "web",
      "tags": [
        "web"
      ],
      "summary": "Origem: Reel @o.lucasevangelista (\"30 sinais de que o ChatGPT escreveu — manda isso pro Claude antes de enviar\").",
      "highlights": [
        "Os 30 Sinais Proibidos",
        "Pontuação, Formatação & Estrutura",
        "Clichês de Abertura, Transição & Fechamento",
        "Vocabulário & Construções Artificiais"
      ],
      "position": [
        -4.93,
        9.2,
        5.47
      ],
      "degree": 3,
      "size": 0.556,
      "isHub": false
    },
    {
      "id": "ARSENAL_PROMPTS",
      "title": "Arsenal de Prompts Estratégicos do Usuário",
      "cluster": "ai",
      "tags": [
        "ai"
      ],
      "summary": "Movido do GEMINI.md para carregamento sob demanda (Lazy Loading). Leia apenas o prompt correspondente à tarefa atual.",
      "highlights": [
        "Prompt 3: Engenharia de Responsividade Extrema & Mobile-First",
        "Prompt 7: Engenharia 3D & WebGL de Alta Performance (Three.js & R3F)",
        "Prompt 10: Acessibilidade Web & Inclusão Digital (WCAG 2.2 & WAI-ARIA)"
      ],
      "position": [
        10.42,
        11.39,
        -0.29
      ],
      "degree": 2,
      "size": 0.524,
      "isHub": false
    },
    {
      "id": "CHEATSHEET_CLI",
      "title": "Cheat Sheet CLI, MCP & Docker — Comandos Prontos",
      "cluster": "core",
      "tags": [
        "agentes",
        "claudecode",
        "obsidian",
        "seguranca"
      ],
      "summary": "Referência rápida de todos os comandos práticos extraídos do Vault. Índice principal: HOME | Manual: 00MASTERPLAYBOOK.",
      "highlights": [
        "Memória Infinita: Obsidian (mcpvault), Graphify & ai-memory ()",
        "Obsidian MCP (mcpvault) no Claude Code",
        "ai-memory do Akita (Memória Episódica Cross-Agent)",
        "Paperclip + Túnel SSH Seguro"
      ],
      "position": [
        2.47,
        -0.84,
        -4.66
      ],
      "degree": 16,
      "size": 0.972,
      "isHub": true
    },
    {
      "id": "DOSSIE_COMPLETO_KAUAN",
      "title": "Perfil Técnico & Stack de Engenharia",
      "cluster": "core",
      "tags": [
        "core",
        "stack",
        "engenharia"
      ],
      "summary": "Mapa consolidado da stack tecnológica, princípios de design de alto padrão, metodologias de execução e objetivos de produto.",
      "highlights": [
        "Frontend dark-first com React, TypeScript estrito e WebGL",
        "Pipelines de mídia headless e automação criativa",
        "Orquestração multi-agente com isolamento via worktrees",
        "Direção de arte autoral e foco em performance a 60fps"
      ],
      "position": [
        4.2,
        5.03,
        7.0
      ],
      "degree": 1,
      "size": 0.492,
      "isHub": false
    },
    {
      "id": "MEMORIA_JACK_PORTFOLIO",
      "title": "Arquitetura de Portfólio & Direção Visual",
      "cluster": "web",
      "tags": [
        "web",
        "portfolio",
        "design"
      ],
      "summary": "Registro de decisões visuais, componentes interativos e parâmetros de refinamento aplicados em portfólios autorais.",
      "highlights": [
        "Sistema tipográfico editorial e hierarquia de alto contraste",
        "Microinterações GPU-only respeitando prefers-reduced-motion",
        "Otimização de mídia, carregamento e responsividade mobile",
        "Curadoria enxuta para destacar projetos reais sem ruído"
      ],
      "position": [
        -15.88,
        7.68,
        4.02
      ],
      "degree": 1,
      "size": 0.492,
      "isHub": false
    },
    {
      "id": "PADRAO_CS2_FRAGMOVIE",
      "title": "Padrão Fixo — Fragmovie de CS2 (YouTube)",
      "cluster": "motion",
      "tags": [
        "motion"
      ],
      "summary": "Regra: Sempre usar os 6 vídeos de referência abaixo como base fixa em qualquer novo fragmovie/clipe de CS2 do usuário. Relacionado: HOME.",
      "highlights": [
        "Vídeos de Referência Fixos",
        "Receita de Cor & Bloom (Base Bmov05s58SE)",
        "Distorção de Movimento / RSMB (Base 7-bHjDCD84)",
        "Curadoria, Áudio & Exportação"
      ],
      "position": [
        -5.82,
        -12.03,
        -14.08
      ],
      "degree": 1,
      "size": 0.492,
      "isHub": false
    },
    {
      "id": "PADRAO_WEB_ELITE",
      "title": "Padrao Web Elite, 5 Pilares & 10 Gigantes",
      "cluster": "web",
      "tags": [
        "design",
        "motion",
        "ads",
        "funil"
      ],
      "summary": "Disponibilizar URL local: Forneça de imediato o link local de acesso (exemplo: ` ou a porta ativa) para que o usuário possa abrir e testar o projeto no navegador.",
      "highlights": [
        "Execução Local Automática de Projetos Web / Websites",
        "Padrão de Engenharia Frontend Elite (Dark-First & High-End)",
        "Ativação Permanente da Suíte Design Engineer (emilkowalski/skills)",
        "Geração de Mídias com Google Flow (Modo Invisível / Headless)"
      ],
      "position": [
        -10.15,
        -1.97,
        6.57
      ],
      "degree": 4,
      "size": 0.588,
      "isHub": false
    },
    {
      "id": "QG_MINHA_VIDA",
      "title": "Central de Operações & Contexto Estratégico",
      "cluster": "core",
      "tags": [
        "core",
        "arquitetura",
        "workflow"
      ],
      "summary": "Nó central que conecta projetos ativos, padrões permanentes de engenharia e rotinas de automação em nuvem.",
      "highlights": [
        "Roteamento lazy de contexto para manter baixo consumo de tokens",
        "Governança única de projetos web, vídeo e agentes autônomos",
        "Integração contínua entre captura móvel e execução local",
        "Registro consolidado de decisões técnicas e lições aprendidas"
      ],
      "position": [
        -4.18,
        5.42,
        -5.0
      ],
      "degree": 1,
      "size": 0.492,
      "isHub": false
    },
    {
      "id": "_HOME",
      "title": "Segundo Cérebro — Central de Conhecimento & Playbooks…",
      "cluster": "core",
      "tags": [
        "home",
        "index",
        "segundo-cerebro",
        "obsidian"
      ],
      "summary": "Nota técnica cobrindo memória infinita, obsidian & arquitetura de ia, agentes autônomos, vps 24h & contingência, design engineering, ux emocional & motion web dentro do ecossistema Obsidian.",
      "highlights": [
        "Memória Infinita, Obsidian & Arquitetura de IA",
        "Agentes Autônomos, VPS 24h & Contingência",
        "Design Engineering, UX Emocional & Motion Web",
        "Fábrica de Vídeos, Cortes Virais & Motion Graphics"
      ],
      "position": [
        0.0,
        0.4,
        0.0
      ],
      "degree": 33,
      "size": 1.18,
      "isHub": true
    }
  ],
  "links": [
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "01_Motion_Presets"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "02_Campaign_Funnels"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "03_API_Connectors"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "04_Meta_Ads_Algorithm_Scale"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "05_Trincheira_LowTicket_Playbook"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "06_SaaS_Security_Hardening"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "07_Data_Backed_Validation"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "08_Design_Engineer_Skills_Transformation"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "09_Fabrica_Cortes_Virais_Claude"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "10_Orquestracao_Multi_Agentes_Worktree"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "11_Obsidian_Segundo_Cerebro"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "12_Stack_IA_4_Camadas_2026"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "13_Memoria_Infinita_Graphify_AIMemory"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "14_Dominando_Claude_7_Movimentos"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "16_Hermes_Agent_VPS_Telegram"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "17_Contingencia_Tokens_Modelos_Ilimitados"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "18_Curadoria_30_Projetos_OpenSource"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "19_Apps_Viciantes_Retencao_Emocao"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "20_Clonagem_Animacoes_Reanimate"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "21_Motion_Graphics_Fable_Higgsfield"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "22_7_Ferramentas_Edicao_Claude_Code"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "23_Edicao_Video_Claude_MotionEdit"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "PADRAO_WEB_ELITE"
    },
    {
      "source": "00_MASTER_PLAYBOOK",
      "target": "_HOME"
    },
    {
      "source": "01_Motion_Presets",
      "target": "03_API_Connectors"
    },
    {
      "source": "01_Motion_Presets",
      "target": "09_Fabrica_Cortes_Virais_Claude"
    },
    {
      "source": "01_Motion_Presets",
      "target": "20_Clonagem_Animacoes_Reanimate"
    },
    {
      "source": "01_Motion_Presets",
      "target": "21_Motion_Graphics_Fable_Higgsfield"
    },
    {
      "source": "01_Motion_Presets",
      "target": "_HOME"
    },
    {
      "source": "02_Campaign_Funnels",
      "target": "04_Meta_Ads_Algorithm_Scale"
    },
    {
      "source": "02_Campaign_Funnels",
      "target": "05_Trincheira_LowTicket_Playbook"
    },
    {
      "source": "02_Campaign_Funnels",
      "target": "19_Apps_Viciantes_Retencao_Emocao"
    },
    {
      "source": "02_Campaign_Funnels",
      "target": "24_Prospeccao_Venda_Sites_IA_2026"
    },
    {
      "source": "02_Campaign_Funnels",
      "target": "_HOME"
    },
    {
      "source": "03_API_Connectors",
      "target": "11_Obsidian_Segundo_Cerebro"
    },
    {
      "source": "03_API_Connectors",
      "target": "12_Stack_IA_4_Camadas_2026"
    },
    {
      "source": "03_API_Connectors",
      "target": "13_Memoria_Infinita_Graphify_AIMemory"
    },
    {
      "source": "03_API_Connectors",
      "target": "21_Motion_Graphics_Fable_Higgsfield"
    },
    {
      "source": "03_API_Connectors",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "03_API_Connectors",
      "target": "_HOME"
    },
    {
      "source": "04_Meta_Ads_Algorithm_Scale",
      "target": "05_Trincheira_LowTicket_Playbook"
    },
    {
      "source": "04_Meta_Ads_Algorithm_Scale",
      "target": "09_Fabrica_Cortes_Virais_Claude"
    },
    {
      "source": "04_Meta_Ads_Algorithm_Scale",
      "target": "11_Obsidian_Segundo_Cerebro"
    },
    {
      "source": "04_Meta_Ads_Algorithm_Scale",
      "target": "_HOME"
    },
    {
      "source": "05_Trincheira_LowTicket_Playbook",
      "target": "09_Fabrica_Cortes_Virais_Claude"
    },
    {
      "source": "05_Trincheira_LowTicket_Playbook",
      "target": "11_Obsidian_Segundo_Cerebro"
    },
    {
      "source": "05_Trincheira_LowTicket_Playbook",
      "target": "17_Contingencia_Tokens_Modelos_Ilimitados"
    },
    {
      "source": "05_Trincheira_LowTicket_Playbook",
      "target": "24_Curadoria_Reels_Agentes_Negocios_UX"
    },
    {
      "source": "05_Trincheira_LowTicket_Playbook",
      "target": "24_Prospeccao_Venda_Sites_IA_2026"
    },
    {
      "source": "05_Trincheira_LowTicket_Playbook",
      "target": "_HOME"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "11_Obsidian_Segundo_Cerebro"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "12_Stack_IA_4_Camadas_2026"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "13_Memoria_Infinita_Graphify_AIMemory"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "16_Hermes_Agent_VPS_Telegram"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "17_Contingencia_Tokens_Modelos_Ilimitados"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "18_Curadoria_30_Projetos_OpenSource"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "24_Curadoria_Reels_Agentes_Negocios_UX"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "06_SaaS_Security_Hardening",
      "target": "_HOME"
    },
    {
      "source": "07_Data_Backed_Validation",
      "target": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud"
    },
    {
      "source": "07_Data_Backed_Validation",
      "target": "18_Curadoria_30_Projetos_OpenSource"
    },
    {
      "source": "07_Data_Backed_Validation",
      "target": "_HOME"
    },
    {
      "source": "08_Design_Engineer_Skills_Transformation",
      "target": "11_Obsidian_Segundo_Cerebro"
    },
    {
      "source": "08_Design_Engineer_Skills_Transformation",
      "target": "14_Dominando_Claude_7_Movimentos"
    },
    {
      "source": "08_Design_Engineer_Skills_Transformation",
      "target": "19_Apps_Viciantes_Retencao_Emocao"
    },
    {
      "source": "08_Design_Engineer_Skills_Transformation",
      "target": "20_Clonagem_Animacoes_Reanimate"
    },
    {
      "source": "08_Design_Engineer_Skills_Transformation",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "08_Design_Engineer_Skills_Transformation",
      "target": "_HOME"
    },
    {
      "source": "09_Fabrica_Cortes_Virais_Claude",
      "target": "21_Motion_Graphics_Fable_Higgsfield"
    },
    {
      "source": "09_Fabrica_Cortes_Virais_Claude",
      "target": "22_7_Ferramentas_Edicao_Claude_Code"
    },
    {
      "source": "09_Fabrica_Cortes_Virais_Claude",
      "target": "23_Edicao_Video_Claude_MotionEdit"
    },
    {
      "source": "09_Fabrica_Cortes_Virais_Claude",
      "target": "_HOME"
    },
    {
      "source": "10_Orquestracao_Multi_Agentes_Worktree",
      "target": "12_Stack_IA_4_Camadas_2026"
    },
    {
      "source": "10_Orquestracao_Multi_Agentes_Worktree",
      "target": "13_Memoria_Infinita_Graphify_AIMemory"
    },
    {
      "source": "10_Orquestracao_Multi_Agentes_Worktree",
      "target": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud"
    },
    {
      "source": "10_Orquestracao_Multi_Agentes_Worktree",
      "target": "18_Curadoria_30_Projetos_OpenSource"
    },
    {
      "source": "10_Orquestracao_Multi_Agentes_Worktree",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "10_Orquestracao_Multi_Agentes_Worktree",
      "target": "_HOME"
    },
    {
      "source": "11_Obsidian_Segundo_Cerebro",
      "target": "12_Stack_IA_4_Camadas_2026"
    },
    {
      "source": "11_Obsidian_Segundo_Cerebro",
      "target": "13_Memoria_Infinita_Graphify_AIMemory"
    },
    {
      "source": "11_Obsidian_Segundo_Cerebro",
      "target": "_HOME"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "13_Memoria_Infinita_Graphify_AIMemory"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "14_Dominando_Claude_7_Movimentos"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "17_Contingencia_Tokens_Modelos_Ilimitados"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "18_Curadoria_30_Projetos_OpenSource"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "21_Motion_Graphics_Fable_Higgsfield"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "22_7_Ferramentas_Edicao_Claude_Code"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "23_Edicao_Video_Claude_MotionEdit"
    },
    {
      "source": "12_Stack_IA_4_Camadas_2026",
      "target": "_HOME"
    },
    {
      "source": "13_Memoria_Infinita_Graphify_AIMemory",
      "target": "14_Dominando_Claude_7_Movimentos"
    },
    {
      "source": "13_Memoria_Infinita_Graphify_AIMemory",
      "target": "17_Contingencia_Tokens_Modelos_Ilimitados"
    },
    {
      "source": "13_Memoria_Infinita_Graphify_AIMemory",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "13_Memoria_Infinita_Graphify_AIMemory",
      "target": "_HOME"
    },
    {
      "source": "14_Dominando_Claude_7_Movimentos",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "14_Dominando_Claude_7_Movimentos",
      "target": "_HOME"
    },
    {
      "source": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud",
      "target": "16_Hermes_Agent_VPS_Telegram"
    },
    {
      "source": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "15_Empresa_Autonoma_VPS_Paperclip_Habblaud",
      "target": "_HOME"
    },
    {
      "source": "16_Hermes_Agent_VPS_Telegram",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "16_Hermes_Agent_VPS_Telegram",
      "target": "_HOME"
    },
    {
      "source": "17_Contingencia_Tokens_Modelos_Ilimitados",
      "target": "_HOME"
    },
    {
      "source": "18_Curadoria_30_Projetos_OpenSource",
      "target": "22_7_Ferramentas_Edicao_Claude_Code"
    },
    {
      "source": "18_Curadoria_30_Projetos_OpenSource",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "18_Curadoria_30_Projetos_OpenSource",
      "target": "_HOME"
    },
    {
      "source": "19_Apps_Viciantes_Retencao_Emocao",
      "target": "_HOME"
    },
    {
      "source": "20_Clonagem_Animacoes_Reanimate",
      "target": "_HOME"
    },
    {
      "source": "21_Motion_Graphics_Fable_Higgsfield",
      "target": "22_7_Ferramentas_Edicao_Claude_Code"
    },
    {
      "source": "21_Motion_Graphics_Fable_Higgsfield",
      "target": "23_Edicao_Video_Claude_MotionEdit"
    },
    {
      "source": "21_Motion_Graphics_Fable_Higgsfield",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "21_Motion_Graphics_Fable_Higgsfield",
      "target": "_HOME"
    },
    {
      "source": "22_7_Ferramentas_Edicao_Claude_Code",
      "target": "23_Edicao_Video_Claude_MotionEdit"
    },
    {
      "source": "22_7_Ferramentas_Edicao_Claude_Code",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "22_7_Ferramentas_Edicao_Claude_Code",
      "target": "_HOME"
    },
    {
      "source": "23_Edicao_Video_Claude_MotionEdit",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "23_Edicao_Video_Claude_MotionEdit",
      "target": "_HOME"
    },
    {
      "source": "24_Curadoria_Reels_Agentes_Negocios_UX",
      "target": "ANTI_AI_SLOP_WRITING"
    },
    {
      "source": "24_Curadoria_Reels_Agentes_Negocios_UX",
      "target": "CHEATSHEET_CLI"
    },
    {
      "source": "24_Curadoria_Reels_Agentes_Negocios_UX",
      "target": "_HOME"
    },
    {
      "source": "24_Prospeccao_Venda_Sites_IA_2026",
      "target": "ANTI_AI_SLOP_WRITING"
    },
    {
      "source": "24_Prospeccao_Venda_Sites_IA_2026",
      "target": "PADRAO_WEB_ELITE"
    },
    {
      "source": "24_Prospeccao_Venda_Sites_IA_2026",
      "target": "_HOME"
    },
    {
      "source": "ANTI_AI_SLOP_WRITING",
      "target": "ARSENAL_PROMPTS"
    },
    {
      "source": "ARSENAL_PROMPTS",
      "target": "_HOME"
    },
    {
      "source": "CHEATSHEET_CLI",
      "target": "PADRAO_WEB_ELITE"
    },
    {
      "source": "CHEATSHEET_CLI",
      "target": "_HOME"
    },
    {
      "source": "DOSSIE_COMPLETO_KAUAN",
      "target": "_HOME"
    },
    {
      "source": "MEMORIA_JACK_PORTFOLIO",
      "target": "_HOME"
    },
    {
      "source": "PADRAO_CS2_FRAGMOVIE",
      "target": "_HOME"
    },
    {
      "source": "PADRAO_WEB_ELITE",
      "target": "_HOME"
    },
    {
      "source": "QG_MINHA_VIDA",
      "target": "_HOME"
    }
  ],
  "stats": {
    "noteCount": 35,
    "synapseCount": 132,
    "clusterCount": 5
  }
};
