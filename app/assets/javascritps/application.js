// Slide-out menu functionality
document.addEventListener("DOMContentLoaded", function() {
  const menuBtn = document.getElementById("menu-btn");
  const closeBtn = document.getElementById("close-btn");
  const sideMenu = document.getElementById("side-menu");

  menuBtn.addEventListener("click", function() {
    sideMenu.classList.add("open");
  });

  closeBtn.addEventListener("click", function() {
    sideMenu.classList.remove("open");
  });

  // Optional: close menu when clicking outside
  document.addEventListener("click", function(event) {
    if (!sideMenu.contains(event.target) && !menuBtn.contains(event.target)) {
      sideMenu.classList.remove("open");
    }
  });
});
