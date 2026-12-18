const year = document.getElementById("currentYear");
if (year) year.textContent = new Date().getFullYear();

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
