(function () {
  "use strict";

  var cfg = window.NEXUS_CONFIG || {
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

  /* ------------------------------------------------------------------
     1. Hidratação dos metadados de versão, links & download
     ------------------------------------------------------------------ */
  function isValidDownloadUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  function hydrateConfigBindings() {
    var version = cfg.version || "1.6.3-beta";
    var versionPill = version.indexOf("v") === 0 ? version : "v" + version;

    document.querySelectorAll('[data-config="version-pill"]').forEach(function (el) {
      el.textContent = versionPill;
    });
    document.querySelectorAll('[data-config="version-label"]').forEach(function (el) {
      el.textContent = versionPill;
    });
    document.querySelectorAll('[data-config="file-name"]').forEach(function (el) {
      el.textContent = cfg.fileName || "NEXUS-Setup-1.6.3-beta.exe";
    });
    document.querySelectorAll('[data-config="file-size"]').forEach(function (el) {
      el.textContent = cfg.fileSize || "~657 MB";
    });
    document.querySelectorAll('[data-config="requirements"]').forEach(function (el) {
      el.textContent = cfg.requirementsShort || "Windows 10 / 11 (64-bit)";
    });
    document.querySelectorAll('[data-config="release-date"]').forEach(function (el) {
      el.textContent = cfg.releaseDate || "2026";
    });

    var hrefMap = {
      "repo-url": cfg.githubRepoUrl,
      "releases-url": cfg.releasesUrl,
      "issues-url": cfg.issuesUrl,
      "issues-list-url": cfg.issuesListUrl || "https://github.com/eliasmds/nexus-desktop/issues"
    };
    document.querySelectorAll("[data-config-href]").forEach(function (el) {
      var key = el.getAttribute("data-config-href");
      var target = hrefMap[key];
      if (isValidDownloadUrl(target)) {
        el.setAttribute("href", target.trim());
      }
    });

    var feedbackVersionInput = document.getElementById("feedbackVersion");
    if (feedbackVersionInput) {
      feedbackVersionInput.value = versionPill;
    }

    var banner = document.getElementById("downloadStatusBanner");
    if (banner) {
      if (isValidDownloadUrl(cfg.downloadUrl)) {
        banner.className = "status-banner ready";
        banner.textContent = "✓ Download direto disponível para Windows (" + versionPill + " • GitHub Releases)";
      } else {
        banner.className = "status-banner pending";
        banner.textContent = "⏳ Link do instalador em preparação — configurável em js/download-config.js";
      }
    }
  }

  /* ------------------------------------------------------------------
     2. Toast Helper
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  /* ------------------------------------------------------------------
     3. Tema (Escuro Moderno / Claro Suave)
     ------------------------------------------------------------------ */
  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById("themeToggle");
    var saved = null;
    try {
      saved = localStorage.getItem("nexus_site_theme");
    } catch (_) {}

    function applyTheme(theme) {
      if (theme === "light") {
        root.setAttribute("data-theme", "light");
        if (btn) btn.textContent = "☀️";
      } else {
        root.removeAttribute("data-theme");
        if (btn) btn.textContent = "🌙";
      }
    }

    applyTheme(saved === "light" ? "light" : "dark");

    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
        try {
          localStorage.setItem("nexus_site_theme", next);
        } catch (_) {}
      });
    }
  }

  /* ------------------------------------------------------------------
     4. Menu Móvel & Navegação Ativa
     ------------------------------------------------------------------ */
  function initNavigation() {
    var toggle = document.getElementById("menuToggle");
    var mobileMenu = document.getElementById("mobileMenu");

    if (toggle && mobileMenu) {
      function closeMobileMenu() {
        mobileMenu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }

      toggle.addEventListener("click", function () {
        var isOpen = mobileMenu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileMenu.querySelectorAll("a, button").forEach(function (item) {
        item.addEventListener("click", closeMobileMenu);
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 768 && mobileMenu.classList.contains("open")) {
          closeMobileMenu();
        }
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
          closeMobileMenu();
          toggle.focus();
        }
      });
    }

    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      var navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach(function (sec) {
        navObserver.observe(sec);
      });
    }
  }

  /* ------------------------------------------------------------------
     5. Modal & Ações de Download
     ------------------------------------------------------------------ */
  function initDownloadHandlers() {
    var modal = document.getElementById("downloadModal");
    var closeBtn = document.getElementById("closeDownloadModal");
    var okBtn = document.getElementById("modalOkBtn");
    var tutorialBtn = document.getElementById("modalGoTutorialBtn");

    var lastFocusedEl = null;

    function getModalFocusable() {
      if (!modal) return [];
      return Array.prototype.slice.call(
        modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    }

    function openModal() {
      if (!modal) return;
      lastFocusedEl = document.activeElement;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      var focusables = getModalFocusable();
      if (focusables.length && typeof focusables[0].focus === "function") {
        focusables[0].focus();
      }
    }

    function closeModal() {
      if (!modal || !modal.classList.contains("open")) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
      lastFocusedEl = null;
    }

    function handleDownloadClick() {
      var url = (cfg.downloadUrl || "").trim();
      if (isValidDownloadUrl(url)) {
        var link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", cfg.fileName || "NEXUS-Setup-1.6.3-beta.exe");
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast("⬇ Iniciando download do " + (cfg.fileName || "instalador") + "...");
      } else {
        openModal();
      }
    }

    document.querySelectorAll("[data-download-trigger]").forEach(function (btn) {
      btn.addEventListener("click", handleDownloadClick);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (okBtn) okBtn.addEventListener("click", closeModal);
    if (tutorialBtn) {
      tutorialBtn.addEventListener("click", function () {
        closeModal();
        var sec = document.getElementById("tutorial");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
    }

    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!modal || !modal.classList.contains("open")) return;
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        var focusables = getModalFocusable();
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------
     6. Simulador Interativo da Dynamic Island (Hero)
     ------------------------------------------------------------------ */
  function initDynamicIslandDemo() {
    var tabButtons = document.querySelectorAll("[data-island-tab]");
    var panels = document.querySelectorAll("[data-island-panel]");
    var drawer = document.getElementById("islandDrawer");
    var toggleBtn = document.getElementById("toggleIslandBtn");
    var voiceBtn = document.getElementById("simulateVoiceBtn");
    var wave = document.getElementById("islandWave");
    var pillTitle = document.getElementById("pillTitle");
    var pillSub = document.getElementById("pillSub");
    var userBubble = document.getElementById("demoUserBubble");
    var botBubble = document.getElementById("demoBotBubble");

    function activateTab(tabKey) {
      tabButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-island-tab") === tabKey;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      panels.forEach(function (panel) {
        panel.classList.toggle("active", panel.getAttribute("data-island-panel") === tabKey);
      });
      if (drawer && drawer.classList.contains("collapsed")) {
        drawer.classList.remove("collapsed");
        if (toggleBtn) {
          toggleBtn.textContent = "Recolher";
          toggleBtn.setAttribute("aria-expanded", "true");
        }
      }
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-island-tab"));
      });
    });

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", function () {
        var collapsed = drawer.classList.toggle("collapsed");
        toggleBtn.textContent = collapsed ? "Expandir" : "Recolher";
        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
      });
    }

    var voiceScenarios = [
      {
        user: "“Ok, Nexus, anota gasto de 45 reais no mercado”",
        bot: "💸 Anotado! Registrei <strong>R$ 45,00</strong> na categoria Mercado no seu controle mensal."
      },
      {
        user: "“Boa tarde, Nexus, analisa o erro na minha tela”",
        bot: "👁️ Captura analisada! Este erro indica porta em uso — feche o processo anterior ou altere para a porta 8081."
      },
      {
        user: "“Ok, Nexus, ativar modo trabalho”",
        bot: "💼 Modo Trabalho ativado! Silenciei notificações e iniciei seu bloco de foco de <strong>25 minutos</strong>."
      },
      {
        user: "“Ok, Nexus, me lembra todo dia às 8h de tomar vitamina”",
        bot: "🔔 Combinado! Criei um lembrete recorrente para <strong>todos os dias às 08:00</strong>: “Tomar vitamina”."
      }
    ];
    var scenarioIndex = 0;
    var voiceTimeout = null;

    if (voiceBtn) {
      voiceBtn.addEventListener("click", function () {
        activateTab("voice");
        if (wave) wave.classList.add("active");
        if (pillTitle) pillTitle.textContent = "Ouvindo comando de voz...";
        if (pillSub) pillSub.textContent = "Whisper PT-BR • Microfone ativo";

        if (voiceTimeout) clearTimeout(voiceTimeout);
        voiceTimeout = setTimeout(function () {
          var item = voiceScenarios[scenarioIndex % voiceScenarios.length];
          scenarioIndex += 1;
          if (userBubble) userBubble.textContent = item.user;
          if (botBubble) botBubble.innerHTML = item.bot;
          if (wave) wave.classList.remove("active");
          if (pillTitle) pillTitle.textContent = "NEXUS Respondido • Voz PT-BR";
          if (pillSub) pillSub.textContent = "24°C Ensolarado • Ctrl + Alt + N";
        }, 900);
      });
    }

    var routineMessages = {
      jogo: "🎮 Modo Jogo simulado: VRAM da GPU liberada, notificações em tela cheia silenciadas e Steam pronta para abrir.",
      trabalho: "💼 Modo Trabalho simulado: Volume ajustado para 40%, navegador aberto e timer Pomodoro de 25 min iniciado.",
      estudo: "📚 Modo Estudo simulado: Volume em 35%, YouTube aberto e sessão de foco de 45 minutos iniciada."
    };

    var routineButtons = document.querySelectorAll("[data-routine]");
    var routineText = document.getElementById("routinePreviewText");
    routineButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-routine");
        routineButtons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        if (routineText && routineMessages[key]) {
          routineText.textContent = routineMessages[key];
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     7. Stepper Interativo das 4 Etapas do Onboarding
     ------------------------------------------------------------------ */
  function initOnboardingStepper() {
    var tabs = document.querySelectorAll("[data-step-target]");
    var panels = document.querySelectorAll("[data-step-panel]");
    var prevBtn = document.getElementById("stepPrevBtn");
    var nextBtn = document.getElementById("stepNextBtn");
    var counter = document.getElementById("stepCounterLabel");
    var currentStep = 1;
    var totalSteps = 4;

    function renderStep(step) {
      currentStep = Math.max(1, Math.min(totalSteps, step));
      tabs.forEach(function (tab) {
        var active = Number(tab.getAttribute("data-step-target")) === currentStep;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      panels.forEach(function (panel) {
        panel.classList.toggle("active", Number(panel.getAttribute("data-step-panel")) === currentStep);
      });
      if (prevBtn) prevBtn.disabled = currentStep === 1;
      if (nextBtn) {
        nextBtn.textContent = currentStep === totalSteps ? "Voltar ao Passo 1 ↺" : "Próxima etapa →";
      }
      if (counter) counter.textContent = "Etapa " + currentStep + " de " + totalSteps;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        renderStep(Number(tab.getAttribute("data-step-target")));
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderStep(currentStep - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderStep(currentStep === totalSteps ? 1 : currentStep + 1);
      });
    }
  }

  /* ------------------------------------------------------------------
     8. Explorador de Comandos (Filtro + Busca + Copiar)
     ------------------------------------------------------------------ */
  function initCommandExplorer() {
    var filterBtns = document.querySelectorAll("[data-cmd-filter]");
    var searchInput = document.getElementById("commandSearch");
    var chips = document.querySelectorAll("#commandsGrid .cmd-chip");
    var activeFilter = "all";

    function applyFilters() {
      var query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      chips.forEach(function (chip) {
        var cat = chip.getAttribute("data-category");
        var text = chip.textContent.toLowerCase();
        var matchCat = activeFilter === "all" || cat === activeFilter;
        var matchQuery = !query || text.indexOf(query) !== -1;
        chip.classList.toggle("hidden", !(matchCat && matchQuery));
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-cmd-filter") || "all";
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var phrase = chip.getAttribute("data-copy") || "";
        if (!phrase) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(phrase).then(
            function () {
              showToast('📋 Comando copiado: "' + phrase + '"');
            },
            function () {
              showToast('💡 Exemplo: "' + phrase + '"');
            }
          );
        } else {
          showToast('💡 Exemplo: "' + phrase + '"');
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     9. FAQ Accordion
     ------------------------------------------------------------------ */
  function initFaq() {
    var items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var btn = item.querySelector(".faq-trigger");
      var panel = item.querySelector(".faq-panel");
      if (!btn || !panel) return;

      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");

        items.forEach(function (other) {
          other.classList.remove("open");
          var otherBtn = other.querySelector(".faq-trigger");
          var otherPanel = other.querySelector(".faq-panel");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });

    window.addEventListener("resize", function () {
      items.forEach(function (item) {
        if (!item.classList.contains("open")) return;
        var panel = item.querySelector(".faq-panel");
        if (panel) panel.style.maxHeight = panel.scrollHeight + "px";
      });
    });
  }

  /* ------------------------------------------------------------------
     10. Beta Feedback (Formulário com anexo + GitHub Issues)
     ------------------------------------------------------------------ */
  function initFeedbackForm() {
    var form = document.getElementById("feedbackForm");
    if (!form) return;

    var statusBanner = document.getElementById("feedbackStatusBanner");
    var subjectHidden = document.getElementById("feedbackSubject");
    var nextHidden = document.getElementById("feedbackNextUrl");
    var titleInput = document.getElementById("feedbackTitle");
    var messageInput = document.getElementById("feedbackMessage");
    var versionInput = document.getElementById("feedbackVersion");
    var submitBtn = document.getElementById("feedbackSubmitBtn");
    var githubBtn = document.getElementById("openGithubIssueBtn");
    var dropzone = document.getElementById("feedbackDropzone");
    var fileInput = document.getElementById("feedbackFileInput");
    var filePreview = document.getElementById("feedbackFilePreview");
    var fileNameEl = document.getElementById("feedbackFileName");
    var fileSizeEl = document.getElementById("feedbackFileSize");
    var removeFileBtn = document.getElementById("removeFeedbackFileBtn");
    var typeLabels = document.querySelectorAll("[data-feedback-type-label]");
    var typeRadios = form.querySelectorAll('input[name="tipo"]');

    var maxFileBytes = 5 * 1024 * 1024;
    var allowedExts = [".txt", ".log", ".png", ".jpg", ".jpeg", ".webp"];

    if (isValidDownloadUrl(cfg.feedbackEndpoint)) {
      form.setAttribute("action", cfg.feedbackEndpoint.trim());
    }

    var isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    if (nextHidden) {
      if (isHttp) {
        nextHidden.value = window.location.origin + window.location.pathname + "?feedback=sent#feedback";
      } else if (isValidDownloadUrl(cfg.siteUrl)) {
        nextHidden.value = cfg.siteUrl.replace(/\/?$/, "/") + "?feedback=sent#feedback";
      }
    }

    var submitBtnDefaultText = submitBtn ? submitBtn.textContent : "Enviar Feedback";

    window.addEventListener("pageshow", function () {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtnDefaultText;
      }
    });

    function setAlert(kind, htmlMsg) {
      if (!statusBanner) return;
      statusBanner.className = "feedback-alert visible " + kind;
      statusBanner.innerHTML = htmlMsg;
    }

    function clearAlert() {
      if (!statusBanner) return;
      statusBanner.className = "feedback-alert";
      statusBanner.textContent = "";
    }

    function getSelectedType() {
      var checked = form.querySelector('input[name="tipo"]:checked');
      return checked ? checked.value : "Reportar Problema";
    }

    function syncTypeUI() {
      var selected = getSelectedType();
      typeLabels.forEach(function (lbl) {
        var inp = lbl.querySelector("input");
        lbl.classList.toggle("active", Boolean(inp && inp.checked));
      });
      if (messageInput) {
        messageInput.placeholder =
          selected === "Sugestão de Melhoria"
            ? "Descreva sua ideia de melhoria, novo comando ou ajuste na interface do NEXUS..."
            : "Conte o que aconteceu, em qual aba ou comando estava e como reproduzir o problema...";
      }
      if (titleInput) {
        titleInput.placeholder =
          selected === "Sugestão de Melhoria"
            ? "Ex.: Novo atalho para abrir resumo do dia"
            : "Ex.: Erro ao reconhecer microfone USB";
      }
    }

    typeRadios.forEach(function (radio) {
      radio.addEventListener("change", syncTypeUI);
    });
    syncTypeUI();

    function formatBytes(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    function hasAllowedExtension(name) {
      var low = (name || "").toLowerCase();
      return allowedExts.some(function (ext) {
        return low.slice(-ext.length) === ext;
      });
    }

    function clearSelectedFile() {
      if (fileInput) fileInput.value = "";
      if (filePreview) filePreview.classList.remove("visible");
      if (fileNameEl) fileNameEl.textContent = "";
      if (fileSizeEl) fileSizeEl.textContent = "";
    }

    function validateAndShowFile(file) {
      if (!file) {
        clearSelectedFile();
        return true;
      }
      if (!hasAllowedExtension(file.name)) {
        clearSelectedFile();
        setAlert("error", "Formato não suportado. Anexe um arquivo <strong>.txt</strong>, <strong>.log</strong> ou imagem (<strong>.png, .jpg, .webp</strong>).");
        return false;
      }
      if (file.size > maxFileBytes) {
        clearSelectedFile();
        setAlert("error", "O arquivo anexado ultrapassa o limite de <strong>5 MB</strong>. Exporte apenas o diagnóstico do NEXUS (<code>.txt</code>) ou compacte a imagem.");
        return false;
      }
      clearAlert();
      if (fileNameEl) fileNameEl.textContent = file.name;
      if (fileSizeEl) fileSizeEl.textContent = formatBytes(file.size);
      if (filePreview) filePreview.classList.add("visible");
      return true;
    }

    if (fileInput) {
      fileInput.addEventListener("change", function () {
        var f = fileInput.files && fileInput.files[0];
        validateAndShowFile(f);
      });
    }

    if (removeFileBtn) {
      removeFileBtn.addEventListener("click", function () {
        clearSelectedFile();
        showToast("📎 Anexo removido.");
      });
    }

    if (dropzone && fileInput) {
      ["dragenter", "dragover"].forEach(function (evName) {
        dropzone.addEventListener(evName, function (e) {
          e.preventDefault();
          dropzone.classList.add("dragover");
        });
      });

      ["dragleave", "drop"].forEach(function (evName) {
        dropzone.addEventListener(evName, function (e) {
          e.preventDefault();
          dropzone.classList.remove("dragover");
        });
      });

      dropzone.addEventListener("drop", function (e) {
        var files = e.dataTransfer && e.dataTransfer.files;
        if (!files || !files.length) return;
        var file = files[0];
        var attached = false;
        try {
          var dt = new DataTransfer();
          dt.items.add(file);
          fileInput.files = dt.files;
          attached = Boolean(fileInput.files && fileInput.files.length > 0);
        } catch (_) {
          attached = false;
        }
        if (!attached) {
          clearSelectedFile();
          setAlert(
            "info",
            "Seu navegador não permitiu anexar por arrastar e soltar. Clique na área acima para selecionar o arquivo."
          );
          return;
        }
        validateAndShowFile(fileInput.files[0]);
      });
    }

    form.addEventListener("submit", function (e) {
      var selectedFile = fileInput && fileInput.files && fileInput.files[0];
      if (selectedFile && !validateAndShowFile(selectedFile)) {
        e.preventDefault();
        return;
      }

      if (window.location.protocol === "file:") {
        e.preventDefault();
        if (statusBanner) {
          statusBanner.className = "feedback-alert visible info";
          statusBanner.textContent = "";
          statusBanner.appendChild(document.createTextNode("Você está visualizando o arquivo localmente ("));
          var codeEl = document.createElement("code");
          codeEl.textContent = "file://";
          statusBanner.appendChild(codeEl);
          statusBanner.appendChild(document.createTextNode("). O envio direto com anexo funciona no site publicado ("));
          if (isValidDownloadUrl(cfg.siteUrl)) {
            var onlineLink = document.createElement("a");
            onlineLink.href = cfg.siteUrl.trim().replace(/\/?$/, "/") + "#feedback";
            onlineLink.target = "_blank";
            onlineLink.rel = "noopener noreferrer";
            onlineLink.style.textDecoration = "underline";
            onlineLink.textContent = "abrir versão online";
            statusBanner.appendChild(onlineLink);
          } else {
            statusBanner.appendChild(document.createTextNode("GitHub Pages"));
          }
          statusBanner.appendChild(document.createTextNode(") — ou clique em "));
          var strongEl = document.createElement("strong");
          strongEl.textContent = "Abrir no GitHub Issues";
          statusBanner.appendChild(strongEl);
          statusBanner.appendChild(document.createTextNode(" ao lado."));
        }
        return;
      }

      if (subjectHidden) {
        var rawTitle = titleInput ? titleInput.value.trim() : "";
        subjectHidden.value = "[NEXUS Beta • " + getSelectedType() + "]" + (rawTitle ? " " + rawTitle : "");
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando feedback...";
      }
    });

    if (githubBtn) {
      githubBtn.addEventListener("click", function () {
        var baseIssueUrl = isValidDownloadUrl(cfg.issuesUrl)
          ? cfg.issuesUrl.trim()
          : "https://github.com/eliasmds/nexus-desktop/issues/new";
        var tipo = getSelectedType();
        var title = titleInput ? titleInput.value.trim() : "";
        var ver = versionInput ? versionInput.value.trim() : "v1.6.3-beta";
        var msg = messageInput ? messageInput.value.trim() : "";
        var selectedFile = fileInput && fileInput.files && fileInput.files[0];

        var issueTitle = "[" + (tipo === "Sugestão de Melhoria" ? "Sugestão" : "Bug") + " • " + ver + "] " + (title || "Descreva aqui");
        var bodyLines = [
          "**Tipo:** " + tipo,
          "**Versão:** " + ver,
          "",
          "**Descrição:**",
          msg || "(Descreva aqui os detalhes ou passos para reproduzir)",
          "",
          selectedFile
            ? "**Diagnóstico / Anexo:** arraste o arquivo `" + selectedFile.name + "` para esta caixa de texto antes de enviar."
            : "**Diagnóstico (opcional):** se possível, exporte em *Configurações → E-mail & Sistema → 🧪 Exportar Diagnóstico Completo (Beta)* e arraste o `.txt` para esta caixa."
        ];
        var sep = baseIssueUrl.indexOf("?") === -1 ? "?" : "&";
        var fullUrl =
          baseIssueUrl +
          sep +
          "title=" +
          encodeURIComponent(issueTitle) +
          "&body=" +
          encodeURIComponent(bodyLines.join("\n"));

        window.open(fullUrl, "_blank", "noopener,noreferrer");
      });
    }

    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("feedback") === "sent") {
        setAlert(
          "success",
          "✅ <strong>Feedback enviado com sucesso!</strong> Obrigado por ajudar a evoluir o NEXUS Beta. Recebemos sua mensagem e o arquivo anexado (se incluído)."
        );
        showToast("✅ Feedback enviado com sucesso!");
        var feedbackSection = document.getElementById("feedback");
        if (feedbackSection) {
          setTimeout(function () {
            feedbackSection.scrollIntoView({ behavior: "smooth" });
          }, 150);
        }
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + "#feedback");
        }
      }
    } catch (_) {}
  }

  /* ------------------------------------------------------------------
     11. Animações de Entrada (Scroll Reveal)
     ------------------------------------------------------------------ */
  function initReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateConfigBindings();
    initTheme();
    initNavigation();
    initDownloadHandlers();
    initDynamicIslandDemo();
    initOnboardingStepper();
    initCommandExplorer();
    initFaq();
    initFeedbackForm();
    initReveal();
  });
})();
