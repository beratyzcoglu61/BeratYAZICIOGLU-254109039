(() => {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const createSvgArrow = () => `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"></path>
    </svg>`;

  const getSocialIcon = (name) => {
    switch (name) {
      case "instagram":
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`;
      case "linkedin":
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`;
      default:
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>`;
    }
  };

  /* ------------------------------------------------------------------------
     1. RENDER MODULAR CONTENT FROM SITE_DATA
     ------------------------------------------------------------------------ */
  function renderSiteContent() {
    // Brand
    $("#brand-name").textContent = data.brand.name;
    $("#footer-brand-name").textContent = data.brand.name;
    $("#footer-description").textContent = data.brand.tagline;
    $("#footer-copyright").textContent = data.brand.copyright;

    // Desktop & Mobile Navigation
    const desktopNav = $("#desktop-nav-list");
    const mobileNav = $("#mobile-nav-list");

    data.navigation.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "navbar__item";

      if (item.dropdown && item.dropdown.length) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "navbar__dropdown-trigger";
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-controls", `nav-dropdown-${idx}`);
        btn.innerHTML = `${item.label} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>`;

        const menu = document.createElement("div");
        menu.className = "navbar__dropdown";
        menu.id = `nav-dropdown-${idx}`;

        item.dropdown.forEach((sub) => {
          const a = document.createElement("a");
          a.className = "navbar__dropdown-link";
          a.href = sub.href;
          a.innerHTML = `<span class="navbar__dropdown-title">${sub.label}</span><span class="navbar__dropdown-desc">${sub.desc || ""}</span>`;
          menu.appendChild(a);
        });

        li.append(btn, menu);
      } else {
        const a = document.createElement("a");
        a.className = "navbar__link";
        a.href = item.href;
        a.textContent = item.label;
        li.appendChild(a);
      }
      desktopNav.appendChild(li);
    });

    // Mobile Drawer Dedicated Page Links (Ana Sayfa, Hakkımızda, Kategoriler, İçerikler, Galeri, İletişim)
    const mobilePages = [
      { id: "home", label: "Ana Sayfa" },
      { id: "about", label: "Hakkımızda" },
      { id: "categories", label: "Kategoriler" },
      { id: "brands", label: "Marka & Model" },
      { id: "compare", label: "Karşılaştır" },
      { id: "featured", label: "İçerikler" },
      { id: "gallery", label: "Galeri" },
      { id: "faq", label: "SSS" },
      { id: "cta", label: "İletişim" }
    ];

    mobilePages.forEach((page) => {
      const mLi = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mobile-drawer__link";
      btn.style.cssText = "width:100%;text-align:left;border:none;background:transparent;cursor:pointer;";
      btn.setAttribute("data-page-view", page.id);
      btn.setAttribute("data-page-label", page.label);
      btn.textContent = page.label;
      mLi.appendChild(btn);
      mobileNav.appendChild(mLi);
    });

    // Hero
    $("#hero-eyebrow").textContent = data.hero.eyebrow;
    $("#hero-title").textContent = data.hero.title;
    $("#hero-description").textContent = data.hero.description;
    $("#hero-primary-cta").firstChild.textContent = `${data.hero.primaryCta.label} `;
    $("#hero-primary-cta").href = data.hero.primaryCta.href;
    $("#hero-secondary-cta").textContent = data.hero.secondaryCta.label;
    $("#hero-secondary-cta").href = data.hero.secondaryCta.href;
    $("#hero-image").src = data.hero.image;
    $("#hero-image").alt = data.hero.imageAlt;

    // Categories
    $("#categories-eyebrow").textContent = data.categoriesSection.eyebrow;
    $("#categories-heading").textContent = data.categoriesSection.title;
    $("#categories-subtitle").textContent = data.categoriesSection.subtitle;

    const catGrid = $("#categories-grid");
    data.categories.forEach((cat) => {
      const card = document.createElement("article");
      card.className = "category-card reveal";
      card.style.cursor = "pointer";
      card.setAttribute("data-category-filter", cat.filterFuel || "Tümü");
      card.setAttribute("data-category-body", cat.filterBody || "Tümü");
      card.innerHTML = `
        <div class="category-card__media">
          <img src="${cat.image}" alt="${cat.imageAlt}" loading="lazy">
        </div>
        <div class="category-card__body">
          <span class="category-card__tag">${cat.tag}</span>
          <h3 class="category-card__title">${cat.title}</h3>
          <p class="category-card__desc">${cat.description}</p>
          <button type="button" class="card-link" data-category-filter="${cat.filterFuel || "Tümü"}" data-category-body="${cat.filterBody || "Tümü"}">
            Araçları Gör ${createSvgArrow()}
          </button>
        </div>`;
      catGrid.appendChild(card);
    });

    // Brands & Car Models
    if (data.brandsSection && data.brands && data.carModels) {
      $("#brands-eyebrow").textContent = data.brandsSection.eyebrow;
      $("#brands-heading").textContent = data.brandsSection.title;
      $("#brands-subtitle").textContent = data.brandsSection.subtitle;
      initBrandsCatalog();
    }

    // About
    $("#about-eyebrow").textContent = data.about.eyebrow;
    $("#about-heading").textContent = data.about.title;
    $("#about-text-primary").textContent = data.about.textPrimary;
    $("#about-text-secondary").textContent = data.about.textSecondary;
    $("#about-cta").textContent = data.about.ctaLabel;
    $("#about-cta").href = data.about.ctaHref;
    $("#about-image").src = data.about.image;
    $("#about-image").alt = data.about.imageAlt;

    const highlightsList = $("#about-highlights");
    data.about.highlights.forEach((text) => {
      const li = document.createElement("li");
      li.className = "about__highlight-item";
      li.innerHTML = `
        <span class="about__highlight-icon" aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
        <span>${text}</span>`;
      highlightsList.appendChild(li);
    });

    // Featured
    $("#featured-eyebrow").textContent = data.featuredSection.eyebrow;
    $("#featured-heading").textContent = data.featuredSection.title;
    $("#featured-subtitle").textContent = data.featuredSection.subtitle;

    const featGrid = $("#featured-grid");
    data.featured.forEach((item) => {
      const card = document.createElement("article");
      card.className = "featured-card reveal";
      card.innerHTML = `
        <div class="featured-card__media">
          <img src="${item.image}" alt="${item.imageAlt}" loading="lazy">
          <span class="featured-card__badge">${item.tag}</span>
        </div>
        <div class="featured-card__body">
          <h3 class="featured-card__title">${item.title}</h3>
          <p class="featured-card__desc">${item.summary}</p>
          <button type="button" class="card-link" data-detail-type="featured" data-detail-id="${item.id}">
            İncele ${createSvgArrow()}
          </button>
        </div>`;
      featGrid.appendChild(card);
    });

    // Stats
    $("#stats-eyebrow").textContent = data.statsSection.eyebrow;
    $("#stats-heading").textContent = data.statsSection.title;
    $("#stats-subtitle").textContent = data.statsSection.subtitle;

    const statsGrid = $("#stats-grid");
    data.stats.forEach((stat) => {
      const card = document.createElement("div");
      card.className = "stat-card reveal";
      card.innerHTML = `
        <div class="stat-card__value" data-stat-target="${stat.value}" data-stat-suffix="${stat.suffix}">0${stat.suffix}</div>
        <div class="stat-card__label">${stat.label}</div>
        <p class="stat-card__note">${stat.note}</p>`;
      statsGrid.appendChild(card);
    });

    // Gallery
    $("#gallery-eyebrow").textContent = data.gallerySection.eyebrow;
    $("#gallery-heading").textContent = data.gallerySection.title;
    $("#gallery-subtitle").textContent = data.gallerySection.subtitle;

    const galleryGrid = $("#gallery-grid");
    data.gallery.forEach((img, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `gallery-item gallery-item--${img.size || "square"} reveal`;
      btn.setAttribute("data-gallery-index", String(index));
      btn.setAttribute("aria-label", `${img.caption} — büyütmek için tıklayın`);
      btn.innerHTML = `
        <img src="${img.src}" alt="${img.alt}" loading="lazy">
        <span class="gallery-item__overlay">${img.caption}</span>`;
      galleryGrid.appendChild(btn);
    });

    // FAQ
    $("#faq-eyebrow").textContent = data.faqSection.eyebrow;
    $("#faq-heading").textContent = data.faqSection.title;
    $("#faq-subtitle").textContent = data.faqSection.subtitle;

    const faqList = $("#faq-list");
    data.faq.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "faq-item";
      const panelId = `faq-panel-${index}`;
      wrapper.innerHTML = `
        <button type="button" class="faq-question" aria-expanded="false" aria-controls="${panelId}">
          <span>${item.question}</span>
          <span class="faq-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
          </span>
        </button>
        <div class="faq-answer" id="${panelId}">
          <div class="faq-answer__inner">
            <p>${item.answer}</p>
          </div>
        </div>`;
      faqList.appendChild(wrapper);
    });

    // CTA
    $("#cta-eyebrow").textContent = data.cta.eyebrow;
    $("#cta-heading").textContent = data.cta.title;
    $("#cta-description").textContent = data.cta.description;
    $("#cta-explore-btn").textContent = data.cta.exploreLabel;
    $("#cta-explore-btn").href = data.cta.exploreHref;
    $("#cta-contact-btn").textContent = data.cta.contactLabel;

    // Footer
    const quickLinks = $("#footer-quick-links");
    data.footer.quickLinks.forEach((link) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${link.href}">${link.label}</a>`;
      quickLinks.appendChild(li);
    });

    const catLinks = $("#footer-category-links");
    data.categories.forEach((cat) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="#categories">${cat.title}</a>`;
      catLinks.appendChild(li);
    });

    const contactList = $("#footer-contact-list");
    data.footer.contact.forEach((c) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${c.href}">${c.label}</a>`;
      contactList.appendChild(li);
    });

    const socials = $("#footer-socials");
    data.footer.socials.forEach((s) => {
      const a = document.createElement("a");
      a.className = "footer__social-link";
      a.href = s.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", s.name);
      a.innerHTML = getSocialIcon(s.icon);
      socials.appendChild(a);
    });
  }

  /* ------------------------------------------------------------------------
     1.5 BRANDS & CAR MODELS CATALOG (Benzinli, Dizel, Elektrikli, SUV & All Brands)
     ------------------------------------------------------------------------ */
  let setBrandCatalogFilter = () => {};

  function initBrandsCatalog() {
    const fuelBar = $("#fuel-filters");
    const bodyBar = $("#body-filters");
    const filterBar = $("#brand-filters");
    const searchInput = $("#brand-model-search");
    const grid = $("#brand-models-grid");
    const countEl = $("#brand-models-count");
    const moreWrap = $("#brands-more-wrap");

    let activeFuel = "Tümü";
    let activeBody = "Tümü";
    let activeBrand = "Tümü";
    moreWrap.hidden = true;

    const renderFuelFilters = () => {
      if (!fuelBar || !data.fuelCategories) return;
      fuelBar.innerHTML = "";
      data.fuelCategories.forEach((fuel) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `brand-pill${fuel === activeFuel ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(fuel === activeFuel));
        btn.textContent = fuel;
        btn.addEventListener("click", () => {
          activeFuel = fuel;
          renderFuelFilters();
          renderModels();
        });
        fuelBar.appendChild(btn);
      });
    };

    const renderBodyFilters = () => {
      if (!bodyBar || !data.bodyCategories) return;
      bodyBar.innerHTML = "";
      data.bodyCategories.forEach((body) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `brand-pill${body === activeBody ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(body === activeBody));
        btn.textContent = body === "Tümü" ? "Tüm Kasalar" : body;
        btn.addEventListener("click", () => {
          activeBody = body;
          renderBodyFilters();
          renderModels();
        });
        bodyBar.appendChild(btn);
      });
    };

    const renderFilters = () => {
      filterBar.innerHTML = "";
      data.brands.forEach((brand) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `brand-pill${brand === activeBrand ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(brand === activeBrand));
        btn.textContent = brand;
        btn.addEventListener("click", () => {
          activeBrand = brand;
          renderFilters();
          renderModels();
        });
        filterBar.appendChild(btn);
      });
    };

    const renderModels = () => {
      const q = searchInput.value.trim().toLowerCase();
      const filtered = data.carModels.filter((car) => {
        const fuels = car.fuelTypes || [car.fuelType];
        const matchesFuel = activeFuel === "Tümü" || fuels.includes(activeFuel);
        if (!matchesFuel) return false;

        const matchesBody = activeBody === "Tümü" || car.bodyType === activeBody;
        if (!matchesBody) return false;

        const matchesBrand = activeBrand === "Tümü" || car.brand === activeBrand;
        if (!matchesBrand) return false;

        if (!q) return true;
        const variantText = (car.variants || [])
          .map((vt) => `${vt.label} ${vt.motor} ${vt.guc} ${vt.fuel}`)
          .join(" ");
        const haystack = [
          car.brand,
          car.model,
          car.fuelType,
          car.bodyType || car.segment,
          car.years,
          car.summary,
          variantText,
          ...car.pros,
          ...car.chronics
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      countEl.textContent = `${filtered.length} model listeleniyor`;

      grid.innerHTML = "";
      if (!filtered.length) {
        grid.innerHTML = `<p class="search-empty" style="grid-column:1/-1;">Seçilen filtreyle eşleşen marka veya model bulunamadı.</p>`;
        return;
      }

      filtered.forEach((car) => {
        const isFav = isCarFavorited(car.id);
        const variantCount = (car.variants || []).length;
        const fallback = car.fallbackImage || "assets/images/sedan.jpg";
        const card = document.createElement("article");
        card.className = "model-card";
        card.setAttribute("data-detail-type", "car");
        card.setAttribute("data-detail-id", car.id);
        card.innerHTML = `
          <div class="model-card__media">
            <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">
            <span class="model-card__brand-badge">${car.brand} • ${car.bodyType || car.segment}</span>
            <button
              type="button"
              class="fav-btn${isFav ? " is-favorited" : ""}"
              data-fav-id="${car.id}"
              aria-label="${isFav ? "Favorilerden çıkar" : "Favorilere ekle"}"
              aria-pressed="${String(isFav)}"
              title="${isFav ? "Favorilerden çıkar" : "Favorilere ekle"}"
            >${isFav ? "♥" : "♡"}</button>
          </div>
          <div class="model-card__body">
            <span class="model-card__meta">${car.fuelType} • ${car.years}</span>
            <h3 class="model-card__title">${car.model}</h3>
            <p class="model-card__desc">${car.summary}</p>
            <div class="model-card__pills">
              <span class="pill-pros">✓ ${variantCount} Motor/HP</span>
              <span class="pill-cons">! ${car.chronics.length} Kronik</span>
            </div>
            <div class="model-card__actions">
              <button type="button" class="card-link" data-detail-type="car" data-detail-id="${car.id}">
                Motorlar &amp; Detay ${createSvgArrow()}
              </button>
              <button
                type="button"
                class="compare-toggle-btn${isCarInCompare(car.id) ? " is-selected" : ""}"
                data-compare-id="${car.id}"
                aria-pressed="${String(isCarInCompare(car.id))}"
              >${isCarInCompare(car.id) ? "✓ Seçili" : "⇄ Karşılaştır"}</button>
            </div>
          </div>`;
        grid.appendChild(card);
      });
    };

    setBrandCatalogFilter = (fuel = "Tümü", body = "Tümü", brand = "Tümü") => {
      activeFuel = fuel;
      activeBody = body;
      activeBrand = brand;
      searchInput.value = "";
      renderFuelFilters();
      renderBodyFilters();
      renderFilters();
      renderModels();
    };

    refreshBrandCatalog = renderModels;
    searchInput.addEventListener("input", renderModels);

    renderFuelFilters();
    renderBodyFilters();
    renderFilters();
    renderModels();
  }

  let refreshBrandCatalog = () => {};

  function getCurrentUser() {
    try {
      const u = JSON.parse(localStorage.getItem("aura-user") || "null");
      return u && u.email ? u : null;
    } catch {
      return null;
    }
  }

  function getUserFavorites() {
    const user = getCurrentUser();
    if (!user) return [];
    try {
      return JSON.parse(localStorage.getItem(`otorehber-favs-${user.email}`) || "[]");
    } catch {
      return [];
    }
  }

  function isCarFavorited(carId) {
    return getUserFavorites().includes(carId);
  }

  function getUserQuestions() {
    const user = getCurrentUser();
    if (!user) return [];
    try {
      return JSON.parse(localStorage.getItem(`otorehber-questions-${user.email}`) || "[]");
    } catch {
      return [];
    }
  }

  /* ------------------------------------------------------------------------
     2. THEME TOGGLE (Bordo-Mavi / Black / Red with localStorage)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const root = document.documentElement;
    const btn = $("#theme-toggle-btn");
    const themes = ["bordo-mavi", "black", "red"];
    const themeLabels = {
      "bordo-mavi": "Bordo-Mavi",
      black: "Siyah",
      red: "Kırmızı"
    };
    const saved = localStorage.getItem("otorehber-theme");
    const initial = themes.includes(saved) ? saved : "bordo-mavi";

    const applyTheme = (theme) => {
      const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
      root.setAttribute("data-theme", theme);
      btn.setAttribute("aria-pressed", String(theme !== "bordo-mavi"));
      btn.setAttribute("aria-label", `${themeLabels[nextTheme]} temaya geç`);
      btn.setAttribute(
        "title",
        `Aktif Tema: ${themeLabels[theme]} (${themeLabels[nextTheme]} için tıkla)`
      );
    };

    applyTheme(initial);

    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const idx = themes.indexOf(current);
      const next = themes[(idx + 1) % themes.length];
      applyTheme(next);
      localStorage.setItem("otorehber-theme", next);
    });
  }

  /* ------------------------------------------------------------------------
     3. STICKY NAVBAR, DROPDOWNS & MOBILE MENU
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navbar = $("#navbar");
    const dropdownItems = $$(".navbar__item").filter((el) => $(".navbar__dropdown-trigger", el));
    const mobileBtn = $("#mobile-menu-btn");
    const mobileDrawer = $("#mobile-drawer");

    const closeAllDropdowns = () => {
      dropdownItems.forEach((item) => {
        item.classList.remove("is-open");
        $(".navbar__dropdown-trigger", item).setAttribute("aria-expanded", "false");
      });
    };

    dropdownItems.forEach((item) => {
      const trigger = $(".navbar__dropdown-trigger", item);

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains("is-open");
        closeAllDropdowns();
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("click", (e) => {
        if (e.target.closest(".navbar__dropdown-link")) {
          closeAllDropdowns();
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".navbar__item")) {
        closeAllDropdowns();
      }
    });

    // Mobile drawer
    const setMobileOpen = (open) => {
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      mobileDrawer.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };

    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileBtn.getAttribute("aria-expanded") === "true";
      setMobileOpen(!isOpen);
    });

    mobileDrawer.addEventListener("click", (e) => {
      const pageBtn = e.target.closest("[data-page-view]");
      if (pageBtn) {
        setMobileOpen(false);
        showPageView(pageBtn.dataset.pageView, pageBtn.dataset.pageLabel);
        return;
      }
      if (
        e.target.closest("a") ||
        e.target.closest("[data-open-contact]") ||
        e.target.closest("[data-open-auth]")
      ) {
        setMobileOpen(false);
      }
    });

    const mainEl = $("#main-content");
    const pageViewBar = $("#page-view-bar");
    const pageViewLabel = $("#page-view-label");

    const PAGE_LABELS = {
      hero: "Ana Sayfa",
      home: "Ana Sayfa",
      categories: "Kategoriler",
      brands: "Marka & Model",
      compare: "Araç Karşılaştırma",
      about: "Hakkımızda",
      featured: "İçerikler",
      stats: "İstatistikler",
      gallery: "Galeri",
      faq: "SSS",
      cta: "İletişim"
    };

    const showPageView = (viewId, label) => {
      const normalized = !viewId || viewId === "home" ? "hero" : viewId;
      const targetSection = document.getElementById(normalized);
      if (!targetSection) return;

      $$("section", mainEl).forEach((sec) => sec.classList.remove("is-active-page"));
      targetSection.classList.add("is-active-page");

      $$(".reveal", targetSection).forEach((el) => el.classList.add("is-visible"));
      if (targetSection.classList.contains("reveal")) {
        targetSection.classList.add("is-visible");
      }

      const isHome = normalized === "hero";
      mainEl.classList.toggle("is-page-mode", !isHome);
      pageViewBar.hidden = isHome;
      pageViewLabel.textContent = label || PAGE_LABELS[normalized] || "";

      // Highlight active desktop nav link
      $$(".navbar__link").forEach((link) => {
        const hrefId = (link.getAttribute("href") || "").replace("#", "");
        link.classList.toggle("is-active", hrefId === normalized);
      });

      closeAllDropdowns();
      setMobileOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    // Intercept all internal section links (#hero, #about, #brands, etc.) to switch pages without scrolling down
    document.addEventListener("click", (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute("href").slice(1);
      if (targetId && PAGE_LABELS[targetId]) {
        e.preventDefault();
        showPageView(targetId);
      }
    });

    $("#page-view-back-btn").addEventListener("click", () => showPageView("hero"));

    // Initialize default page (Hero only, or hash if present)
    const initialHash = window.location.hash.replace("#", "");
    showPageView(PAGE_LABELS[initialHash] ? initialHash : "hero");

    // Scroll shadow
    const onScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return { closeAllDropdowns, setMobileOpen, showPageView };
  }

  /* ------------------------------------------------------------------------
     4. MODALS (Search, Detail, Contact)
     ------------------------------------------------------------------------ */
  function initModals(nav) {
    const searchModal = $("#search-modal");
    const detailModal = $("#detail-modal");
    const contactModal = $("#contact-modal");
    const authModal = $("#auth-modal");
    const accountModal = $("#account-modal");
    const allModals = [searchModal, detailModal, contactModal, authModal, accountModal];
    let lastFocused = null;
    let activeDetailCarId = null;
    let pendingContactTopic = "Genel Bilgi Talebi";

    const openModal = (modal, focusEl) => {
      lastFocused = document.activeElement;
      allModals.forEach((m) => (m.hidden = true));
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (focusEl) setTimeout(() => focusEl.focus(), 30);
    };

    const closeAllModals = () => {
      allModals.forEach((m) => (m.hidden = true));
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    // Close triggers
    $$("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeAllModals);
    });

    // Search Modal
    const searchInput = $("#search-input");
    const searchResults = $("#search-results");

    const buildSearchIndex = () => [
      ...(data.carModels || []).map((car) => ({
        type: `${car.brand} • Model`,
        title: `${car.brand} ${car.model}`,
        text: `${car.summary} ${car.chronics.join(" ")}`,
        action: () => openDetail("car", car.id)
      })),
      ...data.categories.map((c) => ({
        type: "Kategori",
        title: c.title,
        text: c.description,
        action: () => openDetail("category", c.id)
      })),
      ...data.featured.map((f) => ({
        type: "Öne Çıkan",
        title: f.title,
        text: f.summary,
        action: () => openDetail("featured", f.id)
      })),
      ...data.faq.map((q, idx) => ({
        type: "SSS",
        title: q.question,
        text: q.answer,
        action: () => {
          closeAllModals();
          nav.showPageView("faq");
          const faqEl = $$(".faq-item")[idx];
          if (faqEl) {
            openFaqItem(faqEl);
          }
        }
      }))
    ];

    const renderSearchResults = (query) => {
      const q = query.trim().toLowerCase();
      const index = buildSearchIndex();
      const matches = q
        ? index.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.text.toLowerCase().includes(q) ||
              item.type.toLowerCase().includes(q)
          )
        : index.slice(0, 4);

      searchResults.innerHTML = "";
      if (!matches.length) {
        searchResults.innerHTML = `<p class="search-empty">"${query}" için sonuç bulunamadı.</p>`;
        return;
      }

      matches.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-result-item";
        btn.innerHTML = `
          <span class="search-result-type">${item.type}</span>
          <strong>${item.title}</strong>
          <span style="font-size:0.86rem;color:var(--text-secondary)">${item.text}</span>`;
        btn.addEventListener("click", item.action);
        searchResults.appendChild(btn);
      });
    };

    $("#search-open-btn").addEventListener("click", () => {
      searchInput.value = "";
      renderSearchResults("");
      openModal(searchModal, searchInput);
    });

    searchInput.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    const updateDetailFavBtn = () => {
      const favBtn = $("#detail-modal-fav-btn");
      if (!favBtn || !activeDetailCarId) return;
      const isFav = isCarFavorited(activeDetailCarId);
      favBtn.classList.toggle("is-favorited", isFav);
      favBtn.setAttribute("aria-pressed", String(isFav));
      favBtn.textContent = isFav ? "♥ Favorilerden Çıkar" : "♡ Favorilere Ekle";
    };

    const toggleFavorite = (carId) => {
      const user = getCurrentUser();
      if (!user) {
        switchAuthTab("register");
        $("#register-feedback").textContent = "Bir aracı favorilere eklemek için hesap açmanız veya giriş yapmanız gerekir.";
        $("#register-feedback").className = "form-feedback is-error";
        openModal(authModal, $("#register-name"));
        return;
      }

      const key = `otorehber-favs-${user.email}`;
      const favs = getUserFavorites();
      const idx = favs.indexOf(carId);
      if (idx === -1) {
        favs.push(carId);
      } else {
        favs.splice(idx, 1);
      }
      localStorage.setItem(key, JSON.stringify(favs));
      refreshBrandCatalog();
      updateDetailFavBtn();
      if (!accountModal.hidden) renderAccountModal();
    };

    $("#detail-modal-fav-btn").addEventListener("click", () => {
      if (activeDetailCarId) toggleFavorite(activeDetailCarId);
    });

    // Detail Modal
    const openDetail = (type, id) => {
      const specsBox = $("#detail-modal-specs");
      const featuresBox = $("#detail-modal-features-box");
      const featuresGrid = $("#detail-modal-features");
      const prosList = $("#detail-modal-pros");
      const consList = $("#detail-modal-cons");
      const adviceEl = $("#detail-modal-advice");
      const favBtn = $("#detail-modal-fav-btn");
      const cmpBtn = $("#detail-modal-compare-btn");

      if (type === "car") {
        const car = (data.carModels || []).find((x) => x.id === id);
        if (!car) return;

        activeDetailCarId = car.id;
        pendingContactTopic = `${car.brand} ${car.model}`;
        favBtn.hidden = false;
        updateDetailFavBtn();
        if (cmpBtn) {
          cmpBtn.hidden = false;
          cmpBtn.dataset.activeCarId = car.id;
          const inCmp = isCarInCompare(car.id);
          cmpBtn.classList.toggle("is-selected", inCmp);
          cmpBtn.textContent = inCmp ? "✓ Karşılaştırmada" : "⇄ Karşılaştır";
        }

        const detailImg = $("#detail-modal-img");
        detailImg.onerror = () => {
          detailImg.onerror = null;
          detailImg.src = car.fallbackImage || "assets/images/sedan.jpg";
        };
        detailImg.src = car.image;
        detailImg.alt = `${car.brand} ${car.model}`;
        $("#detail-modal-tag").textContent = `${car.brand} • ${car.fuelType} • ${car.bodyType || car.segment}`;
        $("#detail-modal-title").textContent = car.model;
        $("#detail-modal-desc").textContent = `${car.years} — ${car.summary}`;

        const variantsWrap = $("#detail-modal-variants");
        const renderVariantSpecs = (specObj) => {
          featuresGrid.innerHTML = `
            <div class="feature-item"><span class="feature-item__label">Motor</span><span class="feature-item__val">${specObj.motor}</span></div>
            <div class="feature-item"><span class="feature-item__label">Güç</span><span class="feature-item__val">${specObj.guc}</span></div>
            <div class="feature-item"><span class="feature-item__label">Şanzıman</span><span class="feature-item__val">${specObj.sanziman}</span></div>
            <div class="feature-item"><span class="feature-item__label">Tüketim / Menzil</span><span class="feature-item__val">${specObj.tuketim}</span></div>`;
        };

        if (car.variants && car.variants.length && featuresGrid) {
          featuresBox.hidden = false;
          variantsWrap.innerHTML = "";
          car.variants.forEach((vt, idx) => {
            const vBtn = document.createElement("button");
            vBtn.type = "button";
            vBtn.className = `variant-pill${idx === 0 ? " is-active" : ""}`;
            vBtn.textContent = vt.label;
            vBtn.addEventListener("click", () => {
              $$(".variant-pill", variantsWrap).forEach((b) => b.classList.remove("is-active"));
              vBtn.classList.add("is-active");
              renderVariantSpecs(vt);
            });
            variantsWrap.appendChild(vBtn);
          });
          renderVariantSpecs(car.variants[0]);
        } else if (car.specs && featuresGrid) {
          featuresBox.hidden = false;
          variantsWrap.innerHTML = "";
          renderVariantSpecs(car.specs);
        } else if (featuresBox) {
          featuresBox.hidden = true;
        }

        prosList.innerHTML = car.pros.map((p) => `<li>${p}</li>`).join("");
        consList.innerHTML = car.chronics.map((c) => `<li>${c}</li>`).join("");
        adviceEl.textContent = `Alım Tavsiyesi: ${car.advice}`;
        specsBox.hidden = false;

        $(".modal__panel", detailModal).scrollTop = 0;
        openModal(detailModal, $("[data-close-modal]", detailModal));
        return;
      }

      const list = type === "category" ? data.categories : data.featured;
      const item = list.find((x) => x.id === id);
      if (!item) return;

      activeDetailCarId = null;
      pendingContactTopic = item.title;
      favBtn.hidden = true;
      if (cmpBtn) cmpBtn.hidden = true;
      specsBox.hidden = true;
      $("#detail-modal-img").src = item.image;
      $("#detail-modal-img").alt = item.imageAlt;
      $("#detail-modal-tag").textContent = item.tag;
      $("#detail-modal-title").textContent = item.title;
      $("#detail-modal-desc").textContent = item.detailText || item.description || item.summary;

      openModal(detailModal, $("[data-close-modal]", detailModal));
    };

    // Account Modal (Favori Araçlarım & Sorularım)
    const switchAccountTab = (tabName) => {
      const isFavs = tabName === "favs";
      $("#tab-acc-favs").classList.toggle("is-active", isFavs);
      $("#tab-acc-favs").setAttribute("aria-selected", String(isFavs));
      $("#tab-acc-questions").classList.toggle("is-active", !isFavs);
      $("#tab-acc-questions").setAttribute("aria-selected", String(!isFavs));
      $("#panel-acc-favs").hidden = !isFavs;
      $("#panel-acc-questions").hidden = isFavs;
    };

    $$("[data-acc-tab]").forEach((tab) => {
      tab.addEventListener("click", () => switchAccountTab(tab.dataset.accTab));
    });

    const renderAccountModal = () => {
      const user = getCurrentUser();
      if (!user) return;
      $("#account-user-email").textContent = `${user.name} (${user.email})`;

      // Favorites
      const favListEl = $("#account-favorites-list");
      const favIds = getUserFavorites();
      const favCars = favIds
        .map((fid) => (data.carModels || []).find((c) => c.id === fid))
        .filter(Boolean);

      favListEl.innerHTML = "";
      if (!favCars.length) {
        favListEl.innerHTML = `<p class="search-empty">Henüz favori aracınız yok. Marka &amp; Model sayfasından ♥ ikonuna basarak ekleyebilirsiniz.</p>`;
      } else {
        favCars.forEach((car) => {
          const row = document.createElement("div");
          row.className = "account-fav-item";
          row.innerHTML = `
            <img src="${car.image}" alt="${car.brand} ${car.model}">
            <div class="account-fav-item__info">
              <strong>${car.brand} ${car.model}</strong>
              <span>${car.fuelType} • ${car.segment}</span>
            </div>
            <div class="account-fav-item__actions">
              <button type="button" class="btn btn--secondary btn--sm" data-detail-type="car" data-detail-id="${car.id}">İncele</button>
              <button type="button" class="btn btn--secondary btn--sm" data-fav-id="${car.id}">Çıkar</button>
            </div>`;
          favListEl.appendChild(row);
        });
      }

      // Questions & Answers
      const qListEl = $("#account-questions-list");
      const questions = getUserQuestions();
      qListEl.innerHTML = "";
      if (!questions.length) {
        qListEl.innerHTML = `<p class="search-empty">Henüz sorduğunuz bir soru yok. Herhangi bir araç sayfasından "Bu Konuda Bilgi Al" butonuna basarak soru sorabilirsiniz.</p>`;
      } else {
        questions.forEach((q) => {
          const card = document.createElement("div");
          card.className = "question-card";
          const isAnswered = q.status === "Cevaplandı" && q.answer;
          card.innerHTML = `
            <div class="question-card__header">
              <span class="question-card__topic">${q.topic} • ${q.date}</span>
              <span class="question-status ${isAnswered ? "question-status--answered" : "question-status--pending"}">${q.status}</span>
            </div>
            <p class="question-card__text">${q.question}</p>
            ${
              isAnswered
                ? `<div class="question-answer-box"><strong>OtoRehber Cevabı</strong>${q.answer}</div>`
                : ""
            }`;
          qListEl.appendChild(card);
        });
      }
    };

    document.addEventListener("click", (e) => {
      const favEl = e.target.closest("[data-fav-id]");
      if (favEl) {
        e.stopPropagation();
        toggleFavorite(favEl.dataset.favId);
        return;
      }

      const catFilterEl = e.target.closest("[data-category-filter]");
      if (catFilterEl) {
        const fuel = catFilterEl.dataset.categoryFilter || "Tümü";
        const body = catFilterEl.dataset.categoryBody || "Tümü";
        setBrandCatalogFilter(fuel, body, "Tümü");
        nav.showPageView("brands");
        return;
      }

      const detailBtn = e.target.closest("[data-detail-id]");
      if (detailBtn) {
        openDetail(detailBtn.dataset.detailType, detailBtn.dataset.detailId);
        return;
      }

      if (e.target.closest("[data-open-account]")) {
        const user = getCurrentUser();
        if (!user) {
          switchAuthTab("login");
          openModal(authModal, $("#login-email"));
          return;
        }
        renderAccountModal();
        switchAccountTab("favs");
        openModal(accountModal, $("#tab-acc-favs"));
        return;
      }

      if (e.target.closest("[data-open-contact]")) {
        if (!e.target.closest("#detail-modal")) {
          pendingContactTopic = "Genel Bilgi Talebi";
        }
        const user = getCurrentUser();
        if (user) {
          $("#contact-name").value = user.name;
          $("#contact-email").value = user.email;
        }
        $("#contact-feedback").textContent = "";
        $("#contact-feedback").className = "form-feedback";
        openModal(contactModal, $("#contact-message"));
      }

      const authBtn = e.target.closest("[data-open-auth]");
      if (authBtn) {
        switchAuthTab(authBtn.dataset.openAuth || "login");
        openModal(
          authModal,
          authBtn.dataset.openAuth === "register" ? $("#register-name") : $("#login-email")
        );
      }
    });

    // Auth Modal (Tabs, Password Toggle, Login & Register Validation, Session State)
    const loginForm = $("#login-form");
    const registerForm = $("#register-form");
    const loginFeedback = $("#login-feedback");
    const registerFeedback = $("#register-feedback");

    const switchAuthTab = (tabName) => {
      const isLogin = tabName === "login";
      $("#tab-login").classList.toggle("is-active", isLogin);
      $("#tab-login").setAttribute("aria-selected", String(isLogin));
      $("#tab-register").classList.toggle("is-active", !isLogin);
      $("#tab-register").setAttribute("aria-selected", String(!isLogin));

      loginForm.hidden = !isLogin;
      registerForm.hidden = isLogin;
      loginFeedback.textContent = "";
      loginFeedback.className = "form-feedback";
      registerFeedback.textContent = "";
      registerFeedback.className = "form-feedback";
    };

    $$("[data-auth-tab]").forEach((tab) => {
      tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
    });

    $$("[data-toggle-password]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        btn.textContent = isPassword ? "Gizle" : "Göster";
        btn.setAttribute("aria-label", isPassword ? "Şifreyi gizle" : "Şifreyi göster");
      });
    });

    const updateAuthUI = () => {
      const user = getCurrentUser();
      const isLoggedIn = Boolean(user);
      $("#navbar-auth").hidden = isLoggedIn;
      $("#navbar-user").hidden = !isLoggedIn;
      $("#mobile-auth-actions").hidden = isLoggedIn;
      $("#mobile-user-actions").hidden = !isLoggedIn;

      if (isLoggedIn) {
        $("#navbar-user-name").textContent = `Hesabım (${user.name})`;
        $("#mobile-user-name").textContent = user.name;
      }
      refreshBrandCatalog();
      updateDetailFavBtn();
    };

    const logout = () => {
      localStorage.removeItem("aura-user");
      updateAuthUI();
      if (!accountModal.hidden) closeAllModals();
    };

    $("#logout-btn").addEventListener("click", logout);
    $("#mobile-logout-btn").addEventListener("click", logout);

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#login-email").value.trim();
      const password = $("#login-password").value;

      if (!email || !email.includes("@") || password.length < 6) {
        loginFeedback.textContent = "Lütfen geçerli bir e-posta ve en az 6 karakterli şifre girin.";
        loginFeedback.className = "form-feedback is-error";
        return;
      }

      const displayName = email.split("@")[0];
      localStorage.setItem("aura-user", JSON.stringify({ name: displayName, email }));
      updateAuthUI();
      loginFeedback.textContent = "Giriş başarılı! Yönlendiriliyorsunuz...";
      loginFeedback.className = "form-feedback is-success";
      loginForm.reset();
      setTimeout(closeAllModals, 650);
    });

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#register-name").value.trim();
      const email = $("#register-email").value.trim();
      const password = $("#register-password").value;
      const confirm = $("#register-password-confirm").value;
      const terms = $("#register-terms").checked;

      if (!name || !email || !email.includes("@")) {
        registerFeedback.textContent = "Lütfen adınızı ve geçerli bir e-posta adresini girin.";
        registerFeedback.className = "form-feedback is-error";
        return;
      }
      if (password.length < 6) {
        registerFeedback.textContent = "Şifreniz en az 6 karakter olmalıdır.";
        registerFeedback.className = "form-feedback is-error";
        return;
      }
      if (password !== confirm) {
        registerFeedback.textContent = "Şifreler eşleşmiyor. Lütfen kontrol edin.";
        registerFeedback.className = "form-feedback is-error";
        return;
      }
      if (!terms) {
        registerFeedback.textContent = "Devam etmek için kullanım koşullarını onaylamalısınız.";
        registerFeedback.className = "form-feedback is-error";
        return;
      }

      localStorage.setItem("aura-user", JSON.stringify({ name, email }));
      updateAuthUI();
      registerFeedback.textContent = "Hesabınız oluşturuldu ve oturum açıldı!";
      registerFeedback.className = "form-feedback is-success";
      registerForm.reset();
      setTimeout(closeAllModals, 700);
    });

    updateAuthUI();

    // Generate automatic helpful editorial answer for saved user questions
    const buildAutoAnswer = (topic, questionText) => {
      const qLower = `${topic} ${questionText}`.toLowerCase();
      const matchedCar = (data.carModels || []).find(
        (c) =>
          qLower.includes(c.brand.toLowerCase()) ||
          qLower.includes(c.model.split("(")[0].trim().toLowerCase())
      );

      if (matchedCar) {
        return `${matchedCar.brand} ${matchedCar.model} (${matchedCar.specs.motor}, ${matchedCar.specs.tuketim}) hakkında: ${matchedCar.advice} Öne çıkan kronik kontrol noktaları: ${matchedCar.chronics[0]}.`;
      }
      return "Sorunuz OtoRehber editör ekibi tarafından yanıtlandı: İlgilendiğiniz model için alım öncesi yetkili/bağımsız ekspertiz yaptırmanızı, servis bakım geçmişini ve şanzıman/DPF durumunu kontrol etmenizi öneririz.";
    };

    // Contact Form (forwards to contactEmail via FormSubmit + mailto fallback, and saves to user account if logged in)
    const contactForm = $("#contact-form");
    const feedback = $("#contact-feedback");

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#contact-name").value.trim();
      const email = $("#contact-email").value.trim();
      const message = $("#contact-message").value.trim();
      const targetEmail = data.brand.contactEmail || "berat_yazicioglu25@erdogan.edu.tr";
      const submitBtn = $('button[type="submit"]', contactForm);

      if (!name || !email || !email.includes("@") || !message) {
        feedback.textContent = "Lütfen tüm alanları geçerli bilgilerle doldurun.";
        feedback.className = "form-feedback is-error";
        return;
      }

      const user = getCurrentUser();
      const topic = pendingContactTopic || "Genel Bilgi Talebi";
      if (user) {
        const key = `otorehber-questions-${user.email}`;
        const list = getUserQuestions();
        const qId = `q-${Date.now()}`;
        list.unshift({
          id: qId,
          topic,
          question: message,
          date: new Date().toLocaleDateString("tr-TR"),
          status: "Yanıt Bekliyor",
          answer: ""
        });
        localStorage.setItem(key, JSON.stringify(list));

        setTimeout(() => {
          const currentList = getUserQuestions();
          const target = currentList.find((item) => item.id === qId);
          if (target) {
            target.status = "Cevaplandı";
            target.answer = buildAutoAnswer(topic, message);
            localStorage.setItem(key, JSON.stringify(currentList));
            if (!accountModal.hidden) renderAccountModal();
          }
        }, 1200);
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Gönderiliyor...";
      feedback.textContent = "";
      feedback.className = "form-feedback";

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            _subject: `OtoRehber İletişim: ${topic}`,
            konu: topic,
            message
          })
        });

        if (!res.ok) throw new Error("FormSubmit error");

        feedback.textContent = user
          ? `Mesajınız ${targetEmail} adresine iletildi ve Hesabım > Sorularım bölümüne kaydedildi.`
          : `Mesajınız ${targetEmail} adresine başarıyla iletildi!`;
        feedback.className = "form-feedback is-success";
        contactForm.reset();
      } catch {
        const mailtoSubject = encodeURIComponent(`OtoRehber İletişim: ${topic}`);
        const mailtoBody = encodeURIComponent(`Gönderen: ${name} (${email})\nKonu: ${topic}\n\n${message}`);
        const mailtoUrl = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
        feedback.innerHTML = `Doğrudan gönderim yapılamadı. <a href="${mailtoUrl}" style="text-decoration:underline;color:var(--accent-sage);">Buraya tıklayarak ${targetEmail} adresine e-posta uygulamanızla gönderebilirsiniz.</a>`;
        feedback.className = "form-feedback is-success";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Mesajı Gönder";
      }
    });

    return { closeAllModals, allModals, openDetail };
  }

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function openFaqItem(targetItem) {
    $$(".faq-item").forEach((item) => {
      const isTarget = item === targetItem;
      const shouldOpen = isTarget && !item.classList.contains("is-open");
      item.classList.toggle("is-open", shouldOpen);
      $(".faq-question", item).setAttribute("aria-expanded", String(shouldOpen));
    });
  }

  function initFaq() {
    $("#faq-list").addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-question");
      if (!btn) return;
      openFaqItem(btn.closest(".faq-item"));
    });
  }

  /* ------------------------------------------------------------------------
     6. GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lightbox = $("#lightbox");
    const imgEl = $("#lightbox-img");
    const captionEl = $("#lightbox-caption");
    let currentIndex = 0;

    const showSlide = (idx) => {
      const total = data.gallery.length;
      currentIndex = (idx + total) % total;
      const item = data.gallery[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      captionEl.textContent = `${item.caption} (${currentIndex + 1} / ${total})`;
    };

    const openLightbox = (idx) => {
      showSlide(idx);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      $("#lightbox-close").focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    $("#gallery-grid").addEventListener("click", (e) => {
      const itemBtn = e.target.closest("[data-gallery-index]");
      if (!itemBtn) return;
      openLightbox(Number(itemBtn.dataset.galleryIndex));
    });

    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("[data-close-lightbox]").addEventListener("click", closeLightbox);
    $("#lightbox-prev").addEventListener("click", () => showSlide(currentIndex - 1));
    $("#lightbox-next").addEventListener("click", () => showSlide(currentIndex + 1));

    return { lightbox, closeLightbox, showSlide, getIndex: () => currentIndex };
  }

  /* ------------------------------------------------------------------------
     7. SCROLL REVEAL & STATS COUNTER
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = $$(".reveal");
    const statEls = $$("[data-stat-target]");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      statEls.forEach((el) => {
        el.textContent = `${el.dataset.statTarget}${el.dataset.statSuffix || ""}`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    reveals.forEach((el) => revealObserver.observe(el));

    const animateCounter = (el) => {
      const target = Number(el.dataset.statTarget) || 0;
      const suffix = el.dataset.statSuffix || "";
      if (target === 0) {
        el.textContent = `0${suffix}`;
        return;
      }

      const duration = 1200;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    statEls.forEach((el) => statsObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. OTOREHBER ASİSTAN BOT
     ------------------------------------------------------------------------ */
  function initBot(modals, nav) {
    const launcher = $("#bot-launcher");
    const win = $("#bot-window");
    const closeBtn = $("#bot-close-btn");
    const messagesEl = $("#bot-messages");
    const form = $("#bot-form");
    const input = $("#bot-input");
    let greeted = false;

    const appendMsg = (text, sender = "bot", action = null) => {
      const div = document.createElement("div");
      div.className = `bot-msg bot-msg--${sender}`;
      div.textContent = text;
      if (action) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bot-msg__action";
        btn.textContent = action.label;
        btn.addEventListener("click", action.onClick);
        div.appendChild(document.createElement("br"));
        div.appendChild(btn);
      }
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    };

    const setOpen = (open) => {
      win.hidden = !open;
      launcher.setAttribute("aria-expanded", String(open));
      if (open) {
        if (!greeted) {
          greeted = true;
          appendMsg(
            "Merhaba! Ben OtoBot. Bana marka, model, benzinli/dizel/elektrikli seçenekleri veya kronik sorunlar hakkında soru sorabilirsiniz."
          );
        }
        setTimeout(() => input.focus(), 30);
      }
    };

    let lastCar = null;

    const normalizeTr = (str) =>
      String(str || "")
        .toLowerCase()
        .replace(/ş/g, "s")
        .replace(/ı/g, "i")
        .replace(/ğ/g, "g")
        .replace(/ü/g, "u")
        .replace(/ö/g, "o")
        .replace(/ç/g, "c")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const findMatchingCars = (nq) => {
      const padded = ` ${nq} `;
      const scored = [];
      (data.carModels || []).forEach((c) => {
        const brandN = normalizeTr(c.brand);
        const modelRaw = normalizeTr(c.model.split("(")[0]);
        const fullModelN = normalizeTr(c.model);
        let score = 0;

        if (modelRaw.length >= 2 && padded.includes(` ${modelRaw} `)) score += 10;
        else if (modelRaw.length >= 3 && nq.includes(modelRaw)) score += 7;

        const modelTokens = fullModelN.split(" ").filter((t) => t.length >= 3);
        modelTokens.forEach((tok) => {
          if (padded.includes(` ${tok} `)) score += 4;
        });

        if (brandN.length >= 3 && padded.includes(` ${brandN} `)) score += 3;
        if (score > 0) scored.push({ car: c, score });
      });

      scored.sort((a, b) => b.score - a.score);
      const unique = [];
      const seen = new Set();
      scored.forEach((item) => {
        if (!seen.has(item.car.id)) {
          seen.add(item.car.id);
          unique.push(item.car);
        }
      });
      return unique;
    };

    const getExtraCarKnowledge = (car) => {
      const m = normalizeTr(`${car.brand} ${car.model} ${car.specs.motor} ${car.specs.sanziman} ${car.fuelType}`);
      const hpMatch = String(car.specs.guc || "").match(/(\d{2,4})\s*(?:HP|PS)/i);
      const hp = hpMatch ? Number(hpMatch[1]) : 110;

      let accel = "~10.0 - 11.5 sn (0-100 km/s)";
      let topSpeed = "~185 - 195 km/s";
      if (hp >= 700) {
        accel = "~2.5 - 3.3 sn (0-100 km/s)";
        topSpeed = "310 - 350+ km/s";
      } else if (hp >= 400) {
        accel = "~3.5 - 4.8 sn (0-100 km/s)";
        topSpeed = "250 - 305 km/s";
      } else if (hp >= 220) {
        accel = "~5.8 - 7.3 sn (0-100 km/s)";
        topSpeed = "230 - 250 km/s";
      } else if (hp >= 140) {
        accel = "~8.2 - 9.4 sn (0-100 km/s)";
        topSpeed = "205 - 220 km/s";
      } else if (hp <= 85) {
        accel = "~12.5 - 15.5 sn (0-100 km/s)";
        topSpeed = "155 - 172 km/s";
      }

      let trunk = "360 - 420 L (günlük aile kullanımına uygun)";
      let drive = "Önden Çekiş";
      if (car.bodyType === "Sedan") trunk = "470 - 530 L geniş sedan bagaj";
      else if (car.bodyType === "SUV & Crossover") trunk = "450 - 600 L yüksek yükleme eşikli bagaj";
      else if (car.bodyType === "Coupe / Liftback") trunk = hp >= 350 ? "110 - 320 L spor/GT bagaj" : "420 - 500 L pratik liftback bagaj";
      else if (car.bodyType === "Hatchback") trunk = "280 - 380 L şehir içi pratik bagaj";

      if (m.includes("4x4") || m.includes("awd") || m.includes("quattro") || m.includes("xdrive") || m.includes("4matic") || m.includes("q4")) {
        drive = "Dört Çeker (AWD / 4x4)";
      } else if (m.includes("arkadan itis") || m.includes("rwd") || m.includes("tofas") || m.includes("bmw 3") || m.includes("bmw 5") || m.includes("giulia") || m.includes("ferrari") || m.includes("porsche 911")) {
        drive = "Arkadan İtiş (RWD)";
      }

      let maintenance = "Standart periyodik bakım (10.000-15.000 km'de bir yağ & filtre).";
      if (m.includes("elektrik")) {
        maintenance = "Motor yağı, triger ve buji yok; bakım maliyeti içten yanmalılara göre %50-60 daha düşüktür. Batarya sağlığı (SOH) ve lastik basıncı takip edilmelidir.";
      } else if (m.includes("tofas") || m.includes("toros") || m.includes("renault 19")) {
        maintenance = "Parça ve işçilik Türkiye'nin en ucuz seviyesindedir. Alırken motorun hararet geçmişine, taban sacı/marşpiyel pasına ve LPG mikser/regülatör tarihine bakın.";
      } else if (m.includes("dsg") || m.includes("dct") || m.includes("edc") || m.includes("tct") || m.includes("powershift")) {
        maintenance = "Çift kavramalı şanzımanda yoğun dur-kalkta N'ye almak ve 60.000 km'de şanzıman yağı kontrolü ömrü uzatır; ekspertizde kavrama titremesi test edilmelidir.";
      } else if (m.includes("puretech")) {
        maintenance = "1.2 PureTech (eski nesil) ıslak triger kayışı içerir; 60.000 km'de kayış genişliği kontrolü ve doğru spesifikasyonlu yağ kullanımı kritiktir.";
      } else if (m.includes("multijet") || m.includes("dci") || m.includes("tdi") || m.includes("bluehdi") || m.includes("dizel")) {
        maintenance = "Dizel partikül filtresi (DPF) ve AdBlue sistemi için haftada en az 1 kez 20 dakika sabit devirli uzun yol/çevre yolu sürüşü önerilir.";
      }

      const fastResale = /fiat|renault|volkswagen|toyota|honda|hyundai|dacia|tofas|ford|opel/.test(m);
      const market = fastResale
        ? "Türkiye ikinci el piyasasında likiditesi çok yüksektir; temiz örnekleri hızlı alıcı bulur."
        : hp >= 350
        ? "Özel/niş segmentte yer aldığı için yetkili servis kayıtlı, boyasız ve orijinal örnekleri değerini korur."
        : "Segmentinde bilinirliği iyi; donanım ve düzenli servis geçmişi satış hızını doğrudan belirler.";

      return { accel, topSpeed, trunk, drive, maintenance, market };
    };

    const buildCarReply = (car, nq) => {
      lastCar = car;
      const extra = getExtraCarKnowledge(car);
      const shortName = `${car.brand} ${car.model.split("(")[0].trim()}`;

      if (/bagaj|genis|aile|bebek|koltuk|boyut|sigar/.test(nq)) {
        return {
          text: `${shortName} — Alan & Aile Analizi:\n• Bagaj & Kasa: ${extra.trunk} (${car.bodyType})\n• Çekiş: ${extra.drive}\n• Aile Artısı: ${car.pros[0]}\n• Dikkat: ${car.chronics[0]}`,
          action: { label: `${shortName} Detayını Aç`, onClick: () => modals.openDetail("car", car.id) }
        };
      }

      if (/hiz|0 100|kac basar|performans|ceki|beygir|tork|motor/.test(nq)) {
        return {
          text: `${shortName} — Performans & Mekanik:\n• Güç: ${car.specs.guc} (${car.specs.motor})\n• Tahmini 0-100: ${extra.accel} | Son Hız: ${extra.topSpeed}\n• Şanzıman & Çekiş: ${car.specs.sanziman} • ${extra.drive}\n• Öneri: ${car.advice}`,
          action: { label: `${shortName} Detayını Aç`, onClick: () => modals.openDetail("car", car.id) }
        };
      }

      if (/bakim|masraf|triger|ekspertiz|alirken|kronik|ariza|sorun|piyasa|satilir/.test(nq)) {
        return {
          text: `${shortName} — Bakım, Kronik & Ekspertiz:\n• Bakım/Servis: ${extra.maintenance}\n• Başlıca Kronik: ${car.chronics[0]}\n• İkinci El Piyasası: ${extra.market}\n• Uzman Tavsiyesi: ${car.advice}`,
          action: { label: `${shortName} Detayını Aç`, onClick: () => modals.openDetail("car", car.id) }
        };
      }

      return {
        text: `${car.brand} ${car.model} (${car.years} • ${car.fuelType}):\n• Motor/Tüketim: ${car.specs.guc} • ${car.specs.tuketim}\n• Site Dışı Ekstra: ${extra.accel}, ${extra.drive}, ${extra.trunk}\n• Bakım & Piyasa: ${extra.maintenance} ${extra.market}\n• Tavsiye: ${car.advice}`,
        action: { label: `${shortName} Detayını Aç`, onClick: () => modals.openDetail("car", car.id) }
      };
    };

    const getBotReply = (query) => {
      const q = query.trim();
      const nq = normalizeTr(q);
      if (!nq) return null;

      // 0. Greetings & OtoBot personality
      if (/^(merhaba|selam|slm|hey|gunaydin|iyi aksamlar|naber|nasilsin|kimsin|adin ne)/.test(nq)) {
        return {
          text: "Merhaba! Ben OtoBot, OtoRehber'in akıllı otomobil asistanıyım. Sadece sitedeki verileri değil; 0-100 hızlanmaları, bagaj hacimleri, bakım maliyetleri, ikinci el piyasası, ekspertiz ipuçları ve iki aracın karşılaştırmasını da anlatabilirim. Ne merak ediyorsun?"
        };
      }

      if (/tesekkur|sag ol|eyvallah|harikas|super/.test(nq) && nq.length < 35) {
        return {
          text: "Rica ederim! Başka bir model, arıza ya da karşılaştırma merak edersen buradayım."
        };
      }

      // 1. Check matching car(s)
      const matchedCars = findMatchingCars(nq);
      const wantsCompare = /karsilastir|fark|mi y|mi |hangisi|vs/.test(nq);

      if (matchedCars.length >= 2 && (wantsCompare || matchedCars.length === 2)) {
        const [c1, c2] = matchedCars;
        const e1 = getExtraCarKnowledge(c1);
        const e2 = getExtraCarKnowledge(c2);
        return {
          text: `${c1.brand} ${c1.model.split("(")[0].trim()} vs ${c2.brand} ${c2.model.split("(")[0].trim()}:\n1) ${c1.brand}: ${c1.specs.guc}, ${c1.specs.tuketim}, ${e1.drive}. Avantaj: ${c1.pros[0]}\n2) ${c2.brand}: ${c2.specs.guc}, ${c2.specs.tuketim}, ${e2.drive}. Avantaj: ${c2.pros[0]}\nKarar: Ekonomi/piyasa için ${e1.market.includes("yüksek") ? c1.brand : c2.brand}, sürüş karakteri için beğendiğin gövde tipini seçip detaylı tabloya bakabilirsin.`,
          action: {
            label: "Karşılaştırma Bölümüne Git",
            onClick: () => {
              setOpen(false);
              document.getElementById("compare")?.scrollIntoView({ behavior: "smooth" });
            }
          }
        };
      }

      if (matchedCars.length >= 1) {
        return buildCarReply(matchedCars[0], nq);
      }

      // Follow-up question on last discussed car
      if (lastCar && /bagaj|hiz|0 100|bakim|masraf|kronik|alirken|ekspertiz|piyasa|satilir|aile|yakiti|kac beygir/.test(nq)) {
        return buildCarReply(lastCar, nq);
      }

      // 2. Deep automotive Q&A knowledge base
      if (/dsg|cift kavrama|edc|dct|s tronic|powershift/.test(nq)) {
        return {
          text: "Çift kavramalı şanzımanlar (DSG, EDC, TCT, 7DCT) çok hızlı vites atar ve az yakar; ancak kuru kavramalı versiyonlar yoğun şehir içi dur-kalkta ısınabilir. Alırken soğukta kalkışta titreme var mı kontrol edin, kırmızı ışıkta uzun beklerken N'ye alın ve 60-80 bin km'de mekatronik/kavrama bakımını aksatmayın."
        };
      }

      if (/cvt|e cvt|x tronic|multidrive/.test(nq)) {
        return {
          text: "CVT şanzımanlar (Toyota e-CVT, Honda CVT, Nissan X-Tronic) vites sarsıntısı yaşatmaz ve şehir içinde çok sorunsuzdur. Özellikle Toyota e-CVT gezegen dişli kullandığı için neredeyse ömürlüktür; klasik kayışlı CVT'lerde ise her 50-60 bin km'de şanzıman yağı değişimi şarttır."
        };
      }

      if (/puretech|islak kayis/.test(nq)) {
        return {
          text: "1.2 PureTech (2023 öncesi) motorlarda triger kayışı motor yağının içinde çalışır. Yanlış yağ kullanımı veya kısa mesafe sürüş kayışı aşındırıp yağ süzgecini tıkayabilir. 2024+ yeni Hybrid versiyonlarda ise bu sorun zincirli sisteme geçilerek çözüldü."
        };
      }

      if (/dpf|adblue|partikul/.test(nq)) {
        return {
          text: "DPF (Dizel Partikül Filtresi) sürekli kısa mesafe ve düşük devirde tıkanır; 2 haftada bir 20 dakika 2500+ devirde çevre yolu sürüşü kurumları yakar. AdBlue uyarılarında ise donma/kristalleşmeyi önlemek için kaliteli sertifikalı AdBlue kullanılmalı ve depo kapağı temiz tutulmalıdır."
        };
      }

      if (/lpg|otogaz|tuplu/.test(nq)) {
        return {
          text: "LPG; atmosferik çok nokta enjeksiyonlu motorlarda (Fiat Fire, Hyundai MPI, Toyota Valvematic, Renault Energy, Tofaş/Toros) çok uyumludur ve yakıt maliyetini %40-45 düşürür. Direkt enjeksiyonlu turbolarda ise özel sıvı/karma LPG kitleri gerekir. Sübap ayarı ve 10 bin km'de LPG filtresi değişimi ömrü korur."
        };
      }

      if (/ilk araba|acemi|ogrenci|butce|ucuz|ekonomik|az yakan/.test(nq)) {
        return {
          text: "İlk araba veya bütçe dostu seçeneklerde yedek parçası ucuz ve piyasası hızlı modeller öne çıkar: 1) Fiat Egea / Linea 1.3 MultiJet, 2) Hyundai i20 1.4 MPI veya Kia Rio, 3) Renault Clio / Dacia Sandero ECO-G, 4) Düşük bütçede Tofaş Doğan SLX veya Renault 19 1.6e LPG.",
          action: {
            label: "LPG'li Araçları Gör",
            onClick: () => {
              setBrandCatalogFilter("LPG", "Tümü", "Tümü");
              nav.showPageView("brands");
              setOpen(false);
            }
          }
        };
      }

      if (/aile|7 kisilik|genis|uzun yol/.test(nq)) {
        return {
          text: "Geniş aile ve uzun yol için bagaj + konfor dengesinde: Sedan'da Skoda Superb / VW Passat / Toyota Corolla; MPV/7 Kişilik'te Dacia Jogger / Lodgy / Kia Sorento; SUV'da Volvo XC60 / Peugeot 5008 / Dacia Bigster öne çıkar."
        };
      }

      if (/ekspertiz|tramer|hasar|ikinci el|kilometre|alirken/.test(nq)) {
        return {
          text: "İkinci el alırken altın kurallar: 1) Şasi, podye, direkler ve airbag orijinalliğini kurumsal ekspertizde kontrol ettirin. 2) Beyin (OBD) taramasıyla gerçek km ve enjektör/DPF değerlerine bakın. 3) 5664 Tramer + TÜVTÜRK muayene km geçmişini sorgulayın. 4) Motor soğukken ilk çalıştırmada duman ve şanzıman geçişini test edin."
        };
      }

      if (/hibrit|elektrik|sarj|menzil|batarya|togg|tesla/.test(nq)) {
        return {
          text: "Şehir içi günde 30-80 km yapıyorsanız ve ev/iş yerinde priz varsa tam elektrikli (Togg T10X, Tesla Model Y, Kia EV3) yakıt giderini 5'te 1'e indirir. Şarj imkanı yoksa kendi kendini şarj eden tam hibrit (Toyota Corolla Hybrid, Renault Austral E-Tech) en zahmetsiz çözümdür.",
          action: {
            label: "Elektrikli Araçları Gör",
            onClick: () => {
              setBrandCatalogFilter("Elektrikli", "Tümü", "Tümü");
              nav.showPageView("brands");
              setOpen(false);
            }
          }
        };
      }

      if (/dizel/.test(nq)) {
        return {
          text: "Yılda 15.000 km üzeri uzun yol yapıyorsanız dizel hala çok mantıklıdır: Renault 1.5 Blue dCi, Fiat 1.6 MultiJet, VW 2.0 TDI ve Peugeot 1.5 BlueHDi en verimli motorlardır.",
          action: {
            label: "Bütün Dizel Arabaları Gör",
            onClick: () => {
              setBrandCatalogFilter("Dizel", "Tümü", "Tümü");
              nav.showPageView("brands");
              setOpen(false);
            }
          }
        };
      }

      if (/benzin/.test(nq)) {
        return {
          text: "Benzinli tarafta sorunsuzluk için Hyundai/Kia 1.4 MPI ve Toyota 1.5; canlı turbo performans için Renault 1.3 TCe, VW 1.5 TSI ve Honda 1.5 VTEC Turbo öne çıkar.",
          action: {
            label: "Bütün Benzinli Arabaları Gör",
            onClick: () => {
              setBrandCatalogFilter("Benzinli", "Tümü", "Tümü");
              nav.showPageView("brands");
              setOpen(false);
            }
          }
        };
      }

      if (/favori|hesap|kayit|tema|bordo/.test(nq)) {
        return {
          text: "Sağ üstten Kayıt Ol / Giriş Yap yaparak araçları favorileyebilir ve sorularınızı takip edebilirsiniz. Ayrıca tema butonuna tıklayarak Bordo-Mavi, Siyah ve Kırmızı temalar arasında geçiş yapabilirsiniz!"
        };
      }

      // 3. Smart general fallback
      return {
        text: `"${q}" hakkında en doğru yönlendirmeyi yapabilmem için merak ettiğiniz marka/modeli (ör. "Doğan SLX bakımı nasıl?", "Golf mü Megane mı?", "Duster 4x4 alınır mı?") yazabilir veya tüm kataloğu filtreleyebilirsiniz. İsterseniz doğrudan uzman ekibimize de soru gönderebilirsiniz.`,
        action: {
          label: "Marka & Model Rehberini Aç",
          onClick: () => {
            nav.showPageView("brands");
            setOpen(false);
          }
        }
      };
    };

    const handleUserQuery = (text) => {
      const clean = text.trim();
      if (!clean) return;
      appendMsg(clean, "user");
      const reply = getBotReply(clean);
      if (reply) {
        setTimeout(() => appendMsg(reply.text, "bot", reply.action), 220);
      }
    };

    const widget = $("#bot-widget");
    const header = $(".bot-window__header", win);
    const POS_KEY = "otorehber-bot-pos";
    let suppressNextClick = false;

    const updateOpenDirection = (left, top) => {
      if (!widget) return;
      const inBottomHalf = top > window.innerHeight * 0.45;
      const inRightHalf = left > window.innerWidth * 0.45;
      widget.style.flexDirection = inBottomHalf ? "column" : "column-reverse";
      widget.style.alignItems = inRightHalf ? "flex-end" : "flex-start";
    };

    const applyWidgetPos = (left, top) => {
      if (!widget) return;
      const margin = 8;
      const maxLeft = Math.max(margin, window.innerWidth - widget.offsetWidth - margin);
      const maxTop = Math.max(margin, window.innerHeight - widget.offsetHeight - margin);
      const clampedLeft = Math.min(Math.max(margin, left), maxLeft);
      const clampedTop = Math.min(Math.max(margin, top), maxTop);
      widget.style.left = `${clampedLeft}px`;
      widget.style.top = `${clampedTop}px`;
      widget.style.right = "auto";
      widget.style.bottom = "auto";
      updateOpenDirection(clampedLeft, clampedTop);
      return { left: clampedLeft, top: clampedTop };
    };

    try {
      const savedPos = JSON.parse(localStorage.getItem(POS_KEY) || "null");
      if (savedPos && typeof savedPos.left === "number" && typeof savedPos.top === "number") {
        applyWidgetPos(savedPos.left, savedPos.top);
      }
    } catch {
      // ignore invalid storage
    }

    const bindDragHandle = (handle) => {
      if (!handle || !widget) return;
      handle.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        if (e.target.closest("#bot-close-btn")) return;

        const rect = widget.getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        const startLeft = rect.left;
        const startTop = rect.top;
        let moved = false;

        handle.setPointerCapture?.(e.pointerId);

        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          if (!moved && Math.hypot(dx, dy) > 5) {
            moved = true;
            widget.classList.add("is-dragging");
          }
          if (moved) {
            applyWidgetPos(startLeft + dx, startTop + dy);
          }
        };

        const onUp = (ev) => {
          handle.releasePointerCapture?.(ev.pointerId);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          widget.classList.remove("is-dragging");

          if (moved) {
            suppressNextClick = true;
            setTimeout(() => {
              suppressNextClick = false;
            }, 60);
            const finalRect = widget.getBoundingClientRect();
            const saved = applyWidgetPos(finalRect.left, finalRect.top);
            if (saved) {
              localStorage.setItem(POS_KEY, JSON.stringify(saved));
            }
          }
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });
    };

    bindDragHandle(launcher);
    bindDragHandle(header);

    window.addEventListener("resize", () => {
      if (!widget || !widget.style.left) return;
      const rect = widget.getBoundingClientRect();
      applyWidgetPos(rect.left, rect.top);
    });

    launcher.addEventListener("click", () => {
      if (suppressNextClick) return;
      setOpen(win.hidden);
      if (widget && widget.style.left) {
        const rect = widget.getBoundingClientRect();
        applyWidgetPos(rect.left, rect.top);
      }
    });
    closeBtn.addEventListener("click", () => setOpen(false));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserQuery(input.value);
      input.value = "";
    });

    $("#bot-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-bot-prompt]");
      if (chip) handleUserQuery(chip.dataset.botPrompt);
    });

    return { setOpen, isOpen: () => !win.hidden };
  }

  /* ------------------------------------------------------------------------
     9. CAR COMPARISON (Side-by-Side up to 3 Cars + Motor/HP Selector)
     ------------------------------------------------------------------------ */
  let compareSlots = [null, null, null];
  let compareVariantIdx = [0, 0, 0];
  let toggleCarCompare = () => {};

  function isCarInCompare(carId) {
    return compareSlots.includes(carId);
  }

  function initCompare(nav, modals) {
    const selects = [$("#compare-slot-0"), $("#compare-slot-1"), $("#compare-slot-2")];
    const grid = $("#compare-grid");
    const clearBtn = $("#compare-clear-btn");
    const bar = $("#compare-bar");
    const barText = $("#compare-bar-text");
    const barNames = $("#compare-bar-names");
    const barGo = $("#compare-bar-go");
    const barClear = $("#compare-bar-clear");
    const detailCompareBtn = $("#detail-modal-compare-btn");

    // Populate dropdowns grouped by brand
    const populateSelect = (sel, slotIdx) => {
      sel.innerHTML = `<option value="">— Araç Seçin —</option>`;
      const brands = data.brands.filter((b) => b !== "Tümü");
      brands.forEach((brand) => {
        const group = document.createElement("optgroup");
        group.label = brand;
        data.carModels
          .filter((c) => c.brand === brand)
          .forEach((car) => {
            const opt = document.createElement("option");
            opt.value = car.id;
            opt.textContent = `${car.model} (${car.bodyType})`;
            if (compareSlots[slotIdx] === car.id) opt.selected = true;
            group.appendChild(opt);
          });
        sel.appendChild(group);
      });
    };

    const updateCompareBar = () => {
      const selectedCars = compareSlots
        .map((id) => (data.carModels || []).find((c) => c.id === id))
        .filter(Boolean);

      if (!selectedCars.length) {
        bar.hidden = true;
      } else {
        bar.hidden = false;
        barText.textContent = `${selectedCars.length} araç karşılaştırmada`;
        barNames.textContent = selectedCars.map((c) => `${c.brand} ${c.model.split("(")[0].trim()}`).join(" vs ");
      }

      // Sync detail modal compare button if open
      if (detailCompareBtn && !detailCompareBtn.hidden) {
        const activeId = detailCompareBtn.dataset.activeCarId;
        const selected = activeId && isCarInCompare(activeId);
        detailCompareBtn.classList.toggle("is-selected", Boolean(selected));
        detailCompareBtn.textContent = selected ? "✓ Karşılaştırmada" : "⇄ Karşılaştır";
      }

      refreshBrandCatalog();
    };

    const renderCompareGrid = () => {
      selects.forEach((sel, idx) => {
        if (sel) sel.value = compareSlots[idx] || "";
      });

      const activePairs = compareSlots
        .map((id, slotIdx) => ({
          slotIdx,
          car: (data.carModels || []).find((c) => c.id === id)
        }))
        .filter((x) => Boolean(x.car));

      grid.innerHTML = "";
      if (!activePairs.length) {
        grid.innerHTML = `<p class="search-empty" style="grid-column:1/-1;">Karşılaştırmak için yukarıdan en az 2 araç seçin veya Marka &amp; Model sayfasından "⇄ Karşılaştır" butonuna basın.</p>`;
        return;
      }

      activePairs.forEach(({ slotIdx, car }) => {
        const variants = car.variants || [];
        const vIdx = Math.min(compareVariantIdx[slotIdx] || 0, Math.max(0, variants.length - 1));
        const activeVar = variants[vIdx] || car.specs;
        const fallback = car.fallbackImage || "assets/images/sedan.jpg";

        const card = document.createElement("article");
        card.className = "compare-card";
        card.innerHTML = `
          <div class="compare-card__media">
            <img src="${car.image}" alt="${car.brand} ${car.model}" onerror="this.onerror=null;this.src='${fallback}'">
          </div>
          <div class="compare-card__body">
            <div>
              <h3 class="compare-card__title">${car.brand} ${car.model}</h3>
              <p class="compare-card__subtitle">${car.bodyType} • ${car.years}</p>
            </div>
            <div>
              <label for="cmp-var-${slotIdx}" style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:5px;">Motor &amp; Beygir Seçeneği</label>
              <select id="cmp-var-${slotIdx}" class="compare-select" data-compare-var-slot="${slotIdx}">
                ${variants.map((vt, i) => `<option value="${i}"${i === vIdx ? " selected" : ""}>${vt.label}</option>`).join("")}
              </select>
            </div>
            <div class="compare-specs-list">
              <div class="compare-spec-row"><span>Yakıt</span><strong>${activeVar.fuel || car.fuelType}</strong></div>
              <div class="compare-spec-row"><span>Motor</span><strong>${activeVar.motor}</strong></div>
              <div class="compare-spec-row"><span>Güç</span><strong>${activeVar.guc}</strong></div>
              <div class="compare-spec-row"><span>Şanzıman</span><strong>${activeVar.sanziman}</strong></div>
              <div class="compare-spec-row"><span>Tüketim / Menzil</span><strong>${activeVar.tuketim}</strong></div>
            </div>
            <div class="spec-box spec-box--pros">
              <h4 class="spec-box__title">Avantajları</h4>
              <ul class="spec-box__list">${car.pros.map((p) => `<li>${p}</li>`).join("")}</ul>
            </div>
            <div class="spec-box spec-box--cons">
              <h4 class="spec-box__title">Dezavantajları &amp; Kronikler</h4>
              <ul class="spec-box__list">${car.chronics.map((c) => `<li>${c}</li>`).join("")}</ul>
            </div>
            <p class="detail-modal__advice">Alım Tavsiyesi: ${car.advice}</p>
            <button type="button" class="btn btn--secondary btn--sm" data-remove-compare-slot="${slotIdx}">Kaldır</button>
          </div>`;
        grid.appendChild(card);
      });
    };

    toggleCarCompare = (carId) => {
      const existingIdx = compareSlots.indexOf(carId);
      if (existingIdx !== -1) {
        compareSlots[existingIdx] = null;
        compareVariantIdx[existingIdx] = 0;
      } else {
        const emptyIdx = compareSlots.indexOf(null);
        if (emptyIdx !== -1) {
          compareSlots[emptyIdx] = carId;
          compareVariantIdx[emptyIdx] = 0;
        } else {
          compareSlots[2] = carId;
          compareVariantIdx[2] = 0;
        }
      }
      updateCompareBar();
      renderCompareGrid();
    };

    const clearCompare = () => {
      compareSlots = [null, null, null];
      compareVariantIdx = [0, 0, 0];
      updateCompareBar();
      renderCompareGrid();
    };

    selects.forEach((sel, idx) => {
      populateSelect(sel, idx);
      sel.addEventListener("change", () => {
        compareSlots[idx] = sel.value || null;
        compareVariantIdx[idx] = 0;
        updateCompareBar();
        renderCompareGrid();
      });
    });

    grid.addEventListener("change", (e) => {
      const varSel = e.target.closest("[data-compare-var-slot]");
      if (!varSel) return;
      const slotIdx = Number(varSel.dataset.compareVarSlot);
      compareVariantIdx[slotIdx] = Number(varSel.value);
      renderCompareGrid();
    });

    grid.addEventListener("click", (e) => {
      const remBtn = e.target.closest("[data-remove-compare-slot]");
      if (!remBtn) return;
      const slotIdx = Number(remBtn.dataset.removeCompareSlot);
      compareSlots[slotIdx] = null;
      compareVariantIdx[slotIdx] = 0;
      updateCompareBar();
      renderCompareGrid();
    });

    document.addEventListener("click", (e) => {
      const cmpBtn = e.target.closest("[data-compare-id]");
      if (cmpBtn) {
        e.stopPropagation();
        toggleCarCompare(cmpBtn.dataset.compareId);
      }
    });

    if (detailCompareBtn) {
      detailCompareBtn.addEventListener("click", () => {
        const cid = detailCompareBtn.dataset.activeCarId;
        if (cid) toggleCarCompare(cid);
      });
    }

    clearBtn.addEventListener("click", clearCompare);
    barClear.addEventListener("click", clearCompare);
    barGo.addEventListener("click", () => {
      modals.closeAllModals();
      nav.showPageView("compare");
    });

    updateCompareBar();
    renderCompareGrid();
  }

  /* ------------------------------------------------------------------------
     INITIALIZE ALL
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderSiteContent();
    initTheme();
    const nav = initNavigation();
    const modals = initModals(nav);
    initFaq();
    const lb = initLightbox();
    initScrollAnimations();
    const bot = initBot(modals, nav);
    initCompare(nav, modals);

    // Global Keyboard Shortcuts (Escape & Lightbox Arrows)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        nav.closeAllDropdowns();
        nav.setMobileOpen(false);
        modals.closeAllModals();
        if (bot.isOpen()) bot.setOpen(false);
        if (!lb.lightbox.hidden) lb.closeLightbox();
      } else if (!lb.lightbox.hidden) {
        if (e.key === "ArrowLeft") lb.showSlide(lb.getIndex() - 1);
        if (e.key === "ArrowRight") lb.showSlide(lb.getIndex() + 1);
      }
    });
  });
})();
