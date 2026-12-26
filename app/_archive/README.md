# Stored service pages (hidden)

The earlier Services pages, kept in working order but not published. Next.js never turns a folder whose
name starts with `_` into a page, so nothing here appears on the live site.

| Folder | Page |
|--------|------|
| `services/` | The nine-service overview |
| `services/internships/` | Internships |
| `services/youth-opportunities/` | Youth opportunities, including Udaan and its photo strip |
| `services/[slug]/` | Mentorship & counselling, and Job shadowing |

Their wording is in `content.js` here, along with the peer network text that used to be on Case studies. The animations they use are shared with the live pages, in `components/`.

**To look at them:** rename `app/_archive` to `app/old`, run `npm run dev` and open `/old/services/`.
Rename it back before publishing.

## Photo names they use, under `public/images/`

- `services/`: `resume`, `internship`, `psychometric`, `roadmap`, `peer-advisory`, `essay`, `life-coaching`, `career-guidance-package`, `comprehensive-package`
- `internships/`: `skillsphere`, `placement`
- `youth-opportunities/`: `udaan-1` to `udaan-6` (the strip can be dragged and scrolled)
- `heroes/`: `internships`, `youth-opportunities`, `mentorship`, `job-shadowing`
