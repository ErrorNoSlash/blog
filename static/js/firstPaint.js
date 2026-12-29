/*runs before the page is drawn: https, preloader, and the saved theme*/
if (location.protocol === "http:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    location.replace("https://" + location.host + location.pathname + location.search + location.hash);
}

try {
    const html = document.documentElement;
    const navigation = performance.getEntriesByType("navigation")[0];

    if (navigation && navigation.type === "back_forward") html.classList.add("has-loaded");
    if (window.name === "preloaderSeen" || sessionStorage.getItem("preloaderSeen")) html.classList.add("has-loaded");
    if (localStorage.getItem("preloaderSeen")) html.classList.add("has-loaded");
} catch (error) { }

if (!document.documentElement.classList.contains("has-loaded")) document.documentElement.classList.add("is-loading");

try {
    if (localStorage.getItem("theme") === "errorno-light") document.documentElement.dataset.theme = "errorno-light";
} catch (error) { }

// iphones only show a pressed button when something listens for touches
document.addEventListener("touchstart", function () { }, { passive: true });
