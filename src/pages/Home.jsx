import { LuArrowRight } from "react-icons/lu";
import Slideshow from "../components/Slideshow.jsx";
import Photo, { Video } from "../components/Photo.jsx";
import { ProductGrid } from "../components/ProductCard.jsx";

export default function Home() {
  return (
    <>
      <Slideshow />

      <section className="section wrap split">
        <div>
          <h2>A family business, now at your door</h2>
          <p>Our family has been in this work for decades. This website is our first step to taking it to you directly: choose your produce, order, and follow it from our side to yours.</p>
          <a className="link" href="#/about">Our story <LuArrowRight /></a>
        </div>
        <div className="collage">
          <Photo file="orange_zoom.webp" alt="Close view of a ripe orange" />
          <Photo file="orange_tree_portrait.webp" alt="Orange tree with fruit" />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="section-head">
            <h2>Our produce</h2>
            <a className="link" href="#/products">All products <LuArrowRight /></a>
          </div>
          <ProductGrid limit={3} />
        </div>
      </section>

      <section className="band">
        <Photo file="wheat_landscape1.jpg" />
        <div className="hero-shade" />
        <div className="wrap">
          <h2>Follow an orange from flower to harvest</h2>
          <p>Twelve months of the Mrug Bahar season, one scroll at a time.</p>
          <a className="btn orange" href="#/calendar">Open season calendar</a>
        </div>
      </section>

      <section className="section wrap split reverse">
        <div>
          <h2>From the orchard</h2>
          <p>A short look at the fruit on the tree, before it is picked, packed in 20 kg crates and sent on its way.</p>
          <a className="link" href="#/sourcing">Where it comes from <LuArrowRight /></a>
        </div>
        <Video file="orange_video_portrait.mp4" poster="orange_ripened_portrait.webp" label="Oranges in our orchard" />
      </section>
    </>
  );
}
