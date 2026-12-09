const projects = [
  {
    number: "01",
    name: "Coudle",
    role: "iPadOS Developer · Product & Team Coordination",
    category: "ios",
    image: "assets/coudle.png",
    link: "https://coudleapp.vercel.app",
    linkLabel: "Visit Website ↗",
    description:
      "Long-distance couples often fall into the same video-call routine, making virtual dates feel repetitive over time.",
    detail:
      "I built a shared iPad canvas where couples draw together in real time and turn their artwork into custom AI-generated music.",
    outcome:
      "I shaped the product flow, built the iPad interface, implemented collaborative drawing with PencilKit, and integrated the image-to-music model.",
    tags: ["SwiftUI", "PencilKit", "FaceTime SharePlay", "Image-to-Music AI"],
    thinking:
      "Drawing together gave couples a personal, low-pressure activity that felt far more expressive than just talking on camera.",
    contribution:
      "Built the iPad interface, implemented live collaborative drawing, and coordinated feature alignment across six people.",
    approach:
      "Combined FaceTime, PencilKit, and AI-generated audio into one responsive iPadOS experience."
  },
  {
    number: "02",
    name: "Habisin",
    role: "Frontend Developer · User Research",
    category: "ios",
    image: "assets/habisin-web.png",
    link: "https://apps.apple.com/id/app/habisin/id6805278415",
    linkLabel: "App Store ↗",
    description:
      "People living in boarding houses often buy groceries and forget what is in the fridge, when it expires, or what to cook before food spoils.",
    outcome:
      "I interviewed 5–6 target users about their grocery habits and built Habisin around fast inventory tracking and practical meal ideas.",
    tags: ["SwiftUI", "User Research", "Camera Input", "AI Recipe Suggestions"],
    thinking:
      "Users needed a two-second way to check what they already owned and what needed to be cooked first.",
    contribution:
      "Turned user research into a working SwiftUI frontend and built the core tracking screens.",
    approach:
      "Paired camera input, manual entry, freshness indicators, and AI-assisted recipe suggestions."
  },
  {
    number: "03",
    name: "PreVare",
    role: "iOS Developer",
    category: "ios",
    image: "assets/prevare-web.png",
    description:
      "3D and VFX artists often waste hours trying to recreate real-world camera movement and scene layouts manually on desktop.",
    outcome:
      "I built PreVare to capture iPhone camera motion and virtual scene markers, then export clean data ready for Blender.",
    tags: ["ARKit", "RealityKit", "AVFoundation", "Blender Export"],
    thinking:
      "I wanted to see how handheld iPhone AR tracking could speed up pre-visualization for indie 3D workflows.",
    contribution:
      "Built the iOS app with ARKit, RealityKit, and AVFoundation, focusing on camera tracking and spatial export.",
    approach:
      "Linked real-world camera movement with virtual scene coordinates to produce Blender-ready output."
  },
  {
    number: "04",
    name: "When the Light Is Out",
    role: "Game Developer",
    category: "game",
    image: "assets/whenthelightisout-web.png",
    description:
      "A side-scrolling survival-horror game built around one strict rule: Move, Stop, Survive.",
    outcome:
      "Created for Apple Jam, I designed the tension around timing and restraint instead of cheap jump scares.",
    tags: ["Unity", "C# Gameplay", "Apple Jam", "Playtesting"],
    thinking:
      "Making every step a deliberate risk turned a minimal control scheme into the main source of suspense.",
    contribution:
      "Built the core gameplay mechanics in Unity and tuned pacing through repeated playtesting.",
    approach:
      "Designed movement and detection rules around clear visual and audio cues."
  },
  {
    number: "05",
    name: "Emora",
    role: "Full-Stack Developer",
    category: "ios",
    image: "assets/emora-web.png",
    link: "https://apps.apple.com/id/app/emora-daily/id6782856602",
    linkLabel: "App Store ↗",
    description:
      "An iOS app built to support emotional reflection and mindful daily check-ins through a calm, approachable interface.",
    outcome:
      "I handled end-to-end full-stack development — from the SwiftUI interface to the backend data flow and persistence.",
    tags: ["SwiftUI", "Backend Integration", "Daily Check-In", "Full-Stack iOS"],
    thinking:
      "Keeping the daily check-in lightweight made users more likely to come back without feeling overwhelmed.",
    contribution:
      "Built the app full-stack, connecting the SwiftUI interface with backend logic, data storage, and core check-in flows.",
    approach:
      "Focused on clean visual hierarchy, reliable data sync, and fast daily entry."
  },
  {
    number: "06",
    name: "macOS Development",
    role: "Freelance macOS Developer",
    category: "macos",
    isPrivate: true,
    description:
      "Searching, organizing, and exporting iPhone Messages and attachments is painful when users need clean archival records on Mac.",
    outcome:
      "I partnered directly with an Australia-based client from initial scope through revisions and App Store release.",
    tags: ["SwiftUI", "AppKit", "SQLite", "App Store Release"],
    thinking:
      "The app had to handle large message databases reliably while keeping search and export effortless.",
    contribution:
      "Built the app with SwiftUI, AppKit, and SQLite while managing scope, timelines, and client feedback.",
    approach:
      "Shipped iterative builds from early prototypes to a production App Store release."
  }
];

