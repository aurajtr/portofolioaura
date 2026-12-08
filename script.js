const projects = [
  {
    number:"01", name:"Coudle", role:"iPadOS Developer", layout:"featured",
    description:"Long-distance couples often find themselves repeating the same activities during video calls, making it harder to keep their time together engaging.",
    detail:"We explored how shared creative experiences could make virtual dates more interactive, combining collaborative drawing with AI-generated music.",
    outcome:"Working in a team of six, I helped shape the product experience, develop the iPad interface, implement collaborative drawing, and integrate the image-to-music model.",
    tags:["Coudle","PencilKit","FaceTime","AI Music"],
    thinking:"Drawing gave couples a shared activity that could express something more personal than an ordinary conversation.",
    contribution:"Developed the iPad experience, implemented collaborative drawing, and integrated the image-to-music model.",
    approach:"Combined FaceTime, PencilKit, and AI-generated music into one personalized virtual-date experience."
  },
  {
    number:"02", name:"Habisin", role:"Frontend Developer",
    description:"People living in boarding houses often buy groceries but forget what ingredients they have, when they expire, or how to use them before they go bad.",
    outcome:"We interviewed 5–6 potential users and developed Habisin around their grocery habits, storage routines, and cooking challenges.",
    tags:["Habisin","User Research","SwiftUI","Food Waste"],
    thinking:"The team needed to help users understand what they already had and what should be used first.",
    contribution:"Contributed to translating the product concept into a functional frontend and implementing the core interface.",
    approach:"Combined camera input, manual entry, search, freshness indicators, and AI-powered recipe suggestions."
  },
  {
    number:"03", name:"PreVare", role:"iOS Developer",
    description:"Creating 3D and visual effects content often requires accurate camera movement and scene information that is difficult to reproduce manually.",
    outcome:"PreVare captures camera movement and virtual scene layouts, then prepares the data for use in Blender.",
    tags:["PreVare","ARKit","RealityKit","AVFoundation"],
    thinking:"The team explored how iPhone AR could help capture spatial information and support existing 3D workflows.",
    contribution:"Developed the iOS experience using ARKit, RealityKit, and AVFoundation, with a focus on camera tracking and spatial data.",
    approach:"Connected real-world camera movement with virtual scene layouts and a Blender-ready output."
  },
  {
    number:"04", name:"StandWise", role:"iOS Developer",
    description:"Many people spend long periods sitting or remain unaware of their daily standing habits, making it difficult to build more active routines.",
    outcome:"StandWise uses Apple Watch measurements to help users monitor standing activity and receive reminders throughout the day.",
    tags:["StandWise","HealthKit","SwiftUI","Apple Watch"],
    thinking:"Wearable activity data was explored as a way to turn everyday measurements into useful, timely feedback.",
    contribution:"Contributed to iOS development, HealthKit integration, and refinement of the overall experience.",
    approach:"Tracked standing activity and presented it through simple interfaces and reminders."
  },
  {
    number:"05", name:"When the Light Is Out", role:"Game Developer",
    description:"We wanted to create a survival-horror experience where tension came not only from the environment but also from the player's decisions.",
    outcome:"We developed a side-scrolling survival-horror game around the mechanic: Move, Stop, Survive.",
    tags:["Unity","Game Mechanics","Apple Jam","Testing"],
    thinking:"Every movement should feel important, making timing and restraint the core of the experience.",
    contribution:"Worked on Unity game development, implemented gameplay mechanics, and tested the central interaction.",
    approach:"Turned a simple movement rule into the main source of suspense."
  },
  {
    number:"06", name:"macOS Development", role:"Freelance macOS Developer",
    description:"Managing and exporting iPhone Messages and their attachments can be inconvenient, especially when users need organized records.",
    outcome:"I worked directly with the client to understand requirements, discuss workflows, and translate feedback into improvements.",
    tags:["Client Collaboration","SwiftUI","AppKit","SQLite","App Store"],
    thinking:"The app needed to make searching and exporting conversation data feel practical and accessible.",
    contribution:"Handled development with SwiftUI, AppKit, and SQLite while collaborating on product decisions and revisions.",
    approach:"Worked from product discussions through implementation and App Store submission."
  }
];

const projectList = document.querySelector("#project-list");

