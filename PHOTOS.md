# Where every photo goes

All website photos live in **`public/images/`**, one folder per page.
To add a photo: rename it to the exact name below, upload it into that folder on GitHub
(open the folder → **Add file → Upload files** → commit to `main`). The site picks it up on its next build.

- Any of `.jpg`, `.jpeg`, `.png` or `.webp` works (e.g. `founder.png` is fine).
- Names are lower case, with hyphens, no spaces.
- Keep each file under about 500 KB so the site stays fast.
- Until a photo is added, the page shows a designed placeholder in its place.

## Home: `public/images/home/`

| File name             | Where it shows |
|-----------------------|----------------|
| `occupations.jpg`     | Behind the 3000+ Occupations counter |
| `career-options.jpg`  | Behind the 250+ Career Options counter |
| `career-pathways.jpg` | Behind the 79+ Career Pathways counter |
| `newspaper.jpg`       | Newspaper clipping beside "Why choose us" |
| `newspaper-cover.jpg` | Outside page of the folded newspaper, seen before it opens |

Crop off any white border first. The page blurs and tints the counter photos itself.

## Peer map: `public/images/peers/`

`peer1.jpg` to `peer11.jpg` and `founder.jpg` are the faces in the orange pins on the home page map.
Use a tight square crop of the face, about 256 px wide, with no name badges or other private details showing.
Which city each one points to is set in `components/PeerMap.jsx`.

## University logos: `public/images/universities/`

| File name | University |
|-----------|------------|
| `nus.png` | National University of Singapore |
| `lse.png` | London School of Economics and Political Science |
| `northeastern.png` | Northeastern University |
| `northwestern.png` | Northwestern University |
| `srishti.png` | Srishti Manipal Institute of Art, Design and Technology |
| `nyu.png` | New York University |
| `ashoka.png` | Ashoka University |
| `fordham.png` | Fordham University |
| `op-jindal.png` | O.P. Jindal Global University |
| `case-western.png` | Case Western Reserve University |
| `bristol.png` | University of Bristol |
| `purdue.png` | Purdue University |
| `arizona-state.png` | Arizona State University |
| `texas-am.png` | Texas A&M University |
| `smu.png` | Singapore Management University |
| `ut-dallas.png` | The University of Texas at Dallas |
| `berklee.png` | Berklee College of Music |
| `ntu.png` | Nanyang Technological University |
| `miami.png` | University of Miami |
| `pittsburgh.png` | University of Pittsburgh |
| `trinity-dublin.png` | Trinity College Dublin, The University of Dublin |

`.svg` works here too. Use a white or transparent background, about 600 px wide.

## Placements: `public/images/placements/`

| File name              | Student |
|------------------------|---------|
| `hanish-sagar.jpg`     | Hanish Sagar |
| `izaan-lakhani.jpg`    | Izaan Lakhani |
| `aryaman-aisola.jpg`   | Aryaman Aisola |
| `asmitha-gorantla.jpg` | Asmitha Gorantla |

Best shape: square, head and shoulders with the face in the centre, about 600 px wide. Shown as a small round photo.
To add a student, add a line to `placements` in `components/content.js`; its `file` is the photo name.

## About us: `public/images/about/`

| File name     | Where it shows                                  | Best shape |
|---------------|-------------------------------------------------|------------|
| `founder.jpg` | Round photo of Vedika Agarwal (CEO & Founder)   | square, face in the centre |
| `advisor.jpg` | Round photo of Shruti Kaul (Advisor)            | square, face in the centre |
| `story-1.jpg` | Our story, first photo (above paragraph 01)     | landscape 4:3 |
| `story-2.jpg` | Our story, second photo (above paragraph 02)    | landscape 4:3 |
| `story-3.jpg` | Our story, third photo (above paragraph 03)     | landscape 4:3 |

## Services: one folder per service

`public/images/career-guidance/`, `profile-building/`, `communication-skills/` and `university-admissions/`
(create the folder when you upload its first photo).

| File name | Folder | Where it shows | Best shape |
|-----------|--------|----------------|------------|
| `card.jpg` | all four | The service's card on the main Services page | landscape 16:10 |
| `steps.jpg` | all four | Behind the four steps, blurred and tinted | landscape 16:9 |
| `assessment.jpg` | `career-guidance` | Psychometric assessments cell | landscape 16:10 |
| `counselling.jpg` | `career-guidance` | Individual counselling cell | landscape 16:10 |
| `cohort.jpg` | `communication-skills` | Cohort-based programmes cell | landscape 16:10 |
| `workshop.jpg` | `communication-skills` | Seasonal workshops cell | landscape 16:10 |
| `immersion-1.jpg` to `immersion-5.jpg` | `profile-building` | The photo strip you can drag, in order | landscape 4:3 |

## Service page backgrounds: `public/images/heroes/`

| File name                   | Page |
|-----------------------------|------|
| `career-guidance.jpg`       | Career Assessment & Guidance |
| `profile-building.jpg`      | Profile Building |
| `communication-skills.jpg`  | Communication & Skills Development |
| `university-admissions.jpg` | University Admissions |

Best shape: wide landscape 16:9. These are blurred and tinted, so they don't need to be sharp.

Photo names for the older, hidden service pages are in `app/_archive/README.md`.
