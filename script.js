const certificates = [
  {
    name: "Responsive Web Design Developer Certification",
    organization: "freeCodeCamp",
    date: "Nov 17, 2026",
    category: "web",
    categoryLabel: "Web & Tools",
    file: "assets/certificates/freecodecamp-responsive-web-design.pdf",
  },
  {
    name: "Programming in C",
    organization: "Infosys Springboard",
    date: "May 18, 2026",
    category: "programming",
    categoryLabel: "Programming",
    file: "assets/certificates/infosys-programming-in-c.pdf",
  },
  {
    name: "Basics of Python",
    organization: "Infosys Springboard",
    date: "Oct 11, 2026",
    category: "programming",
    categoryLabel: "Programming",
    file: "assets/certificates/infosys-basics-of-python.pdf",
  },
  {
    name: "Excel",
    organization: "Infosys Springboard",
    date: "Dec 26, 2025",
    category: "web",
    categoryLabel: "Web & Analytics",
    file: "assets/certificates/infosys-excel.pdf",
  },
  {
    name: "Generative - AI for All",
    organization: "Infosys Springboard",
    date: "May 16, 2026",
    category: "ai",
    categoryLabel: "AI & GenAI",
    file: "assets/certificates/infosys-generative-ai-for-all.pdf",
  },
  {
    name: "Generative models for developers",
    organization: "Infosys Springboard",
    date: "Oct 14, 2026",
    category: "ai",
    categoryLabel: "AI & GenAI",
    file: "assets/certificates/infosys-generative-models-for-developers.pdf",
  },
  {
    name: "Introduction to OpenAI GPT Models",
    organization: "Infosys Springboard",
    date: "Oct 14, 2026",
    category: "ai",
    categoryLabel: "AI & GenAI",
    file: "assets/certificates/infosys-introduction-to-openai-gpt-models.pdf",
  },
  {
    name: "OpenAI GPT-3 for developers",
    organization: "Infosys Springboard",
    date: "Oct 14, 2026",
    category: "ai",
    categoryLabel: "AI & GenAI",
    file: "assets/certificates/infosys-gpt-3-for-developers.pdf",
  },
  {
    name: "Introduction to GitHub Copilot",
    organization: "Microsoft Learn",
    date: "Nov 17, 2026",
    category: "web",
    categoryLabel: "Web & Tools",
    file: "assets/certificates/microsoft-introduction-to-github-copilot.pdf",
  },
  {
    name: "GenAI Powered Data Analytics Job Simulation",
    organization: "Tata Group – Forage",
    date: "Nov 18, 2026",
    category: "ai",
    categoryLabel: "AI & GenAI",
    file: "assets/certificates/tata-forage.pdf",
  },
];

// Render certificate cards safely without raw innerHTML interpolation
const certificateGrid = document.getElementById("certgrid");
const filterButtons = document.querySelectorAll("[data-cert-filter]");

// Load the PDF renderer only when a certificate preview is needed.
const pdfCdn = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/";
let certificatePdfLibrary;
function getCertificatePdfLibrary() {
  if (!certificatePdfLibrary) {
    certificatePdfLibrary = import(pdfCdn + "build/pdf.mjs").then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = pdfCdn + "build/pdf.worker.min.mjs";
      return pdfjs;
    }).catch((error) => {
      certificatePdfLibrary = undefined;
      throw error;
    });
  }
  return certificatePdfLibrary;
}

const certificateThumbnails = new Map();
async function renderCertificateImage(file, maxWidth) {
  const pdfjs = await getCertificatePdfLibrary();
  const task = pdfjs.getDocument({
    url: new URL(file, document.baseURI).href,
    isEvalSupported: false,
    cMapUrl: pdfCdn + "cmaps/",
    cMapPacked: true,
    standardFontDataUrl: pdfCdn + "standard_fonts/"
  });
  try {
    const pdf = await task.promise;
    const page = await pdf.getPage(1);
    const original = page.getViewport({ scale: 1 });
    const scale = Math.min(maxWidth / original.width, maxWidth * 1.5 / original.height);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    const preview = canvas.toDataURL("image/png");
    canvas.width = canvas.height = 0;
    return preview;
  } finally {
    await task.destroy().catch(() => {});
  }
}

