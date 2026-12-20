import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import "./JapanJourney.css";

type Key = { at: number; c: [number, number]; z: number; pitch: number; bearing: number; fly?: number };

// The camera path. "at" is scroll progress from 0 (top) to 1 (bottom).
const KEYS: Key[] = [
  { at: 0.0, c: [137.5, 37.2], z: 4.2, pitch: 50, bearing: 0 },
  { at: 0.1, c: [137.5, 37.2], z: 4.6, pitch: 52, bearing: -5 },
  { at: 0.2, c: [138.5, 36.0], z: 6.0, pitch: 55, bearing: 5 },
  { at: 0.27, c: [139.75, 35.68], z: 8.6, pitch: 58, bearing: 0 },
  { at: 0.34, c: [139.75, 35.68], z: 10.4, pitch: 60, bearing: -10 },
  { at: 0.43, c: [139.7005, 35.6595], z: 17.2, pitch: 68, bearing: -30 },
  { at: 0.53, c: [139.7005, 35.6595], z: 17.6, pitch: 70, bearing: 25 },
  { at: 0.6, c: [135.785, 34.995], z: 15.8, pitch: 66, bearing: -20, fly: 6 },
  { at: 0.7, c: [135.785, 34.995], z: 16.4, pitch: 68, bearing: 30 },
  { at: 0.77, c: [135.5259, 34.6873], z: 15.9, pitch: 66, bearing: 10, fly: 5 },
  { at: 0.86, c: [135.5259, 34.6873], z: 16.4, pitch: 68, bearing: -35 },
  { at: 0.93, c: [135.6, 34.8], z: 8.2, pitch: 55, bearing: 0 },
  { at: 1.0, c: [137.5, 37.2], z: 4.3, pitch: 45, bearing: 0 },
];

const CAPTIONS = [
  { from: 0.0, to: 0.1, side: "center", title: "Japan · 日本", text: "Nihon, the land of the rising sun. Over 14,000 islands, 47 prefectures and about 124 million people." },
  { from: 0.11, to: 0.24, side: "left", title: "47 prefectures", text: "From snowy Hokkaido in the north to subtropical Okinawa in the south, each prefecture has its own food, dialect and traditions." },
  { from: 0.25, to: 0.37, side: "right", title: "Tokyo · 東京", text: "Japan's capital sits at the heart of Greater Tokyo, one of the largest urban areas on Earth. Yokohama, Kawasaki, Saitama and Chiba surround it." },
  { from: 0.4, to: 0.5, side: "left", title: "Shibuya Crossing · 渋谷", text: "Every time the lights change, crowds cross from all sides at once. It is one of the most famous crossings in the world." },
  { from: 0.5, to: 0.58, side: "right", title: "A city that never sits still", text: "Tokyo mixes neon towers, quiet shrines, tiny bars and some of the best trains and food anywhere." },
  { from: 0.62, to: 0.69, side: "left", title: "Kyoto · 京都", text: "Japan's capital for more than a thousand years (794 to 1868). Hundreds of temples and shrines still stand among its streets." },
  { from: 0.69, to: 0.75, side: "right", title: "Old Japan, still alive", text: "Fushimi Inari's red gates, Kiyomizu-dera, Kinkaku-ji and the geisha districts of Gion keep tradition close." },
  { from: 0.78, to: 0.85, side: "left", title: "Osaka · 大阪", text: "Known as the nation's kitchen. Takoyaki, okonomiyaki and the bright lights of Dotonbori make it Japan's food capital." },
  { from: 0.85, to: 0.91, side: "right", title: "Friendly and loud", text: "Osaka Castle watches over a city famous for humor, warmth and its own dialect, Kansai-ben." },
  { from: 0.93, to: 0.965, side: "center", title: "Kobe · Nara · Sakai", text: "Cities of the Kansai region sit side by side, then the camera pulls back to all of Japan." },
  { from: 0.97, to: 1.01, side: "center", title: "Now, the language", text: "Everything you just saw is waiting for you in Japanese." },
];