const uploadedImages = {};
const projectList = document.querySelector("#project-list");
const filterButtons = document.querySelectorAll(".filter-pill");
let currentFilter = "all";
let currentModalProjectNumber = null;
let lastFocusedElement = null;

function imagePlaceholder(project, className = "", label = "Add project image") {
  const existingSrc = uploadedImages[project.number];
  const visibleClass = existingSrc ? "visible" : "";
  const labelText = existingSrc ? "Change image" : label;
  const srcAttr = existingSrc ? `src="${existingSrc}"` : "";

  return `<label class="image-placeholder ${className}" for="project-upload-${project.number}">
    <input id="project-upload-${project.number}" type="file" accept="image/*" data-project="${project.number}">
    <span class="placeholder-icon" aria-hidden="true">+</span>
    <span class="placeholder-label">${labelText}</span>
    <img class="preview-image ${visibleClass}" ${srcAttr} alt="${project.name} project image preview">
  </label>`;
}

function renderProjectMedia(project, isFeatured = false) {
  if (project.images && project.images.length >= 2) {
    return `
      <div class="double-image-anim ${isFeatured ? "featured-media-box" : "card-media-box"}" data-active="0">
        <img class="double-img double-img-0 active" src="${project.images[0]}" alt="${project.name} view 1" loading="lazy">
        <img class="double-img double-img-1" src="${project.images[1]}" alt="${project.name} view 2" loading="lazy">
        <div class="double-controls" aria-label="Switch preview image">
          <button type="button" class="double-dot active" data-idx="0" aria-label="Show image 1">1</button>
          <button type="button" class="double-dot" data-idx="1" aria-label="Show image 2">2</button>
        </div>
      </div>
    `;
  }

  if (project.image) {
    return `
      <div class="project-media-box ${isFeatured ? "featured-media-box" : "card-media-box"}">
        <img src="${project.image}" alt="${project.name} preview" loading="${isFeatured ? "eager" : "lazy"}">
      </div>
    `;
  }

  if (project.isPrivate) {
    return `
      <div class="private-media-box ${isFeatured ? "featured-media-box" : "card-media-box"}">
        <div class="private-window">
          <div class="private-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="private-body">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2.5" stroke="currentColor" stroke-width="1.8"/>
              <path d="M8 11V7.5a4 4 0 0 1 8 0V11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
            <strong>Client Privacy</strong>
            <span>macOS App · App Store Release</span>
          </div>
        </div>
      </div>
    `;
  }

  return imagePlaceholder(project, isFeatured ? "" : "card-image", isFeatured ? "Add project image" : "Add image");
}

function initDoubleImageAnimations(root = document) {
  root.querySelectorAll(".double-image-anim").forEach(box => {
    const imgs = box.querySelectorAll(".double-img");
    const dots = box.querySelectorAll(".double-dot");
    let current = 0;
    let timer = null;

    const setActive = idx => {
      current = idx % imgs.length;
      imgs.forEach((img, i) => img.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    };

    const startAuto = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (timer) clearInterval(timer);
      timer = setInterval(() => setActive((current + 1) % imgs.length), 3200);
    };

    dots.forEach(dot => {
      dot.addEventListener("click", event => {
        event.stopPropagation();
        setActive(Number(dot.dataset.idx));
        startAuto();
      });
    });

    box.addEventListener("mouseenter", () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    });
    box.addEventListener("mouseleave", startAuto);
    startAuto();
  });
}

