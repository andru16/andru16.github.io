import { useEffect } from "react";

export function useReveal(): void {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!nodes.length) return;

    const mark = (el: Element) => el.classList.add("is-in");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          mark(entry.target);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const node of nodes) io.observe(node);
    const fallback = window.setTimeout(() => nodes.forEach(mark), 1600);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
}
