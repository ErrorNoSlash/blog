/*the theme picker in the menu (shadows the terminus theme's own copy): pointing at a theme previews it,
  clicking one keeps it (localStorage remembers it), leaving the picker goes back to the kept one.
  a theme that is clicked or tapped grows out of its button as a circle, like on the other sites*/
const themeNames = {
    "errorno-dark": "🌑 dark",
    "errorno-light": "☀️ light"
};
const themeMenu = document.querySelector(".main-menu-items");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let keptTheme = document.body.dataset.theme;

// shows a theme and gives the browser bar the same colour as the page. no colour fades on single
// elements while switching: the whole page changes in one go. the fades come back once it is drawn,
// or after the circle when there is one (taking them off and on restyles the whole page)
function showTheme(name, keepFadesOff) {
    const html = document.documentElement;
    html.classList.add("theme-switching");
    if (!keepFadesOff) {
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { html.classList.remove("theme-switching"); });
        });
    }
    document.body.dataset.theme = name;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const background = getComputedStyle(document.body).getPropertyValue("--background-color").trim();
    if (themeColor && background) themeColor.setAttribute("content", background);
}

// keeps a theme: shown now and on the next visits
function keepTheme(name, keepFadesOff) {
    keptTheme = name;
    showTheme(name, keepFadesOff);
    try {
        localStorage.setItem("theme", name);
    } catch (error) { }
}

// keeps a theme with the new colours growing out of the button as a circle where the browser can do it
// (one picture of the page, drawn by the graphics chip, so it stays smooth on phones), at once otherwise.
// with a mouse the theme is already showing as a preview, so there is nothing left to animate
function revealTheme(name, button) {
    if (!document.startViewTransition || reduceMotion.matches || document.body.dataset.theme === name) {
        keepTheme(name);
        return;
    }
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // far enough to reach the corner of the screen furthest from the button
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const ease = getComputedStyle(document.documentElement).getPropertyValue("--ease-out").trim() || "ease-out";
    const transition = document.startViewTransition(function () { keepTheme(name, true); });
    transition.ready.then(function () {
        document.documentElement.animate(
            { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
            { duration: 600, easing: ease, pseudoElement: "::view-transition-new(root)" }
        );
    }).catch(function () { });
    transition.finished.finally(function () {
        document.documentElement.classList.remove("theme-switching");
    });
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
            revealTheme(option.dataset.theme, option);
            optionLinks.forEach(function (link) { link.classList.toggle("current", link === option); });
            setOpen(false);
        });
    });

    /* a click anywhere else closes it */
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".theme-selector")) closePicker();
    });
}