function imagePlaceholder(project, className="") {
  return `<label class="image-placeholder ${className}" for="project-upload-${project.number}">
    <input id="project-upload-${project.number}" type="file" accept="image/*" data-project="${project.number}">
    <span class="placeholder-icon" aria-hidden="true">+</span>
    <span class="placeholder-label mono">ADD PROJECT IMAGE</span>
    <img class="preview-image" alt="${project.name} project image preview">
  </label>`;
}

projects.forEach((project, index) => {
  if (index === 0) {
    projectList.insertAdjacentHTML("beforeend", `
      <article class="featured-project reveal" data-project-index="0" tabindex="0">
        <div class="featured-copy">
          <p class="role mono">${project.role}</p>
          <h3>${project.name}</h3>
          <p class="featured-description">${project.description}</p>
          <p class="featured-description">${project.detail}</p>
          <button class="project-open" type="button">Explore project ↗</button>
        </div>
        <div class="featured-image">
          ${imagePlaceholder(project)}
        </div>
      </article>
    `);
  } else if (index >= 1 && index <= 4) {
    if (index === 1) projectList.insertAdjacentHTML("beforeend", `<div class="project-grid"></div>`);
    const grid = projectList.querySelector(".project-grid");
    grid.insertAdjacentHTML("beforeend", `
      <article class="project-card reveal" data-project-index="${index}" tabindex="0" aria-label="Open ${project.name} project">
        <div class="project-card-inner">
          ${imagePlaceholder(project,"card-image").replace('ADD PROJECT IMAGE','IMAGE PREVIEW')}
          <div class="card-content">
            <div class="card-meta mono"><span>${project.role}</span></div>
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <div class="card-tags mono">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
          </div>
        </div>
      </article>
    `);
  } else {
    if (index === 5) projectList.insertAdjacentHTML("beforeend", `<div class="compact-list"></div>`);
    const compact = projectList.querySelector(".compact-list");
    compact.insertAdjacentHTML("beforeend", `
      <article class="compact-project reveal" data-project-index="${index}" tabindex="0" aria-label="Open ${project.name} project">
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <span class="compact-tag mono">${project.tags[0]}</span>
      </article>
    `);
  }
});

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
revealItems.forEach(item => observer.observe(item));

const progress = document.querySelector(".scroll-progress");
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY/max)*100 : 0}%`;
};
window.addEventListener("scroll", updateProgress,{passive:true});
updateProgress();

const navItems = document.querySelectorAll(".nav a");
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.toggle("active",link.dataset.section === entry.target.id));
    }
  });
},{rootMargin:"-35% 0px -55%",threshold:0});
document.querySelectorAll("main section[id]").forEach(section => navObserver.observe(section));

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",open?"true":"false");
});
navItems.forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
}));

function bindImageUpload(input) {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = event => {
      const preview = input.parentElement.querySelector(".preview-image");
      preview.src = event.target.result;
      preview.classList.add("visible");
      input.parentElement.querySelector(".placeholder-label").textContent = "IMAGE ADDED";
    };
    reader.readAsDataURL(file);
  });
}
document.querySelectorAll(".image-placeholder input").forEach(bindImageUpload);

const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalNumber = document.querySelector("#modal-number");
const modalRole = document.querySelector("#modal-role");
const modalOverview = document.querySelector("#modal-overview");
const modalDetails = document.querySelector("#modal-details");
const modalTags = document.querySelector("#modal-tags");

function openProject(index) {
  const project = projects[index];
  modalTitle.textContent = project.name;
  modalNumber.textContent = "";
  modalRole.textContent = project.role;
  modalOverview.textContent = `${project.description} ${project.outcome}`;
  modalDetails.innerHTML = `
    <div><dt>Research & thinking</dt><dd>${project.thinking}</dd></div>
    <div><dt>My contribution</dt><dd>${project.contribution}</dd></div>
    <div><dt>Development approach</dt><dd>${project.approach}</dd></div>
  `;
  modalTags.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join("");
  modal.showModal();
  document.body.classList.add("modal-open");
}

document.querySelectorAll("[data-project-index]").forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest(".image-placeholder")) return;
    openProject(Number(card.dataset.projectIndex));
  });
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(Number(card.dataset.projectIndex));
    }
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal.addEventListener("click", event => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});
