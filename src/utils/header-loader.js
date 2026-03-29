// Load header into all pages
function loadHeader() {
  fetch("header.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("header-placeholder").innerHTML = data;

      // Set active nav item based on current page
      const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

      if (currentPage === "index.html" || currentPage === "") {
        document.getElementById("nav-home")?.classList.add("active");
      } else if (currentPage === "contact.html") {
        document.getElementById("nav-contact")?.classList.add("active");
      }

      // Add scroll effect
      const header = document.getElementById("mainHeader");
      window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
          header?.classList.add("scrolled");
        } else {
          header?.classList.remove("scrolled");
        }
      });

      // Dispatch event to signal header is loaded
      document.dispatchEvent(new Event("headerLoaded"));
    })
    .catch((error) => console.error("Error loading header:", error));
}

// Load header when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadHeader);
} else {
  loadHeader();
}
