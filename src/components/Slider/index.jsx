import { useRef, useState, useEffect } from "react";
import styles from "./slider.module.scss";

export default function Slider({ children, gap = 0 }) {
  const containerRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateArrows = () => {
    const el = containerRef.current;
    if (!el) return;

    setCanLeft(el.scrollLeft > 0);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
  };

  useEffect(() => {
    updateArrows();
  }, [children]);

  const scroll = (dir) => {
    const el = containerRef.current;
    if (!el) return;

    const scrollAmount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir * scrollAmount, behavior: "smooth" });
  };

  return (
    <div className={styles.wrapper}>
      {canLeft ? (
        <button
          className={`${styles.arrow} ${!canLeft ? styles.disabled : ""}`}
          onClick={() => scroll(-1)}
        >
          ‹
        </button>
      ) : (
        ""
      )}

      <div
        ref={containerRef}
        className={styles.container}
        onScroll={updateArrows}
        style={{ gap }}
      >
        {children}
      </div>

      {canRight ? (
        <button
          className={`${styles.arrow} ${!canRight ? styles.disabled : ""}`}
          onClick={() => scroll(1)}
        >
          ›
        </button>
      ) : (
        ""
      )}
    </div>
  );
}
