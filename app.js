const SITE_CONFIG = {
  whatsappNumber: "573115653955",
  businessEmail: "consultoriacisdt@gmail.com",
  businessHours: "",
  formEndpoint: ""
};

const services = [
  {
    slug: "acompanamiento-familiar-inclusion-social",
    line: "Programas en territorio",
    title: "Acompañamiento familiar e inclusión social",
    short: "Acompañamiento en territorio para familias y comunidades rurales.",
    description: "Realizamos visitas a hogares, encuentros grupales y actividades de orientación y participación. Apoyamos procesos con familias rurales y comunidades que enfrentan barreras para acceder a servicios y oportunidades.",
    objective: "Acompañar a familias y comunidades mediante actividades de orientación y participación definidas de acuerdo con las necesidades y el alcance de cada proyecto.",
    activities: [
      "Visitas a hogares y encuentros grupales.",
      "Actividades de orientación y participación.",
      "Apoyo a planes de acción con familias y comunidades.",
      "Registro de visitas y seguimiento de avances."
    ],
    benefits: "Los productos se acuerdan según el alcance, e incluyen plan de acompañamiento, registros de visitas e informe de avances.",
    image: "images/familias.jpg",
    imageAlt: "Personas reunidas al aire libre en un encuentro comunitario."
  },
  {
    slug: "desarrollo-rural-inclusion-productiva",
    line: "Programas en territorio",
    title: "Desarrollo rural e inclusión productiva",
    short: "Seguridad alimentaria, huertas familiares y fortalecimiento productivo rural.",
    description: "Implementamos iniciativas de seguridad alimentaria, huertas familiares y comunitarias, emprendimiento rural y fortalecimiento de asociaciones productivas. Articulamos asistencia técnica y logística para las actividades acordadas.",
    objective: "Apoyar las iniciativas productivas y de seguridad alimentaria acordadas con familias y organizaciones rurales.",
    activities: [
      "Iniciativas de seguridad alimentaria y huertas familiares o comunitarias.",
      "Acompañamiento al emprendimiento rural.",
      "Fortalecimiento de asociaciones productivas.",
      "Asistencia técnica y logística para las actividades acordadas."
    ],
    benefits: "Según el alcance, se entregan planes de trabajo por unidad productiva, registros de asistencia técnica e informes de avance.",
    image: "images/agricultura.jpg",
    imageAlt: "Un agricultor trabajando en una parcela rural."
  },
  {
    slug: "participacion-fortalecimiento-comunitario",
    line: "Programas en territorio",
    title: "Participación y fortalecimiento comunitario",
    short: "Escuelas de liderazgo, diálogo y fortalecimiento de organizaciones locales.",
    description: "Facilitamos escuelas de liderazgo, mesas de diálogo, socializaciones y procesos de fortalecimiento con juntas de acción comunal, asociaciones y organizaciones de mujeres y jóvenes.",
    objective: "Facilitar espacios de participación y fortalecer los procesos colectivos de las organizaciones comunitarias.",
    activities: [
      "Escuelas de liderazgo.",
      "Mesas de diálogo y espacios de socialización.",
      "Acompañamiento a juntas de acción comunal y asociaciones.",
      "Fortalecimiento de organizaciones de mujeres y jóvenes."
    ],
    benefits: "Los entregables pueden incluir metodología de trabajo, actas, acuerdos y plan de seguimiento, según el alcance acordado.",
    image: "images/taller.jpg",
    imageAlt: "Una facilitadora presenta información a un grupo en un espacio comunitario."
  },
  {
    slug: "formulacion-planeacion-proyectos",
    line: "Consultoría y asistencia técnica",
    title: "Formulación y planeación de proyectos",
    short: "Proyectos estructurados a partir de necesidades y prioridades definidas.",
    description: "Estructuramos proyectos a partir de necesidades priorizadas. Definimos población, objetivos, actividades, presupuesto, cronograma e indicadores, y apoyamos la formulación en la Metodología General Ajustada cuando corresponda.",
    objective: "Convertir las necesidades priorizadas en una propuesta técnica organizada, con componentes y productos definidos junto con la entidad.",
    activities: [
      "Definición de población, objetivos y actividades.",
      "Estructuración de presupuesto y cronograma.",
      "Definición de indicadores.",
      "Apoyo en la formulación mediante la Metodología General Ajustada, según corresponda."
    ],
    benefits: "Los productos pueden incluir documento técnico, presupuesto, cronograma y matriz de indicadores, de acuerdo con el alcance.",
    image: "images/equipo.jpg",
    imageAlt: "Personas trabajando juntas en una actividad de equipo."
  },
  {
    slug: "diagnosticos-trabajo-campo",
    line: "Consultoría y asistencia técnica",
    title: "Diagnósticos y trabajo de campo",
    short: "Caracterización, encuestas, entrevistas y análisis de información territorial.",
    description: "Diseñamos y aplicamos instrumentos de caracterización, encuestas, entrevistas y grupos focales. Organizamos y analizamos la información para establecer prioridades, líneas base o recomendaciones de intervención.",
    objective: "Recoger y analizar información de campo útil para conocer el contexto y orientar las decisiones del proyecto.",
    activities: [
      "Diseño y aplicación de instrumentos de caracterización.",
      "Encuestas y entrevistas.",
      "Realización de grupos focales.",
      "Organización y análisis de información.",
      "Identificación de prioridades, líneas base y recomendaciones."
    ],
    benefits: "Los entregables pueden incluir instrumentos, base de datos acordada e informe de hallazgos.",
    image: "images/campo.jpg",
    imageAlt: "Dos personas realizan una entrevista entre plantas tropicales."
  },
  {
    slug: "capacitacion-seguimiento-evaluacion",
    line: "Consultoría y asistencia técnica",
    title: "Capacitación, seguimiento y evaluación",
    short: "Formación, seguimiento de metas y evaluación de resultados.",
    description: "Diseñamos talleres y jornadas de formación para equipos y comunidades. Construimos matrices de seguimiento, consolidamos evidencias y evaluamos resultados con los criterios acordados para cada proyecto.",
    objective: "Acompañar a equipos y comunidades en el seguimiento de compromisos, el registro de evidencias y la valoración de resultados.",
    activities: [
      "Diseño de talleres y jornadas de formación.",
      "Construcción de matrices de seguimiento.",
      "Consolidación de evidencias.",
      "Evaluación de resultados con criterios acordados.",
      "Seguimiento a metas y compromisos."
    ],
    benefits: "Los productos pueden incluir materiales de capacitación, registros, matriz de metas e informe de avance o cierre.",
    image: "images/formacion.jpg",
    imageAlt: "Personas reunidas para conversar en un espacio de trabajo."
  }
];

