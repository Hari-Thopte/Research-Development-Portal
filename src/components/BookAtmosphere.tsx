import { useEffect, useRef, useState } from 'react';

export default function BookAtmosphere() {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let dispose: (() => void) | undefined;
    import('./book-scene.js').then(({ createBookScene }) => {
      if (!active || !container.current) return;
      try {
        dispose = createBookScene(container.current, () => { if (active) setFailed(true); });
        setReady(true);
      } catch {
        setFailed(true);
      }
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; dispose?.(); };
  }, []);

  return <div className={`book-atmosphere ${ready && !failed ? 'is-ready' : ''}`} aria-hidden="true">
    <div className="book-fallback"><div /><div /></div>
    <div ref={container} className="book-canvas" style={{ visibility: failed ? 'hidden' : 'visible' }} />
  </div>;
}