function renderProjects(filter = "all") {
  currentFilter = filter;
  const filtered = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  projectList.innerHTML = "";

  const gridItems = [];
  const compactItems = [];

  filtered.forEach(project => {
    const originalIndex = projects.indexOf(project);

    if (originalIndex === 0 && filter === "all") {
      projectList.insertAdjacentHTML("beforeend", `
        <article class="featured-project project-enter" style="--stagger: 0ms" data-project-index="${originalIndex}" tabindex="0" aria-label="Open ${project.name} project details">
          <div class="featured-copy">
            <p class="role mono">${project.role}</p>
            <h3>${project.name}</h3>
            <p class="featured-description">${project.description}</p>
            <p class="featured-description">${project.detail}</p>
            <div class="featured-actions">
              <button class="project-open" type="button">Explore project ↗</button>
              ${project.link ? `<a class="project-ext-link" href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkLabel}</a>` : ""}
            </div>
          </div>
          <div class="featured-image">
            ${renderProjectMedia(project, true)}
          </div>
        </article>
      `);
    } else if (originalIndex >= 1 && originalIndex <= 4 || filter !== "all") {
      gridItems.push({ project, originalIndex });
    } else {
      compactItems.push({ project, originalIndex });
    }
  });

  if (gridItems.length > 0) {
    const grid = document.createElement("div");
    grid.className = "project-grid";

    gridItems.forEach(({ project, originalIndex }, cardIdx) => {
      grid.insertAdjacentHTML("beforeend", `
        <article class="project-card project-enter" style="--stagger: ${cardIdx * 70}ms" data-project-index="${originalIndex}" tabindex="0" aria-label="Open ${project.name} project details">
          <div class="project-card-inner">
            ${renderProjectMedia(project, false)}
            <div class="card-content">
              <div class="card-meta mono"><span>${project.role}</span></div>
              <h3>${project.name}</h3>
              <p>${project.description}</p>
              <div class="card-tags mono">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
              ${project.link ? `<a class="card-ext-link" href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkLabel}</a>` : ""}
            </div>
          </div>
        </article>
      `);
    });

    projectList.appendChild(grid);
  }

  if (compactItems.length > 0) {
    const compact = document.createElement("div");
    compact.className = "compact-list";

    compactItems.forEach(({ project, originalIndex }) => {
      compact.insertAdjacentHTML("beforeend", `
        <article class="compact-project reveal visible" data-project-index="${originalIndex}" tabindex="0" aria-label="Open ${project.name} project details">
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <span class="compact-tag mono">${project.tags[0]}</span>
        </article>
      `);
    });

    projectList.appendChild(compact);
  }

  projectList.querySelectorAll(".image-placeholder input").forEach(bindImageUpload);
  initDoubleImageAnimations(projectList);
  bindProjectCardEvents();
}

function bindImageUpload(input) {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      const dataUrl = event.target.result;
      const projectNumber = input.dataset.project;

      if (projectNumber) {
        uploadedImages[projectNumber] = dataUrl;
        syncProjectPreviews(projectNumber, dataUrl);
      } else {
        const preview = input.parentElement.querySelector(".preview-image");
        preview.src = dataUrl;
        preview.classList.add("visible");
        input.parentElement.querySelector(".placeholder-label").textContent = "PHOTO ADDED";
      }
    };
    reader.readAsDataURL(file);
  });
}

function syncProjectPreviews(projectNumber, dataUrl) {
  document.querySelectorAll(`.image-placeholder input[data-project="${projectNumber}"]`).forEach(inp => {
    const container = inp.parentElement;
    const preview = container.querySelector(".preview-image");
    preview.src = dataUrl;
    preview.classList.add("visible");
    container.querySelector(".placeholder-label").textContent = "CHANGE IMAGE";
  });

  if (currentModalProjectNumber === projectNumber) {
    const modalPreview = document.querySelector(".modal-placeholder .preview-image");
    modalPreview.src = dataUrl;
    modalPreview.classList.add("visible");
    document.querySelector(".modal-placeholder .placeholder-label").textContent = "CHANGE IMAGE";
  }
}

function bindProjectCardEvents() {
  projectList.querySelectorAll("[data-project-index]").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest(".image-placeholder, .double-controls")) return;
      lastFocusedElement = card;
      openProject(Number(card.dataset.projectIndex));
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        if (event.target.closest(".image-placeholder, .double-controls")) return;
        event.preventDefault();
        lastFocusedElement = card;
        openProject(Number(card.dataset.projectIndex));
      }
    });
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const nextFilter = button.dataset.filter;
    if (nextFilter === currentFilter) return;

    filterButtons.forEach(btn => {
      const active = btn === button;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderProjects(nextFilter);
  });
});

// Initial render and portrait upload binding
renderProjects("all");
const portraitInput = document.querySelector("#portrait-upload");
if (portraitInput) bindImageUpload(portraitInput);

// Reveal on scroll
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Scroll progress
const progress = document.querySelector(".scroll-progress");
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Active nav link
const navItems = document.querySelectorAll(".nav a");
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => link.classList.toggle("active", link.dataset.section === entry.target.id));
        }
      });
    },
    { rootMargin: "-35% 0px -55%", threshold: 0 }
  );
  document.querySelectorAll("main section[id]").forEach(section => navObserver.observe(section));
}

