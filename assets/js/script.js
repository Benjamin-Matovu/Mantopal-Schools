// =========================================================
// Mantopal Schools — Vanilla JavaScript
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dismissible Announcement Bar
  const announcementBar = document.getElementById("announcementBar");
  const closeAnnouncement = document.getElementById("closeAnnouncement");
  if (closeAnnouncement && announcementBar) {
    closeAnnouncement.addEventListener("click", () => {
      announcementBar.style.display = "none";
    });
  }

  // 2. Sticky Header Scroll Shadow
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 12);
    }
  });

  // 3. Ergonomic Dropdowns (220ms hover grace timer + click-to-pin + Escape) & Mobile Drawer
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-trigger");
    let closeTimer = null;

    const openMenu = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      dropdowns.forEach((d) => {
        if (d !== dropdown) {
          d.classList.remove("is-open");
          const btn = d.querySelector(".dropdown-trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
      dropdown.classList.add("is-open");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
    };

    const scheduleClose = () => {
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        dropdown.classList.remove("is-open");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }, 220);
    };

    dropdown.addEventListener("mouseenter", () => {
      if (window.innerWidth > 720) openMenu();
    });

    dropdown.addEventListener("mouseleave", () => {
      if (window.innerWidth > 720) scheduleClose();
    });

    if (trigger) {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        if (dropdown.classList.contains("is-open")) {
          dropdown.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
        } else {
          openMenu();
        }
      });
    }
  });

  document.addEventListener("click", (e) => {
    if (mainNav && mainNav.contains(e.target)) return;
    dropdowns.forEach((d) => {
      d.classList.remove("is-open");
      const btn = d.querySelector(".dropdown-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    if (mainNav && hamburgerBtn && !hamburgerBtn.contains(e.target)) {
      mainNav.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdowns.forEach((d) => {
        d.classList.remove("is-open");
        const btn = d.querySelector(".dropdown-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  // Scroll-Reveal Animation (Mobbin-inspired blur-to-sharp entrance)
  const revealTargets = document.querySelectorAll(
    ".nursery-card, .club-card, .event-card, .quote-card, .gallery-card, .promise-item, .rhythm-box, .stage-panel, .houses-banner"
  );
  if ("IntersectionObserver" in window && revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => {
      el.classList.add("reveal-on-scroll");
      observer.observe(el);
    });
  }

  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");
  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 4. Nursery Daily Rhythm Tabs (nursery.html)
  const rhythmTabs = document.querySelectorAll(".rhythm-tab");
  const rhythmDetailTime = document.getElementById("rhythmDetailTime");
  const rhythmDetailTitle = document.getElementById("rhythmDetailTitle");
  const rhythmDetailActivity = document.getElementById("rhythmDetailActivity");
  const rhythmCareNote = document.getElementById("rhythmCareNote");

  rhythmTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      rhythmTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      if (rhythmDetailTime) rhythmDetailTime.textContent = tab.dataset.time || "";
      if (rhythmDetailTitle) rhythmDetailTitle.textContent = tab.dataset.title || "";
      if (rhythmDetailActivity) rhythmDetailActivity.textContent = tab.dataset.activity || "";
      if (rhythmCareNote) rhythmCareNote.textContent = tab.dataset.care || "";
    });
  });

  // 5. Primary Learning Stages Tabs (primary.html)
  const stagesData = {
    lower: {
      badge: "Primary 1 – Primary 3",
      title: "Building Fluent Readers & Curious Thinkers",
      desc: "We nurture a love for reading, solid numeracy foundations, neat handwriting, and hands-on science exploration in warm, encouraging classrooms.",
      highlights: [
        "Guided reading workshops & creative storytelling",
        "Practical math with place-value blocks, measuring, and mental math",
        "Nature walks, weather tracking, and simple science experiments",
        "Daily character education: kindness, honesty, and teamwork",
      ],
      projectTitle: "My Neighborhood & Nature Atlas",
      projectDesc: "Students map trees around campus, interview school helpers, and bind their own illustrated mini-atlas.",
      tag1: "Literacy + Science",
      tag2: "Term Showcase",
    },
    middle: {
      badge: "Primary 4 – Primary 5",
      title: "Deepening Inquiry & Creative Problem Solving",
      desc: "Learners connect classroom concepts to the real world through collaborative projects, structured writing, fractions, local history, and coding.",
      highlights: [
        "Multi-paragraph writing, book clubs, and oral presentations",
        "Fractions, decimals, geometry, and real-world problem solving",
        "ICT & block-coding fundamentals in the computer lab",
        "Inter-house quizzes, music ensembles, and sports",
      ],
      projectTitle: "Eco-Inventors Cardboard Challenge",
      projectDesc: "Teams design water filters and solar-powered model homes, testing and refining their prototypes together.",
      tag1: "STEM + Design",
      tag2: "Team Exhibition",
    },
    upper: {
      badge: "Primary 6 – Primary 7",
      title: "Confident Leaders Ready for Secondary School",
      desc: "Our senior primary students sharpen analytical thinking, exam readiness, public speaking, and servant leadership as role models for younger learners.",
      highlights: [
        "Focused academic coaching & study skills for national exams",
        "Debate club, persuasive essays, and science lab investigations",
        "Prefect & Nursery Reading Buddy leadership roles",
        "Career day, leadership camp, and graduation celebration",
      ],
      projectTitle: "Mantopal Young Leaders Summit",
      projectDesc: "Students research a community improvement idea, build a data-backed proposal, and present to parents and teachers.",
      tag1: "Leadership + Research",
      tag2: "Capstone Event",
    },
  };

  const stageTabs = document.querySelectorAll(".stage-tab");
  const stageBadge = document.getElementById("stageBadge");
  const stageTitle = document.getElementById("stageTitle");
  const stageDesc = document.getElementById("stageDesc");
  const stageHighlights = document.getElementById("stageHighlights");
  const projectTitle = document.getElementById("projectTitle");
  const projectDesc = document.getElementById("projectDesc");
  const projectTag1 = document.getElementById("projectTag1");
  const projectTag2 = document.getElementById("projectTag2");

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const data = stagesData[tab.dataset.stage];
      if (!data) return;

      stageTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      if (stageBadge) stageBadge.textContent = data.badge;
      if (stageTitle) stageTitle.textContent = data.title;
      if (stageDesc) stageDesc.textContent = data.desc;
      if (stageHighlights) {
        stageHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
      }
      if (projectTitle) projectTitle.textContent = data.projectTitle;
      if (projectDesc) projectDesc.textContent = data.projectDesc;
      if (projectTag1) projectTag1.textContent = data.tag1;
      if (projectTag2) projectTag2.textContent = data.tag2;
    });
  });

  // 6. Primary Clubs Filter & House Cheer (primary-clubs.html)
  const clubFilterBtns = document.querySelectorAll("[data-club-filter]");
  const clubCards = document.querySelectorAll(".club-card");

  clubFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.clubFilter;
      clubFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      clubCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  const redPointsEl = document.getElementById("redPoints");
  const greenPointsEl = document.getElementById("greenPoints");
  const redBar = document.getElementById("redBar");
  const greenBar = document.getElementById("greenBar");
  let redPoints = 440;
  let greenPoints = 455;
  const maxPoints = 650;

  document.querySelectorAll(".cheer-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.house === "red") {
        redPoints += 1;
        if (redPointsEl) redPointsEl.textContent = `${redPoints} pts`;
        if (redBar) redBar.style.width = `${Math.min(100, (redPoints / maxPoints) * 100)}%`;
      } else if (btn.dataset.house === "green") {
        greenPoints += 1;
        if (greenPointsEl) greenPointsEl.textContent = `${greenPoints} pts`;
        if (greenBar) greenBar.style.width = `${Math.min(100, (greenPoints / maxPoints) * 100)}%`;
      }
    });
  });

  // 7. Events Page Filter (events.html)
  const eventFilterBtns = document.querySelectorAll("[data-event-filter]");
  const eventCards = document.querySelectorAll(".event-card");

  eventFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.eventFilter;
      eventFilterBtns.forEach((b) => b.classList.remove("active", "active-blue", "active-green"));
      if (filter === "nursery") btn.classList.add("active-blue");
      else if (filter === "primary") btn.classList.add("active-green");
      else btn.classList.add("active");

      eventCards.forEach((card) => {
        const campus = card.dataset.campus;
        const show = filter === "all" || campus === filter || campus === "both";
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 8. Admissions Liquid Glass Toggle & Form (admissions.html)
  const campusToggle = document.getElementById("campusToggle");
  const toggleButtons = document.querySelectorAll(".toggle-btn");
  const childClassSelect = document.getElementById("childClass");
  const submitBtn = document.getElementById("admissionsSubmitBtn");
  const admissionsForm = document.getElementById("admissionsForm");
  const formCardContent = document.getElementById("admissionsFormContent");
  const formSuccess = document.getElementById("formSuccess");
  const successSummary = document.getElementById("successSummary");
  const formError = document.getElementById("formError");
  const resetFormBtn = document.getElementById("resetFormBtn");

  const classMap = {
    nursery: [
      "Little Stars Daycare (6 mos – 2 yrs)",
      "Baby Class (Ages 2–3)",
      "Middle Class (Ages 3–4)",
      "Top Class (Ages 4–5)",
    ],
    primary: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6", "Primary 7"],
  };

  let currentCampus = "nursery";
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("campus") === "primary") {
    currentCampus = "primary";
  }

  function applyCampusState(campus) {
    currentCampus = campus;
    if (campusToggle) {
      campusToggle.classList.toggle("is-nursery", campus === "nursery");
      campusToggle.classList.toggle("is-primary", campus === "primary");
    }
    toggleButtons.forEach((b) => {
      b.classList.toggle("is-active", b.dataset.campus === campus);
    });
    if (childClassSelect) {
      childClassSelect.innerHTML =
        '<option value="">Select class...</option>' +
        classMap[campus].map((opt) => `<option value="${opt}">${opt}</option>`).join("");
    }
    if (submitBtn) {
      submitBtn.classList.toggle("btn-blue", campus === "nursery");
      submitBtn.classList.toggle("btn-green", campus === "primary");
    }
  }

  if (campusToggle) {
    applyCampusState(currentCampus);

    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rect = campusToggle.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "liquid-click-ripple";
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        campusToggle.appendChild(ripple);
        setTimeout(() => ripple.remove(), 550);

        applyCampusState(btn.dataset.campus);
      });
    });
  }

  if (admissionsForm) {
    admissionsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("parentName").value.trim();
      const email = document.getElementById("parentEmail").value.trim();
      const level = childClassSelect ? childClassSelect.value : "";

      if (!name || !email || !level) {
        if (formError) {
          formError.textContent = "Please fill in your name, email address, and your child’s class.";
          formError.hidden = false;
        }
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (formError) {
          formError.textContent = "Please enter a valid email address.";
          formError.hidden = false;
        }
        return;
      }

      if (formError) formError.hidden = true;
      const campusLabel =
        currentCampus === "nursery" ? "Mantopal Daycare & Nursery" : "Mantopal Primary School";
      if (successSummary) {
        successSummary.innerHTML = `Thank you, <strong>${name}</strong>! We have received your inquiry for <strong>${campusLabel}</strong> (${level}) and will contact <strong>${email}</strong> within 1 school day.`;
      }
      if (formCardContent) formCardContent.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", () => {
      if (admissionsForm) admissionsForm.reset();
      if (formCardContent) formCardContent.hidden = false;
      if (formSuccess) formSuccess.hidden = true;
    });
  }
});

