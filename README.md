<div align="center">

<img src="assets/img/nexus-island-128.png" alt="NEXUS Desktop Logo" width="108" height="108" />

# NEXUS Desktop (Beta)

**Assistente Pessoal inteligente em formato Dynamic Island para Windows 10 e Windows 11 (64-bit)**

[![Versão](https://img.shields.io/badge/versão-v1.6.3--beta-0ea5e9?style=for-the-badge)](https://github.com/eliasmds/nexus-desktop/releases/tag/v1.6.3-beta)
[![Status](https://img.shields.io/badge/fase-Beta%20Pública-f59e0b?style=for-the-badge)](https://github.com/eliasmds/nexus-desktop/releases)
[![Plataforma](https://img.shields.io/badge/Windows-10%20%2F%2011%20(64--bit)-0284c7?style=for-the-badge)](https://eliasmds.github.io/nexus-desktop/#download)

### 🌐 [Acessar Site Oficial e Tutorial Interativo →](https://eliasmds.github.io/nexus-desktop/)

[⬇️ Baixar v1.6.3-beta (.exe)](https://github.com/eliasmds/nexus-desktop/releases/download/v1.6.3-beta/NEXUS-Setup-1.6.3-beta.exe) • [📦 Ver Todas as Releases](https://github.com/eliasmds/nexus-desktop/releases) • [💬 Enviar Sugestão / Bug com Log](https://eliasmds.github.io/nexus-desktop/#feedback) • [🐙 GitHub Issues](https://github.com/eliasmds/nexus-desktop/issues)

</div>

---

## O que é o NEXUS Desktop?

O **NEXUS Desktop** transforma a borda superior da tela do Windows em uma **Dynamic Island discreta e interativa**. Sem precisar abrir navegadores ou janelas pesadas, você aciona o assistente por voz em português (`Ctrl + Alt + N` ou *Wake Word* `"Ok, Nexus..."`) ou por texto para controlar seu PC, consultar informações em tempo real e automatizar sua rotina.

> [!NOTE]
> **Site Oficial no GitHub Pages:** Explore o simulador interativo da Dynamic Island, o guia em 4 etapas, a biblioteca de comandos e o formulário de feedback em **[eliasmds.github.io/nexus-desktop](https://eliasmds.github.io/nexus-desktop/)**.

---

## ✨ Destaques da versão `v1.6.3-beta`

- **🔄 Atualizações Automáticas com Verificação SHA-256:** verificação automática ao iniciar o NEXUS (e manual pela bandeja do sistema ou *Configurações → E-mail & Sistema*), com barra de progresso em MB/%, validação de integridade SHA-256 via `SHA256SUMS.txt` e atualização segura preservando `%LOCALAPPDATA%\NEXUS`.
- **🛡️ Auditoria de Segurança & Estabilidade:** TLS IMAP validado, proteção de URLs contra SSRF, chave Gemini enviada via cabeçalho HTTP, `yt-dlp` standalone corrigido para downloads do YouTube em qualquer PC Windows, correções de memória/SQLite, capas de mídia no Spotify/VLC e melhorias em voz/barge-in, microfone/atalho ao vivo, lembretes, abertura de apps e modo `--settings`.
- **🎙️ Whisper `small` offline já embutido no instalador:** transcrição em português pronta logo após instalar, sem precisar baixar pacotes de reconhecimento de voz à parte (com opção `base` ou `tiny` para máquinas mais leves).
- **⚙️ 4 Perfis Automáticos de Hardware & Economia na Bateria:** analisa CPU, suporte AVX2, RAM, disco e GPU para recomendar entre *Perfil Ultra-Leve*, *Notebook Leve*, *Intermediário* ou *Completo*, limitando threads do Whisper e liberando modelos ociosos quando fora da tomada.
- **🎮 Aceleração Vulkan automática para GPUs AMD & Intel:** suporte otimizado no Ollama para placas AMD/Intel via Vulkan (além de CUDA em placas NVIDIA), Flash Attention e cache KV ajustado.
- **⚡ Fala mais rápida na nuvem:** fatiamento inteligente da primeira frase + cache local de áudio para iniciar respostas faladas quase instantaneamente (5 vozes na nuvem + 3 vozes 100% offline via **Kokoro**).
- **☁️ Multi-Provedor na Nuvem com Fallback & Visão:** conecte Google Gemini, Groq, OpenRouter, OpenAI ou servidor compatível OpenAI, personalize a ordem de fallback, teste todos com 1 clique e detecte automaticamente modelos compatíveis com **Visão de Tela**.
- **⚡ Seletor visual de aplicativos nas Rotinas:** configure rotinas como *Modo Jogo*, *Modo Trabalho* e *Modo Estudo* escolhendo apps da lista ou qualquer `.exe`.
- **🧪 Diagnóstico Completo Beta em 1 clique:** gere um arquivo `.txt` de suporte com hardware, dispositivos de áudio e logs mascarando automaticamente chaves de API, tokens e e-mails.

---

## 🏝️ 8 Abas Integradas na Dynamic Island

| Aba | O que faz |
| :--- | :--- |
| **🎙 Voz** | Atendimento por voz ou texto em PT-BR (`Ctrl + Alt + N` ou `"Ok, Nexus"`, `"Bom dia/tarde/noite, Nexus"`) e Visão de Tela. |
| **⛅ Clima** | Temperatura atual, sensação térmica e previsão pela sua cidade ou detecção automática. |
| **📰 Notícias** | Briefing diário filtrado pelo assunto de sua preferência. |
| **⏰ Hoje** | Resumo do dia e lembretes únicos ou recorrentes (diários, dias úteis ou semanais). |
| **📋 Dia** | Alertas de e-mails **estritamente somente-leitura** (`BODY.PEEK`), lista de compras, gastos, notas, tarefas e contas. |
| **💻 PC** | Monitoramento ao vivo de CPU, RAM, disco, GPU (NVIDIA/AMD/Intel), bateria e controle de mídia (Windows SMTC). |
| **⏱ Foco** | Timer, sessões Pomodoro com aviso falado (0% GPU), hidratação e Modo Não Perturbe automático em tela cheia. |
| **🧰 Extras** | Rotinas em 1 clique (incluindo *Liberar GPU*), download de YouTube (MP3/MP4), Print, Speedtest, calculadora, tradutor e mais. |

---

## 🧠 Arquitetura de IA Flexível

Você escolhe como o NEXUS opera — e pode alternar a qualquer momento:

1. **Modo Clássico (`0% GPU`):** funciona em qualquer PC ou notebook sem IA, executando dezenas de comandos locais, lembretes, rotinas, mídia, clima e controle do sistema instantaneamente.
2. **IA Local (`Ollama`):** roda 100% offline no seu PC, com suporte a tool calling e Visão de Tela (ex.: `qwen3.5:9b`, `gemma3:4b`, `qwen3:4b`, `qwen3:1.7b`, `llama3.2:1b`), escolha livre da pasta dos modelos e botão **Liberar GPU**.
3. **IA na Nuvem (`Multi-Provedor`):** leve para qualquer máquina, com suporte a Gemini, Groq, OpenRouter, OpenAI e endpoints compatíveis, fallback automático e chaves protegidas nativamente pelo **Windows DPAPI**.

---

## ⬇️ Instalação e Requisitos (Beta)

1. Baixe o instalador único **[`NEXUS-Setup-1.6.3-beta.exe`](https://github.com/eliasmds/nexus-desktop/releases/download/v1.6.3-beta/NEXUS-Setup-1.6.3-beta.exe)** (~657 MB).
2. Execute o instalador. Caso apareça o aviso do **Windows SmartScreen** (*"O Windows protegeu o computador"* — comum em builds Beta independentes), clique em **Mais informações → Executar assim mesmo**.
3. Conclua o **Assistente Inicial em 4 etapas** (Nome & Tema, Áudio & Voz, Hardware & IA, Clima & E-mail).

### Requisitos
- **Sistema:** Windows 10 ou Windows 11 (64-bit)
- **Memória RAM:** 4 GB mínimo (6 GB+ recomendado; 16 GB+ para modelos locais maiores)
- **Espaço em disco:** ~1,5 GB livres para o aplicativo (já inclui Whisper `small`, FFmpeg e yt-dlp) + 2 a 8 GB extras se optar por modelos locais no Ollama

---

## 🧪 Como enviar sugestões ou reportar problemas na Beta

Sua ajuda é essencial durante a fase Beta! Se encontrar algum bug ou tiver uma sugestão de melhoria:

1. No NEXUS, abra **⚙ Configurações → ✉️ E-mail & Sistema**.
2. Clique em **🧪 Exportar Diagnóstico Completo (Beta)** para salvar um arquivo `.txt` seguro (todas as suas chaves de API e endereços de e-mail são mascarados automaticamente).
3. Envie sua mensagem anexando o arquivo pelo **[Formulário de Feedback do Site](https://eliasmds.github.io/nexus-desktop/#feedback)** ou abra uma **[Issue no GitHub](https://github.com/eliasmds/nexus-desktop/issues/new)**.

---

<details>
<summary>🛠️ Manutenção do site e publicação de novas versões (para o mantenedor)</summary>

Este repositório hospeda o **site estático (GitHub Pages)** e os **instaladores via GitHub Releases**.

- O link de download, versão e endpoint de feedback ficam centralizados em [`js/download-config.js`](js/download-config.js).
- Para publicar uma nova versão Beta:
  1. Crie uma nova Release na aba **Releases** anexando o novo `NEXUS-Setup-X.Y.Z-beta.exe`.
  2. Atualize `version`, `fileName`, `fileSize` e `downloadUrl` em [`js/download-config.js`](js/download-config.js).
  3. Faça push para `main` — o GitHub Pages atualiza o site automaticamente.

</details>
