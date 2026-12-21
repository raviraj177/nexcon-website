// Udaan workshop photos: a slow, endless strip that glides sideways and pauses on hover.
// The set is drawn twice so the loop is seamless; the copy is hidden from screen readers.
// With reduced motion it becomes a plain strip you can scroll sideways.
export default function UdaanStrip({ photos }) {
  const card = (p, i, copy) => (
    <li key={`${copy ? 'b' : 'a'}${i}`} className={`udaan-card${i % 2 ? ' low' : ''}`} aria-hidden={copy || undefined}>
      <figure>
        {p.src ? <img src={p.src} alt={copy ? '' : `Udaan workshop ${i + 1}`} loading="lazy" /> : (
          <span className={`udaan-ph tone-${['navy', 'clay', 'sand'][i % 3]}`}>
            <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="36" height="28" rx="3" /><circle cx="17" cy="20" r="3.5" /><path d="M6 33l11-9 8 6 6-5 11 9" /></svg>
            <small>{p.name}.jpg</small>
          </span>
        )}
        <figcaption><span>Udaan</span><b>{String(i + 1).padStart(2, '0')}</b></figcaption>
      </figure>
    </li>
  );
  return (
    <div className="udaan-rail">
      <ul className="udaan-track">
        {photos.map((p, i) => card(p, i, false))}
        {photos.map((p, i) => card(p, i, true))}
      </ul>
    </div>
  );
}
