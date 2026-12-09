import { useLayoutEffect, useRef, useState } from "react";
import india from "@svg-maps/india"; // map data: MapSVG / @svg-maps, CC BY 4.0

// Maharashtra's extent in degrees, used to place points inside its drawn shape.
const MH = { west: 72.65, east: 80.9, north: 22.03, south: 15.6 };
// Rough western and southern edge of Vidarbha; the state outline clips the rest.
const VIDARBHA = [[75.9, 23], [75.9, 20.2], [76.6, 19.9], [77.6, 19.5], [78.4, 19.4], [79.4, 19.4], [79.8, 18.4], [81.5, 18.4], [81.5, 23]];
const TOWNS = [["Amravati", 77.75, 20.93], ["Chandrapur", 79.3, 19.96]];
const NAGPUR = [79.09, 21.15];

const maharashtra = india.locations.find((l) => l.id === "mh" || /maharashtra/i.test(l.name));

export default function IndiaMap() {
  const shape = useRef(null);
  const [box, setBox] = useState(null);
  const [zoom, setZoom] = useState(false);

  useLayoutEffect(() => {
    const b = shape.current?.getBBox();
    if (b) setBox({ x: b.x, y: b.y, width: b.width, height: b.height });
  }, []);

  const point = ([lon, lat]) => [
    box.x + ((lon - MH.west) / (MH.east - MH.west)) * box.width,
    box.y + ((MH.north - lat) / (MH.north - MH.south)) * box.height,
  ];
  const view = zoom && box
    ? `${box.x - box.width * 0.06} ${box.y - box.height * 0.1} ${box.width * 1.12} ${box.height * 1.2}`
    : india.viewBox;
  const unit = box ? (zoom ? box.width * 1.12 : Number(india.viewBox.split(" ")[2])) / 100 : 6;
  const nagpur = box && point(NAGPUR);

  return (
    <figure className="map">
      <div className="map-toggle" role="group" aria-label="Map view">
        <button aria-pressed={!zoom} onClick={() => setZoom(false)}>India</button>
        <button aria-pressed={zoom} onClick={() => setZoom(true)}>Maharashtra</button>
      </div>
      <svg viewBox={view} role="img" aria-label="Map of India highlighting Vidarbha in eastern Maharashtra, with Nagpur marked">
        {india.locations.map((l) => (
          <path key={l.id} d={l.path} ref={l === maharashtra ? shape : null} className={l === maharashtra ? "state is-mh" : "state"}>
            <title>{l.name}</title>
          </path>
        ))}
        {box && (
          <>
            <clipPath id="mh-clip"><path d={maharashtra.path} /></clipPath>
            <polygon className="vidarbha" clipPath="url(#mh-clip)" points={VIDARBHA.map((p) => point(p).join(",")).join(" ")} />
            {zoom && TOWNS.map(([name, lon, lat]) => {
              const [x, y] = point([lon, lat]);
              return (
                <g key={name} className="town">
                  <circle cx={x} cy={y} r={unit * 0.8} />
                  <text x={x} y={y + unit * 4} fontSize={unit * 3.2} textAnchor="middle">{name}</text>
                </g>
              );
            })}
            <circle className="pulse" cx={nagpur[0]} cy={nagpur[1]} r={unit * 1.6} />
            <circle className="pin" cx={nagpur[0]} cy={nagpur[1]} r={unit * 1.4} />
            <text className="pin-label" x={nagpur[0]} y={nagpur[1] - unit * 3.4} fontSize={unit * (zoom ? 4.2 : 3.6)} textAnchor="middle">Nagpur</text>
          </>
        )}
      </svg>
      <figcaption><span className="key" /> Vidarbha region (approximate)</figcaption>
    </figure>
  );
}
