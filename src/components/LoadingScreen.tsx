import { useEffect, useState } from "react";

/** X mark: steel-blue faceted crystal on charcoal. Pure gradients (no SVG filters) → cheap on low-end Android WebViews. */
function CrystalX() {
  return <svg className="s2-ld__mark" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="s2XFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#E3EEF5" /><stop offset="45%" stopColor="#669BBC" /><stop offset="100%" stopColor="#003049" /></linearGradient>
      <linearGradient id="s2XEdge" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#003049" /><stop offset="55%" stopColor="#8FB8D3" /><stop offset="100%" stopColor="#F4F9FC" /></linearGradient>
    </defs>
    <path d="M25 24 46 15l18 23 18-23 21 9-27 36 27 36-21 9-18-23-18 23-21-9 27-36-27-36Z" fill="url(#s2XFill)" />
    <path d="M46 15 64 38 82 15l10 4-28 39-28-39 10-4Z" fill="url(#s2XEdge)" opacity=".95" />
    <path d="m25 24 27 36-27 36 12 5 27-36L91 101l12-5-27-36 27-36-12-5-27 36-27-36-12 5Z" fill="none" stroke="#F4F9FC" strokeOpacity=".4" strokeWidth="1.8" />
  </svg>;
}

const STEPS = ["SECURING SESSION", "SYNCING WALLET", "LOADING GAMES", "READY"];

/** Season 2 splash: charcoal stage, navy spotlight, rotating ring + crystal X, "SEASON 2" plate, staged progress.
 *  Progress eases toward ~92% while the app boots, jumps to 100% when `leaving`. Styles: .s2-ld in index.css */
export default function LoadingScreen({ leaving = false }: { leaving?: boolean }) {
  const [p, setP] = useState(4);
  useEffect(() => {
    if (leaving) { setP(100); return; }
    const id = window.setInterval(() => setP((v) => (v >= 92 ? v : v + Math.max(0.6, (92 - v) * 0.09))), 90);
    return () => window.clearInterval(id);
  }, [leaving]);
  const pct = Math.round(p);
  const step = pct < 30 ? 0 : pct < 62 ? 1 : pct < 96 ? 2 : 3;
  return <div className={`loading-screen s2-ld ${leaving ? "is-leaving" : ""}`} role="progressbar" aria-label="Loading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-hidden={leaving} dir="ltr">
    <i className="s2-ld__spot" /><i className="s2-ld__grid" /><i className="s2-ld__beam b1" /><i className="s2-ld__beam b2" />
    <span className="s2-ld__corner c-tl">ODDXS ORIGINALS</span><span className="s2-ld__corner c-tr">SECURE SESSION</span>
    <span className="s2-ld__corner c-bl">PLAY / WIN / REPEAT</span><span className="s2-ld__corner c-br">PROVABLY FAIR</span>
    <div className="s2-ld__center">
      <div className="s2-ld__emblem" aria-hidden="true">
        <i className="s2-ld__ring r1" /><i className="s2-ld__ring r2" /><i className="s2-ld__glow" /><CrystalX />
      </div>
      <div className="s2-ld__brand">ODD<b>XS</b></div>
      <div className="s2-ld__season"><i /><span>SEASON</span><b>S2</b><i /></div>
      <div className="s2-ld__sub">THE NEXT GENERATION GAMING EXPERIENCE</div>
      <div className="s2-ld__status"><i /><span>{STEPS[step]}</span><b>0{step + 1}/04</b></div>
      <div className="s2-ld__bar"><div style={{ width: `${p}%` }} /></div>
      <div className="s2-ld__meta"><span>LOADING</span><b>{pct}%</b></div>
    </div>
  </div>;
}
