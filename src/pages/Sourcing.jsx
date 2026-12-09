import { LuMapPin, LuPackage, LuSprout, LuTruck } from "react-icons/lu";
import IndiaMap from "../components/IndiaMap.jsx";
import PageHead from "../components/PageHead.jsx";
import Photo from "../components/Photo.jsx";
import { SITE } from "../data/site.js";

const JOURNEY = [
  [LuSprout, "Grown", "Mrug Bahar oranges ripen in our Vidarbha orchard."],
  [LuPackage, "Picked and packed", "Harvested from mid-February to March into 20 kg crates."],
  [LuTruck, "On the road", "A small truck carries 3 tonnes, or 150 crates, in one trip."],
  [LuMapPin, "Your table", "Your order reaches the address you gave at checkout."],
];

export default function Sourcing() {
  return (
    <>
      <PageHead file="orange_tree_panorama.webp" portrait="orange_tree_portrait.webp" title="Sourced from Nagpur" text="The oranges we bring to your home table come from Vidarbha, Maharashtra." />
      <section className="section wrap split map-split">
        <IndiaMap />
        <div>
          <h2>Nagpur, the orange city</h2>
          <p>Nagpur sits near the centre of India, in the eastern part of Maharashtra known as Vidarbha. The region is known across the country for its oranges.</p>
          <p>Here the Mrug Bahar crop flowers with the June monsoon and ripens through the cool months.</p>
          <a className="btn ghost" href={SITE.mapsUrl} target="_blank" rel="noreferrer"><LuMapPin /> Open in Google Maps</a>
          <Photo file="orange_tree_landscape2.webp" alt="Our orange orchard" />
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <h2>From orchard to table</h2>
          <ol className="grid journey">
            {JOURNEY.map(([Icon, title, text]) => (
              <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
