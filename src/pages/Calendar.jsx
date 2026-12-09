import { useEffect, useRef, useState } from "react";
import { LuArrowDown } from "react-icons/lu";
import { SEASON } from "../data/season.js";
import FruitGrowth from "../components/FruitGrowth.jsx";

const NOW = (new Date().getMonth() - 5 + 12) % 12; // position of today's month, June = 0
const headerHeight = () => document.querySelector(".header")?.offsetHeight || 0;

export default function Calendar() {
  const track = useRef(null);
  const stage = useRef(null);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  const [broken, setBroken] = useState(() => new Set());

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!track.current) return;
      const total = track.current.offsetHeight - stage.current.offsetHeight;
      const done = headerHeight() - track.current.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, done / total));
      setIndex(Math.min(SEASON.length - 1, Math.floor(p * SEASON.length)));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Load only the photos near the current month.
  useEffect(() => {
    setSeen((s) => new Set([...s, index - 1, index, index + 1]));
  }, [index]);

  const jump = (i) => {
    const total = track.current.offsetHeight - stage.current.offsetHeight;
    const top = window.scrollY + track.current.getBoundingClientRect().top - headerHeight();
    window.scrollTo({ top: top + ((i + 0.5) / SEASON.length) * total, behavior: "smooth" });
  };

  const now = SEASON[index];
  return (
    <>
      <section className="season-intro wrap">
        <h1>A year in the orange orchard</h1>
        <p>Our Mrug Bahar season runs from June blossom to March harvest, then the trees rest. Scroll to move through it month by month.</p>
        <button className="btn ghost" onClick={() => jump(NOW)}>See what is happening in {SEASON[NOW].month}</button>
      </section>

      <div className="season" ref={track} style={{ "--months": SEASON.length }}>
        <div className="stage" ref={stage}>
          <div className="stage-photo">
            {SEASON.map((m, i) => (
              <div key={m.month} className={`layer ${i <= index ? "is-on" : ""}`} aria-hidden={i !== index}>
                {seen.has(i) && !broken.has(i) && (
                  <img src={m.photo} alt={`${m.stage}: ${m.title}`} onError={() => setBroken((b) => new Set(b).add(i))} />
                )}
              </div>
            ))}
            {now.credit && !broken.has(index) && (
              <a className="credit" href={now.credit} target="_blank" rel="noreferrer">Reference photo: Wikimedia Commons</a>
            )}
            <figure className="gauge">
              <FruitGrowth {...now} />
              <figcaption>{now.size}</figcaption>
            </figure>
          </div>

          <div className="stage-text">
            <div key={index} className="rise">
              <p className="stage-month">{now.month} <span>{now.stage}</span></p>
              <h2>{now.title}</h2>
              <ul>{now.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="water">Water: {now.water}</p>
              {index === NOW && <p className="today">The orchard is at this stage this month</p>}
            </div>
            {index < SEASON.length - 1 && (
              <button className="hint" onClick={() => jump(index + 1)}>Scroll for {SEASON[index + 1].month} <LuArrowDown /></button>
            )}
          </div>

          <ol className="scale" aria-label="Months">
            {SEASON.map((m, i) => (
              <li key={m.month} className={`${i <= index ? "done" : ""} ${i === NOW ? "now" : ""}`}>
                <button onClick={() => jump(i)} aria-current={i === index ? "step" : undefined} aria-label={m.month}>
                  <span>{m.month.slice(0, 3)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section className="section wrap narrow center">
        <h2>Dates move with the monsoon</h2>
        <p>Flowering, harvest and fruit size depend on rainfall and the season, so treat these months as a guide.</p>
        <a className="btn orange" href="#/products">Shop produce</a>
      </section>
    </>
  );
}
