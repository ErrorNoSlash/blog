/*a copy button on every block of code*/
document.querySelectorAll("pre > code").forEach(function (code) {
    const button = document.createElement("button");
    button.className = "pill code-copy";
    button.type = "button";
    button.textContent = "copy";
    code.parentElement.append(button);

    button.addEventListener("click", function () {
        const rows = [...code.querySelectorAll(".giallo-l")];
        const lines = rows.map(function (line) {
            const copy = line.cloneNode(true);
            copy.querySelectorAll(".giallo-ln").forEach(function (number) { number.remove(); });
            return copy.textContent;
        });
        function showResult(text) {
            button.textContent = text;
            setTimeout(function () { button.textContent = "copy"; }, 1800);
        }
        if (!navigator.clipboard) return showResult("select it");
        navigator.clipboard.writeText(rows.length ? lines.join("\n") : code.textContent).then(function () { showResult("copied!"); }, function () { showResult("select it"); });
    });
});
