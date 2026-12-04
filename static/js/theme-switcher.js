/*the theme picker in the menu (shadows the terminus theme's own copy): pointing at a theme previews it,
  clicking one keeps it (localStorage remembers it), leaving the picker goes back to the kept one*/
const themeNames = {
    "errorno-dark": "🌑 dark",
    "errorno-light": "☀️ light"
};
const themeMenu = document.querySelector(".main-menu-items");

let keptTheme = document.body.dataset.theme;

// shows a theme and gives the browser bar the same colour as the page
function showTheme(name) {
    document.body.dataset.theme = name;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const background = getComputedStyle(document.body).getPropertyValue("--background-color").trim();
    if (themeColor && background) themeColor.setAttribute("content", background);
}

// keeps a theme: shown now and on the next visits
function keepTheme(name) {
    keptTheme = name;
    showTheme(name);
    try {
        localStorage.setItem("theme", name);
    } catch (error) { }
}

/* the theme from the last visit, if it still exists */
try {
    const storedTheme = localStorage.getItem("theme");
    if (themeNames[storedTheme]) keptTheme = storedTheme;
} catch (error) { }
showTheme(keptTheme);

/* the picker: a button and the list of themes, added at the end of the menu */
if (themeMenu) {
    const options = Object.keys(themeNames).map(function (name) {
        const current = name === keptTheme ? " current" : "";
        return `<li><a href="#" class="theme-option${current}" data-theme="${name}" role="menuitem">${themeNames[name]}</a></li>`;
    }).join("");
    themeMenu.insertAdjacentHTML("beforeend", `
        <li class="theme-selector">
            <a href="#" class="theme-trigger" aria-expanded="false" aria-haspopup="true">Theme ↓<span class="sr-only"> (click to change theme)</span></a>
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

    // closes the list and drops a preview that was not kept
    function closePicker() {
        setOpen(false);
        if (document.body.dataset.theme !== keptTheme) showTheme(keptTheme);
    }

    /* the button opens and closes the list */
    trigger.addEventListener("click", function (e) {
        e.preventDefault();
        setOpen(!dropdown.classList.contains("show"));
    });

    /* with a mouse, pointing at the picker opens it and leaving it closes it after a moment (so it does not
       flicker). a finger only taps: otherwise the tap would open it and close it again at once */
    selector.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer);
        setOpen(true);
    });
    selector.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "mouse") return;
        closeTimer = setTimeout(closePicker, 100);
    });

    /* pointing at a theme previews it (mouse only), clicking keeps it */
    optionLinks.forEach(function (option) {
        option.addEventListener("pointerenter", function (e) {
            if (e.pointerType === "mouse") showTheme(option.dataset.theme);
        });
        option.addEventListener("click", function (e) {
            e.preventDefault();
            keepTheme(option.dataset.theme);
            optionLinks.forEach(function (link) { link.classList.toggle("current", link === option); });
            setOpen(false);
        });
    });

    /* a click anywhere else closes it */
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".theme-selector")) closePicker();
    });
}
