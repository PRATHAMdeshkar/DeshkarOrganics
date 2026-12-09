import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuChevronLeft, LuChevronRight, LuPause, LuPlay } from "react-icons/lu";
import Photo from "./Photo.jsx";

const SLIDES = [
  { file: "orange_tree_landscape.webp", portrait: "orange_tree_portrait.webp", title: "Nagpur oranges, from our trees to your table", text: "A family farm business in Vidarbha, now taking orders online." },
  { file: "orange_tree_panorama.webp", portrait: "orange_ripened_portrait.webp", title: "One season, a full year of care", text: "June flowering to February harvest, tended month by month." },
  { file: "wheat_landscape.webp", title: "Grain from the same family fields", text: "Wheat and pulses alongside the orchard." },
  { file: "green_chana_landscapes.webp", title: "Fresh green chana", text: "Harvest that goes beyond fruit." },
  { file: "orange_tree_landscape2.webp", portrait: "orange_tree_portrait.webp", title: "Grown with the monsoon", text: "From June to October our orchard depends mainly on rainfall." },
];
//orange_tree_landscape.webp orange_tree_panorama

export default function Slideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const startX = useRef(null);
  const move = (step) => setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => move(1), 6000);
    return () => clearTimeout(t);
  }, [index, playing]);

  const slide = SLIDES[index];
  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
      }}
    >
      {SLIDES.map((s, i) => (
        <div className={`slide ${i === index ? "is-on" : ""}`} key={s.file} aria-hidden={i !== index}>
          <Photo file={s.file} portrait={s.portrait} eager={i === 0} />
        </div>
      ))}
      <div className="hero-shade" />
      <div className="hero-copy wrap" key={index}>
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
        <div className="actions">
          <a className="btn orange" href="#/products">Shop produce <LuArrowRight /></a>
          <a className="btn on-dark" href="#/calendar">See the season</a>
        </div>
      </div>
      <div className="hero-controls wrap">
        <div className="dots">
          {SLIDES.map((s, i) => (
            <button key={s.file} className={i === index ? "is-on" : ""} onClick={() => setIndex(i)} aria-label={`Show slide ${i + 1}`} />
          ))}
        </div>
        <button className="round" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>{playing ? <LuPause /> : <LuPlay />}</button>
        <button className="round" onClick={() => move(-1)} aria-label="Previous slide"><LuChevronLeft /></button>
        <button className="round" onClick={() => move(1)} aria-label="Next slide"><LuChevronRight /></button>
      </div>
    </section>
  );
}
