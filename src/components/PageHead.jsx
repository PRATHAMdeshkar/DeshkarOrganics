import Photo from "./Photo.jsx";

export default function PageHead({ file, portrait, title, text }) {
  return (
    <section className="page-head">
      <Photo file={file} portrait={portrait} eager />
      <div className="hero-shade" />
      <div className="wrap">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