const whatsappMessages = {
  propuesta: "Hola, quisiera solicitar una propuesta para un proyecto.",
  servicio: (title) => `Hola, quisiera recibir información sobre el servicio de ${title}.`,
  general: "Hola, quisiera recibir información general sobre CISDT S.A.S."
};

const root = document.documentElement;
const homeView = document.getElementById("home-view");
const detailView = document.getElementById("service-detail");
const servicesGrid = document.getElementById("services-grid");
const serviceNavToggle = document.querySelector(".service-nav-toggle");
const serviceNavMenu = document.getElementById("service-nav-menu");
const toast = document.getElementById("site-toast");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 4800);
}

function renderServiceNavigation() {
  serviceNavMenu.innerHTML = `
    <ul aria-label="Servicios disponibles">
      ${services.map((service) => `<li><a href="#/servicios/${service.slug}">${service.title}</a></li>`).join("")}
    </ul>
    <a class="service-nav-all" href="#servicios">Ver todos los servicios</a>
  `;
}

function renderServiceCards() {
  const serviceGroups = [...new Set(services.map((service) => service.line))];
  servicesGrid.innerHTML = serviceGroups.map((group) => {
    const groupedServices = services.filter((service) => service.line === group);
    return `
      <section class="service-group" aria-labelledby="group-${groupedServices[0].slug}">
        <div class="service-group-heading">
          <span>${String(services.indexOf(groupedServices[0]) + 1).padStart(2, "0")}—${String(services.indexOf(groupedServices[groupedServices.length - 1]) + 1).padStart(2, "0")}</span>
          <h3 id="group-${groupedServices[0].slug}">${group}</h3>
        </div>
        <div class="services-grid">
          ${groupedServices.map((service) => {
            const index = services.indexOf(service);
            return `
              <article class="service-card reveal" style="--reveal-delay: ${index * 70}ms">
                <a class="service-card-link" href="#/servicios/${service.slug}" aria-label="Ver servicio: ${service.title}">
                  <img class="service-card-image" src="${service.image}" alt="${service.imageAlt}" loading="lazy" decoding="async">
                  <span class="service-card-index">SERVICIO ${String(index + 1).padStart(2, "0")}</span>
                  <h4>${service.title}</h4>
                  <p>${service.short}</p>
                  <span class="service-card-action">Ver servicio <span aria-hidden="true">↗</span></span>
                </a>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }).join("");
  observeReveal(servicesGrid);
}

