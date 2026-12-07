(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Data: Categories & 22 Services (preserved from Brand Monk AI)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: "All", label: "All services" },
    { id: "Agents", label: "AI agents" },
    { id: "Automation", label: "Automation" },
    { id: "Content", label: "Content & video" },
    { id: "Build", label: "Build & data" },
    { id: "Training", label: "Training" },
  ];

  const SERVICES = [
    { cat: "Agents", title: "AI chatbots", blurb: "Reply to customers on your website, WhatsApp and Instagram, 24/7.", interest: "AI chatbots & voice agents" },
    { cat: "Agents", title: "Voice AI agents", blurb: "Answer and make calls for bookings, enquiries and follow-ups.", interest: "AI chatbots & voice agents" },
    { cat: "Agents", title: "AI sales agents", blurb: "Qualify leads, book meetings and nudge cold prospects.", interest: "CRM & sales follow-up" },
    { cat: "Agents", title: "AI support desk", blurb: "Resolve tickets from your own docs and hand the hard ones to your team.", interest: "AI chatbots & voice agents" },
    { cat: "Agents", title: "Custom AI agents", blurb: "Built for one job in your business, tested and handed over.", interest: "Custom AI build" },
    { cat: "Automation", title: "Workflow automation", blurb: "Connect forms, sheets, CRM, email and chat so the work runs itself.", interest: "Workflow automation" },
    { cat: "Automation", title: "CRM & lead follow-up", blurb: "Every enquiry logged, scored and followed up on time.", interest: "CRM & sales follow-up" },
    { cat: "Automation", title: "Invoices & payments", blurb: "Invoices, receipts and payment reminders on autopilot.", interest: "Workflow automation" },
    { cat: "Automation", title: "HR & onboarding", blurb: "Onboarding forms, documents and reminders without the chasing.", interest: "Workflow automation" },
    { cat: "Automation", title: "Document processing", blurb: "Read invoices, forms and PDFs, and send the data where it belongs.", interest: "Workflow automation" },
    { cat: "Content", title: "AI video production", blurb: "Reels, product films and ad creatives in your brand's look and voice.", interest: "AI video & content" },
    { cat: "Content", title: "AI images & ads", blurb: "Product shots, banners and ad variations in every size.", interest: "AI video & content" },
    { cat: "Content", title: "Social media & LinkedIn", blurb: "A month of posts planned, written and scheduled.", interest: "AI video & content" },
    { cat: "Content", title: "Copy & SEO content", blurb: "Blogs, landing pages and product descriptions written to rank and convert.", interest: "AI video & content" },
    { cat: "Content", title: "Voiceover & subtitles", blurb: "Natural AI voices and captions, in several languages.", interest: "AI video & content" },
    { cat: "Content", title: "Event photo AI", blurb: "Sort event photos and deliver each guest their own pictures.", interest: "AI video & content" },
    { cat: "Build", title: "Custom AI apps", blurb: "MVPs and internal tools with AI built in from the start.", interest: "Custom AI build" },
    { cat: "Build", title: "Chat with your documents", blurb: "A private assistant that answers from your manuals, policies and files.", interest: "Custom AI build" },
    { cat: "Build", title: "AI integrations", blurb: "Connect AI models to the software you already use, through APIs.", interest: "Custom AI build" },
    { cat: "Build", title: "Analytics & forecasting", blurb: "Turn sales and operations data into forecasts you can act on.", interest: "Custom AI build" },
    { cat: "Training", title: "Team AI workshops", blurb: "Hands-on sessions so your team uses AI well, every day.", interest: "Team training" },
    { cat: "Training", title: "FDE course", blurb: "Our 6-month programme to become a Forward Deployed AI Engineer.", interest: "Team training" },
  ];

  const GREETINGS = ["Hi!", "Vanakkam!", "Hello!"];

  /* ------------------------------------------------------------------------
     Pixel Robot Builder ("Talk soon." mascot used as the main robot)
     ------------------------------------------------------------------------ */
  const PIXEL_ROBOT_ROWS = [
    "......###......",
    "......###......",
    ".......#.......",
    ".......#.......",
    "..###########..",
    ".##vvvvvvvvv##.",
    "###vvvvvvvvv###",
    "###veevvveev###",
    "###veevvveev###",
    "###vvvvvvvvv###",
    ".#############.",
    ".#############.",
    "....#######....",
    "..###########..",
    "..#######n###..",
    ".#..####n##..#.",
    ".#..#######..#.",
    ".#..#######..#.",
    "....#######....",
    "....##...##....",
    "....##...##....",
    "...###...###...",
  ];

  function createPixelRobotSVG(options = { waving: false, interactive: true }) {
    const ns = "http://www.w3.org/2000/svg";
    const w = PIXEL_ROBOT_ROWS[0].length;
    const h = PIXEL_ROBOT_ROWS.length;
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `-2 -2 ${w + 4} ${h + 4}`);
    svg.setAttribute("shape-rendering", "crispEdges");
    svg.setAttribute("class", options.interactive ? "voxel-robot" : "footer-pixel-robot-svg");
    svg.setAttribute("aria-hidden", "true");

    const kindMap = { "#": "body", v: "visor", e: "eye", n: "notch" };
    const baseRects = [];
    const armRects = [];

    PIXEL_ROBOT_ROWS.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        const kind = kindMap[ch];
        if (!kind || kind === "eye") return;

        // Visor behind eyes gets filled cleanly so blinking & gaze shift stay crisp
        const fill = kind === "visor" || kind === "notch" ? "#ffffff" : "#18181b";
        const rectStr = `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${fill}" />`;

        if (options.waving && x >= 13 && y >= 15 && y <= 17) {
          armRects.push(rectStr);
        } else {
          baseRects.push(rectStr);
        }
      });
    });

    // Keep visor background continuous behind the 2x2 eye blocks so blinking reveals white visor
    const eyeBackdrop = `
      <rect x="4" y="7" width="2.02" height="2.02" fill="#ffffff" />
      <rect x="9" y="7" width="2.02" height="2.02" fill="#ffffff" />
    `;

    const eyesMarkup = options.interactive
      ? `
        <g class="robot-eyes-group">
          <rect class="robot-eye" x="4" y="7" width="2.02" height="2.02" fill="#18181b" />
          <rect class="robot-eye" x="9" y="7" width="2.02" height="2.02" fill="#18181b" />
        </g>
      `
      : `
        <rect x="4" y="7" width="2.02" height="2.02" fill="#18181b" />
        <rect x="9" y="7" width="2.02" height="2.02" fill="#18181b" />
      `;

    const armMarkup = armRects.length
      ? `<g class="robot-arm-wave">${armRects.join("")}</g>`
      : "";

    svg.innerHTML = baseRects.join("") + eyeBackdrop + eyesMarkup + armMarkup;
    return svg;
  }

  /* ------------------------------------------------------------------------
     Mount & Animate Robots
     ------------------------------------------------------------------------ */
  const heroMount = document.getElementById("heroRobotMount");
  const spotlightMount = document.getElementById("spotlightRobotMount");
  const footerMount = document.getElementById("footerPixelRobot");
  const heroRobotBtn = document.getElementById("heroRobotBtn");
  const spotlightRobotBtn = document.getElementById("spotlightRobotBtn");
  const heroBubble = document.getElementById("heroBubble");

  const heroRobot = createPixelRobotSVG({ waving: true, interactive: true });
  const spotlightRobot = createPixelRobotSVG({ waving: false, interactive: true });
  const footerRobot = createPixelRobotSVG({ waving: false, interactive: false });

  if (heroMount) heroMount.appendChild(heroRobot);
  if (spotlightMount) spotlightMount.appendChild(spotlightRobot);
  if (footerMount) footerMount.appendChild(footerRobot);

  // Periodic natural blink
  function scheduleBlink(robotEl) {
    if (!robotEl) return;
    const delay = 2200 + Math.random() * 2400;
    setTimeout(() => {
      robotEl.classList.add("is-blinking");
      setTimeout(() => {
        robotEl.classList.remove("is-blinking");
        scheduleBlink(robotEl);
      }, 150);
    }, delay);
  }
  scheduleBlink(heroRobot);
  scheduleBlink(spotlightRobot);

  // Hero bubble & poke interaction
  let pokeCount = 0;
  let bubbleTimer = null;

  function showGreetingBubble() {
    if (!heroBubble) return;
    heroBubble.textContent = GREETINGS[pokeCount % GREETINGS.length];
    heroBubble.classList.add("is-on");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      heroBubble.classList.remove("is-on");
    }, 2200);
  }

  // Show initial greeting briefly after load
  setTimeout(showGreetingBubble, 850);

  function triggerPoke(robotEl, withBubble = false) {
    if (!robotEl) return;
    robotEl.classList.remove("is-poked");
    void robotEl.offsetWidth; // reflow to restart animation
    robotEl.classList.add("is-poked");
    if (withBubble) {
      pokeCount += 1;
      showGreetingBubble();
    }
  }

  heroRobotBtn?.addEventListener("click", () => triggerPoke(heroRobot, true));
  spotlightRobotBtn?.addEventListener("click", () => triggerPoke(spotlightRobot, false));

  function updateSpotlightGaze(indexInFiltered) {
    const eyes = spotlightRobot?.querySelector(".robot-eyes-group");
    if (!eyes) return;
    const dir = indexInFiltered < 0 ? 0 : (indexInFiltered % 3) - 1; // -1, 0, 1
    eyes.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
    eyes.style.transform = `translateX(${dir * 0.65}px)`;
  }

  /* ------------------------------------------------------------------------
     Services Interactive Filtering & Spotlight
     ------------------------------------------------------------------------ */
  const filtersEl = document.getElementById("serviceFilters");
  const gridEl = document.getElementById("servicesGrid");
  const searchInputEl = document.getElementById("serviceSearch");
  const searchClearEl = document.getElementById("serviceSearchClear");
  const servicesEmptyEl = document.getElementById("servicesEmpty");
  const spotlightContentEl = document.getElementById("spotlightContent");
  const spotlightCatEl = document.getElementById("spotlightCat");
  const spotlightTitleEl = document.getElementById("spotlightTitle");
  const spotlightBlurbEl = document.getElementById("spotlightBlurb");
  const spotlightAskBtn = document.getElementById("spotlightAskBtn");
  const fdeApplyBtn = document.getElementById("fdeApplyBtn");
  const interestSelect = document.getElementById("c-interest");

  // Default to index 0 ("AI chatbots")
  let activeCategory = "All";
  let searchQuery = "";
  let activeServiceIndex = 0;

  function getFilteredServices() {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.map((s, i) => ({ ...s, idx: i })).filter((s) => {
      const catOk = activeCategory === "All" || s.cat === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.blurb.toLowerCase().includes(q) ||
        s.cat.toLowerCase().includes(q)
      );
    });
  }

  function updateSpotlight(animate = true) {
    const item = SERVICES[activeServiceIndex] || SERVICES[0];
    const catObj = CATEGORIES.find((c) => c.id === item.cat);
    if (spotlightCatEl) spotlightCatEl.textContent = (catObj ? catObj.label : item.cat).toUpperCase();
    if (spotlightTitleEl) spotlightTitleEl.textContent = item.title;
    if (spotlightBlurbEl) spotlightBlurbEl.textContent = item.blurb;

    if (animate && spotlightContentEl) {
      spotlightContentEl.classList.remove("bm-spotlight-swap");
      void spotlightContentEl.offsetWidth;
      spotlightContentEl.classList.add("bm-spotlight-swap");
    }

    const visibleList = getFilteredServices();
    const pos = visibleList.findIndex((s) => s.idx === activeServiceIndex);
    updateSpotlightGaze(pos);
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab";
      btn.textContent = cat.label;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-pressed", String(cat.id === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        const filtered = getFilteredServices();
        if (filtered.length > 0 && !filtered.some((s) => s.idx === activeServiceIndex)) {
          activeServiceIndex = filtered[0].idx;
        }
        renderFilters();
        renderServicesGrid();
        updateSpotlight();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderServicesGrid() {
    if (!gridEl) return;
    gridEl.innerHTML = "";

    const filtered = getFilteredServices();
    if (servicesEmptyEl) {
      servicesEmptyEl.hidden = filtered.length > 0;
    }

    filtered.forEach((service, posIndex) => {
      const isSelected = service.idx === activeServiceIndex;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "service-card bm-card-slide";
      btn.style.setProperty("--card-i", String(posIndex));
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.innerHTML = `
        <span class="service-num">${String(service.idx + 1).padStart(2, "0")}</span>
        <span class="service-card-body">
          <span class="service-card-title">${service.title}</span>
          <span class="service-card-blurb">${service.blurb}</span>
        </span>
      `;

      const selectService = () => {
        if (activeServiceIndex === service.idx) return;
        activeServiceIndex = service.idx;
        gridEl.querySelectorAll(".service-card").forEach((el) => el.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        updateSpotlight();
      };

      btn.addEventListener("mouseenter", selectService);
      btn.addEventListener("focus", selectService);
      btn.addEventListener("click", selectService);
      gridEl.appendChild(btn);
    });
  }

  searchInputEl?.addEventListener("input", () => {
    searchQuery = searchInputEl.value || "";
    if (searchClearEl) searchClearEl.hidden = !searchQuery.trim();
    const filtered = getFilteredServices();
    if (filtered.length > 0 && !filtered.some((s) => s.idx === activeServiceIndex)) {
      activeServiceIndex = filtered[0].idx;
      updateSpotlight();
    }
    renderServicesGrid();
  });

  searchClearEl?.addEventListener("click", () => {
    if (!searchInputEl) return;
    searchInputEl.value = "";
    searchQuery = "";
    searchClearEl.hidden = true;
    renderServicesGrid();
    searchInputEl.focus();
  });

  spotlightAskBtn?.addEventListener("click", () => {
    const item = SERVICES[activeServiceIndex];
    if (item && interestSelect) {
      interestSelect.value = item.interest;
    }
  });

  fdeApplyBtn?.addEventListener("click", () => {
    if (interestSelect) {
      interestSelect.value = "Team training";
    }
  });

  renderFilters();
  renderServicesGrid();
  updateSpotlight(false);

  /* ------------------------------------------------------------------------
     Navigation & Quick-Filter Links
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  mobileMenuBtn?.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-filter], [data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const filterVal = link.getAttribute("data-filter");
      const serviceVal = link.getAttribute("data-service");

      if (filterVal) {
        activeCategory = filterVal;
        const firstIdx = SERVICES.findIndex((s) => filterVal === "All" || s.cat === filterVal);
        if (firstIdx !== -1) activeServiceIndex = firstIdx;
        renderFilters();
        renderServicesGrid();
        updateSpotlight();
      } else if (serviceVal) {
        const idx = SERVICES.findIndex((s) => s.title.toLowerCase() === serviceVal.toLowerCase());
        if (idx !== -1) {
          activeCategory = "All";
          activeServiceIndex = idx;
          renderFilters();
          renderServicesGrid();
          updateSpotlight();
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Progress Bar, Active Nav Highlight & Back to Top
     ------------------------------------------------------------------------ */
  const scrollProgressEl = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const navLinks = Array.from(document.querySelectorAll(".bm-nav a[data-nav-target]"));
  const trackedSections = ["services", "fde-course", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollUI() {
    if (scrollProgressEl) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    let currentId = "";
    const offset = window.scrollY + 140;
    for (const sec of trackedSections) {
      if (offset >= sec.offsetTop) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((a) => {
      const target = a.getAttribute("data-nav-target");
      const isMatch = Boolean(currentId && target === currentId);
      // Keep "Services" highlighted rather than both "Agents" & "Services"
      const isPrimaryServices = a.getAttribute("data-filter") === "Agents";
      a.classList.toggle("is-active", isMatch && !isPrimaryServices);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------------
     Contact Form Submission
     ------------------------------------------------------------------------ */
  const demoForm = document.getElementById("demoForm");
  const formSuccess = document.getElementById("formSuccess");
  const successTitle = document.getElementById("successTitle");
  const resetFormBtn = document.getElementById("resetFormBtn");

  demoForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(demoForm);
    const name = String(formData.get("name") || "").trim() || "there";
    if (successTitle) successTitle.textContent = `Thanks, ${name}.`;
    demoForm.hidden = true;
    formSuccess.removeAttribute("hidden");
  });

  resetFormBtn?.addEventListener("click", () => {
    demoForm.reset();
    formSuccess.setAttribute("hidden", "");
    demoForm.hidden = false;
  });

  /* ------------------------------------------------------------------------
     Privacy / Terms Modal
     ------------------------------------------------------------------------ */
  const legalModal = document.getElementById("legalModal");
  const legalBackdrop = document.getElementById("legalBackdrop");
  const legalCloseBtn = document.getElementById("legalCloseBtn");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");

  const LEGAL_COPY = {
    privacy: {
      title: "Privacy",
      body: "Your details stay with Brand Monk AI and are used solely to respond to your demo request or service enquiry. We never sell or share your contact information with third parties.",
    },
    terms: {
      title: "Terms",
      body: "Free demos carry zero obligation. Any custom AI agent, workflow automation, or training engagement begins only after scope, deliverables, and timelines are mutually agreed.",
    },
  };

  function closeLegalModal() {
    legalModal?.setAttribute("hidden", "");
  }

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-legal");
      const entry = LEGAL_COPY[key];
      if (!entry || !legalModal) return;
      legalTitle.textContent = entry.title;
      legalBody.textContent = entry.body;
      legalModal.removeAttribute("hidden");
    });
  });

  legalBackdrop?.addEventListener("click", closeLegalModal);
  legalCloseBtn?.addEventListener("click", closeLegalModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && legalModal && !legalModal.hasAttribute("hidden")) {
      closeLegalModal();
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".bm-reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay");
            if (delay) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }
})();
