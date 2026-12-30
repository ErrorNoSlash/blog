/*the intro fills the first screen once there are enough posts, before the page is drawn*/
(function () {
    const intro = document.querySelector("main > .framed:first-child");
    if (!intro) return;

    // measures without the hero, then turns it on if what comes under the intro fills a screen
    function fitHero() {
        document.body.classList.remove("has-hero");
        const introTop = intro.getBoundingClientRect().top + window.scrollY;
        const belowIntro = document.documentElement.scrollHeight - (introTop + intro.offsetHeight);
        document.body.style.setProperty("--hero-top", introTop + "px");
        document.body.classList.toggle("has-hero", belowIntro >= window.innerHeight);
    }

    fitHero();
    window.addEventListener("resize", fitHero);
    // the fonts can change the height of the posts once they are in
    if (document.fonts) document.fonts.ready.then(fitHero);
})();
