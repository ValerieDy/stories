document.addEventListener("turbolinks:load", function () {
  // Alternatively, use "DOMContentLoaded" if you aren't using Turbolinks
  const menuToggle = document.getElementById("menu-toggle");
  const closeBtn = document.getElementById("close-btn");
  const slideMenu = document.getElementById("slide-menu");

  // Check if elements exist on the current page to prevent errors
  if (menuToggle && closeBtn && slideMenu) {
    // Open the menu
    menuToggle.addEventListener("click", function () {
      slideMenu.classList.add("active");
    });

    // Close the menu
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault(); // Prevents the browser from jumping to the top of the page
      slideMenu.classList.remove("active");
    });
  }
});
