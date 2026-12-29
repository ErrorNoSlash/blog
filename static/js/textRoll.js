/*the words of links and pills roll up or down, away from the mouse*/
document.querySelectorAll(".logo, .main-menu-items > li > a, .main-menu-dropdown-button, .read-more, .footer-chip, .pagination a").forEach(function (link) {
    if (link.children.length) return;
    const view = document.createElement("span");
    const label = document.createElement("span");
    view.className = "roll";
    label.textContent = link.textContent.trim();
    view.append(label);
    link.replaceChildren(view);

    link.addEventListener("pointerenter", function (e) {
        const box = link.getBoundingClientRect();
        link.style.setProperty("--roll", e.clientY < box.top + box.height / 2 ? 1 : -1);
    });
});
