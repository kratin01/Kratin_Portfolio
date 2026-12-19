import { useEffect, useRef, useState } from "react";
import source from "./ProjectsSection.jsx?raw";

const photo = "/screenshots/kratin_img2.jpg";
const outline = "M275 235 Q271 220 282 203 L275 211 Q284 181 308 150 L304 151 Q320 126 345 113 L334 116 L382 92 Q433 53 468 61 Q512 57 551 71 L541 64 Q561 67 579 93 L584 87 L581 111 Q611 109 620 142 L616 133 Q632 163 630 202 L633 197 Q632 224 622 258 L622 269 C647 268 642 368 603 377 L599 377 Q591 451 605 484 L642 484 Q651 484 684 551 Q741 571 795 602 C846 625 898 629 921 679 L1000 1010 H226 C220 906 211 809 210 718 Q210 654 284 623 L357 591 Q369 570 401 559 L417 527 L414 510 Q391 506 373 477 Q352 446 341 423 Q327 396 329 368 Q337 327 327 297 L328 278 Q325 257 314 229 L296 238 L303 231 Z";
const glyphs = source.replace(/\s/g, "");

// The photo and both canvases share a 1400 × 760 frame. Sample the original
// once per character cell, then draw the type at double density for HiDPI.
function renderPortrait(canvas, image) {
  const columns = 175;
  const rows = 76;
  const sampler = document.createElement("canvas");
  sampler.width = columns;
  sampler.height = rows;
  const sample = sampler.getContext("2d");
  sample.scale(1 / 8, 1 / 10);
  sample.translate(220, 0);
  sample.clip(new Path2D(outline));
  sample.drawImage(image, -138, -357, 1212, 1616);
  const { data } = sample.getImageData(0, 0, columns, rows);

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 24px "Courier New", monospace';
  ctx.textBaseline = "top";
  // A fixed seed keeps the same silhouette when the component remounts.
  let seed = 16;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  for (let y = 0; y < rows; y++) {
    const fade = Math.min(1, (rows - y) / 22);
    for (let x = 0; x < columns; x++) {
      const offset = (y * columns + x) * 4;
      if (data[offset + 3] < 100) continue;
      const luma = (data[offset] * .25 + data[offset + 1] * .6 + data[offset + 2] * .15) / 255;
      const light = Math.min(1, Math.max(0, (luma - .13) * 1.27));
      const char = glyphs[(y * columns + x) % glyphs.length];
      const color = `rgb(${Math.round(145 + light * 110)}, ${Math.round(24 + 148 * light ** 3)}, ${Math.round(11 + 103 * light ** 4)})`;
      const edge = data[offset - 12 + 3] < 100 || data[offset + 12 + 3] < 100;
      const opacity = Math.max(.18, light) * fade;
      ctx.fillStyle = color;
      ctx.globalAlpha = (.44 + opacity * .55) * fade;
      if (random() < fade + .15) ctx.fillText(char, x * 16, y * 20);
      // Bright cells get a little extra light between characters.
      ctx.globalAlpha = (light ** 1.7 * .48 + (edge ? .16 : .01)) * fade;
      ctx.fillRect(x * 16, y * 20, 16, 20);
      if (!edge) continue;
      // Let the silhouette break into short fragments of actual JSX.
      const direction = x < columns / 2 ? -1 : 1;
      for (let i = 0; i < 2; i++) {
        const distance = 1 + Math.floor(random() ** 2 * (32 + 18 * (1 - fade)));
        ctx.globalAlpha = (.15 + random() * .6) * (1 - distance / 68) * fade;
        ctx.fillStyle = "#ff532c";
        ctx.fillText(char, (x + distance * direction) * 16, y * 20);
      }
    }
  }
}

export default function Portrait() {
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      renderPortrait(canvas.current, image);
      setReady(true);
    };
    image.src = photo;
    return () => { image.onload = null; };
  }, []);

  function moveLens(event) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", (event.clientX - box.left) + "px");
    event.currentTarget.style.setProperty("--y", (event.clientY - box.top) + "px");
  }

  return (
    <button type="button" className="code-portrait" aria-label="Show original portrait"
      aria-pressed={showPhoto} disabled={!ready} onPointerMove={moveLens}
      onClick={() => setShowPhoto(!showPhoto)}>
      <span className="portrait-layers">
        <svg className="tone" viewBox="-220 0 1400 760" aria-hidden="true">
          <defs>
            <clipPath id="bust"><path d={outline} /></clipPath>
            <filter id="ember">
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0 .09 .5 1 1" />
                <feFuncG type="table" tableValues="0 0 .04 .23 .68" />
                <feFuncB type="table" tableValues="0 0 .01 .09 .38" />
              </feComponentTransfer>
            </filter>
          </defs>
          <image href={photo} x="-138" y="-357" width="1212" height="1616"
            clipPath="url(#bust)" filter="url(#ember)" />
        </svg>
        <canvas width="2800" height="1520" ref={canvas} aria-hidden="true" />
        <svg className="real-photo" viewBox="-220 0 1400 760" aria-hidden="true">
          <image href={photo} x="-138" y="-357" width="1212" height="1616" clipPath="url(#bust)" />
        </svg>
      </span>
      <span className="portrait-hint" aria-hidden="true">{showPhoto ? "View code" : "View photo"}</span>
    </button>
  );
}
