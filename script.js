// Mobile Menu
function toggleMenu() {
    document.querySelector("nav").classList.toggle("show");
}

// Navigation Colour Change
let links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        links.forEach(function(item) {
            item.style.color = "white";
        });

        link.style.color = "#b99aff";
    });
});