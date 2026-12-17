(() => {
  "use strict";
  const scriptUrl = document.currentScript && document.currentScript.src;
  const artworkUrl = scriptUrl ? new URL("./grade6-q1-solar-system.jpg", scriptUrl).href : "";

  function textNode(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function addSectionKicker(unit, label, kind) {
    if (!unit) return;
    unit.dataset.q1Section = kind;
    if (unit.querySelector(":scope > .q1-section-kicker")) return;
    const heading = unit.querySelector(":scope > h2");
    const kicker = textNode("p", "q1-section-kicker", label);
    if (heading) unit.insertBefore(kicker, heading);
    else unit.prepend(kicker);
  }

  function enhanceGrade6Quarter1() {
    const grade = document.getElementById("g6top");
    if (!grade || grade.classList.contains("all-schedule-layout")) return;
    const quarter = grade.querySelector("#g6q1");
    if (!quarter) return;

    quarter.dataset.q1Design = "solar-system-v1";
    const sheet = quarter.querySelector(".sheet");
    const header = sheet && sheet.querySelector(":scope > header");
    if (header && !header.querySelector(".q1-hero-copy")) {
      header.classList.add("q1-design-hero");
      const copy = document.createElement("div");
      copy.className = "q1-hero-copy";
      copy.append(
        textNode("p", "q1-eyebrow", "Grade 6 · Current project"),
        textNode("h2", "", "Quarter 1"),
        textNode("p", "q1-hero-topic", "Patterns in the Solar System"),
        textNode("p", "q1-hero-description", "Explore our solar neighborhood through readings, virtual labs, practice, and discussion.")
      );
      const tags = document.createElement("div");
      tags.className = "q1-hero-tags";
      tags.append(
        textNode("span", "", "Modules 1–8"),
        textNode("span", "", "Lab safety included")
      );
      copy.append(tags);

      const art = document.createElement("figure");
      art.className = "q1-hero-art";
      const image = document.createElement("img");
      image.src = artworkUrl;
      image.alt = "Illustration of the Sun, Earth, Moon, and planets following orbital paths.";
      art.append(image);
      header.replaceChildren(copy, art);
    }

    const safety = quarter.querySelector(".unit-safety");
    addSectionKicker(safety, "Start here · Modules 1–2", "start");
    const solarSystem = quarter.querySelector(".unit-space");
    addSectionKicker(solarSystem, "Unit 1 · Modules 3–8", "core");
  }

  function start() {
    enhanceGrade6Quarter1();
    if (!document.body || window.__grade6Q1DesignObserver) return;
    const observer = new MutationObserver(enhanceGrade6Quarter1);
    observer.observe(document.body, { childList: true, subtree: true });
    window.__grade6Q1DesignObserver = observer;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();