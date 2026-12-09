import PageHead from "../components/PageHead.jsx";
import Photo from "../components/Photo.jsx";

const PRACTICES = [
  ["Rain first", "From June to October the orchard depends mainly on monsoon water. Wells, borewells and drip lines take over from October."],
  ["Cow dung manure", "40 to 60 kg per tree feeds the soil as the fruit sizes up, and again in May before the next flowering."],
  ["Neem and stem paste", "Neem cake supports tree health, and a paste on the stem guards against pests."],
  ["Sour buttermilk spray", "15 litres of sour buttermilk in 200 litres of water, sprayed in late January for shine and smoothness."],
];

export default function About() {
  return (
    <>
      <PageHead file="orange_tree_landscape.webp" portrait="orange_tree_portrait.webp" title="About us" text="A Nagpur family, working with the land for decades." />
      <section className="section wrap split">
        <div>
          <h2>Our family, our farm</h2>
          <p>Deshkar's Organics grows out of a family business that has been running for decades in the orange belt of Vidarbha. We are now bringing it online so that you can order from the people who grow your food.</p>
          <p>Our main crop is the Mrug Bahar orange, which flowers with the June rains and is picked from mid-February to the end of March. We also bring you wheat and chana.</p>
        </div>
        <Photo className="tall" file="orange_ripened_portrait.webp" alt="Ripe oranges on the branch" />
      </section>
      <section className="section tint">
        <div className="wrap">
          <h2>How we look after the trees</h2>
          <div className="grid practices">
            {PRACTICES.map(([title, text]) => (
              <div key={title}><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
