import Image from "next/image";

// One line icon per mission point: growth, alignment, prudence, partnership.
const ICONS = [
  "M4 19h16M6 15l4-4 3 3 6-7M14 7h5v5",
  "M12 3v4M12 17v4M3 12h4M17 12h4M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  "M12 3l7 3v5c0 4.5-2.9 8-7 10-4.1-2-7-5.5-7-10V6zM9 12l2 2 4-4",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
];

export default function VisionMission({ t }) {
  return (
    <section className="light sec">
      <div className="wrap">
        <div className="vm reveal">
          <div className="vm-vision">
            <Image src="/images/proyek/foto-39.jpg" alt="" width={903} height={1200} sizes="(max-width: 899px) 100vw, 45vw" />
            <div>
              <h2>{t.k6}</h2>
              <p>{t.k7}</p>
            </div>
          </div>
          <h2 className="vm-title">{t.k8}</h2>
          <ul className="vm-list">
            {[t.k9, t.k10, t.k11, t.k12].map((text, i) => (
              <li key={text}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[i]} /></svg>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