let previewQueue = Promise.resolve();
function queueCertificateThumbnail(file) {
  if (!certificateThumbnails.has(file)) {
    const work = previewQueue.then(() => renderCertificateImage(file, 640));
    previewQueue = work.catch(() => {});
    certificateThumbnails.set(file, work);
    work.catch(() => certificateThumbnails.delete(file));
  }
  return certificateThumbnails.get(file);
}

function loadCertificateThumbnail(button) {
  if (button.dataset.previewStarted) return;
  button.dataset.previewStarted = "true";
  const image = button.querySelector("img");
  const placeholder = button.querySelector("[data-preview-placeholder]");
  queueCertificateThumbnail(button.dataset.certificateFile).then((src) => {
    image.src = src;
    image.hidden = false;
    placeholder.hidden = true;
  }).catch(() => {
    placeholder.textContent = "Preview unavailable · Click to open PDF";
  });
}

const certificateObserver = typeof IntersectionObserver === "function"
  ? new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          certificateObserver.unobserve(target);
          loadCertificateThumbnail(target);
        }
      });
    }, { rootMargin: "100px 0px" })
  : null;

// Native dialog keeps the enlarged preview above the sliding-page interface.
const certificateDialog = document.createElement("dialog");
certificateDialog.className = "fixed inset-0 m-auto max-h-[92dvh] w-[94vw] max-w-5xl overflow-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl backdrop:bg-slate-950/75 sm:p-6";
certificateDialog.setAttribute("aria-labelledby", "certificateDialogTitle");
certificateDialog.innerHTML = `
  <div class="flex flex-wrap items-center justify-between gap-3">
    <h2 id="certificateDialogTitle" class="font-editorial text-xl font-semibold"></h2>
    <button type="button" data-certificate-close class="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-accent-50 focus-visible:ring-2 focus-visible:ring-accent-600" aria-label="Close certificate preview">Close ✕</button>
  </div>
  <div class="mt-4 flex min-h-40 items-center justify-center rounded-xl bg-slate-50 p-2">
    <p data-certificate-status role="status" class="text-sm text-slate-500">Loading certificate…</p>
    <img data-certificate-enlarged hidden class="mx-auto max-h-[68dvh] max-w-full rounded-md object-contain" alt="">
  </div>
  <div class="mt-4 flex flex-wrap items-center justify-end gap-3">
    <a data-certificate-original target="_blank" rel="noopener noreferrer" class="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-accent-50">Open full PDF ↗</a>
    <a data-certificate-download download class="rounded-lg bg-accent-600 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-700">Download ↓</a>
  </div>`;
document.body.appendChild(certificateDialog);
let certificatePreviewVersion = 0;
let certificatePreviewTrigger;
certificateDialog.querySelector("[data-certificate-close]").addEventListener("click", () => certificateDialog.close());
certificateDialog.addEventListener("click", (event) => {
  if (event.target !== certificateDialog) return;
  const rect = certificateDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) certificateDialog.close();
});
certificateDialog.addEventListener("close", () => {
  certificatePreviewVersion++;
  if (certificatePreviewTrigger?.isConnected) certificatePreviewTrigger.focus();
});

