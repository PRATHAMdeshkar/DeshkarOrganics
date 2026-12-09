import { useState } from "react";

/**
 * Shows /images/<file>. Until you add that file, it shows a leaf-green
 * placeholder labelled with the file name, so you know what goes where.
 */
export default function Photo({ file, portrait, alt = "", className = "", eager = false }) {
  const [failed, setFailed] = useState(false);
  const imageBase = `${import.meta.env.BASE_URL}images/`;
  return (
    <div className={`photo ${className}`}>
      {failed ? (
        <span className="photo-name">
          {file}
          {portrait && <small>phone: {portrait}</small>}
        </span>
      ) : (
        <picture>
          {portrait && <source media="(max-width: 700px)" srcSet={`${imageBase}${portrait}`} />}
          <img src={`${imageBase}${file}`} alt={alt} loading={eager ? "eager" : "lazy"} onError={() => setFailed(true)} />
        </picture>
      )}
    </div>
  );
}

export function Video({ file, poster, label }) {
  const [failed, setFailed] = useState(false);
  const imageBase = `${import.meta.env.BASE_URL}images/`;
  return (
    <div className="photo video">
      {failed ? (
        <span className="photo-name">{file}</span>
      ) : (
        <video
          src={`${imageBase}${file}`}
          poster={`${imageBase}${poster}`}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
