/*the theme picker in the menu (shadows the terminus theme's own copy): clicking or tapping a theme keeps
  it (localStorage remembers it), with the new colours growing out of its button as a circle, like on the
  other sites*/
const themeNames = {
    "errorno-dark": "🌑 dark",
    "errorno-light": "☀️ light"
};
const themeMenu = document.querySelector(".main-menu-items");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
// how long the circle takes to cover the screen (errornoslash.css, THEME SWITCH, gets it from here)
const themeRevealTime = 600;

let keptTheme = document.body.dataset.theme;

// the browser bar (the address bar on phones) in the colour of the page
function colorBrowserBar() {
    const bar = document.querySelector('meta[name="theme-color"]');
    const background = getComputedStyle(document.body).getPropertyValue("--background-color").trim();
    if (bar && background) bar.setAttribute("content", background);
}

// shows and keeps a theme (and colours the browser bar, unless the circle does that on its way)
function keepTheme(name, barLater) {
    keptTheme = name;
    document.body.dataset.theme = name;
    if (!barLater) colorBrowserBar();
    try {
        localStorage.setItem("theme", name);
    } catch (error) { }
}

// for the length of a switch nothing on the page fades or moves (errornoslash.css, THEME SWITCH): the page
// is restyled once, and the picture in the circle stays still while it grows, which phones need to keep up
function startThemeSwitch() {
    document.documentElement.classList.add("theme-switching");
}
function endThemeSwitch() {
    // the circle's numbers go together with the class: one restyle for both
    const html = document.documentElement;
    ["--reveal-x", "--reveal-y", "--reveal-radius", "--reveal-time"].forEach(function (name) { html.style.removeProperty(name); });
    html.classList.remove("theme-switching");
}

// when the circle has grown to a part of its full size (0 to 1), in ms, along the same curve as the
// css (--ease-out): the curve is followed point by point until it gets there
function revealMomentFor(part) {
    const curveText = getComputedStyle(document.documentElement).getPropertyValue("--ease-out");
    const curve = (curveText.match(/[\d.]+/g) || [0.2, 0.8, 0.2, 1]).map(Number);
    for (let step = 0; step <= 100; step++) {
        const t = step / 100;
        const time = 3 * (1 - t) * (1 - t) * t * curve[0] + 3 * (1 - t) * t * t * curve[2] + t * t * t;
        const grown = 3 * (1 - t) * (1 - t) * t * curve[1] + 3 * (1 - t) * t * t * curve[3] + t * t * t;
        if (grown >= part) return time * themeRevealTime;
    }
    return themeRevealTime;
}

// keeps a theme with the new colours growing out of the button as a circle where the browser can do it,
// at once otherwise
function revealTheme(name, button) {
    if (name === keptTheme) return;
    if (!document.startViewTransition || reduceMotion.matches) {
        startThemeSwitch();
        keepTheme(name);
        requestAnimationFrame(function () { requestAnimationFrame(endThemeSwitch); });
        return;
    }
    const html = document.documentElement;
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // far enough for the furthest corner, also on phones where the browser bars come and go
    // (the screen height is the most the page can ever get)
    const width = window.innerWidth;
    const height = Math.max(window.innerHeight, screen.height || 0);
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

    // everything changes inside the switch, after the picture of the old page: one restyle for all of it
    // (the circle's numbers are inherited by every element, so setting them on their own would cost one too)
    const transition = document.startViewTransition(function () {
        html.style.setProperty("--reveal-x", x + "px");
        html.style.setProperty("--reveal-y", y + "px");
        html.style.setProperty("--reveal-radius", radius + "px");
        html.style.setProperty("--reveal-time", themeRevealTime + "ms");
        startThemeSwitch();
        keepTheme(name, true);
    });
    // the browser bar changes once the circle has covered the whole top edge of the page
    const topCovered = Math.hypot(Math.max(x, width - x), y) / radius;
    transition.ready.then(function () {
        setTimeout(colorBrowserBar, revealMomentFor(topCovered));
    }, colorBrowserBar);
    transition.finished.finally(endThemeSwitch);
}

/* the theme from the last visit, if it still exists */
try {
    const storedTheme = localStorage.getItem("theme");
    if (themeNames[storedTheme]) keptTheme = storedTheme;
} catch (error) { }
keepTheme(keptTheme);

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
        closeTimer = setTimeout(function () { setOpen(false); }, 100);
    });

    /* clicking or tapping a theme keeps it, the list closes */
    optionLinks.forEach(function (option) {
        option.addEventListener("click", function (e) {
            e.preventDefault();
            // the circle starts at the theme's button, so it is measured before the list closes
            revealTheme(option.dataset.theme, option);
            optionLinks.forEach(function (link) { link.classList.toggle("current", link === option); });
            setOpen(false);
        });
    });

    /* a click anywhere else closes it */
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".theme-selector")) setOpen(false);
    });
}
