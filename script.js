(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Data: Categories & 22 Services (preserved from Brand Monk AI)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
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
  const spotlightMount = document.getElementById("spotlightRobotMount");
  const footerMount = document.getElementById("footerPixelRobot");
  const spotlightRobotBtn = document.getElementById("spotlightRobotBtn");
  const introLoader = document.getElementById("introLoader");
  const introRobotMount = document.getElementById("introRobotMount");

  const spotlightRobot = createPixelRobotSVG({ waving: false, interactive: true });
  const footerRobot = createPixelRobotSVG({ waving: false, interactive: false });
  const introRobot = createPixelRobotSVG({ waving: false, interactive: true });
  introRobot.classList.add("intro-robot");

  if (spotlightMount) spotlightMount.appendChild(spotlightRobot);
  if (footerMount) footerMount.appendChild(footerRobot);
  if (introRobotMount) introRobotMount.appendChild(introRobot);

  if (introLoader) {
    const skipIntro = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || document.visibilityState === "hidden";
    if (skipIntro) {
      introLoader.hidden = true;
    } else {
      let introFinished = false;
      const finishIntro = () => {
        if (introFinished) return;
        introFinished = true;
        introLoader.classList.add("is-exiting");
        window.setTimeout(() => { introLoader.hidden = true; }, 440);
      };
      introRobot.addEventListener("animationend", finishIntro, { once: true });
      window.setTimeout(() => {
        introLoader.classList.add("is-animating");
        window.setTimeout(finishIntro, 2000);
      }, 80);
    }
  }

  function scheduleBlink(robotEl) {
    if (!robotEl) return;
    window.setTimeout(() => {
      robotEl.classList.add("is-blinking");
      window.setTimeout(() => {
        robotEl.classList.remove("is-blinking");
        scheduleBlink(robotEl);
      }, 150);
    }, 2200 + Math.random() * 2400);
  }
  scheduleBlink(spotlightRobot);

  function triggerPoke(robotEl) {
    if (!robotEl) return;
    robotEl.classList.remove("is-poked");
    void robotEl.offsetWidth;
    robotEl.classList.add("is-poked");
  }
  spotlightRobotBtn?.addEventListener("click", () => triggerPoke(spotlightRobot));

  const demoThread = document.getElementById("demoThread");
  const demoStatus = document.getElementById("demoStatus");
  const sendTestEnquiry = document.getElementById("sendTestEnquiry");
  const demoButtonLabel = sendTestEnquiry?.querySelector("span");
  const DEMO_MESSAGES = [
    { type: "visitor", text: "Hi, I need a demo for automating our appointment enquiries. We get around 40 a day." },
    { type: "agent", text: "Happy to help. Are those enquiries coming through WhatsApp, your website, or both?" },
    { type: "visitor", text: "Mostly WhatsApp. Could someone show us how it would work?" },
    { type: "agent", text: "Absolutely. I have the workflow and volume noted. I can hold a 15-minute walkthrough for Tuesday at 10:30." },
  ];

  function addDemoMessage(message) {
    if (!demoThread) return;
    const bubble = document.createElement("div");
    bubble.className = `demo-message is-${message.type}`;
    bubble.textContent = message.text;
    const time = document.createElement("small");
    time.textContent = message.type === "agent" ? "Brand Monk Assistant" : "New enquiry";
    bubble.appendChild(time);
    demoThread.appendChild(bubble);
    demoThread.scrollTop = demoThread.scrollHeight;
  }

  function runDemoConversation() {
    if (!demoThread || !sendTestEnquiry || !demoButtonLabel) return;
    if (!sendTestEnquiry.disabled && demoButtonLabel.textContent === "Try another sample") {
      demoThread.querySelectorAll(".demo-message").forEach((message) => message.remove());
      if (demoStatus) demoStatus.textContent = "A complete lead handoff, in about 2 seconds.";
      demoButtonLabel.textContent = "Send test enquiry";
      return;
    }

    demoThread.querySelector(".demo-intro")?.remove();
    sendTestEnquiry.disabled = true;
    sendTestEnquiry.setAttribute("aria-busy", "true");
    if (demoStatus) demoStatus.textContent = "Qualifying the enquiry and checking availability...";
    if (demoButtonLabel) demoButtonLabel.textContent = "Working...";

    DEMO_MESSAGES.forEach((message, index) => {
      window.setTimeout(() => {
        addDemoMessage(message);
        if (index === DEMO_MESSAGES.length - 1) {
          sendTestEnquiry.disabled = false;
          sendTestEnquiry.removeAttribute("aria-busy");
          demoButtonLabel.textContent = "Try another sample";
          if (demoStatus) demoStatus.textContent = "Lead qualified · Tuesday, 10:30 walkthrough proposed.";
        }
      }, index * 560);
    });
  }

  sendTestEnquiry?.addEventListener("click", runDemoConversation);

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

  function updateSpotlightGaze(indexInFiltered) {
    const eyes = spotlightRobot?.querySelector(".robot-eyes-group");
    if (!eyes) return;
    const direction = indexInFiltered < 0 ? 0 : (indexInFiltered % 3) - 1;
    eyes.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
    eyes.style.transform = `translateX(${direction * 0.65}px)`;
  }

  let activeCategory = "All";
  let searchQuery = "";
  let activeServiceIndex = 0;

  function getFilteredServices() {
    const query = searchQuery.trim().toLowerCase();
    return SERVICES.map((service, index) => ({ ...service, idx: index })).filter((service) => {
      const categoryMatches = activeCategory === "All" || service.cat === activeCategory;
      if (!categoryMatches) return false;
      if (!query) return true;
      return service.title.toLowerCase().includes(query)
        || service.blurb.toLowerCase().includes(query)
        || service.cat.toLowerCase().includes(query);
    });
  }

  function updateSpotlight(animate = true) {
    const service = SERVICES[activeServiceIndex] || SERVICES[0];
    const category = CATEGORIES.find((entry) => entry.id === service.cat);
    if (spotlightCatEl) spotlightCatEl.textContent = (category ? category.label : service.cat).toUpperCase();
    if (spotlightTitleEl) spotlightTitleEl.textContent = service.title;
    if (spotlightBlurbEl) spotlightBlurbEl.textContent = service.blurb;

    if (animate && spotlightContentEl) {
      spotlightContentEl.classList.remove("bm-spotlight-swap");
      void spotlightContentEl.offsetWidth;
      spotlightContentEl.classList.add("bm-spotlight-swap");
    }

    const visibleServices = getFilteredServices();
    updateSpotlightGaze(visibleServices.findIndex((entry) => entry.idx === activeServiceIndex));
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = "";
    CATEGORIES.forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-tab";
      button.textContent = category.label;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-pressed", String(category.id === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = category.id;
        const filtered = getFilteredServices();
        if (filtered.length && !filtered.some((service) => service.idx === activeServiceIndex)) {
          activeServiceIndex = filtered[0].idx;
        }
        renderFilters();
        renderServicesGrid();
        updateSpotlight();
      });
      filtersEl.appendChild(button);
    });
  }

  function renderServicesGrid() {
    if (!gridEl) return;
    gridEl.innerHTML = "";
    const filtered = getFilteredServices();
    if (servicesEmptyEl) servicesEmptyEl.hidden = filtered.length > 0;

    filtered.forEach((service, position) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "service-card bm-card-slide";
      button.style.setProperty("--card-i", String(position));
      button.style.setProperty("--card-swing", position % 2 === 0 ? "1.25deg" : "-1.25deg");
      button.setAttribute("aria-pressed", String(service.idx === activeServiceIndex));
      button.innerHTML = `
        <span class="service-num">${String(service.idx + 1).padStart(2, "0")}</span>
        <span class="service-card-body">
          <span class="service-card-title">${service.title}</span>
          <span class="service-card-blurb">${service.blurb}</span>
        </span>
      `;

      const selectService = () => {
        if (activeServiceIndex === service.idx) return;
        activeServiceIndex = service.idx;
        gridEl.querySelectorAll(".service-card").forEach((item) => item.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        updateSpotlight();
      };
      button.addEventListener("mouseenter", selectService);
      button.addEventListener("focus", selectService);
      button.addEventListener("click", selectService);
      gridEl.appendChild(button);
    });
  }

  searchInputEl?.addEventListener("input", () => {
    searchQuery = searchInputEl.value || "";
    if (searchClearEl) searchClearEl.hidden = !searchQuery.trim();
    const filtered = getFilteredServices();
    if (filtered.length && !filtered.some((service) => service.idx === activeServiceIndex)) {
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
      const filter = link.getAttribute("data-filter");
      const serviceName = link.getAttribute("data-service");
      if (filter) {
        activeCategory = filter;
        const firstIndex = SERVICES.findIndex((service) => filter === "All" || service.cat === filter);
        if (firstIndex !== -1) activeServiceIndex = firstIndex;
        renderFilters();
        renderServicesGrid();
        updateSpotlight();
      } else if (serviceName) {
        const serviceIndex = SERVICES.findIndex((service) => service.title.toLowerCase() === serviceName.toLowerCase());
        if (serviceIndex !== -1) {
          activeCategory = "All";
          activeServiceIndex = serviceIndex;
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
    trackedSections.forEach((section) => {
      if (offset >= section.offsetTop) currentId = section.id;
    });
    navLinks.forEach((link) => {
      const active = link.getAttribute("data-nav-target") === currentId;
      const isAgentFilter = link.getAttribute("data-filter") === "Agents";
      link.classList.toggle("is-active", active && !isAgentFilter);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backToTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ------------------------------------------------------------------------
     Contact Form Submission
     ------------------------------------------------------------------------ */
  const workflowForm = document.getElementById("workflowForm");
  const workflowComplete = document.getElementById("workflowComplete");
  const workflowStatus = document.getElementById("workflowStatus");
  const whatsappHandoff = document.getElementById("whatsappHandoff");
  const workflowPhone = document.getElementById("workflowPhone");
  const workflowSteps = Array.from(document.querySelectorAll("[data-workflow-step]"));
  const workflowProgress = Array.from(document.querySelectorAll("[data-progress-step]"));
  let activeWorkflowStep = 1;

  function updateWorkflowStep(step) {
    activeWorkflowStep = step;
    workflowSteps.forEach((element) => {
      element.hidden = Number(element.getAttribute("data-workflow-step")) !== step;
    });
    workflowProgress.forEach((element) => {
      const current = Number(element.getAttribute("data-progress-step")) === step;
      element.classList.toggle("is-current", current);
      if (current) element.setAttribute("aria-current", "step");
      else element.removeAttribute("aria-current");
    });
    workflowForm?.querySelector(`[data-workflow-step="${step}"] legend`)?.focus();
  }

  workflowForm?.querySelectorAll("input[type='radio']").forEach((input) => {
    input.addEventListener("change", () => {
      const next = input.closest("[data-workflow-step]")?.querySelector("[data-workflow-next]");
      if (next) next.disabled = false;
    });
  });
  workflowForm?.querySelectorAll("[data-workflow-next]").forEach((button) => {
    button.addEventListener("click", () => updateWorkflowStep(activeWorkflowStep + 1));
  });
  workflowForm?.querySelectorAll("[data-workflow-back]").forEach((button) => {
    button.addEventListener("click", () => updateWorkflowStep(activeWorkflowStep - 1));
  });

  workflowPhone?.addEventListener("input", () => {
    const digits = workflowPhone.value.replace(/\D/g, "");
    workflowPhone.setCustomValidity(digits.length > 0 && digits.length < 7 ? "Enter at least 7 digits for your phone number." : "");
  });

  function setWorkflowStatus(message, state = "") {
    if (!workflowStatus) return;
    workflowStatus.textContent = message;
    workflowStatus.classList.toggle("is-error", state === "error");
    workflowStatus.classList.toggle("is-success", state === "success");
  }

  function makeWhatsAppUrl(number, payload) {
    const digits = number.replace(/\D/g, "");
    if (!digits) return "";
    const message = [
      "Hi Brand Monk AI, I would like to scope a workflow.",
      `Channel: ${payload.channel}`,
      `Daily enquiries: ${payload.dailyVolume}`,
      `Phone: ${payload.phone}`,
    ].join("\n");
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  workflowForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (workflowPhone) {
      const digits = workflowPhone.value.replace(/\D/g, "");
      workflowPhone.setCustomValidity(digits.length > 0 && digits.length < 7 ? "Enter at least 7 digits for your phone number." : "");
    }
    if (!workflowForm.reportValidity()) return;

    const formData = new FormData(workflowForm);
    const payload = {
      channel: String(formData.get("channel") || ""),
      dailyVolume: String(formData.get("dailyVolume") || ""),
      phone: String(formData.get("phone") || "").trim(),
      submittedAt: new Date().toISOString(),
    };
    const webhookUrl = workflowForm.dataset.webhookUrl?.trim() || "";
    const whatsappUrl = makeWhatsAppUrl(workflowForm.dataset.whatsappNumber || "", payload);
    const submitButton = workflowForm.querySelector("[type='submit']");

    if (whatsappHandoff && whatsappUrl) {
      whatsappHandoff.href = whatsappUrl;
      whatsappHandoff.hidden = false;
    }
    if (!webhookUrl) {
      if (whatsappUrl) {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        setWorkflowStatus("No webhook is connected. WhatsApp opened with a prepared handoff; tap Send there.", "success");
      } else {
        setWorkflowStatus("This form is not connected yet. Add a webhook URL or WhatsApp number to start receiving requests.", "error");
      }
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }
    setWorkflowStatus("Sending your workflow scope...");
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Webhook rejected the request");
      workflowForm.hidden = true;
      workflowComplete?.removeAttribute("hidden");
    } catch {
      setWorkflowStatus("We couldn't send that just now. Please try again or continue in WhatsApp.", "error");
    } finally {
      if (submitButton && !workflowForm.hidden) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send my workflow <span aria-hidden="true">→</span>';
      }
    }
  });

  /* ------------------------------------------------------------------------
     Privacy / Terms Modal
     ------------------------------------------------------------------------ */
  const legalModal = document.getElementById("legalModal");
  const legalBackdrop = document.getElementById("legalBackdrop");
  const legalCloseBtn = document.getElementById("legalCloseBtn");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");
  const legalCopy = {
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
  document.querySelectorAll("[data-legal]").forEach((button) => {
    button.addEventListener("click", () => {
      const entry = legalCopy[button.getAttribute("data-legal")];
      if (!entry || !legalModal) return;
      legalTitle.textContent = entry.title;
      legalBody.textContent = entry.body;
      legalModal.removeAttribute("hidden");
    });
  });
  legalBackdrop?.addEventListener("click", closeLegalModal);
  legalCloseBtn?.addEventListener("click", closeLegalModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && legalModal && !legalModal.hasAttribute("hidden")) closeLegalModal();
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".bm-reveal");
  if ("IntersectionObserver" in window && document.visibilityState !== "hidden") {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.getAttribute("data-delay");
        if (delay) entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((element) => observer.observe(element));
  } else {
    revealEls.forEach((element) => element.classList.add("is-in"));
  }
})();
