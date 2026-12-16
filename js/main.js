(() => {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // "Mercedes-Benz" -> "mercedes-benz", "SUV & Crossover" -> "suv-crossover"
  const slugify = (str) =>
    String(str || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/ş/g, "s").replace(/ı/g, "i").replace(/ğ/g, "g")
      .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  // Set once everything is initialised; resolves links like #brand:bmw, #fuel:dizel, #car:vw-golf
  let routeSiteLink = () => false;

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

    // Desktop & Mobile Navigation (hover dropdowns + mobile accordions)
    const desktopNav = $("#desktop-nav-list");
    const mobileNav = $("#mobile-nav-list");
    const chevron = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>`;

    const escapeHtml = (str) =>
      String(str ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

    const brandModelCounts = {};
    (data.carModels || []).forEach((c) => {
      brandModelCounts[c.brand] = (brandModelCounts[c.brand] || 0) + 1;
    });

    // Resolve the groups a navigation item shows in its dropdown
    const getNavGroups = (item) => {
      if (item.brandsMenu) {
        const brands = (data.brands || []).filter((b) => b !== "Tümü" && brandModelCounts[b]);
        return [
          {
            title: "Marka Seçin",
            brandGrid: true,
            links: brands.map((b) => ({
              label: b,
              href: `#brand:${slugify(b)}`,
              desc: `${brandModelCounts[b]} model`
            }))
          }
        ];
      }
      return (item.groups || []).map((g) => {
        if (g.featuredLinks) {
          return {
            title: g.title,
            links: (data.featured || []).map((f) => ({ label: f.title, href: `#featured:${f.id}`, desc: f.tag }))
          };
        }
        return g;
      });
    };

    const buildNavLinkEl = (link, className) => {
      const isAction = Boolean(link.action);
      const el = document.createElement(isAction ? "button" : "a");
      el.className = className;
      if (isAction) {
        el.type = "button";
        if (link.action === "contact") el.setAttribute("data-open-contact", "");
        if (link.action === "account") el.setAttribute("data-open-account", "");
        if (link.action === "bot") el.setAttribute("data-open-bot", "");
      } else {
        el.href = link.href;
      }
      return el;
    };

    data.navigation.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "navbar__item";
      const groups = getNavGroups(item);

      if (groups.length) {
        li.classList.add("navbar__item--has-dropdown");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "navbar__dropdown-trigger";
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-haspopup", "true");
        btn.setAttribute("aria-controls", `nav-dropdown-${idx}`);
        btn.dataset.navHref = item.href || "";
        btn.innerHTML = `${escapeHtml(item.label)} ${chevron}`;

        const menu = document.createElement("div");
        const isWide = item.wide || item.brandsMenu;
        menu.className = `navbar__dropdown${isWide ? " navbar__dropdown--mega" : ""}${item.brandsMenu ? " navbar__dropdown--brands" : ""}`;
        menu.id = `nav-dropdown-${idx}`;

        groups.forEach((g) => {
          const col = document.createElement("div");
          col.className = `navbar__dropdown-group${g.brandGrid ? " navbar__dropdown-group--brands" : ""}`;
          if (g.title) {
            const h = document.createElement("p");
            h.className = "navbar__dropdown-heading";
            h.textContent = g.title;
            col.appendChild(h);
          }
          const list = document.createElement("div");
          list.className = "navbar__dropdown-links";
          g.links.forEach((sub) => {
            const a = buildNavLinkEl(sub, `navbar__dropdown-link${g.brandGrid ? " navbar__dropdown-link--brand" : ""}`);
            a.innerHTML = `<span class="navbar__dropdown-title">${escapeHtml(sub.label)}</span>${sub.desc ? `<span class="navbar__dropdown-desc">${escapeHtml(sub.desc)}</span>` : ""}`;
            list.appendChild(a);
          });
          col.appendChild(list);
          menu.appendChild(col);
        });

        if (item.brandsMenu) {
          const footer = document.createElement("a");
          footer.className = "navbar__dropdown-footer";
          footer.href = "#brands";
          footer.innerHTML = `Bütün markaları ve modelleri gör ${createSvgArrow()}`;
          menu.appendChild(footer);
        }

        li.append(btn, menu);
      } else {
        const a = document.createElement("a");
        a.className = "navbar__link";
        a.href = item.href;
        a.textContent = item.label;
        li.appendChild(a);
      }
      desktopNav.appendChild(li);

      // Mobile: plain links become page buttons, dropdowns become accordions
      const mLi = document.createElement("li");
      if (groups.length) {
        const groupBtn = document.createElement("button");
        groupBtn.type = "button";
        groupBtn.className = "mobile-drawer__group-btn";
        groupBtn.setAttribute("aria-expanded", "false");
        groupBtn.setAttribute("aria-controls", `mobile-sub-${idx}`);
        groupBtn.innerHTML = `<span>${escapeHtml(item.label)}</span>${chevron}`;
        const sub = document.createElement("div");
        sub.className = "mobile-drawer__sublist";
        sub.id = `mobile-sub-${idx}`;
        sub.hidden = true;
        groups.forEach((g) => {
          if (g.title) {
            const h = document.createElement("p");
            h.className = "mobile-drawer__subheading";
            h.textContent = g.title;
            sub.appendChild(h);
          }
          const wrap = document.createElement("div");
          wrap.className = g.brandGrid ? "mobile-drawer__brand-grid" : "mobile-drawer__sublinks";
          g.links.forEach((link) => {
            const a = buildNavLinkEl(link, "mobile-drawer__sublink");
            a.textContent = link.label;
            wrap.appendChild(a);
          });
          sub.appendChild(wrap);
        });
        groupBtn.addEventListener("click", () => {
          const open = groupBtn.getAttribute("aria-expanded") === "true";
          groupBtn.setAttribute("aria-expanded", String(!open));
          sub.hidden = open;
        });
        mLi.append(groupBtn, sub);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mobile-drawer__link";
        btn.style.cssText = "width:100%;text-align:left;border:none;background:transparent;cursor:pointer;";
        const pageId = (item.href || "#hero").slice(1);
        btn.setAttribute("data-page-view", pageId === "hero" ? "home" : pageId);
        btn.setAttribute("data-page-label", item.label);
        btn.textContent = item.label;
        mLi.appendChild(btn);
      }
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

    const openDropdown = (item) => {
      dropdownItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open");
          $(".navbar__dropdown-trigger", other).setAttribute("aria-expanded", "false");
        }
      });
      item.classList.add("is-open");
      $(".navbar__dropdown-trigger", item).setAttribute("aria-expanded", "true");
    };

    const closeDropdown = (item) => {
      item.classList.remove("is-open");
      $(".navbar__dropdown-trigger", item).setAttribute("aria-expanded", "false");
    };

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

    dropdownItems.forEach((item) => {
      const trigger = $(".navbar__dropdown-trigger", item);
      let closeTimer = null;
      let lastPointer = "";

      // Mouse hover opens the menu; a short delay keeps it open while the cursor moves into it
      item.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse" || !canHover.matches) return;
        clearTimeout(closeTimer);
        openDropdown(item);
      });
      item.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse" || !canHover.matches) return;
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => closeDropdown(item), 180);
      });

      trigger.addEventListener("pointerdown", (e) => {
        lastPointer = e.pointerType;
      });

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        // With a mouse the menu is already open on hover, so a click goes to the section itself
        if (lastPointer === "mouse" && canHover.matches && trigger.dataset.navHref) {
          lastPointer = "";
          const target = trigger.dataset.navHref.slice(1);
          closeAllDropdowns();
          if (target) showPageView(target);
          return;
        }
        lastPointer = "";
        const isOpen = item.classList.contains("is-open");
        closeAllDropdowns();
        if (!isOpen) openDropdown(item);
      });

      trigger.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          openDropdown(item);
          const first = $(".navbar__dropdown-link, .navbar__dropdown-footer", item);
          if (first) first.focus();
        }
      });

      item.addEventListener("focusout", (e) => {
        if (!item.contains(e.relatedTarget)) closeDropdown(item);
      });

      item.addEventListener("click", (e) => {
        if (e.target.closest(".navbar__dropdown-link, .navbar__dropdown-footer")) {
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
        e.target.closest("[data-open-account]") ||
        e.target.closest("[data-open-bot]") ||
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
      $$(".navbar__dropdown-trigger").forEach((trigger) => {
        const triggerId = (trigger.dataset.navHref || "").replace("#", "");
        trigger.classList.toggle("is-active", Boolean(triggerId) && triggerId === normalized);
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
     8. OTOREHBER ASİSTAN BOT (Gerçek Yapay Zeka + Streaming + Site Bağlamı)
     ------------------------------------------------------------------------ */
  function initBot(modals, nav) {
    const launcher = $("#bot-launcher");
    const win = $("#bot-window");
    const closeBtn = $("#bot-close-btn");
    const messagesEl = $("#bot-messages");
    const form = $("#bot-form");
    const input = $("#bot-input");
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    let greeted = false;
    let isStreaming = false;
    const history = [];

    const SESSION_KEY = "otorehber-bot-sid";
    let sessionId = "";
    try {
      sessionId = localStorage.getItem(SESSION_KEY) || "";
      if (!sessionId) {
        sessionId = (crypto.randomUUID ? crypto.randomUUID() : `sid-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
        localStorage.setItem(SESSION_KEY, sessionId);
      }
    } catch {
      sessionId = `sid-${Date.now()}`;
    }

    const HISTORY_KEY = "otorehber-bot-history";
    const saveHistory = () => {
      try {
        sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-30)));
      } catch {
        // storage may be unavailable
      }
    };

    const getChatEndpoint = () => {
      const loc = window.location;
      if (loc.protocol === "file:") {
        return "http://127.0.0.1:5050/api/chat";
      }
      return "/api/chat";
    };

    const handleInternalLink = (target) => {
      if (!target || !target.startsWith("#")) return false;
      const hash = target.slice(1);
      if (hash.startsWith("car:")) {
        modals.openDetail("car", hash.slice(4));
        return true;
      }
      if (hash.startsWith("featured:")) {
        modals.openDetail("featured", hash.slice(9));
        return true;
      }
      if (hash.startsWith("category:")) {
        modals.openDetail("category", hash.slice(9));
        return true;
      }
      if (["hero", "categories", "brands", "compare", "about", "featured", "gallery", "faq", "cta"].includes(hash)) {
        nav.showPageView(hash);
        if (window.innerWidth < 768) setOpen(false);
        return true;
      }
      if (hash === "contact") {
        const contactTrigger = $("#cta-contact-btn");
        if (contactTrigger) contactTrigger.click();
        return true;
      }
      if (routeSiteLink(hash)) {
        if (window.innerWidth < 768) setOpen(false);
        return true;
      }
      return false;
    };

    const renderBotRichText = (container, text) => {
      container.textContent = "";
      const tokenRegex = /\[([^\]]+)\]\((#[a-zA-Z0-9:_-]+)\)|\*\*([^*]+)\*\*/g;
      let lastIndex = 0;
      let match;
      while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }
        if (match[1] && match[2]) {
          const a = document.createElement("a");
          a.href = match[2];
          a.className = "bot-msg__link";
          a.textContent = match[1];
          a.addEventListener("click", (e) => {
            if (handleInternalLink(match[2])) e.preventDefault();
          });
          container.appendChild(a);
        } else if (match[3]) {
          const strong = document.createElement("strong");
          strong.textContent = match[3];
          container.appendChild(strong);
        }
        lastIndex = tokenRegex.lastIndex;
      }
      if (lastIndex < text.length) {
        container.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
    };

    const appendMsg = (text, sender = "bot", extraClass = "") => {
      const div = document.createElement("div");
      div.className = `bot-msg bot-msg--${sender}${extraClass ? ` ${extraClass}` : ""}`;
      if (sender === "bot") {
        renderBotRichText(div, text);
      } else {
        div.textContent = text;
      }
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return div;
    };

    const appendTypingIndicator = () => {
      const div = document.createElement("div");
      div.className = "bot-msg bot-msg--bot bot-msg--typing";
      div.setAttribute("aria-label", "OtoBot yazıyor");
      const label = document.createElement("span");
      label.textContent = "yazıyor";
      label.className = "bot-typing-label";
      const dots = document.createElement("span");
      dots.className = "bot-typing-dots";
      dots.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 3; i += 1) {
        dots.appendChild(document.createElement("i"));
      }
      div.appendChild(label);
      div.appendChild(dots);
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return div;
    };

    const setOpen = (open) => {
      win.hidden = !open;
      launcher.setAttribute("aria-expanded", String(open));
      if (open) {
        if (!greeted) {
          greeted = true;
          if (!history.length) {
            const user = getCurrentUser();
            const firstName = user?.name ? user.name.split(" ")[0] : "";
            appendMsg(
              `${firstName ? `Merhaba ${firstName}, hoş geldin!` : "Merhaba, OtoRehber'e hoş geldiniz!"} Ben OtoBot; sitedeki bütün modelleri, kronikleri ve rehberleri bilirim. Araç mı bakıyorsunuz, yoksa mevcut aracınızla ilgili bir derdiniz mi var?`
            );
          }
        }
        setTimeout(() => input.focus(), 30);
      }
    };

    // Tells the assistant what the visitor is looking at right now (page + open car/guide)
    const buildPageContext = () => {
      const parts = [];
      const activeSection = $("#main-content section.is-active-page");
      const label = $("#page-view-label")?.textContent?.trim();
      if (activeSection) {
        parts.push(`Ziyaretçinin açık olan sayfası: ${activeSection.id === "hero" ? "Ana Sayfa" : label || activeSection.id}`);
      }
      const detailModal = $("#detail-modal");
      if (detailModal && !detailModal.hidden) {
        const title = $("#detail-modal-title")?.textContent?.trim();
        const tag = $("#detail-modal-tag")?.textContent?.trim();
        if (title) parts.push(`Şu an incelediği detay penceresi: ${[tag, title].filter(Boolean).join(" — ")}`);
      }
      const activePills = $$("#brands .brand-pill.is-active")
        .map((b) => b.textContent.trim())
        .filter((t) => t && t !== "Tümü" && t !== "Tüm Kasalar");
      if (activeSection?.id === "brands" && activePills.length) {
        parts.push(`Katalogda seçili filtreler: ${activePills.join(", ")}`);
      }
      const compareNames = $("#compare-bar-names")?.textContent?.trim();
      if (compareNames) parts.push(`Karşılaştırma listesindeki araçlar: ${compareNames}`);
      const user = getCurrentUser();
      if (user?.name) parts.push(`Ziyaretçi üye girişi yapmış, adı: ${user.name}`);
      else parts.push("Ziyaretçi üye girişi yapmamış.");
      return parts.join("\n").slice(0, 800);
    };

    const setBusy = (busy) => {
      isStreaming = busy;
      if (input) input.disabled = busy;
      if (submitBtn) submitBtn.disabled = busy;
      if (!busy && input) input.focus();
    };

    const handleUserQuery = async (text) => {
      const clean = text.trim();
      if (!clean || isStreaming) return;
      if (clean.length > 1000) {
        appendMsg("Mesajınız biraz uzun oldu; lütfen 1000 karakterin altında tutarak tekrar yazın.", "bot", "bot-msg--error");
        return;
      }

      appendMsg(clean, "user");
      setBusy(true);
      const typingEl = appendTypingIndicator();

      const pendingHistory = [...history, { role: "user", content: clean }];
      const pageContext = buildPageContext();

      let botBubble = null;
      let fullReply = "";
      let streamError = null;

      try {
        const res = await fetch(getChatEndpoint(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: pendingHistory.slice(-20),
            pageContext,
            sessionId
          })
        });

        if (!res.ok) {
          let errMsg = "Şu anda yanıt oluşturamıyorum. Lütfen biraz sonra tekrar deneyin.";
          try {
            const errJson = await res.json();
            if (errJson?.error) errMsg = errJson.error;
          } catch {
            // ignore non-json error body
          }
          throw new Error(errMsg);
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error("Akış bağlantısı başlatılamadı.");

        const decoder = new TextDecoder("utf-8");
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const events = buffer.split("\n\n");
          buffer = events.pop() || "";

          for (const rawEvent of events) {
            const line = rawEvent.split("\n").find((l) => l.startsWith("data: "));
            if (!line) continue;
            let payload;
            try {
              payload = JSON.parse(line.slice(6));
            } catch {
              continue;
            }

            if (payload.error) {
              streamError = payload.error;
              break;
            }

            if (payload.status && !botBubble) {
              const lbl = typingEl.querySelector(".bot-typing-label");
              if (lbl) lbl.textContent = payload.status;
              continue;
            }

            if (payload.delta) {
              if (!botBubble) {
                typingEl.remove();
                botBubble = appendMsg("", "bot");
              }
              fullReply += payload.delta;
              botBubble.textContent = fullReply;
              messagesEl.scrollTop = messagesEl.scrollHeight;
            }
          }
          if (streamError) break;
        }

        if (streamError) {
          throw new Error(streamError);
        }

        if (!botBubble) {
          typingEl.remove();
          if (fullReply.trim()) {
            botBubble = appendMsg(fullReply, "bot");
          } else {
            throw new Error("Yanıt alınamadı, lütfen tekrar deneyin.");
          }
        } else {
          renderBotRichText(botBubble, fullReply);
          messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        history.push({ role: "user", content: clean });
        history.push({ role: "assistant", content: fullReply });
        saveHistory();
      } catch (err) {
        typingEl.remove();
        if (botBubble && !fullReply.trim()) botBubble.remove();
        const msg = err?.message && err.message !== "Failed to fetch"
          ? err.message
          : "Şu an bağlantı kuramadım, biraz sonra tekrar yazar mısınız?";
        appendMsg(msg, "bot", "bot-msg--error");
      } finally {
        setBusy(false);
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

    // Restore this tab's conversation so it survives page reloads
    try {
      const saved = JSON.parse(sessionStorage.getItem(HISTORY_KEY) || "[]");
      if (Array.isArray(saved)) {
        saved
          .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
          .forEach((m) => {
            history.push(m);
            appendMsg(m.content, m.role === "user" ? "user" : "bot");
          });
        if (history.length) greeted = true;
      }
    } catch {
      // ignore broken storage
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-bot]")) {
        e.preventDefault();
        setOpen(true);
      }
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

    // Site-wide link router: dropdown menus and OtoBot answers share the same link format
    routeSiteLink = (rawHash) => {
      const hash = String(rawHash || "").replace(/^#/, "");
      const sep = hash.indexOf(":");
      if (sep < 1) return false;
      const kind = hash.slice(0, sep);
      const value = hash.slice(sep + 1);
      if (!value) return false;

      if (kind === "fuel" || kind === "body" || kind === "brand") {
        const list = kind === "fuel" ? data.fuelCategories : kind === "body" ? data.bodyCategories : data.brands;
        const match = (list || []).find((x) => x !== "Tümü" && slugify(x) === slugify(value));
        if (!match) return false;
        modals.closeAllModals();
        setBrandCatalogFilter(
          kind === "fuel" ? match : "Tümü",
          kind === "body" ? match : "Tümü",
          kind === "brand" ? match : "Tümü"
        );
        nav.showPageView("brands", `Marka & Model — ${match}`);
        return true;
      }
      if (kind === "car" || kind === "featured" || kind === "category") {
        modals.openDetail(kind, value);
        return true;
      }
      return false;
    };

    document.addEventListener("click", (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor || anchor.classList.contains("bot-msg__link")) return;
      if (routeSiteLink(anchor.getAttribute("href"))) {
        e.preventDefault();
        nav.closeAllDropdowns();
        nav.setMobileOpen(false);
      }
    });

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