const PREFS: [string, number, number][] = [
  ["Hokkaido", 141.35, 43.06], ["Aomori", 140.74, 40.82], ["Iwate", 141.15, 39.7], ["Miyagi", 140.87, 38.27],
  ["Akita", 140.1, 39.72], ["Yamagata", 140.36, 38.24], ["Fukushima", 140.47, 37.75], ["Ibaraki", 140.45, 36.34],
  ["Tochigi", 139.88, 36.57], ["Gunma", 139.06, 36.39], ["Saitama", 139.65, 35.86], ["Chiba", 140.12, 35.61],
  ["Tokyo", 139.69, 35.69], ["Kanagawa", 139.64, 35.45], ["Niigata", 139.02, 37.9], ["Toyama", 137.21, 36.7],
  ["Ishikawa", 136.63, 36.59], ["Fukui", 136.22, 36.07], ["Yamanashi", 138.57, 35.66], ["Nagano", 138.18, 36.65],
  ["Gifu", 136.72, 35.39], ["Shizuoka", 138.38, 34.98], ["Aichi", 136.91, 35.18], ["Mie", 136.51, 34.73],
  ["Shiga", 135.87, 35.0], ["Kyoto", 135.76, 35.02], ["Osaka", 135.52, 34.69], ["Hyogo", 135.18, 34.69],
  ["Nara", 135.83, 34.69], ["Wakayama", 135.17, 34.23], ["Tottori", 134.24, 35.5], ["Shimane", 133.05, 35.47],
  ["Okayama", 133.93, 34.66], ["Hiroshima", 132.46, 34.4], ["Yamaguchi", 131.47, 34.19], ["Tokushima", 134.56, 34.07],
  ["Kagawa", 134.04, 34.34], ["Ehime", 132.77, 33.84], ["Kochi", 133.53, 33.56], ["Fukuoka", 130.42, 33.61],
  ["Saga", 130.3, 33.25], ["Nagasaki", 129.87, 32.74], ["Kumamoto", 130.74, 32.79], ["Oita", 131.61, 33.24],
  ["Miyazaki", 131.42, 31.91], ["Kagoshima", 130.56, 31.56], ["Okinawa", 127.68, 26.21],
];

const CITIES: [string, number, number][] = [
  ["Tokyo", 139.69, 35.69], ["Yokohama", 139.64, 35.44], ["Kawasaki", 139.72, 35.53], ["Saitama", 139.65, 35.86],
  ["Chiba", 140.12, 35.61], ["Shinjuku", 139.7, 35.69], ["Shibuya", 139.7, 35.66], ["Hachioji", 139.32, 35.66],
  ["Kyoto", 135.77, 35.01], ["Osaka", 135.5, 34.69], ["Kobe", 135.19, 34.69], ["Nara", 135.83, 34.69],
  ["Sakai", 135.48, 34.57], ["Otsu", 135.87, 35.0],
];

const toPoints = (list: [string, number, number][]) => ({
  type: "FeatureCollection" as const,
  features: list.map(([name, lng, lat]) => ({
    type: "Feature" as const,
    properties: { name },
    geometry: { type: "Point" as const, coordinates: [lng, lat] },
  })),
});

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function camAt(p: number) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].at) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = ease(clamp((p - a.at) / (b.at - a.at), 0, 1));
  const l = (x: number, y: number) => x + (y - x) * t;
  const dip = b.fly ? Math.sin(Math.PI * t) * b.fly : 0; // zooms out mid-flight for a fast "fly" feel
  return {
    center: [l(a.c[0], b.c[0]), l(a.c[1], b.c[1])] as [number, number],
    zoom: l(a.z, b.z) - dip,
    pitch: l(a.pitch, b.pitch),
    bearing: l(a.bearing, b.bearing),
  };
}

// Pedestrians walking across Shibuya Crossing (simple moving figures)
const SHIBUYA: [number, number] = [139.7005, 35.6595];
const D = 0.00042;
const LINES: [number, number, number, number][] = [
  [-D, 0, D, 0], [0, -D, 0, D], [-D, -D, D, D], [-D, D, D, -D],
];
const PEOPLE = Array.from({ length: 90 }, (_, i) => ({
  line: LINES[i % 4],
  offset: (i * 0.137) % 1,
  speed: 0.04 + ((i * 7) % 5) * 0.01,
  dir: i % 2 ? 1 : -1,
  lane: (((i * 13) % 7) - 3) * 0.000035,
  color: ["#c8102e", "#f6f1e7", "#c9a24b", "#3b6ea5", "#e58fa8", "#222"][i % 6],
}));

function crowdAt(time: number) {
  return {
    type: "FeatureCollection" as const,
    features: PEOPLE.map((p) => {
      let f = (p.offset + time * p.speed) % 1;
      if (p.dir < 0) f = 1 - f;
      const [x1, y1, x2, y2] = p.line;
      return {
        type: "Feature" as const,
        properties: { color: p.color },
        geometry: {
          type: "Point" as const,
          coordinates: [SHIBUYA[0] + x1 + (x2 - x1) * f + p.lane, SHIBUYA[1] + y1 + (y2 - y1) * f + p.lane],
        },
      };
    }),
  };
}

