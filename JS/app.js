// mobile view

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  const allNavLinks = navMenu.querySelectorAll("a");

  menuToggle.addEventListener("click", () => {
    // Toggle the 'active' class on the menu for show/hide
    navMenu.classList.toggle("active");

    // Toggle the 'open' class on the button for the icon animation
    menuToggle.classList.toggle("open");
  });

  // 3. New: Close menu when a link is clicked on mobile
  allNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      // Check if we are on a mobile screen AND the link clicked is NOT the submenu toggle.
      // Submenu toggle is excluded because clicking it should only open the submenu, not close the whole nav.
      if (window.innerWidth <= 768 && link.id !== "pricing-toggle") {
        // Use a small timeout to allow any potential scroll/navigation to register
        setTimeout(() => {
          if (navMenu.classList.contains("active")) {
            navMenu.classList.remove("active");
            menuToggle.classList.remove("open");
            // Reset submenu state for cleanliness when closing main nav
            // submenuParent.classList.remove('submenu-open');
          }
        }, 100);
      }
    });
  });
});

// Get the button:
let topBtn = document.getElementById("topBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}




// function load() {
//   window.addEventListener("hashchange", function () {
//     // URL => index.html#classiFruits
//     let hash = window.location.hash; // "#classiFruits"
//     let cleanHash = hash.substring(1); // "classiFruits"
//     console.log(cleanHash);

//     console.log("New hash:", window.location.hash.substring(1));
//   });
// }

// load()

