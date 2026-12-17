(() => {
  "use strict";

  const scriptUrl = document.currentScript && document.currentScript.src;
  const topics = {
    g6: {
      2: ["Life, Matter & Energy", "Follow how matter and energy move through living things and their ecosystems.", "quarter-2-ecosystems-wetland-journey.png", "Watercolor wetland ecosystem with water, grasses, and trees."],
      3: ["Earth Systems & Ecosystem Dynamics", "Connect ecosystem change with Earth’s air, water, weather, and climate.", "quarter-3-weather-journey.png", "Watercolor scene of ocean, clouds, and changing weather."],
      4: ["Weather, Climate & Engineering", "Explore weather and climate, then apply science and engineering practices.", "quarter-4-science-journey.png", "Watercolor coastal rock layers, a fossil, mountains, and a wind turbine."]
    },
    g7: {
      1: ["Cells & Organisms", "Study how cells form the systems that support plant and animal life.", "quarter-1-cells-journey.png", "Watercolor illustration of cells, leaves, and microscopic life."],
      2: ["Inheritance & a Changing Earth", "Explore heredity and growth alongside Earth’s changing surface.", "quarter-2-earth-systems-journey.png", "Watercolor river canyon, rock layers, mountains, and a DNA strand."],
      3: ["Life Through Time", "Use fossils and inherited traits to understand how life changes over time.", "quarter-3-evolution-journey.png", "Watercolor fossil beds, changing land, and animal silhouettes beneath a DNA strand."],
      4: ["Waves & Communication", "See how waves carry signals and support communication technology.", "quarter-4-waves-journey.png", "Watercolor ocean waves with signal paths and a communications tower."]
    },
    g8: {
      1: ["Matter & Science Practices", "Start with lab safety, then examine the properties and behavior of matter.", "quarter-1-matter-journey.png", "Watercolor illustration connecting matter with molecular structures."],
      2: ["Energy", "Trace how energy moves and changes across systems.", "quarter-2-energy-journey.png", "Watercolor illustrations of motion, heat, light, and electrical energy."],
      3: ["Forces & Motion", "Investigate how forces affect motion and act between objects.", "quarter-3-forces-journey.png", "Watercolor illustrations of motion, magnets, and electric forces."],
      4: ["Resources & Human Impact", "Explore natural resources and the effects of human activity on Earth.", "quarter-4-science-journey.png", "Watercolor coastal geology, a fossil, mountains, and a wind turbine."]
    }
  };

  function node(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function gradeKey(root) {
    if (root.id === "g6top") return "g6";
    if (root.id === "g7top") return "g7";
    if (root.id === "g8") return "g8";
    return "";
  }

  function moduleCount(quarter, grade) {
    if (grade === "g6") return quarter.querySelectorAll("article.g6-lesson").length;
    if (grade === "g7") return quarter.querySelectorAll("article.g7-lesson").length;
    return quarter.querySelectorAll('article.lesson[id^="g8m"]').length;
  }

  function makeHero(quarter, grade, quarterNumber, meta) {
    const sheet = quarter.querySelector(".sheet");
    const header = sheet && sheet.querySelector(":scope > header");
    if (!header || header.classList.contains("q-map-hero")) return;

    const copy = document.createElement("div");
    copy.className = "q-map-copy";
    copy.append(
      node("p", "q-map-eyebrow", "Grade " + grade.slice(1) + " · Current project"),
      node("h2", "", "Quarter " + quarterNumber),
      node("p", "q-map-topic", meta[0]),
      node("p", "q-map-description", meta[1])
    );

    const tags = document.createElement("div");
    tags.className = "q-map-tags";
    tags.append(
      node("span", "", moduleCount(quarter, grade) + " modules"),
      node("span", "", "Schoology linked")
    );
    copy.append(tags);

    const figure = document.createElement("figure");
    figure.className = "q-map-art";
    const image = document.createElement("img");
    image.src = scriptUrl ? new URL("./" + meta[2], scriptUrl).href : "./assets/" + meta[2];
    image.alt = meta[3];
    image.loading = "lazy";
    image.decoding = "async";
    figure.append(image);

    header.classList.add("q-map-hero");
    header.replaceChildren(copy, figure);
  }

  function decorateQuarter(quarter) {
    const root = quarter.closest("#g6top, #g7top, #g8");
    const grade = root && gradeKey(root);
    const number = Number((quarter.id.match(/q([1-4])$/) || [])[1]);
    const meta = grade && topics[grade] && topics[grade][number];
    if (!meta || (grade === "g6" && number === 1)) return;

    quarter.dataset.courseDesign = "course-map-v1";
    makeHero(quarter, grade, number, meta);
  }

  function enhance() {
    document.querySelectorAll("#g6top.course-layout.g6:not(.all-schedule-layout) .quarter, #g7top.course-layout.g7:not(.all-schedule-layout) .quarter, #g8.course-layout.g8:not(.all-schedule-layout) .quarter").forEach(decorateQuarter);
  }

  function start() {
    enhance();
    if (!document.body || window.__courseMapDesignObserver) return;
    const observer = new MutationObserver(() => {
      if (window.__courseMapDesignQueued) return;
      window.__courseMapDesignQueued = true;
      requestAnimationFrame(() => {
        window.__courseMapDesignQueued = false;
        enhance();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.__courseMapDesignObserver = observer;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();