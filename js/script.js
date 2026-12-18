// Funcionalidades complementares da página STER Editora

// Atualiza automaticamente o ano do rodapé.
const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Preenche o modal com os dados do autor do botão selecionado.
const authorModal = document.getElementById("authorModal");

if (authorModal) {
  authorModal.addEventListener("show.bs.modal", (event) => {
    const triggerButton = event.relatedTarget;
    const author = triggerButton?.getAttribute("data-author") || "Autor";
    const biography = triggerButton?.getAttribute("data-bio") || "";

    authorModal.querySelector("#modalTitle").textContent = author;
    authorModal.querySelector("#modalText").textContent = biography;
  });
}

// Fecha o menu mobile automaticamente após clicar em um link.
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
