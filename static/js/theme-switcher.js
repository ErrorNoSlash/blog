/*the theme picker in the menu, instead of the one of the theme*/
const isDutch = document.documentElement.lang === "nl";
const themeWord = isDutch ? "Thema" : "Theme";
const themeNames = {
    "errorno-dark": isDutch ? "🌑 donker" : "🌑 dark",
    "errorno-light": isDutch ? "☀️ licht" : "☀️ light"
};
// shows the theme that is on, a sun or a moon (css)
const themeMark = '<svg class="theme-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><mask id="theme-bite"><path fill="#fff" d="M0 0h24v24H0z"/><circle class="mark-bite" cx="12" cy="12" fill="#000"/></mask><mask id="theme-disc"><circle class="mark-disc" cx="12" cy="12" fill="#fff"/></mask><path class="mark-rays" d="M12 1.6v2.6M12 19.8v2.6M1.6 12h2.6M19.8 12h2.6M4.7 4.7l1.8 1.8M17.5 17.5l1.8 1.8M4.7 19.3l1.8-1.8M17.5 6.5l1.8-1.8"/><g mask="url(#theme-bite)"><circle class="mark-disc" cx="12" cy="12" fill="currentColor" fill-opacity="0.2"/></g><g mask="url(#theme-disc)"><circle class="mark-bite" cx="12" cy="12"/></g></svg>';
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
            <a href="#" class="theme-trigger" aria-expanded="false" aria-haspopup="true" aria-label="${themeWord}"><span class="roll"><span>${themeWord}</span></span>${themeMark}</a>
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
            if (option.dataset.theme !== keptTheme) revealTheme(trigger, function () { keepTheme(option.dataset.theme); }, colorBrowserBar);
            optionLinks.forEach(function (link) { link.classList.toggle("current", link === option); });
            setOpen(false);
        });
    });

    // a click anywhere else closes it
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".theme-selector")) setOpen(false);
    });
}