function populateServiceOptions() {
  const select = form.elements.service;
  services.forEach((service) => {
    const option = document.createElement("option");
    option.value = service.slug;
    option.textContent = service.title;
    select.append(option);
  });
}

function renderDetail(slug) {
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    window.location.hash = "#inicio";
    return;
  }

  const index = services.indexOf(service) + 1;
  homeView.hidden = true;
  detailView.hidden = false;
  detailView.innerHTML = `
    <a class="detail-back" href="#servicios"><span aria-hidden="true">←</span> Todos los servicios</a>
    <div class="detail-header">
      <div>
        <p class="eyebrow">SERVICIO ${String(index).padStart(2, "0")} / CISDT S.A.S.</p>
        <h1>${service.title}</h1>
        <p class="detail-lead">${service.description}</p>
      </div>
      <div class="detail-visual">
        <img src="${service.image}" alt="${service.imageAlt}" fetchpriority="high">
      </div>
    </div>
    <div class="detail-content">
      <div>
        <h2>Objetivo</h2>
        <p>${service.objective}</p>
        <h2>Actividades</h2>
        <ul>${service.activities.map((activity) => `<li>${activity}</li>`).join("")}</ul>
      </div>
      <div>
        <div class="detail-benefits">
          <h2>¿Qué aporta este servicio?</h2>
          <p>${service.benefits}</p>
        </div>
        <div class="detail-contact">
          <button class="button button-primary" type="button" data-whatsapp="servicio" data-service-title="${service.title}">Consultar por WhatsApp <span aria-hidden="true">↗</span></button>
          <a class="button button-outline" href="#contacto">Ir a contacto</a>
        </div>
      </div>
    </div>
  `;
  observeReveal(detailView);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateRoute() {
  const route = window.location.hash.slice(1);
  const serviceRoute = route.match(/^\/servicios\/([a-z0-9-]+)$/);
  if (serviceRoute) {
    renderDetail(serviceRoute[1]);
    return;
  }

  const wasViewingDetail = !detailView.hidden;
  detailView.hidden = true;
  homeView.hidden = false;
  const sectionId = route.startsWith("/") ? route.slice(1) : route;
  if (sectionId) {
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: wasViewingDetail ? "instant" : "smooth" });
    });
  }
}

function whatsappUrl(kind, title) {
  const phone = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  if (!phone) return null;
  const message = kind === "servicio" ? whatsappMessages.servicio(title) : whatsappMessages[kind] || whatsappMessages.general;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function handleWhatsApp(button) {
  const url = whatsappUrl(button.dataset.whatsapp, button.dataset.serviceTitle);
  if (!url) {
    showToast("WhatsApp empresarial pendiente de configuración. Añade el número con código de país en app.js.");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  const button = document.querySelector(".theme-toggle");
  const dark = theme === "dark";
  button.setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro");
  button.setAttribute("aria-pressed", String(dark));
  document.querySelector('meta[name="theme-color"]').content = dark ? "#17211d" : "#ffffff";
}

function initializeTheme() {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("cisdt-theme");
  } catch (error) {
    showToast("No fue posible guardar la preferencia del tema en este navegador.");
  }
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemPrefersDark ? "dark" : "light");
}