export default function JapanJourney() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [mapFailed, setMapFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!mapEl.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let map: maplibregl.Map;
    try {
      const start = camAt(0);
      map = new maplibregl.Map({
        container: mapEl.current,
        style: "https://tiles.openfreemap.org/styles/liberty",
        center: start.center,
        zoom: start.zoom,
        pitch: start.pitch,
        bearing: start.bearing,
        interactive: false,
        maxPitch: 75,
        attributionControl: { compact: true },
      });
    } catch {
      setMapFailed(true);
      return;
    }
        // Small tile/font errors are normal; only give up if the map never finishes loading
    map.on("error", (e) => console.warn("Map warning:", e.error));
    const failTimer = window.setTimeout(() => setMapFailed(true), 20000);

    let cur = 0, target = 0, raf = 0, lastShown = -1, lastCrowd = 0;

        map.on("load", () => {
      window.clearTimeout(failTimer);
      map.addSource("prefs", { type: "geojson", data: toPoints(PREFS) });
      map.addSource("cities", { type: "geojson", data: toPoints(CITIES) });
      map.addSource("crowd", { type: "geojson", data: crowdAt(0) });
            const sym = map.getStyle().layers.find((l) => l.type === "symbol" && Array.isArray((l.layout as Record<string, unknown> | undefined)?.["text-font"]));
      const f = (sym?.layout as Record<string, unknown> | undefined)?.["text-font"];
      const font = Array.isArray(f) && f.every((x) => typeof x === "string") ? (f as string[]) : ["Noto Sans Regular"];
      map.addLayer({
        id: "pref-labels", type: "symbol", source: "prefs",
        layout: { "text-field": ["get", "name"], "text-font": font, "text-size": ["interpolate", ["linear"], ["zoom"], 4, 11, 8, 18], "text-allow-overlap": true },
        paint: { "text-color": "#fff7e6", "text-halo-color": "#8e0b1f", "text-halo-width": 1.6,
          "text-opacity": ["interpolate", ["linear"], ["zoom"], 4.5, 0, 5.4, 1, 7.4, 1, 8.6, 0] },
      });
      map.addLayer({
        id: "city-labels", type: "symbol", source: "cities",
        layout: { "text-field": ["get", "name"], "text-font": font, "text-size": ["interpolate", ["linear"], ["zoom"], 7, 13, 12, 20], "text-allow-overlap": true },
        paint: { "text-color": "#14110f", "text-halo-color": "#f6f1e7", "text-halo-width": 2,
          "text-opacity": ["interpolate", ["linear"], ["zoom"], 7.4, 0, 8.2, 1, 12, 1, 14.5, 0] },
      });
      map.addLayer({
        id: "crowd", type: "circle", source: "crowd",
        paint: {
          "circle-color": ["get", "color"],
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 15, 0, 16.5, 2, 19, 6],
          "circle-stroke-color": "#000", "circle-stroke-width": 0.5,
          "circle-pitch-alignment": "map", "circle-pitch-scale": "map",
        },
      });
      setReady(true);
    });

    const readScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const max = el.offsetHeight - window.innerHeight;
      target = clamp(-el.getBoundingClientRect().top / max, 0, 1);
    };

    const tick = (now: number) => {
      cur += (target - cur) * (reduce ? 1 : 0.07);
      if (Math.abs(target - cur) < 0.00005) cur = target;
      if (Math.abs(cur - lastShown) > 0.00005) {
        const c = camAt(cur);
        map.jumpTo({ center: c.center, zoom: c.zoom, pitch: c.pitch, bearing: c.bearing });
        lastShown = cur;
        setProgress(cur);
      }
      if (map.isStyleLoaded() && map.getSource("crowd") && map.getZoom() > 15 && now - lastCrowd > 33) {
        (map.getSource("crowd") as maplibregl.GeoJSONSource).setData(crowdAt(now / 1000));
        lastCrowd = now;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll);
    readScroll();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
            window.clearTimeout(failTimer);
      map.remove();
    };
  }, []);

  const caption = CAPTIONS.find((c) => progress >= c.from && progress <= c.to);
    const showButton = progress > 0.97;

  return (
    <div className="jj-wrap" ref={wrapRef}>
      <div className="jj-stage">
        <div className="jj-map" ref={mapEl} aria-hidden="true" />
        <div className="jj-vignette" />
                {!ready && !mapFailed && <div className="jj-loading">日本 · Loading the map…</div>}
        {mapFailed && (
          <div className="jj-note">The 3D map could not load on this device. Keep scrolling to read the story.</div>
        )}

        {caption && (
          <aside className={`jj-caption ${caption.side}`} key={caption.title}>
            <h2>{caption.title}</h2>
            <p>{caption.text}</p>
          </aside>
        )}

        {progress < 0.04 && <div className="jj-hint">Scroll down<span aria-hidden="true">↓</span></div>}
        <div className="jj-progress"><div style={{ width: `${progress * 100}%` }} /></div>

        <div className={`jj-final ${showButton ? "show" : ""}`}>
          <button className="btn btn-primary jj-btn" onClick={() => navigate("/learn")} tabIndex={showButton ? 0 : -1}>
            Learn about Japanese
          </button>
        </div>
      </div>
    </div>
  );
}