// Mobile menu
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open ? "true" : "false");
});
navItems.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Project Modal
const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalRole = document.querySelector("#modal-role");
const modalOverview = document.querySelector("#modal-overview");
const modalDetails = document.querySelector("#modal-details");
const modalTags = document.querySelector("#modal-tags");
const modalUpload = document.querySelector("#modal-upload");
const modalPreview = document.querySelector(".modal-placeholder .preview-image");
const modalUploadLabel = document.querySelector(".modal-placeholder .placeholder-label");

modalUpload.addEventListener("change", () => {
  const file = modalUpload.files[0];
  if (!file || !currentModalProjectNumber) return;

  const reader = new FileReader();
  reader.onload = event => {
    const dataUrl = event.target.result;
    uploadedImages[currentModalProjectNumber] = dataUrl;
    syncProjectPreviews(currentModalProjectNumber, dataUrl);
  };
  reader.readAsDataURL(file);
});

function openProject(index) {
  const project = projects[index];
  if (!project) return;

  currentModalProjectNumber = project.number;
  modalTitle.textContent = project.name;
  modalRole.textContent = project.role;
  modalOverview.textContent = `${project.description} ${project.outcome}`;
  modalDetails.innerHTML = `
    <div><dt>Problem &amp; thinking</dt><dd>${project.thinking}</dd></div>
    <div><dt>My contribution</dt><dd>${project.contribution}</dd></div>
    <div><dt>Development approach</dt><dd>${project.approach}</dd></div>
  `;
  modalTags.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join("");
  const existingModalLink = modalTags.parentElement.querySelector(".modal-ext-link");
  if (existingModalLink) existingModalLink.remove();
  if (project.link) {
    modalTags.insertAdjacentHTML("afterend", `<a class="modal-ext-link" href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkLabel}</a>`);
  }

  const modalMediaWrap = document.querySelector(".modal-grid");
  const existingMedia = modalMediaWrap.querySelector(".modal-static-media");
  if (existingMedia) existingMedia.remove();
  const modalPlaceholderEl = modalMediaWrap.querySelector(".modal-placeholder");

  if (project.images || project.image || project.isPrivate) {
    modalPlaceholderEl.style.display = "none";
    const mediaHtml = renderProjectMedia(project, true).replace("featured-media-box", "modal-static-media");
    modalMediaWrap.insertAdjacentHTML("beforeend", mediaHtml);
    initDoubleImageAnimations(modalMediaWrap);
  } else {
    modalPlaceholderEl.style.display = "";
    const existingSrc = uploadedImages[project.number];
    if (existingSrc) {
      modalPreview.src = existingSrc;
      modalPreview.classList.add("visible");
      modalUploadLabel.textContent = "CHANGE IMAGE";
    } else {
      modalPreview.removeAttribute("src");
      modalPreview.classList.remove("visible");
      modalUploadLabel.textContent = "ADD PROJECT IMAGE";
    }
  }

  modal.showModal();
  document.body.classList.add("modal-open");
}

document.querySelector(".modal-close").addEventListener("click", () => modal.close());

modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  currentModalProjectNumber = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
});

modal.addEventListener("click", event => {
  const rect = modal.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    modal.close();
  }
});

// Animated hero specialization rotator
const kickerRotator = document.querySelector("#kicker-rotator");
if (kickerRotator && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const specializations = [
    "iOS & macOS Developer",
    "Team Alignment & Delivery",
    "3× App Store Shipped",
    "Swift & SwiftUI"
  ];
  let specIndex = 0;
  setInterval(() => {
    kickerRotator.classList.add("switching");
    setTimeout(() => {
      specIndex = (specIndex + 1) % specializations.length;
      kickerRotator.textContent = specializations[specIndex];
      kickerRotator.classList.remove("switching");
    }, 280);
  }, 2800);
}

// Scroll-linked parallax for hero shapes
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroShapes = [
  { el: document.querySelector(".shape-pink"), speed: 0.16, baseRotate: 18 },
  { el: document.querySelector(".shape-lavender"), speed: -0.1, baseRotate: -12 },
  { el: document.querySelector(".shape-yellow"), speed: 0.2, baseRotate: 0 }
].filter(item => item.el);

if (heroShapes.length > 0 && !prefersReducedMotion) {
  let ticking = false;
  const updateParallax = () => {
    const y = Math.min(window.scrollY, 900);
    heroShapes.forEach(({ el, speed, baseRotate }) => {
      const offset = y * speed;
      el.style.transform = `translate3d(0, ${offset}px, 0) rotate(${baseRotate}deg)`;
    });
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
}

// Copy email
const copyEmailBtn = document.querySelector("#copy-email-btn");
if (copyEmailBtn) {
  let resetTimer = null;
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
    } catch {
      copyEmailBtn.textContent = email;
    }
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyEmailBtn.textContent = "Copy email";
    }, 2000);
  });
}