function setFormStatus(message, state) {
  formStatus.textContent = message;
  formStatus.dataset.state = state;
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-whatsapp]");
  if (button) handleWhatsApp(button);
  if (!event.target.closest(".service-nav")) setServiceMenuOpen(false);
});

document.querySelector(".theme-toggle").addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    window.localStorage.setItem("cisdt-theme", nextTheme);
  } catch (error) {
    showToast("El tema cambió, pero el navegador no permitió guardar la preferencia.");
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
function setServiceMenuOpen(isOpen) {
  serviceNavToggle.setAttribute("aria-expanded", String(isOpen));
  serviceNavMenu.hidden = !isOpen;
}

serviceNavToggle.addEventListener("click", () => {
  const isOpen = serviceNavToggle.getAttribute("aria-expanded") === "true";
  setServiceMenuOpen(!isOpen);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && serviceNavToggle.getAttribute("aria-expanded") === "true") {
    setServiceMenuOpen(false);
    serviceNavToggle.focus();
  }
});
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) setServiceMenuOpen(false);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  navigation.classList.toggle("is-open", !isOpen);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setServiceMenuOpen(false);
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    navigation.classList.remove("is-open");
  }
});

form.addEventListener("input", (event) => {
  if (event.target.matches("input, select, textarea")) {
    event.target.removeAttribute("aria-invalid");
    if (formStatus.dataset.state === "error") setFormStatus("Completa los campos obligatorios para continuar.", "");
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    const invalidField = form.querySelector(":invalid");
    invalidField?.setAttribute("aria-invalid", "true");
    setFormStatus("Revisa los campos marcados. Hay información obligatoria pendiente o con formato incorrecto.", "error");
    form.reportValidity();
    invalidField?.focus();
    return;
  }

  if (!SITE_CONFIG.formEndpoint) {
    setFormStatus("No fue posible enviar la solicitud desde el formulario. Por favor, contáctanos por WhatsApp.", "error");
    showToast("No se envió la solicitud. Puedes contactarnos por WhatsApp.");
    return;
  }

  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  setFormStatus("Enviando la solicitud…", "");
  try {
    const response = await fetch(SITE_CONFIG.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    if (!response.ok) throw new Error(`El servicio respondió con estado ${response.status}.`);
    form.reset();
    setFormStatus("La solicitud fue enviada correctamente. Gracias por contactarnos.", "success");
  } catch (error) {
    setFormStatus(`No fue posible enviar la solicitud. ${error.message}`, "error");
  } finally {
    submitButton.disabled = false;
  }
});

function setActiveNavigation(sectionId) {
  document.querySelectorAll(".primary-navigation [data-nav]").forEach((link) => {
    if (link.dataset.nav === sectionId) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

const observedSections = ["inicio", "nosotros", "servicios", "como-trabajamos", "contacto"]
  .map((id) => document.getElementById(id));
const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) setActiveNavigation(visible.target.id);
}, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .15, .35, .6] });
observedSections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: .12 });

function observeReveal(container = document) {
  container.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => revealObserver.observe(element));
}

document.querySelectorAll(".section-kicker, .intro-grid, .values-strip, .section-heading-row, .process-step, .contact-grid")
  .forEach((element) => element.classList.add("reveal"));
observeReveal();

document.querySelectorAll("[data-contact-phone]").forEach((element) => {
  if (SITE_CONFIG.whatsappNumber) {
    const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    element.textContent = digits.replace(/^57(\d{3})(\d{3})(\d{4})$/, "+57 $1 $2 $3");
  }
});
document.querySelectorAll("[data-contact-email]").forEach((element) => {
  if (SITE_CONFIG.businessEmail) element.textContent = SITE_CONFIG.businessEmail;
});
document.querySelectorAll("[data-contact-hours]").forEach((element) => {
  if (SITE_CONFIG.businessHours) element.textContent = SITE_CONFIG.businessHours;
});

document.getElementById("current-year").textContent = new Date().getFullYear();
renderServiceNavigation();
renderServiceCards();
populateServiceOptions();
initializeTheme();
window.addEventListener("hashchange", updateRoute);
updateRoute();
