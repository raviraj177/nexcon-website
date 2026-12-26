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
| `asmitha-gorantla.jpg` | Asmitha Gorantla |

Best shape: portrait 4:5, face in the upper half, about 900 px wide.
To add a student, add a line to `placements` in `components/content.js`; its `file` is the photo name.

## About us: `public/images/about/`

| File name     | Where it shows                                  | Best shape |
|---------------|-------------------------------------------------|------------|
| `founder.jpg` | Round photo of Vedika Agarwal (CEO & Founder)   | square, face in the centre |
| `advisor.jpg` | Round photo of Shruti Kaul (Advisor)            | square, face in the centre |
| `story-1.jpg` | Our story, first photo (above paragraph 01)     | landscape 4:3 |
| `story-2.jpg` | Our story, second photo (above paragraph 02)    | landscape 4:3 |
| `story-3.jpg` | Our story, third photo (above paragraph 03)     | landscape 4:3 |

## Services: `public/images/services/`

| File name                     | Card |
|-------------------------------|------|
| `resume.jpg`                  | 01 Resume creation (ATS-Friendly) |
| `internship.jpg`              | 02 Internship support |
| `psychometric.jpg`            | 03 Psychometric test and career analysis |
| `roadmap.jpg`                 | 04 Career roadmap and planning |
| `peer-advisory.jpg`           | 05 Peer advisory network |
| `essay.jpg`                   | 06 Essay writing support |
| `life-coaching.jpg`           | 07 Life coaching |
| `career-guidance-package.jpg` | 08 Career guidance package |
| `comprehensive-package.jpg`   | 09 Comprehensive career guidance package |

Best shape: landscape 4:3.

## Internships: `public/images/internships/`

| File name         | Card |
|-------------------|------|
| `skillsphere.jpg` | Pathway 01 Skillsphere program |
| `placement.jpg`   | Pathway 02 Internship placement support |

Best shape: landscape 16:10.

## Youth opportunities: `public/images/youth-opportunities/`

| File name                       | Where it shows |
|---------------------------------|----------------|
| `udaan-1.jpg` to `udaan-6.jpg`  | The six Udaan workshop cards, in order |

Best shape: landscape 4:3.

## Service page backgrounds: `public/images/heroes/`

| File name                 | Page |
|---------------------------|------|
| `internships.jpg`         | Internship opportunities |
| `youth-opportunities.jpg` | Youth opportunities |
| `mentorship.jpg`          | Mentorship & counselling |
| `job-shadowing.jpg`       | Job shadowing |

Best shape: wide landscape 16:9. These are blurred and tinted, so they don't need to be sharp.