async function openCertificatePreview(name, file, trigger) {
  if (typeof certificateDialog.showModal !== "function") {
    window.open(file, "_blank", "noopener,noreferrer");
    return;
  }
  const version = ++certificatePreviewVersion;
  certificatePreviewTrigger = trigger;
  const image = certificateDialog.querySelector("[data-certificate-enlarged]");
  const status = certificateDialog.querySelector("[data-certificate-status]");
  certificateDialog.querySelector("#certificateDialogTitle").textContent = name;
  certificateDialog.querySelector("[data-certificate-original]").href = file;
  certificateDialog.querySelector("[data-certificate-download]").href = file;
  image.hidden = true;
  image.removeAttribute("src");
  image.alt = name + " — certificate preview";
  status.hidden = false;
  status.textContent = "Loading certificate…";
  if (!certificateDialog.open) certificateDialog.showModal();
  try {
    const src = await renderCertificateImage(file, 1800);
    if (!certificateDialog.open || version !== certificatePreviewVersion) return;
    image.src = src;
    image.hidden = false;
    status.hidden = true;
  } catch {
    if (!certificateDialog.open || version !== certificatePreviewVersion) return;
    status.textContent = "Preview unavailable. Use Open full PDF or Download below.";
  }
}

function createCertificateCard({ name, organization, date, categoryLabel, file }) {
  const card = document.createElement("article");
  card.className =
    "flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-md";

  const top = document.createElement("div");

  const badgeRow = document.createElement("div");
  badgeRow.className = "flex items-center justify-between gap-2";

  const org = document.createElement("small");
  org.className = "text-[11px] font-bold tracking-wider text-accent-600";
  org.textContent = organization;

  const badge = document.createElement("span");
  badge.className =
    "rounded-full bg-accent-50 px-2.5 py-0.5 text-[10px] font-semibold text-accent-700";
  badge.textContent = categoryLabel;

  badgeRow.append(org, badge);

  const title = document.createElement("h3");
  title.className = "mt-3 font-editorial text-lg font-semibold leading-snug text-slate-900";
  title.textContent = name;

  const time = document.createElement("time");
  time.className = "mt-2 block text-xs text-slate-500";
  time.textContent = date;

  top.append(badgeRow, title, time);

  const preview = document.createElement("button");
  preview.type = "button";
  preview.className = "relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2 transition hover:border-accent-300 focus-visible:ring-2 focus-visible:ring-accent-600";
  preview.setAttribute("aria-label", "Enlarge " + name);
  preview.dataset.certificateFile = file;
  const image = document.createElement("img");
  image.className = "h-full w-full object-contain";
  image.hidden = true;
  image.alt = name + " — certificate";
  const placeholder = document.createElement("span");
  placeholder.dataset.previewPlaceholder = "true";
  placeholder.className = "px-3 text-center text-xs text-slate-500";
  placeholder.textContent = "Loading certificate preview…";
  const zoom = document.createElement("span");
  zoom.className = "absolute bottom-2 right-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-lg font-semibold leading-none text-accent-700 shadow-sm";
  zoom.textContent = "+";
  zoom.setAttribute("aria-hidden", "true");
  preview.append(image, placeholder, zoom);
  preview.addEventListener("click", () => openCertificatePreview(name, file, preview));
  if (certificateObserver) certificateObserver.observe(preview);
  else loadCertificateThumbnail(preview);

  const linkWrap = document.createElement("div");
  linkWrap.className = "mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5";
  const enlarge = document.createElement("button");
  enlarge.type = "button";
  enlarge.className = "rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-accent-700 hover:bg-accent-50";
  enlarge.textContent = "+ Enlarge";
  enlarge.addEventListener("click", () => openCertificatePreview(name, file, enlarge));

  const link = document.createElement("a");
  link.href = file;
  link.download = "";
  link.className = "inline-flex items-center rounded-lg bg-accent-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-accent-700";
  link.textContent = "Download ↓";
  link.setAttribute("aria-label", "Download " + name + " PDF");

  linkWrap.append(enlarge, link);
  card.append(preview, top, linkWrap);
  return card;
}

