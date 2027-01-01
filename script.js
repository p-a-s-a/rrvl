/**
 * ============================================================================
 * RENRIVAL — Multi-Page Archive Engine (script.js)
 * Works seamlessly across separate HTML pages (index, gallery, writing, about,
 * contact) AND supports instant multi-view switching in standalone preview mode.
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.RENRIVAL_DATA;
  if (!DATA) return;

  const state = {
    activeGalleryCategory: "All",
    activeBlogTag: "All",
    lightboxList: [...DATA.artworks],
    lightboxIndex: 0,
    heroIndex: 0
  };

  const heroArtworks = DATA.artworks
    .filter((a) => a.hero)
    .sort((a, b) => (a.heroOrder || 99) - (b.heroOrder || 99));

  // Shared elements
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileDrawerMeta = document.getElementById("mobile-drawer-meta");
  const toast = document.getElementById("toast");

  // Lightbox elements (Category & Description ONLY)
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDescription = document.getElementById("lightbox-description");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxClose = document.getElementById("lightbox-close");

  // Reader modal elements
  const readerModal = document.getElementById("reader-modal");
  const readerScrollContainer = document.getElementById("reader-scroll-container");
  const readerProgressBar = document.getElementById("reader-progress-bar");
  const readerMeta = document.getElementById("reader-meta");
  const readerTitle = document.getElementById("reader-title");
  const readerExcerpt = document.getElementById("reader-excerpt");
  const readerCover = document.getElementById("reader-cover");
  const readerCoverWrap = document.getElementById("reader-cover-wrap");
  const readerBody = document.getElementById("reader-body");
  const readerFooter = document.getElementById("reader-footer");
  const readerClose = document.getElementById("reader-close");

  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function padZero(n) {
    return String(n).padStart(2, "0");
  }

  /* --------------------------------------------------------------------------
     Minimal Monochrome Social Icons (Theme-Matched SVG)
     -------------------------------------------------------------------------- */
  function socialIconSVG(id) {
    if (id === "instagram") {
      return `<svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none"/></svg>`;
    }
    if (id === "x") {
      return `<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
    }
    return "";
  }

  /* --------------------------------------------------------------------------
     Artwork Card Template
     - Selected Works (imageOnly: true): pure framed images, NO text below
     - Full Gallery (imageOnly: false): Category + Title + Description preview
     -------------------------------------------------------------------------- */
  function artworkCardHTML(art, idx, useSpan, imageOnly = false) {
    const spanClass = useSpan
      ? art.layout === "wide"
        ? "span-wide"
        : art.layout === "third"
          ? "span-third"
          : "span-narrow"
      : "";
    const plaqueHTML = imageOnly
      ? ""
      : `
        <div class="art-plaque">
          <span class="art-category">${escapeHTML(art.category)}</span>
          <h3 class="art-title">${escapeHTML(art.title)}</h3>
          <p class="art-desc-preview">${escapeHTML(art.description)}</p>
        </div>
      `;
    return `
      <article
        class="art-card ${spanClass} ${imageOnly ? "art-card-image-only" : ""}"
        data-ratio="${escapeHTML(art.ratio || "landscape")}"
        data-art-index="${idx}"
        tabindex="0"
        role="button"
        aria-label="Inspect ${escapeHTML(art.title)}"
      >
        <div class="art-frame">
          <div class="art-image-wrap">
            <img src="${escapeHTML(art.image)}" alt="${escapeHTML(art.title)} — ${escapeHTML(art.category)}" loading="lazy" />
          </div>
        </div>
        ${plaqueHTML}
      </article>
    `;
  }

  function bindArtworkCards(container, list) {
    if (!container) return;
    container.querySelectorAll(".art-card").forEach((card) => {
      const idx = Number(card.dataset.artIndex);
      const trigger = () => {
        state.lightboxList = list;
        openLightbox(idx);
      };
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Homepage: Digital Hero Showcase + Selected Works (Images Only) + Selected Writing
     -------------------------------------------------------------------------- */
  function initHome() {
    const heroSection = document.getElementById("home-hero");
    const heroLead = document.getElementById("hero-lead");
    const heroStageImg = document.getElementById("hero-stage-img");
    const heroStageCat = document.getElementById("hero-stage-cat");
    const heroStageTitle = document.getElementById("hero-stage-title");
    const heroStageIndex = document.getElementById("hero-stage-index");
    const heroFrame = document.getElementById("hero-viewfinder");
    const heroPrev = document.getElementById("hero-prev");
    const heroNext = document.getElementById("hero-next");

    if (heroLead) heroLead.textContent = DATA.site.tagline;

    if (heroSection) {
      heroSection.addEventListener("pointermove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        heroSection.style.setProperty("--mx", `${x.toFixed(1)}%`);
        heroSection.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    }

    function updateHeroStage() {
      const art = heroArtworks[state.heroIndex];
      if (!art || !heroStageImg) return;
      heroStageImg.style.opacity = "0.25";
      setTimeout(() => {
        heroStageImg.src = art.image;
        heroStageImg.alt = `${art.title} — ${art.category}`;
        heroStageCat.textContent = art.category;
        heroStageTitle.textContent = art.title;
        heroStageIndex.textContent = `${padZero(state.heroIndex + 1)} / ${padZero(heroArtworks.length)}`;
        heroStageImg.style.opacity = "1";
      }, 120);
    }

    if (heroStageImg && heroArtworks.length) {
      const initial = heroArtworks[0];
      heroStageImg.src = initial.image;
      heroStageImg.alt = `${initial.title} — ${initial.category}`;
      heroStageCat.textContent = initial.category;
      heroStageTitle.textContent = initial.title;
      heroStageIndex.textContent = `01 / ${padZero(heroArtworks.length)}`;

      if (heroPrev) {
        heroPrev.addEventListener("click", (e) => {
          e.stopPropagation();
          state.heroIndex = (state.heroIndex - 1 + heroArtworks.length) % heroArtworks.length;
          updateHeroStage();
        });
      }
      if (heroNext) {
        heroNext.addEventListener("click", (e) => {
          e.stopPropagation();
          state.heroIndex = (state.heroIndex + 1) % heroArtworks.length;
          updateHeroStage();
        });
      }
      if (heroFrame) {
        heroFrame.addEventListener("click", () => {
          state.lightboxList = heroArtworks;
          openLightbox(state.heroIndex);
        });
      }
    }

    // Selected Works: 4 curated image-only pieces in 5+7 / 7+5 asymmetric museum rhythm
    const selectedGrid = document.getElementById("selected-works-grid");
    if (selectedGrid) {
      const selectedPlan = [
        { id: "nocturne-study", layout: "narrow" },
        { id: "silent-monolith", layout: "wide" },
        { id: "dystopian-spire", layout: "wide" },
        { id: "glass-refraction", layout: "narrow" }
      ];
      const selectedWorks = selectedPlan
        .map((entry) => {
          const found = DATA.artworks.find((a) => a.id === entry.id);
          return found ? { ...found, layout: entry.layout } : null;
        })
        .filter(Boolean);
      selectedGrid.innerHTML = selectedWorks.map((art, i) => artworkCardHTML(art, i, true, true)).join("");
      bindArtworkCards(selectedGrid, selectedWorks);
    }

    // Selected Writing (2 curated essays with covers distinct from Hero & Selected Works)
    const selectedWritingGrid = document.getElementById("selected-writing-grid");
    if (selectedWritingGrid) {
      const selectedPosts = DATA.posts.filter((p) => p.selected);
      selectedWritingGrid.innerHTML = selectedPosts.map((post) => blogCardHTML(post, false)).join("");
      bindBlogCards(selectedWritingGrid);
    }
  }

  /* --------------------------------------------------------------------------
     Full Gallery Page
     -------------------------------------------------------------------------- */
  function initGalleryPage() {
    const filtersEl = document.getElementById("gallery-filters");
    const gridEl = document.getElementById("gallery-grid");
    if (!filtersEl || !gridEl) return;

    function renderFilters() {
      const counts = { All: DATA.artworks.length };
      DATA.artworks.forEach((a) => {
        counts[a.category] = (counts[a.category] || 0) + 1;
      });

      filtersEl.innerHTML = Object.entries(counts)
        .map(
          ([cat, count]) => `
          <button
            type="button"
            class="filter-btn ${state.activeGalleryCategory === cat ? "active" : ""}"
            role="tab"
            aria-selected="${state.activeGalleryCategory === cat}"
            data-category="${escapeHTML(cat)}"
          >
            <span>${escapeHTML(cat)}</span>
            <span class="filter-count">${padZero(count)}</span>
          </button>
        `
        )
        .join("");

      filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeGalleryCategory = btn.dataset.category;
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const list =
        state.activeGalleryCategory === "All"
          ? DATA.artworks
          : DATA.artworks.filter((a) => a.category === state.activeGalleryCategory);
      const useSpan = state.activeGalleryCategory === "All";
      gridEl.innerHTML = list.map((art, i) => artworkCardHTML(art, i, useSpan, false)).join("");
      bindArtworkCards(gridEl, list);
    }

    renderFilters();
    renderGrid();
  }

  /* --------------------------------------------------------------------------
     Writing / Essays Page
     -------------------------------------------------------------------------- */
  function blogCardHTML(post, isFeatured) {
    return `
      <article
        class="blog-card ${isFeatured ? "featured-post" : ""}"
        data-post-id="${escapeHTML(post.id)}"
        tabindex="0"
        role="button"
        aria-label="Read ${escapeHTML(post.title)}"
      >
        <div class="blog-thumb">
          <img src="${escapeHTML(post.cover)}" alt="${escapeHTML(post.title)}" loading="lazy" />
        </div>
        <div class="blog-content">
          <div class="blog-meta">
            <span class="blog-tag">${escapeHTML(post.tag)}</span>
            <span>&middot;</span>
            <span>${escapeHTML(post.date)}</span>
            <span>&middot;</span>
            <span>${escapeHTML(post.readTime)}</span>
          </div>
          <h3 class="blog-title">${escapeHTML(post.title)}</h3>
          <p class="blog-excerpt">${escapeHTML(post.excerpt)}</p>
          <span class="blog-cta">Read Essay <span aria-hidden="true">&rarr;</span></span>
        </div>
      </article>
    `;
  }

  function bindBlogCards(container) {
    if (!container) return;
    container.querySelectorAll(".blog-card").forEach((card) => {
      const id = card.dataset.postId;
      card.addEventListener("click", () => openReader(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openReader(id);
        }
      });
    });
  }

  function initWritingPage() {
    const filtersEl = document.getElementById("blog-filters");
    const gridEl = document.getElementById("blog-grid");
    if (!filtersEl || !gridEl) return;

    function renderFilters() {
      const counts = { All: DATA.posts.length };
      DATA.posts.forEach((p) => {
        counts[p.tag] = (counts[p.tag] || 0) + 1;
      });

      filtersEl.innerHTML = Object.entries(counts)
        .map(
          ([tag, count]) => `
          <button
            type="button"
            class="filter-btn ${state.activeBlogTag === tag ? "active" : ""}"
            role="tab"
            aria-selected="${state.activeBlogTag === tag}"
            data-tag="${escapeHTML(tag)}"
          >
            <span>${escapeHTML(tag)}</span>
            <span class="filter-count">${padZero(count)}</span>
          </button>
        `
        )
        .join("");

      filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeBlogTag = btn.dataset.tag;
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const list =
        state.activeBlogTag === "All"
          ? DATA.posts
          : DATA.posts.filter((p) => p.tag === state.activeBlogTag);
      gridEl.innerHTML = list
        .map((post, idx) => blogCardHTML(post, state.activeBlogTag === "All" && idx === 0 && post.featured))
        .join("");
      bindBlogCards(gridEl);
    }

    renderFilters();
    renderGrid();
  }

  /* --------------------------------------------------------------------------
     About Page
     -------------------------------------------------------------------------- */
  function initAboutPage() {
    const container = document.getElementById("about-content");
    if (!container) return;

    container.innerHTML = `
      <p class="about-statement">${escapeHTML(DATA.about.headline)}</p>
      ${DATA.about.paragraphs.map((p) => `<p class="about-bio">${escapeHTML(p)}</p>`).join("")}
      <h2 class="about-subhead">Focus &amp; Disciplines</h2>
      <ul class="discipline-list">
        ${DATA.about.disciplines.map((d) => `<li>${escapeHTML(d)}</li>`).join("")}
      </ul>
      <h2 class="about-subhead">Archive Index</h2>
      <ul class="archive-log">
        ${DATA.about.archiveLog
          .map(
            (item) => `
          <li class="archive-log-item">
            <span class="log-idx">${escapeHTML(item.index)}</span>
            <span class="log-title">${escapeHTML(item.title)}</span>
            <span class="log-note">${escapeHTML(item.note)}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    `;
  }

  /* --------------------------------------------------------------------------
     Contact Page
     -------------------------------------------------------------------------- */
  function initContactPage() {
    const emailLink = document.getElementById("contact-email-link");
    const copyBtn = document.getElementById("copy-email-btn");
    const socialList = document.getElementById("contact-social-list");

    if (emailLink) {
      emailLink.textContent = DATA.site.email;
      emailLink.href = `mailto:${DATA.site.email}`;
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(DATA.site.email);
          showToast("Email address copied to clipboard.");
        } catch {
          showToast(`Email: ${DATA.site.email}`);
        }
      });
    }

    if (socialList) {
      socialList.innerHTML = DATA.socials
        .map(
          (s) => `
          <li>
            <a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">
              <span class="social-label-wrap">${socialIconSVG(s.id)}<span>${escapeHTML(s.name)}</span></span>
              <span>${escapeHTML(s.handle)} &nearr;</span>
            </a>
          </li>
        `
        )
        .join("");
    }
  }

  /* --------------------------------------------------------------------------
     Compact Footer (Shared across all pages — Instagram & X with SVG icons)
     -------------------------------------------------------------------------- */
  function initFooter() {
    const footerCopy = document.getElementById("footer-copy");
    const footerEmail = document.getElementById("footer-email");
    const footerSocials = document.getElementById("footer-socials");

    if (footerCopy) footerCopy.textContent = DATA.site.copyright;
    if (footerEmail) {
      footerEmail.textContent = DATA.site.email;
      footerEmail.href = `mailto:${DATA.site.email}`;
    }
    if (footerSocials) {
      footerSocials.innerHTML = DATA.socials
        .map(
          (s) => `
          <li>
            <a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(s.name)} — renrival">
              ${socialIconSVG(s.id)}
              <span>renrival</span>
            </a>
          </li>
        `
        )
        .join("");
    }
  }

  /* --------------------------------------------------------------------------
     Lightbox Modal (Category + Title + Description ONLY)
     -------------------------------------------------------------------------- */
  function updateLightbox() {
    const art = state.lightboxList[state.lightboxIndex];
    if (!art || !lightbox) return;

    lightboxImage.src = art.image;
    lightboxImage.alt = `${art.title} — ${art.category}`;
    lightboxCounter.textContent = `${padZero(state.lightboxIndex + 1)} / ${padZero(state.lightboxList.length)}`;
    lightboxCategory.textContent = art.category;
    lightboxTitle.textContent = art.title;
    lightboxDescription.textContent = art.description;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    state.lightboxIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function stepLightbox(delta) {
    const len = state.lightboxList.length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightbox();
  }

  if (lightbox) {
    lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    lightboxNext.addEventListener("click", () => stepLightbox(1));
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* --------------------------------------------------------------------------
     Essay Reader Modal
     -------------------------------------------------------------------------- */
  function openReader(postId) {
    if (!readerModal) return;
    const idx = DATA.posts.findIndex((p) => p.id === postId);
    if (idx === -1) return;
    const post = DATA.posts[idx];

    readerMeta.innerHTML = `
      <span class="tag">${escapeHTML(post.tag)}</span>
      <span>&middot;</span>
      <span>${escapeHTML(post.date)}</span>
      <span>&middot;</span>
      <span>${escapeHTML(post.readTime)}</span>
    `;
    readerTitle.textContent = post.title;
    readerExcerpt.textContent = post.excerpt;

    if (post.cover) {
      readerCover.src = post.cover;
      readerCover.alt = post.title;
      readerCoverWrap.style.display = "block";
    } else {
      readerCoverWrap.style.display = "none";
    }

    readerBody.innerHTML = post.content
      .map((para, pIdx) => {
        const quote = pIdx === 1 && post.quote ? `<blockquote>“${escapeHTML(post.quote)}”</blockquote>` : "";
        return `<p>${escapeHTML(para)}</p>${quote}`;
      })
      .join("");

    const prevPost = DATA.posts[idx - 1];
    const nextPost = DATA.posts[idx + 1];

    readerFooter.innerHTML = `
      ${
        prevPost
          ? `<button type="button" class="reader-nav-btn" data-open-post="${escapeHTML(prevPost.id)}">&larr; ${escapeHTML(prevPost.title)}</button>`
          : `<span></span>`
      }
      ${
        nextPost
          ? `<button type="button" class="reader-nav-btn" data-open-post="${escapeHTML(nextPost.id)}">${escapeHTML(nextPost.title)} &rarr;</button>`
          : `<span></span>`
      }
    `;

    readerFooter.querySelectorAll("[data-open-post]").forEach((btn) => {
      btn.addEventListener("click", () => openReader(btn.dataset.openPost));
    });

    readerScrollContainer.scrollTop = 0;
    readerProgressBar.style.width = "0%";
    readerModal.classList.add("open");
    readerModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    readerClose.focus();
  }

  function closeReader() {
    if (!readerModal) return;
    readerModal.classList.remove("open");
    readerModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  if (readerModal) {
    readerClose.addEventListener("click", closeReader);
    readerModal.addEventListener("click", (e) => {
      if (e.target === readerModal) closeReader();
    });
    readerScrollContainer.addEventListener("scroll", () => {
      const el = readerScrollContainer;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
      readerProgressBar.style.width = `${pct}%`;
    });
  }

  /* --------------------------------------------------------------------------
     Navigation, Mobile Drawer, Keyboard & SPA Preview Support
     -------------------------------------------------------------------------- */
  function initNavigation() {
    if (mobileDrawerMeta) mobileDrawerMeta.textContent = DATA.site.location;

    const onScroll = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggleDrawer = (forceClose = false) => {
      if (!mobileDrawer || !menuToggle) return;
      const isOpen = forceClose ? false : !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", isOpen);
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      document.body.classList.toggle("modal-open", isOpen);
    };

    if (menuToggle) {
      menuToggle.addEventListener("click", () => toggleDrawer());
    }

    // Multi-page SPA view switching ONLY when running inside standalone preview artifact
    if (window.RENRIVAL_SPA_PREVIEW) {
      const switchView = (pageKey) => {
        document.querySelectorAll(".spa-view").forEach((v) => {
          v.classList.toggle("active-view", v.dataset.view === pageKey);
        });
        document.querySelectorAll(".site-nav .nav-link").forEach((link) => {
          link.classList.toggle("active", link.dataset.nav === pageKey);
        });
        toggleDrawer(true);
        window.scrollTo({ top: 0, behavior: "instant" });
      };

      document.querySelectorAll("[data-spa-target]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          switchView(el.dataset.spaTarget);
        });
      });
    } else if (mobileDrawer) {
      mobileDrawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", () => toggleDrawer(true));
      });
    }

    document.addEventListener("keydown", (e) => {
      if (lightbox && lightbox.classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      } else if (readerModal && readerModal.classList.contains("open")) {
        if (e.key === "Escape") closeReader();
      } else if (mobileDrawer && mobileDrawer.classList.contains("open") && e.key === "Escape") {
        toggleDrawer(true);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  initHome();
  initGalleryPage();
  initWritingPage();
  initAboutPage();
  initContactPage();
  initFooter();
  initNavigation();
})();
