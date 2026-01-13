/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useRef } from "react";
import styles from "./carousel.module.scss";

const AUTO_PLAY = 3000;

const originalSlides = [
  {
    desktop:
      "https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/b9423f4fafdeff72.jpg",
    mobile:
      "https://rukminim1.flixcart.com/fk-p-flap/1010/170/image/b9423f4fafdeff72.jpg",
    link: "#",
  },
  {
    desktop:
      "https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/66faf3950cda0b7a.png",
    mobile:
      "https://rukminim1.flixcart.com/fk-p-flap/1010/170/image/66faf3950cda0b7a.png",
    link: "#",
  },
  {
    desktop:
      "https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/1338bd4fc60390d8.jpg",
    mobile:
      "https://rukminim1.flixcart.com/fk-p-flap/1010/170/image/1338bd4fc60390d8.jpg",
    link: "#",
  },
  {
    desktop:
      "https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/c1786792b3252eb0.jpg",
    mobile:
      "https://rukminim1.flixcart.com/fk-p-flap/1010/170/image/c1786792b3252eb0.jpg",
    link: "#",
  },
];

const slides = [
  originalSlides[originalSlides.length - 1],
  ...originalSlides,
  originalSlides[0],
];

const Carousel = () => {
  const [current, setCurrent] = useState(1);
  const [transition, setTransition] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const autoPlayRef = useRef(null);

  const goNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTransition(true);
    setCurrent((prev) => prev + 1);
  };

  const goPrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTransition(true);
    setCurrent((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    setIsTransitioning(false);

    if (current === slides.length - 1) {
      setTransition(false);
      setCurrent(1);
    }

    if (current === 0) {
      setTransition(false);
      setCurrent(slides.length - 2);
    }
  };

  const jumpToSlide = (index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTransition(true);
    setCurrent(index + 1);
  };

  useEffect(() => {
    autoPlayRef.current = setInterval(goNext, AUTO_PLAY);
    return () => clearInterval(autoPlayRef.current);
  }, [current]);

  return (
    <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
      <div className={styles.carousel}>
        <div
          className={`${styles.track} ${transition ? styles.transition : ""}`}
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((slide, index) => (
            <a key={index} href={slide.link} className={styles.slide}>
              <picture>
                <source media="(max-width: 767px)" srcSet={slide.mobile} />
                <img
                  src={slide.desktop}
                  alt={`Slide ${index}`}
                  className={styles.image}
                />
              </picture>
            </a>
          ))}
        </div>

        <button className={`${styles.arrow} ${styles.left}`} onClick={goPrev}>
          ‹
        </button>

        <button className={`${styles.arrow} ${styles.right}`} onClick={goNext}>
          ›
        </button>
      </div>

      <div className={styles.indicators}>
        {originalSlides.map((_, i) => {
          const isActive =
            current - 1 === i ||
            (current === 0 && i === originalSlides.length - 1) ||
            (current === slides.length - 1 && i === 0);

          return (
            <div
              key={i}
              className={`${styles.indicator} ${isActive ? styles.active : ""}`}
              onClick={() => jumpToSlide(i)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Carousel;
