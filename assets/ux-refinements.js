(() => {
  const narrow = window.matchMedia("(max-width: 900px)");
  let currentSchedule = null;
  let currentMode = null;
  let manualChoice = false;

  function updateContextLabels() {
    document.querySelectorAll(".course-layout:not(.all-schedule-layout)").forEach(main => {
      const gradeClass = [...main.classList].find(name => /^g[678]$/.test(name));
      const grade = gradeClass?.slice(1) || (main.id === "g8" ? "8" : null);
      const toggle = main.querySelector(".course-nav .mobile-nav-toggle");
      if (grade && toggle) {
        const verb = toggle.getAttribute("aria-expanded") === "true" ? "Close" : "Open";
        toggle.setAttribute("aria-label", verb + " Grade " + grade + " Science menu");
      }
    });

    document.querySelectorAll(".all-schedule-layout .schedule-mobile-nav-toggle").forEach(toggle => {
      const heading = toggle.closest(".all-schedule-layout")?.querySelector(".schedule-masthead h1");
      const gradeName = heading?.textContent.trim();
      if (gradeName) {
        const verb = toggle.getAttribute("aria-expanded") === "true" ? "Close" : "Open";
        toggle.setAttribute("aria-label", verb + " " + gradeName + " menu");
      }
    });

    document.querySelectorAll(".course-layout:is(.g6,.g7,.g8):not(.all-schedule-layout) .module-statuses span").forEach(badge => {
      if (badge.dataset.contextHint) return;
      const status = badge.textContent.trim();
      badge.title = "Editorial status: " + status + ". This note tracks course-material readiness.";
      badge.setAttribute("aria-label", "Editorial status: " + status);
      badge.dataset.contextHint = "true";
    });
  }

  function updateScheduleMode() {
    const main = document.querySelector(".all-schedule-layout");
    if (!main) {
      currentSchedule = null;
      currentMode = null;
      manualChoice = false;
      return;
    }
    if (main !== currentSchedule) {
      currentSchedule = main;
      currentMode = null;
      manualChoice = false;
    }

    const desiredMode = narrow.matches ? "list" : "calendar";
    const button = main.querySelector('.schedule-view-toggle button[data-view="' + desiredMode + '"]');
    if (!button) return;
    if (currentMode !== desiredMode) {
      currentMode = desiredMode;
      manualChoice = false;
    }
    if (!manualChoice && button.getAttribute("aria-pressed") !== "true") {
      button.click();
    }
  }

  document.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest(".schedule-view-toggle button[data-view]")) {
      manualChoice = true;
    }
    if (target.closest(".course-nav .mobile-nav-toggle, .schedule-nav .schedule-mobile-nav-toggle")) {
      requestAnimationFrame(updateContextLabels);
    }
  }, true);

  narrow.addEventListener("change", () => {
    manualChoice = false;
    currentMode = null;
    updateScheduleMode();
  });
  window.addEventListener("hashchange", () => {
    currentSchedule = null;
    currentMode = null;
    manualChoice = false;
    requestAnimationFrame(updateScheduleMode);
  });

  const observer = new MutationObserver(() => {
    updateContextLabels();
    updateScheduleMode();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  updateContextLabels();
  updateScheduleMode();
})();
