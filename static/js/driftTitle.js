/*the big title built from thousands of squares that make room for the mouse*/
const titleRow = document.querySelector(".title");
const titleBox = titleRow.querySelector(".title-art");
const titleCanvas = document.querySelector("#title-canvas");
const titleContext = titleCanvas.getContext("2d");
const titleWidths = ["extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded"];
const driftCount = 9500;
const driftTime = 1500;
const driftReach = 0.42;
const driftForce = 1.5;
const driftReturn = 0.97;

let driftTotal = 0, driftStep = 3, driftSide = 2;
let homeX, homeY, startX, startY, awayX, awayY, delays, tones;
let formed = 0, formStart = 0;
let driftWidth = 0, driftHeight = 0, driftRadius = 80;
let driftMouse = null, driftGlideX = 0, driftGlideY = 0, driftSpeed = 0;
let driftColors = [];

// draws the word over the whole width, in the width of the font that fits best
function drawTitleWord(context, box) {
    const word = titleBox.dataset.word;
    const letters = [...word];
    context.font = "900 200px Archivo";
    const cap = context.measureText("O").actualBoundingBoxAscent / 200;
    let size = box.height / cap * 0.97;
    let best = null;
    titleWidths.forEach(function (width) {
        context.font = `900 ${width} ${size}px Archivo`;
        const own = context.measureText(word).width;
        if (!best || own <= box.width) best = { width: width, own: own };
    });
    if (best.own > box.width) size *= box.width / best.own;
    context.font = `900 ${best.width} ${size}px Archivo`;
    const own = letters.map(function (letter) { return context.measureText(letter).width; });
    const total = own.reduce(function (sum, width) { return sum + width; }, 0);
    const stretch = clamp(box.width / total, 0.9, 1.25);
    const gap = (box.width - total * stretch) / (letters.length - 1);
    let x = box.left;
    letters.forEach(function (letter, index) {
        context.save();
        context.translate(x, box.top + (box.height + size * cap) / 2);
        context.scale(stretch, 1);
        context.fillText(letter, 0, 0);
        context.restore();
        x += own[index] * stretch + gap;
    });
}

// makes a square for every spot inside the letters
function buildTitle() {
    const row = titleRow.getBoundingClientRect(), art = titleBox.getBoundingClientRect();
    if (!art.width || !art.height || (row.width === driftWidth && row.height === driftHeight)) return;
    driftWidth = row.width;
    driftHeight = row.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    titleCanvas.width = Math.round(driftWidth * ratio);
    titleCanvas.height = Math.round(driftHeight * ratio);
    titleContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    const sheet = document.createElement("canvas");
    const width = sheet.width = Math.ceil(driftWidth), height = sheet.height = Math.ceil(driftHeight);
    const context = sheet.getContext("2d", { willReadFrequently: true });
    drawTitleWord(context, { left: art.left - row.left, top: art.top - row.top, width: art.width, height: art.height });
    const pixels = context.getImageData(0, 0, width, height).data;
    let ink = 0;
    for (let index = 3; index < pixels.length; index += 4) if (pixels[index] > 128) ink++;
    driftStep = Math.max(Math.ceil(Math.sqrt(ink / driftCount) * ratio), 2 * ratio) / ratio;
    driftSide = driftStep - (driftStep * ratio < 4 ? 0 : Math.max(Math.floor(driftStep * ratio * 0.16), 1)) / ratio;
    driftRadius = Math.max(art.height * driftReach, 36);

    const spots = [];
    for (let y = 0; y < height; y += driftStep) {
        for (let x = 0; x < width; x += driftStep) {
            if (pixels[(Math.floor(y + driftStep / 2) * width + Math.floor(x + driftStep / 2)) * 4 + 3] > 128) spots.push([x, y]);
        }
    }
    driftTotal = spots.length;
    [homeX, homeY, startX, startY, awayX, awayY, delays, tones] = Array.from({ length: 8 }, function () { return new Float32Array(driftTotal); });
    spots.forEach(function (spot, index) {
        const angle = Math.random() * Math.PI * 2, far = Math.max(driftWidth, driftHeight) * (0.6 + Math.random() * 0.5);
        homeX[index] = spot[0];
        homeY[index] = spot[1];
        startX[index] = driftWidth / 2 + Math.cos(angle) * far;
        startY[index] = driftHeight / 2 + Math.sin(angle) * far;
        delays[index] = Math.random() * 0.35;
        tones[index] = Math.random() < 0.1 ? 1 : 0;
    });
    drawTitle(1);
}

