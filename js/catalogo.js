const yearElement = document.getElementById("currentYear");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Fecha o menu mobile após selecionar uma opção.
const navigation = document.getElementById("mainNavigation");
if (navigation) {
  navigation.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992) {
        const collapse = bootstrap.Collapse.getInstance(navigation);
        if (collapse) collapse.hide();
      }
    });
  });
}

// Busca por título/autor e filtro por categoria.
const searchInput = document.getElementById("bookSearch");
const categoryFilter = document.getElementById("categoryFilter");
const bookItems = [...document.querySelectorAll(".book-item")];
const emptyState = document.getElementById("emptyState");
const bookCount = document.getElementById("bookCount");

function filterBooks() {
  const term = (searchInput?.value || "").trim().toLocaleLowerCase("pt-BR");
  const category = categoryFilter?.value || "all";
  let visible = 0;

  bookItems.forEach((item) => {
    const title = (item.dataset.title || "").toLocaleLowerCase("pt-BR");
    const author = (item.dataset.author || "").toLocaleLowerCase("pt-BR");
    const itemCategory = item.dataset.category || "";
    const matchesText = title.includes(term) || author.includes(term);
    const matchesCategory = category === "all" || itemCategory === category;
    const show = matchesText && matchesCategory;

    item.classList.toggle("d-none", !show);
    if (show) visible++;
  });

  if (emptyState) emptyState.classList.toggle("d-none", visible !== 0);
  if (bookCount) bookCount.textContent = `${visible} ${visible === 1 ? "livro" : "livros"}`;
}

searchInput?.addEventListener("input", filterBooks);
categoryFilter?.addEventListener("change", filterBooks);
filterBooks();