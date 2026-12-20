import { universities } from './content';

// A slow, continuous strip of universities where our peer network studies. Pauses on hover.
export default function Universities() {
  const row = universities.map((u) => <li key={u}>{u}</li>);
  return (
    <div className="unis" aria-label="Universities in our peer network">
      <ul>{row}</ul>
      <ul aria-hidden="true">{row}</ul>
    </div>
  );
}