// one frame, true while something moves
function drawTitle(frames) {
    const back = Math.pow(driftReturn, frames), pull = glideStep(0.06, frames);
    let furthest = 0;
    titleContext.clearRect(0, 0, driftWidth, driftHeight);
    for (let tone = 0; tone < 2; tone++) {
        titleContext.fillStyle = driftColors[tone];
        for (let index = 0; index < driftTotal; index++) {
            if (tones[index] !== tone) continue;
            let x = homeX[index], y = homeY[index];
            if (formed < 1) {
                const far = 1 - easeInOut(clamp((formed - delays[index]) / 0.65));
                if (far === 1) continue;
                x += (startX[index] - x) * far;
                y += (startY[index] - y) * far;
            } else {
                const dx = x - driftGlideX, dy = y - driftGlideY;
                const distance = driftMouse ? Math.sqrt(dx * dx + dy * dy) : driftRadius;
                if (distance > 0 && distance < driftRadius) {
                    const push = (1 - distance / driftRadius) * driftSpeed * driftForce * frames;
                    const room = driftRadius - distance;
                    awayX[index] += dx / distance * push + (dx / distance * room - awayX[index]) * pull;
                    awayY[index] += dy / distance * push + (dy / distance * room - awayY[index]) * pull;
                } else {
                    awayX[index] *= back;
                    awayY[index] *= back;
                }
                furthest = Math.max(furthest, Math.abs(awayX[index]), Math.abs(awayY[index]));
                x += awayX[index];
                y += awayY[index];
            }
            titleContext.fillRect(x, y, driftSide, driftSide);
        }
    }
    return furthest > 0.2;
}

const driftLoop = makeLoop(function (now, frames) {
    if (document.documentElement.classList.contains("theme-switching")) return true;
    if (formed < 1) {
        formStart = formStart || now;
        formed = clamp((now - formStart) / driftTime);
    }
    if (driftMouse) {
        driftGlideX += (driftMouse.x - driftGlideX) * glideStep(0.25, frames);
        driftGlideY += (driftMouse.y - driftGlideY) * glideStep(0.25, frames);
    }
    driftSpeed *= Math.pow(0.88, frames);
    return drawTitle(frames) || formed < 1 || Boolean(driftMouse);
});

// the colours of the theme
function colorTitle() {
    const style = getComputedStyle(document.documentElement);
    driftColors = [style.getPropertyValue("--foreground"), style.getPropertyValue("--line-color")];
    if (driftTotal) drawTitle(0);
}

window.addEventListener("themechange", colorTitle);

titleRow.addEventListener("pointermove", function (e) {
    const box = titleCanvas.getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    if (driftMouse) driftSpeed = Math.min(Math.hypot(x - driftMouse.x, y - driftMouse.y), 60);
    else {
        driftGlideX = x;
        driftGlideY = y;
    }
    driftMouse = { x: x, y: y };
    if (driftTotal) driftLoop.wake();
}, { passive: true });

["pointerleave", "pointercancel"].forEach(function (type) {
    titleRow.addEventListener(type, function () { driftMouse = null; });
});

Promise.all([document.fonts.load("900 200px Archivo"), pageShown]).then(function () {
    colorTitle();
    new ResizeObserver(buildTitle).observe(titleRow);
    watchView(titleRow, function (isInView) {
        if (isInView) driftLoop.wake();
        else driftLoop.stop();
    });
});
