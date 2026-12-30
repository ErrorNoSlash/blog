/*an address that doesn't fit on its project card slides to its end and back*/
(function () {
    function slideLongUrls() {
        document.querySelectorAll(".proj-url").forEach(function (url) {
            const box = url.querySelector(".proj-url-vp"), text = url.querySelector(".proj-url-text");
            if (!box || !text) return;
            const hidden = text.scrollWidth - box.clientWidth;
            text.classList.toggle("marquee", hidden > 1);
            if (hidden <= 1) return text.style.removeProperty("--shift");
            text.style.setProperty("--shift", -hidden + "px");
            text.style.setProperty("--dur", Math.max(4, hidden / 22).toFixed(1) + "s");
        });
    }

    slideLongUrls();
    window.addEventListener("resize", slideLongUrls);
})();
