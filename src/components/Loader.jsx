import { useEffect, useLayoutEffect, useRef, useState } from "react";

// The original intro showed five greetings over two and a half seconds.
const greetings = [
  ["en", "Hello"],
  ["hi", "नमस्ते"],
  ["fr", "Bonjour"],
  ["es", "Hola"],
  ["it", "Ciao"],
];

export default function Loader({ onFinish }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const [lang, greeting] = greetings[index];

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (index === greetings.length - 1) onFinish();
      else setIndex(index + 1);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [index, onFinish]);

  return (
    <dialog className="greeting" aria-label="Welcome" ref={dialog} onCancel={onFinish}>
      <button type="button" aria-label="Skip intro" onClick={onFinish}>
        <span key={lang} lang={lang}>{greeting}</span>
        <small>Skip intro</small>
      </button>
    </dialog>
  );
}
