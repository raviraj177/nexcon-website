// Udaan workshop photos: a slow, endless strip that glides left to right and pauses on hover.
// The set is drawn twice so the loop is seamless; the copy is hidden from screen readers.
// With reduced motion it becomes a plain strip you can scroll sideways.
export default function UdaanStrip({ photos }) {
  const card = (p, i, copy) => (
    <li key={`${copy ? 'b' : 'a'}${i}`} className={`udaan-card${i % 2 ? ' low' : ''}`} aria-hidden={copy || undefined}>
      <figure>
        {p.src ? (
          <>
            <img src={p.src} alt={copy ? '' : `Udaan workshop ${i + 1}`} loading="lazy" />
            <figcaption><span>Udaan</span><b>{String(i + 1).padStart(2, '0')}</b></figcaption>
          </>
        ) : (
          <span className={`udaan-ph tone-${['navy', 'clay', 'sand'][i % 3]}`}>
            <i className="blob" /><i className="blob" />
            <span className="frame">
              <span className="ring"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="4" /><circle cx="24" cy="25" r="7" /><path d="M17 12l3-5h8l3 5" /></svg></span>
              <span className="ph-tag">Udaan</span>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <small>{p.name}.jpg</small>
            </span>
          </span>
        )}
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
