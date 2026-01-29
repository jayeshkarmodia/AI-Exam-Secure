function loadComponent(id, file, callback) {
  fetch(file)
    .then(res => res.text())
    .then(html => {
      document.getElementById(id).innerHTML = html;
      if (callback) callback();
    });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("navbar", "components/navbar.html", initNavbarScroll);
  loadComponent("footer", "components/footer.html");
});

function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