function renderCertificates(filterKey = "all") {
  if (!certificateGrid) return;
  if (certificateObserver) certificateObserver.disconnect();
  certificateGrid.replaceChildren();

  const visibleCertificates =
    filterKey === "all"
      ? certificates
      : certificates.filter((item) => item.category === filterKey);

  visibleCertificates.forEach((item) => {
    certificateGrid.appendChild(createCertificateCard(item));
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.getAttribute("data-cert-filter") || "all";

    filterButtons.forEach((other) => {
      const isSelected = other === btn;
      other.setAttribute("aria-pressed", String(isSelected));
      other.classList.toggle("bg-accent-600", isSelected);
      other.classList.toggle("text-white", isSelected);
      other.classList.toggle("shadow-xs", isSelected);

      other.classList.toggle("border", !isSelected);
      other.classList.toggle("border-slate-200", !isSelected);
      other.classList.toggle("bg-white", !isSelected);
      other.classList.toggle("text-slate-700", !isSelected);
    });

    renderCertificates(selected);
    requestAnimationFrame(syncViewportHeight);
  });
});

renderCertificates("all");

// Mobile Navigation Drawer
const menuButton = document.getElementById("menu");
const navigation = document.getElementById("nav");
const menuIconOpen = document.getElementById("menuIconOpen");
const menuIconClose = document.getElementById("menuIconClose");

function setMobileMenu(open) {
  if (!navigation || !menuButton) return;
  navigation.classList.toggle("hidden", !open);
  navigation.classList.toggle("flex", open);
  menuButton.setAttribute("aria-expanded", String(open));

  if (menuIconOpen && menuIconClose) {
    menuIconOpen.classList.toggle("hidden", open);
    menuIconClose.classList.toggle("hidden", !open);
  }
}

function closeMobileMenu() {
  setMobileMenu(false);
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isExpanded);
  });

  document.addEventListener("click", (event) => {
    if (window.innerWidth >= 768) return;
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
}

// Left-to-Right Horizontal Page Slide Controller
const slidesViewport = document.getElementById("slidesViewport");
const slidesTrack = document.getElementById("slidesTrack");
const slidePanels = Array.from(document.querySelectorAll(".slide-panel"));
const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");
const slideDotsWrap = document.getElementById("slideDots");
const slideCounter = document.getElementById("slideCounter");
const slideTriggerLinks = document.querySelectorAll("[data-slide-target]");
const navLinks = document.querySelectorAll("#nav a[data-slide-target]");

let currentSlideIndex = 0;

function syncViewportHeight() {
  if (!slidesViewport || !slidePanels[currentSlideIndex]) return;
  const activeHeight = slidePanels[currentSlideIndex].offsetHeight;
  slidesViewport.style.height = `${activeHeight}px`;
}

function resolveSlideIndex(targetId) {
  if (!targetId) return 0;
  const cleanId = targetId.replace(/^#/, "");
  if (cleanId === "activities") {
    return slidePanels.findIndex((panel) => panel.id === "about");
  }
  const index = slidePanels.findIndex((panel) => panel.id === cleanId);
  return index >= 0 ? index : 0;
}

function buildSlideDots() {
  if (!slideDotsWrap) return;
  slideDotsWrap.replaceChildren();

  slidePanels.forEach((panel, index) => {
    const label = panel.getAttribute("data-slide-label") || `Slide ${index + 1}`;
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to ${label}`);
    dot.setAttribute("data-dot-index", String(index));
    dot.className =
      "h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-500";
    dot.addEventListener("click", () => goToSlide(index, { updateHash: true, scrollTop: true }));
    slideDotsWrap.appendChild(dot);
  });
}

function updateSlideUI() {
  if (slidesTrack) {
    slidesTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
  }

  slidePanels.forEach((panel, index) => {
    const isActive = index === currentSlideIndex;
    panel.setAttribute("aria-hidden", String(!isActive));
    panel.inert = !isActive;
  });

  if (prevButton) prevButton.disabled = currentSlideIndex === 0;
  if (nextButton) nextButton.disabled = currentSlideIndex === slidePanels.length - 1;

  if (slideCounter) {
    slideCounter.textContent = `${currentSlideIndex + 1} / ${slidePanels.length}`;
  }

  const activeId = slidePanels[currentSlideIndex]?.id || "home";

  navLinks.forEach((link) => {
    const target = link.getAttribute("data-slide-target");
    const isCurrent = target === activeId;
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (slideDotsWrap) {
    slideDotsWrap.querySelectorAll("button").forEach((dot, index) => {
      const isActive = index === currentSlideIndex;
      dot.setAttribute("aria-selected", String(isActive));
      dot.classList.toggle("w-7", isActive);
      dot.classList.toggle("bg-accent-600", isActive);
      dot.classList.toggle("w-2.5", !isActive);
      dot.classList.toggle("bg-slate-300", !isActive);
      dot.classList.toggle("hover:bg-accent-300", !isActive);
    });
  }

  syncViewportHeight();
}

function goToSlide(index, { updateHash = true, scrollTop = true } = {}) {
  const bounded = Math.max(0, Math.min(index, slidePanels.length - 1));
  currentSlideIndex = bounded;
  updateSlideUI();

  const targetId = slidePanels[bounded]?.id;
  if (updateHash && targetId && window.location.hash !== `#${targetId}`) {
    history.pushState(null, "", `#${targetId}`);
  }

  if (scrollTop) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
}

slideTriggerLinks.forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    const target = trigger.getAttribute("data-slide-target");
    if (!target) return;
    event.preventDefault();
    closeMobileMenu();
    goToSlide(resolveSlideIndex(target), { updateHash: true, scrollTop: true });
  });
});

