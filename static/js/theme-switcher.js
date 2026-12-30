/*the theme picker in the menu, instead of the one of the theme*/
const themeNames = {
    "errorno-dark": "🌑 dark",
    "errorno-light": "☀️ light"
};
const themeMenu = document.querySelector(".main-menu-items");
let keptTheme = document.body.dataset.theme;

// the browser bar (the address bar on phones) in the colour of the page
function colorBrowserBar() {
    const bar = document.querySelector('meta[name="theme-color"]');
    const background = getComputedStyle(document.body).getPropertyValue("--background-color").trim();
    if (bar && background) bar.setAttribute("content", background);
}

// shows and remembers a theme
function keepTheme(name) {
    keptTheme = name;
    document.body.dataset.theme = name;
    document.documentElement.dataset.theme = name;
    try {
        localStorage.setItem("theme", name);
    } catch (error) { }
}

// the theme from the last visit, if it still exists
try {
    const storedTheme = localStorage.getItem("theme");
    if (themeNames[storedTheme]) keptTheme = storedTheme;
} catch (error) { }
keepTheme(keptTheme);
colorBrowserBar();

// the picker: a button and the list of themes, added at the end of the menu
if (themeMenu) {
    const options = Object.keys(themeNames).map(function (name) {
        const current = name === keptTheme ? " current" : "";
        return `<li><a href="#" class="theme-option${current}" data-theme="${name}" role="menuitem">${themeNames[name]}</a></li>`;
    }).join("");
    themeMenu.insertAdjacentHTML("beforeend", `
        <li class="theme-selector">
            <a href="#" class="theme-trigger" aria-expanded="false" aria-haspopup="true" aria-label="Theme (click to change)">Theme ↓</a>
            <ul class="theme-dropdown" role="menu">${options}</ul>
        </li>`);

    const selector = themeMenu.querySelector(".theme-selector");
    const trigger = selector.querySelector(".theme-trigger");
    const dropdown = selector.querySelector(".theme-dropdown");
    const optionLinks = selector.querySelectorAll(".theme-option");
    let closeTimer = null;

    // opens or closes the list
    function setOpen(isOpen) {
        dropdown.classList.toggle("show", isOpen);
        trigger.setAttribute("aria-expanded", String(isOpen));
    }

    // the button opens and closes the list
    trigger.addEventListener("click", function (e) {
        e.preventDefault();
        setOpen(!dropdown.classList.contains("show"));
    });

    // a mouse opens it by pointing, a finger by tapping
    selector.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer);
        setOpen(true);
    });
    selector.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "mouse") return;
        closeTimer = setTimeout(function () { setOpen(false); }, 100);
    });

    // clicking or tapping a theme keeps it, the list closes
    optionLinks.forEach(function (option) {
        option.addEventListener("click", function (e) {
            e.preventDefault();
            if (option.dataset.theme !== keptTheme) revealTheme(option, function () { keepTheme(option.dataset.theme); }, colorBrowserBar);
            optionLinks.forEach(function (link) { link.classList.toggle("current", link === option); });
            setOpen(false);
        });
    });

    // a click anywhere else closes it
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".theme-selector")) setOpen(false);
    });
}
