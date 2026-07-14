//filtros de busqueda

const filterLocation = document.querySelector("#location-filter");
const filterLevel = document.querySelector("#experience-level-filter");
const filterTechnology = document.querySelector("#technology-filter");
const inputSearch = document.querySelector("#findJobInput");
const formSearch = document.querySelector(".search-form");

//Evitar hacer submit al presionar tecla enter
formSearch.addEventListener("submit", (event) => event.preventDefault());

// Función para verificar si hay parámetros en la URL al cargar la página
const loadSearchFromUrl = () => {
  const urlParams = new URLSearchParams(window.location.search);
  console.log(urlParams);
  const searchQuery = urlParams.get("search");

  if (searchQuery && inputSearch) {
    // Inyectamos el texto recuperado de la URL directamente dentro del input de esta página
    inputSearch.value = searchQuery;

    // Ejecutamos tu función global de filtrado para que oculte las tarjetas que no coincidan inmediatamente
    jobFilters();
  }
};

const jobFilters = () => {
  const jobListing = document.querySelectorAll(".job-card");

  const locationValue = filterLocation.value;
  const levelValue = filterLevel.value;
  const technologyValue = filterTechnology.value;
  const inputValue = inputSearch.value.toLowerCase().trim();

  jobListing.forEach((job) => {
    const locationData = job.dataset.location;
    const levelData = job.dataset.level;
    const technologyData = job.dataset.technology;
    const titleJob = job.dataset.job;

    console.log(inputValue);
    const match =
      inputValue === "" ||
      titleJob.toString().toLowerCase().trim().includes(inputValue);

    const checklocation =
      locationValue === "" || locationValue === locationData;
    const checkLevel = levelValue === "" || levelValue === levelData;
    const checkTechnology =
      technologyValue === "" || technologyValue === technologyData;

    if (match && checklocation && checkLevel && checkTechnology) {
      job.classList.remove("is_hidden");
    } else {
      job.classList.add("is_hidden");
    }
  });
};

filterLocation.addEventListener("change", jobFilters);
filterLevel.addEventListener("change", jobFilters);
filterTechnology.addEventListener("change", jobFilters);
inputSearch.addEventListener("input", jobFilters);

//Bontones de aplicar
const btnApply = document.querySelector(".jobs-listing");

btnApply.addEventListener("click", (event) => {
  const element = event.target;
  if (!element.classList.contains("btn-apply")) {
    return;
  }
  element.textContent = "¡Aplicado!";
  element.classList.add("applied");
});

//Recuperar datos dinamicamente

const containerJobs = document.querySelector(".jobs-listing");

fetch("../data.json")
  .then((response) => {
    return response.json();
  })
  .then((jobs) => {
    jobs.forEach((job) => {
      const article = document.createElement("article");
      article.classList.add("job-card");
      article.dataset.location = job.data.modalidad;
      article.dataset.technology = job.data.technology;
      article.dataset.level = job.data.nivel;
      article.dataset.job = job.titulo;

      article.innerHTML = `
        <div class="job-info">
          <h3 class="job-title">${job.titulo}</h3>
          <small class="jobh-meta">${job.empresa} | ${job.ubicacion} </small>
          <p class="job-description">
            ${job.descripcion}
          </p>
        </div>
        <button type="button" class="btn-apply">Apliar</button>
      `;
      containerJobs.appendChild(article);
    });

    loadSearchFromUrl();
  });