if (prevButton) {
  prevButton.addEventListener("click", () => {
    goToSlide(currentSlideIndex - 1, { updateHash: true, scrollTop: true });
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    goToSlide(currentSlideIndex + 1, { updateHash: true, scrollTop: true });
  });
}

document.addEventListener("keydown", (event) => {
  if (certificateDialog.open) return;
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  if (event.key === "ArrowRight") {
    goToSlide(currentSlideIndex + 1, { updateHash: true, scrollTop: true });
  } else if (event.key === "ArrowLeft") {
    goToSlide(currentSlideIndex - 1, { updateHash: true, scrollTop: true });
  }
});

// Touch swipe support on mobile devices
let touchStartX = 0;
let touchStartY = 0;

if (slidesViewport) {
  slidesViewport.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  slidesViewport.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches.length !== 1) return;
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;

      if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
        if (deltaX < 0) {
          goToSlide(currentSlideIndex + 1, { updateHash: true, scrollTop: true });
        } else {
          goToSlide(currentSlideIndex - 1, { updateHash: true, scrollTop: true });
        }
      }
    },
    { passive: true }
  );
}

// Keep viewport height synced on resize and dynamic layout changes
if ("ResizeObserver" in window) {
  const resizeObserver = new ResizeObserver(() => {
    syncViewportHeight();
  });
  slidePanels.forEach((panel) => resizeObserver.observe(panel));
}

window.addEventListener("resize", syncViewportHeight);
window.addEventListener("load", syncViewportHeight);

window.addEventListener("hashchange", () => {
  const idx = resolveSlideIndex(window.location.hash);
  goToSlide(idx, { updateHash: false, scrollTop: true });
});

// Copy email button in Contact slide
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email") || "udaymahankali10@gmail.com";
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const tempInput = document.createElement("textarea");
      tempInput.value = email;
      tempInput.setAttribute("readonly", "");
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      tempInput.remove();
    }

    if (copied) {
      copyEmailBtn.textContent = "Copied ✓";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy email";
      }, 2000);
    } else {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Initialize slide deck
buildSlideDots();
const initialIndex = window.location.hash ? resolveSlideIndex(window.location.hash) : 0;
goToSlide(initialIndex, { updateHash: false, scrollTop: false });
