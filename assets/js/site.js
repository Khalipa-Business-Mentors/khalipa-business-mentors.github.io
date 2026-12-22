(function () {
  "use strict";

  const content = window.KHALIPA_CONTENT;
  if (!content) {
    console.error("Khalipa website content could not be loaded.");
    return;
  }

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const addEmptyState = (container, message) => {
    const state = make("div", "empty-state");
    state.append(make("span", "empty-state-mark", "＋"));
    state.append(make("p", "", message));
    container.append(state);
  };

  function renderServices() {
    const container = document.querySelector("[data-services]");
    if (!container) return;

    content.services.forEach((service) => {
      const card = make("article", "service-card");
      const top = make("div", "service-card-top");
      top.append(make("span", "service-number", service.number));
      top.append(make("span", "service-icon", service.mark));
      card.append(top);
      card.append(make("h3", "", service.title));
      card.append(make("p", "", service.purpose));
      card.append(make("p", "service-offering", service.offerings));

      const link = make("a", "service-link");
      link.href = `mailto:khaliphabusinessmentors@gmail.com?subject=${encodeURIComponent(`${service.title} enquiry`)}`;
      link.append(document.createTextNode("Enquire about this service "));
      link.append(make("span", "", "→"));
      card.append(link);
      container.append(card);
    });
  }

  function renderPackages() {
    const container = document.querySelector("[data-packages]");
    if (!container) return;

    content.packageGroups.forEach((group, index) => {
      const section = make("section", "package-group");
      const title = make("h3", "package-group-title", group.label);
      title.id = `package-group-${index + 1}`;
      section.append(title);
      const grid = make("div", "package-grid");

      group.packages.forEach((item) => {
        const card = make("article", "package-card");
        card.append(make("h4", "", item.name));
        card.append(make("p", "package-detail", item.detail));
        const footer = make("div", "package-card-footer");
        footer.append(make("p", "package-price", item.price));
        const link = make("a", "package-enquire", "Enquire →");
        link.href = `mailto:khaliphabusinessmentors@gmail.com?subject=${encodeURIComponent(`Enquiry: ${item.name}`)}`;
        footer.append(link);
        card.append(footer);
        grid.append(card);
      });

      section.append(grid);
      container.append(section);
    });
  }

  function renderClients() {
    const container = document.querySelector("[data-client-logos]");
    if (!container) return;

    if (!content.clients.length) {
      addEmptyState(container, "Approved client logo files were not included with the materials available for this update. No organisation marks are displayed until the authorised logos are supplied.");
      return;
    }

    content.clients.forEach((client) => {
      const item = make(client.href ? "a" : "div", "client-logo-item");
      if (client.href) {
        item.href = client.href;
        item.target = "_blank";
        item.rel = "noopener noreferrer";
      }
      const image = make("img");
      image.src = client.logo;
      image.alt = client.name;
      image.loading = "lazy";
      image.addEventListener("error", () => item.remove(), { once: true });
      item.append(image);
      container.append(item);
    });
  }

  function renderArticles() {
    const container = document.querySelector("[data-articles]");
    if (!container) return;

    if (!content.articles.length) {
      addEmptyState(container, "No verified article titles, publication dates or article links were included with the available materials. Add each approved edition in assets/js/content.js when ready.");
      return;
    }

    content.articles.forEach((article) => {
      const card = make("article", "article-card");
      if (article.image) {
        const image = make("img", "article-card-image");
        image.src = article.image;
        image.alt = article.imageAlt || "";
        image.loading = "lazy";
        card.append(image);
      }
      const body = make("div", "article-card-body");
      const meta = make("div", "article-card-meta");
      meta.append(make("span", "", article.category));
      meta.append(make("time", "", article.date));
      body.append(meta);
      body.append(make("h3", "", article.title));
      body.append(make("p", "", article.summary));
      const readLink = make("a", "article-read", "Read article ↗");
      readLink.href = article.url;
      readLink.target = "_blank";
      readLink.rel = "noopener noreferrer";
      body.append(readLink);
      card.append(body);
      container.append(card);
    });
  }

  function setupLogo() {
    if (!content.brandLogo) return;
    document.querySelectorAll("[data-brand-logo]").forEach((image) => {
      image.hidden = false;
      image.src = content.brandLogo;
      image.addEventListener("load", () => {
        const fallback = image.parentElement.querySelector("[data-brand-fallback]");
        if (fallback) fallback.hidden = true;
      }, { once: true });
      image.addEventListener("error", () => {
        image.hidden = true;
      }, { once: true });
    });
  }

  function setupContact() {
    document.querySelectorAll("[data-business-phone]").forEach((link) => {
      link.textContent = content.businessPhone;
      const anchor = link.closest("a");
      if (anchor) anchor.href = `tel:+27${content.businessPhone.replace(/\D/g, "").replace(/^0/, "")}`;
    });

    if (!content.whatsappPhone) return;
    const directLink = document.querySelector("[data-direct-whatsapp]");
    if (directLink) {
      const message = encodeURIComponent(content.whatsappIntro || "Hello Khalipa Business Mentors.");
      directLink.href = `https://wa.me/${content.whatsappPhone}?text=${message}`;
      directLink.hidden = false;
    }
    const directNote = document.querySelector("[data-direct-whatsapp-note]");
    if (directNote) directNote.hidden = true;
    const floatingLink = document.querySelector(".whatsapp-float");
    if (floatingLink) {
      const message = encodeURIComponent(content.whatsappIntro || "Hello Khalipa Business Mentors.");
      floatingLink.href = `https://wa.me/${content.whatsappPhone}?text=${message}`;
      floatingLink.setAttribute("aria-label", "Message Khalipa Business Mentors on WhatsApp");
      const label = floatingLink.querySelector("span");
      if (label) label.textContent = "Chat with us";
    }
  }

  function setupNavigation() {
    const button = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".primary-navigation");
    if (!button || !navigation) return;

    const close = () => {
      button.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      button.querySelector(".sr-only").textContent = "Open navigation menu";
    };

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      navigation.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      button.querySelector(".sr-only").textContent = open ? "Close navigation menu" : "Open navigation menu";
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        close();
        button.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) close();
    });
  }

  renderServices();
  renderPackages();
  renderClients();
  renderArticles();
  setupLogo();
  setupContact();
  setupNavigation();

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
