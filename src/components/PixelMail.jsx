export default function PixelMail() {
  return (
    <svg
      className="pixel-mail"
      aria-hidden="true"
      viewBox="0 0 35 26"
      width="105"
      height="78"
      shapeRendering="crispEdges"
      fill="#ff5032"
    >
      {/* The open flap and a one-pixel shadow */}
      <path fill="#100f0e" d="M5 10h25v14h-1v1H7v-1H6v-1H5Z" />
      <path fill="#ffbd93" d="M5 11V9h2V8h2V7h2V6h13v1h2v1h2v1h2v2h-2v-1H7v1Z" />
      <path d="M7 10V9h2V8h2V7h13v1h2v1h2v1Z" />

      {/* Heart */}
      <path fill="#100f0e" d="M12 1h4v1h3V1h4v1h1v1h1v4h-1v1h-1v1h-1v1h-9V9h-1V8h-1V7h-1V3h1V2h1Z" />
      <path d="M12 2h4v1h1v1h1V3h1V2h4v1h1v4h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1V9h-1V8h-1V7h-1V3h1Z" />
      <path fill="#ffbd93" d="M12 3h2v1h-1v1h-1Z" />

      {/* Folded front */}
      <path d="M6 11h2v1h2v1h2v1h2v1h2v1h3v-1h2v-1h2v-1h2v-1h2v-1h2v12h-1v1H7v-1H6Z" />
      <path fill="#ffbd93" d="M6 11h3v1h2v1h1v1h2v1h2v1h3v-1h2v-1h2v-1h1v-1h2v-1h3v1h-2v1h-2v1h-1v1h-2v1h-1v1h-2v1h-3v-1h-2v-1h-1v-1h-2v-1h-1v-1H8v-1H7v11H6Z" />
      <path fill="#100f0e" d="M8 22v-1h2v-1h2v-1h2v-1h7v1h2v1h2v1h2v1Z" />
      <path fill="#ffbd93" d="M8 23v-1h1v-1h2v-1h2v-1h2v-1h5v1h2v1h2v1h2v1h1v1Z" />

      {/* Sparkles */}
      <path d="M7 2h1v1H7ZM29 1h1v1h1v1h-1v1h-1V3h-1V2h1ZM32 21h1v1h-1Z" />
      <path fill="#ffbd93" d="M2 4h1v2h2v1H3v2H2V7H0V6h2ZM33 12h1v1h1v1h-1v1h-1v-1h-1v-1h1ZM2 18h1v1H2Z" />
    </svg>
  );
}
