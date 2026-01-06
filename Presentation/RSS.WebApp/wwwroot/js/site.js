// ================= SCROLL ANIMATION =================
window.addEventListener("scroll", function () {
    document.querySelectorAll(".scroll-animate").forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add("show");
        }
    });
});


// ================= SIDEBAR MENU TOGGLE =================
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const closeMenu = document.getElementById("closeMenu");
    const sidebar = document.getElementById("sidebar");

    if (!menuToggle || !closeMenu || !sidebar) return;

    menuToggle.addEventListener("click", function () {
        sidebar.classList.add("active");
        menuToggle.style.display = "none";
    });

    closeMenu.addEventListener("click", function () {
        sidebar.classList.remove("active");
        menuToggle.style.display = "block";
    });

});
