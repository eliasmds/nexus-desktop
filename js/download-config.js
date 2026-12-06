/**
 * Configuração central de download e feedback do NEXUS Desktop.
 *
 * COMO ATUALIZAR PARA UMA NOVA VERSÃO:
 * 1. Suba o novo instalador (ex.: NEXUS-Setup-1.6.2-beta.exe) em GitHub Releases.
 * 2. Atualize `version`, `channel`, `fileName`, `fileSize` e `downloadUrl` abaixo.
 * 3. Salve e faça push para a branch `main` — todos os botões e metadados do site
 *    serão atualizados automaticamente.
 *
 * FORMULÁRIO DE FEEDBACK (FormSubmit):
 * - No primeiro envio pelo site publicado, o FormSubmit envia um e-mail de ativação
 *   para `eliassilvam@gmail.com` com um link único (hash anônimo).
 * - Opcionalmente, após ativar, você pode substituir o e-mail em `feedbackEndpoint`
 *   pelo link hash gerado pelo FormSubmit para não expor seu e-mail no código.
 */
window.NEXUS_CONFIG = {
  version: "1.6.1-beta",
  channel: "beta",
  fileName: "NEXUS-Setup-1.6.1-beta.exe",
  fileSize: "~635 MB",
  requirementsShort: "Windows 10 / 11 (64-bit)",
  releaseDate: "2026",
  downloadUrl: "https://github.com/eliasmds/nexus-desktop/releases/download/v1.6.1-beta/NEXUS-Setup-1.6.1-beta.exe",
  githubRepoUrl: "https://github.com/eliasmds/nexus-desktop",
  releasesUrl: "https://github.com/eliasmds/nexus-desktop/releases",
  issuesUrl: "https://github.com/eliasmds/nexus-desktop/issues/new",
  siteUrl: "https://eliasmds.github.io/nexus-desktop/",
  feedbackEndpoint: "https://formsubmit.co/eliassilvam@gmail.com"
};
