const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const worksList = document.querySelector("#works-list");

if (worksList && window.googleScholarWorks) {
  const searchInput = document.querySelector("#works-search");
  const yearSelect = document.querySelector("#works-year");
  const countOutput = document.querySelector("#works-count");
  const years = [...new Set(window.googleScholarWorks.map((work) => work[2]).filter(Boolean))]
    .sort((a, b) => b - a);

  for (const year of years) {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    yearSelect.append(option);
  }

  const renderWorks = () => {
    const query = searchInput.value.trim().toLowerCase();
    const selectedYear = yearSelect.value;
    const filteredWorks = window.googleScholarWorks.filter(([id, title, year, source]) => {
      const matchesQuery = `${title} ${source} ${year ?? ""}`.toLowerCase().includes(query);
      const matchesYear = !selectedYear || String(year ?? "") === selectedYear;
      return matchesQuery && matchesYear;
    });

    worksList.replaceChildren();
    countOutput.textContent = `${filteredWorks.length} of ${window.googleScholarWorks.length} records`;

    if (filteredWorks.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "works-empty";
      emptyMessage.textContent = "No publications match your search.";
      worksList.append(emptyMessage);
      return;
    }

    for (const [id, title, year, source] of filteredWorks) {
      const item = document.createElement("article");
      item.className = "work-item";

      const yearLabel = document.createElement("span");
      yearLabel.className = year ? "work-year" : "work-year is-unknown";
      yearLabel.textContent = year ? String(year) : "Year not listed";

      const details = document.createElement("div");
      const heading = document.createElement("h2");
      heading.className = "work-title";
      const titleLink = document.createElement("a");
      titleLink.href = `https://scholar.google.com/citations?view_op=view_citation&user=FIIIdlkAAAAJ&citation_for_view=FIIIdlkAAAAJ:${encodeURIComponent(id)}`;
      titleLink.target = "_blank";
      titleLink.rel = "noreferrer";
      titleLink.textContent = title;
      heading.append(titleLink);
      details.append(heading);

      if (source) {
        const sourceLabel = document.createElement("p");
        sourceLabel.className = "work-source";
        sourceLabel.textContent = source;
        details.append(sourceLabel);
      }

      const openLink = document.createElement("a");
      openLink.className = "work-open";
      openLink.href = titleLink.href;
      openLink.target = "_blank";
      openLink.rel = "noreferrer";
      openLink.setAttribute("aria-label", `Open Google Scholar record: ${title}`);
      openLink.textContent = "↗";

      item.append(yearLabel, details, openLink);
      worksList.append(item);
    }
  };

  searchInput.addEventListener("input", renderWorks);
  yearSelect.addEventListener("change", renderWorks);
  renderWorks();
}

const latestPublicationsList = document.querySelector("#latest-publications-list");

if (latestPublicationsList && window.googleScholarWorks) {
  const latestYear = Math.max(...window.googleScholarWorks.map(([, , year]) => year ?? 0));
  const latestWorks = [...window.googleScholarWorks]
    .filter(([, , year]) => year === latestYear)
    .sort((first, second) => second[2] - first[2]);

  for (const [id, title, year, source] of latestWorks) {
    const item = document.createElement("article");
    item.className = "publication";

    const yearLabel = document.createElement("span");
    yearLabel.className = "publication-year";
    yearLabel.textContent = String(year);

    const content = document.createElement("div");
    content.className = "publication-content";

    const type = document.createElement("span");
    type.className = "publication-type";
    type.textContent = "Research publication";

    const heading = document.createElement("h3");
    const titleLink = document.createElement("a");
    titleLink.href = `https://scholar.google.com/citations?view_op=view_citation&user=FIIIdlkAAAAJ&citation_for_view=FIIIdlkAAAAJ:${encodeURIComponent(id)}`;
    titleLink.target = "_blank";
    titleLink.rel = "noreferrer";
    titleLink.textContent = title;
    heading.append(titleLink);

    const sourceLabel = document.createElement("p");
    sourceLabel.textContent = source ? `${source} · ${year}` : String(year);

    content.append(type, heading, sourceLabel);

    const openLink = document.createElement("a");
    openLink.className = "publication-arrow";
    openLink.href = titleLink.href;
    openLink.target = "_blank";
    openLink.rel = "noreferrer";
    openLink.setAttribute("aria-label", `Open Google Scholar record: ${title}`);
    openLink.textContent = "↗";

    item.append(yearLabel, content, openLink);
    latestPublicationsList.append(item);
  }
}
