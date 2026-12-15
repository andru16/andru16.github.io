import { useEffect, useState } from "react";

export function useCycledText(phrases: readonly string[]): string {
  const first = phrases[0] ?? "";
  const [text, setText] = useState(first);

  useEffect(() => {
    setText(first);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || phrases.length < 2) return;

    let phrase = 0;
    let count = first.length;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const current = phrases[phrase] ?? "";
      if (!deleting) {
        count += 1;
        setText(current.slice(0, count));
        if (count >= current.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1500);
          return;
        }
        timer = window.setTimeout(tick, 72);
        return;
      }
      count -= 1;
      setText(current.slice(0, Math.max(count, 0)));
      if (count <= 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        timer = window.setTimeout(tick, 280);
        return;
      }
      timer = window.setTimeout(tick, 36);
    };

    timer = window.setTimeout(tick, 1200);
    return () => window.clearTimeout(timer);
  }, [first, phrases]);

  return text;
}
