/**
 * Configuração central de download e feedback do NEXUS Desktop.
 *
 * COMO ATUALIZAR PARA UMA NOVA VERSÃO:
 * 1. Suba o novo instalador (ex.: NEXUS-Setup-1.6.3-beta.exe) em GitHub Releases.
 * 2. Atualize `version`, `channel`, `fileName`, `fileSize` e `downloadUrl` abaixo.
 * 3. Salve e faça push para a branch `main` — todos os botões e metadados do site
 *    serão sincronizados automaticamente (o app verifica atualizações diretamente via GitHub Releases).
 *
 * FORMULÁRIO DE FEEDBACK (FormSubmit):
 * - O campo `feedbackEndpoint` já está configurado com o identificador anônimo
 *   ativado no FormSubmit para não expor seu endereço de e-mail no código público.
 */
window.NEXUS_CONFIG = {
  version: "1.6.3-beta",
  channel: "beta",
  fileName: "NEXUS-Setup-1.6.3-beta.exe",
  fileSize: "~657 MB",
  requirementsShort: "Windows 10 / 11 (64-bit)",
  releaseDate: "2026",
  downloadUrl: "https://github.com/eliasmds/nexus-desktop/releases/download/v1.6.3-beta/NEXUS-Setup-1.6.3-beta.exe",
  githubRepoUrl: "https://github.com/eliasmds/nexus-desktop",
  releasesUrl: "https://github.com/eliasmds/nexus-desktop/releases",
  issuesUrl: "https://github.com/eliasmds/nexus-desktop/issues/new",
  issuesListUrl: "https://github.com/eliasmds/nexus-desktop/issues",
  siteUrl: "https://eliasmds.github.io/nexus-desktop/",
  feedbackEndpoint: "https://formsubmit.co/721654125199b3b84f2238992d0ec9ca"
};