// =========================================================
// Mouse-Tracking 3D Tilt & Spotlight + Campus Highlight Reel
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const interactiveCards = document.querySelectorAll(
    ".portal-card, .gallery-card, .nursery-card, .club-card, .event-card, .quote-card"
  );

  interactiveCards.forEach((card) => {
    card.classList.add("mouse-card");

    card.addEventListener("mousemove", (e) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = ((y / rect.height) - 0.5) * -6;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // Campus Highlight Reel Mockup Player
  const reelSlides = document.querySelectorAll(".reel-slide");
  const reelPlayBtn = document.getElementById("reelPlayBtn");
  const reelNextBtn = document.getElementById("reelNextBtn");
  const reelPrevBtn = document.getElementById("reelPrevBtn");
  const reelProgress = document.getElementById("reelProgress");
  const reelCounter = document.getElementById("reelCounter");

  if (reelSlides.length > 0) {
    let idx = 0;
    let playing = true;
    let progress = 0;

    const showSlide = (nextIdx) => {
      idx = (nextIdx + reelSlides.length) % reelSlides.length;
      reelSlides.forEach((s, i) => s.classList.toggle("active", i === idx));
      if (reelCounter) reelCounter.textContent = `${idx + 1} / ${reelSlides.length}`;
      progress = 0;
      if (reelProgress) reelProgress.style.width = "0%";
    };

    setInterval(() => {
      if (!playing) return;
      progress += 5;
      if (reelProgress) reelProgress.style.width = `${progress}%`;
      if (progress >= 100) showSlide(idx + 1);
    }, 200);

    if (reelPlayBtn) {
      reelPlayBtn.addEventListener("click", () => {
        playing = !playing;
        reelPlayBtn.textContent = playing ? "Pause" : "Play";
      });
    }
    if (reelNextBtn) reelNextBtn.addEventListener("click", () => showSlide(idx + 1));
    if (reelPrevBtn) reelPrevBtn.addEventListener("click", () => showSlide(idx - 1));
  }
});

// =========================================================
// Dribbble-Inspired Magnetic Buttons & Rotating Hero Keyword
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  // Magnetic cursor pull on primary buttons
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  // Rotating Hero Keyword
  const heroRotator = document.getElementById("heroRotator");
  if (heroRotator) {
    const phrases = [
      { text: "Playful Daycare & Nursery", cls: "text-blue" },
      { text: "Confident Primary Learning", cls: "text-green" },
      { text: "Joyful Childhood Memories", cls: "text-red" },
    ];
    let pIdx = 0;

    setInterval(() => {
      heroRotator.classList.add("is-swapping");
      setTimeout(() => {
        pIdx = (pIdx + 1) % phrases.length;
        heroRotator.textContent = phrases[pIdx].text;
        heroRotator.className = `hero-rotator ${phrases[pIdx].cls}`;
      }, 260);
    }, 2800);
  }
});
