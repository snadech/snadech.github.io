(() => {
  const sandwichImage = (name) => `../../1/assets/images/${name}`;
  const omeletteImage = (name) => `../../1/assets/misc/${name}`;
  const menuCategories = [
    {
      title: "Nos Sandwichs",
      category: "SANDWICHS",
      ambient: sandwichImage("sandwich-mix.jpeg"),
      items: [
        {
          name: "Sandwich Poulet",
          price: "300",
          image: sandwichImage("sandwich-poulet.jpeg"),
          description: "Poulet tendre, frites dorées & fromage fondant."
        },
        {
          name: "Sandwich Kebda",
          price: "350",
          image: sandwichImage("sandwich-kebda.jpeg"),
          description: "Kebda grillée épicée, frites & fromage coulant."
        },
        {
          name: "Viande Hachée",
          price: "400",
          image: sandwichImage("sandwich-hachee.jpeg"),
          description: "Viande hachée savoureuse & cœur de fromage."
        },
        {
          name: "Sandwich Merguez",
          price: "400",
          image: sandwichImage("sandwich-merguez.jpeg"),
          description: "Merguez grillées, frites & pain quadrillé."
        },
        {
          name: "Sandwich Mix",
          price: "500",
          image: sandwichImage("sandwich-mix.jpeg"),
          description: "Le combo multi-viandes, frites & double fromage."
        }
      ]
    },
    {
      title: "Nos Omelettes",
      category: "OMELETTES",
      ambient: omeletteImage("omelette-fromages.jpg"),
      items: [
        {
          name: "Omelette Classique",
          price: "150",
          image: omeletteImage("omelette.jpg"),
          description: "Omelette moelleuse & fromage fondant."
        },
        {
          name: "Omelette Légumes",
          price: "150",
          image: omeletteImage("omelette-legumes.jpg"),
          description: "Légumes frais sautés & fromage fondant."
        },
        {
          name: "Omelette Rôti",
          price: "250",
          image: omeletteImage("omelette-roti.jpg"),
          description: "Tranches de rôti fumé & fromage coulant."
        },
        {
          name: "Omelette Thon",
          price: "250",
          image: omeletteImage("omelette-thon.jpg"),
          description: "Une omelette généreuse au thon & fromage."
        },
        {
          name: "Omelette Fromages",
          price: "300",
          image: omeletteImage("omelette-fromages.jpg"),
          description: "Gouda & camembert pour un cœur fondant."
        }
      ]
    }
  ];

  const itemsPerPage = 3;
  const slides = menuCategories.flatMap((category) =>
    Array.from({ length: Math.ceil(category.items.length / itemsPerPage) }, (_, pageIndex) => ({
      ...category,
      items: category.items.slice(pageIndex * itemsPerPage, (pageIndex + 1) * itemsPerPage)
    }))
  );

  const rotateEvery = 12000;
  const menu = document.getElementById("wall-menu");
  const columns = document.getElementById("menu-columns");
  const ambient = document.getElementById("ambient");
  const progressBar = document.getElementById("progress-bar");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeSlide = 0;
  let timer;

  const renderSlide = (index, animate = true) => {
    activeSlide = (index + slides.length) % slides.length;
    const slide = slides[activeSlide];
    document.getElementById("menu-title").textContent = slide.title;
    document.getElementById("category-name").textContent = slide.category;
    document.getElementById("category-number").textContent =
      `0${activeSlide + 1} / 0${slides.length}`;
    ambient.style.setProperty("--ambient-image", `url("${slide.ambient}")`);
    columns.innerHTML = slide.items.map((item, itemIndex) => `
      <article class="menu-panel" style="--order:${itemIndex}">
        <span class="panel-index">0${itemIndex + 1} · SNADECH</span>
        <h2>${item.name}</h2>
        <span class="panel-price">${item.price} <small>DA</small></span>
        <p>${item.description}</p>
        <img class="panel-image" src="${item.image}" alt="${item.name}" />
      </article>
    `).join("");

    menu.classList.remove("is-changing");
    if (animate && !reducedMotion.matches) {
      void menu.offsetWidth;
      menu.classList.add("is-changing");
    }
    progressBar.style.animation = "none";
    void progressBar.offsetWidth;
    if (!reducedMotion.matches) {
      progressBar.style.animation = `progress-fill ${rotateEvery}ms linear forwards`;
    }
  };

  const stopRotation = () => window.clearInterval(timer);
  const startRotation = () => {
    stopRotation();
    if (reducedMotion.matches || document.hidden) return;
    timer = window.setInterval(() => renderSlide(activeSlide + 1), rotateEvery);
  };

  renderSlide(0, false);
  startRotation();
  document.addEventListener("visibilitychange", startRotation);
  reducedMotion.addEventListener("change", startRotation);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== " ") return;
    event.preventDefault();
    renderSlide(activeSlide + (event.key === "ArrowLeft" ? -1 : 1));
    startRotation();
  });
})();
